const crypto = require("crypto");
const video = require("./video");

const POSTER_ROLES = ["broker", "investor", "admin"];
const TYPES = ["apartment", "villa", "duplex", "chalet", "office", "land"];
const CITIES = ["east", "arab", "manakh", "zohour", "dawahy", "south", "west", "portfouad"];
const SEED_RE = /^[sg]\d{1,4}$/;
const IMG_RE = /^data:(image\/(?:jpeg|png|webp));base64,([a-z0-9+/=]+)$/i;
const MAX_IMAGES = 6;
const MAX_IMAGE_CHARS = 420 * 1024;
const MAX_PANO_CHARS = 2700 * 1024;
const MAX_SEARCHES = 10;
// الإعلان اللي بيتم تحديده "تم البيع" بيتحذف تلقائياً بعد 7 أيام من تاريخ البيع
const SOLD_TTL_MS = 7 * 864e5;
const SALE_RESULTS = ["same", "higher", "lower"];

const newId = (p) => `${p}_${Date.now().toString(36)}${crypto.randomBytes(4).toString("hex")}`;
const now = () => new Date().toISOString();

function matchScore(l, prefs) {
  if (!prefs) return 0;
  let score = 0;
  let max = 0;
  if (prefs.purpose && prefs.purpose !== "both") {
    if ((prefs.purpose === "buy" ? "sale" : "rent") !== l.purpose) return 0;
    score += 2; max += 2;
  }
  if (Array.isArray(prefs.types) && prefs.types.length) { max += 3; if (prefs.types.includes(l.type)) score += 3; }
  if (Array.isArray(prefs.cities) && prefs.cities.length) { max += 3; if (prefs.cities.includes(l.city)) score += 3; }
  const budgetApplies = prefs.purpose !== "both" || l.purpose === "sale";
  if (budgetApplies && (prefs.budgetMin || prefs.budgetMax)) {
    max += 2;
    if (l.price >= (prefs.budgetMin || 0) && l.price <= (prefs.budgetMax || Infinity)) score += 2;
  }
  if (prefs.beds) { max += 1; if ((l.beds || 0) >= prefs.beds) score += 1; }
  return max ? score / max : 0;
}

function matchesSearch(l, c) {
  if ((c.mode === "rent" ? "rent" : "sale") !== l.purpose) return false;
  if (c.city && l.city !== c.city) return false;
  if (c.type && l.type !== c.type) return false;
  if (c.min && l.price < c.min) return false;
  if (c.max && l.price > c.max) return false;
  if (c.beds && (l.beds || 0) < c.beds) return false;
  if (c.pano && !l.has_pano) return false;
  if (c.q) {
    const hay = `${l.title} ${l.address || ""}`.toLowerCase();
    if (!hay.includes(String(c.q).toLowerCase())) return false;
  }
  return true;
}

module.exports = function features(h) {
  const { fail, requireUser, str, limit } = h;

  async function notify(store, userId, kind, vars = {}, listingId = null) {
    if (!userId) return;
    await store.insert("notifications", {
      id: newId("n"), user_id: userId, kind, vars, listing_id: listingId, is_read: false, created_at: now(),
    });
  }

  function publicListing(l, history = []) {
    const v = encodeURIComponent(l.media_v || "1");
    const out = {
      id: l.id, purpose: l.purpose, type: l.type, city: l.city,
      title: l.title, address: l.address || "", desc: l.description || "",
      price: l.price, size: l.size, beds: l.beds || 0, baths: l.baths || 0,
      phone: l.phone || "", owner: l.owner_name || "", ownerId: l.owner_id,
      images: Array.from({ length: l.images || 0 }, (_, i) => `/api/media/${l.id}/${i}?v=${v}`),
      createdAt: l.created_at,
      sold: !!l.sold, soldAt: l.sold_at || null,
      soldPrice: l.sold && l.sold_price != null ? Number(l.sold_price) : null,
      saleResult: l.sold ? (l.sale_result || null) : null,
      priceHistory: history.map((x) => ({ price: x.price, at: x.created_at })),
    };
    if (l.has_pano) out.pano = `/api/media/${l.id}/pano?v=${v}`;
    if (l.video_url) out.video = video.toPublic(l.video_url);
    if (l.lat != null && l.lng != null) { out.lat = l.lat; out.lng = l.lng; }
    return out;
  }

  const int = (v, min, max, key) => {
    const n = Number(v);
    if (!Number.isFinite(n) || n < min || n > max) fail(400, key);
    return Math.round(n);
  };
  function cleanListing(b) {
    const purpose = b.purpose === "rent" ? "rent" : b.purpose === "sale" ? "sale" : fail(400, "err_required");
    if (!TYPES.includes(b.type) || !CITIES.includes(b.city)) fail(400, "err_required");
    const title = str(b.title, 90);
    const address = str(b.address, 120);
    if (title.length < 3 || address.length < 3) fail(400, "err_required");
    const phone = String(b.phone || "").replace(/[\s-]/g, "");
    if (!/^\+?\d{8,14}$/.test(phone)) fail(400, "err_phone");
    const out = {
      purpose, type: b.type, city: b.city, title, address,
      price: int(b.price, 1, 1e10, "err_required"),
      size: int(b.size, 1, 100000, "err_required"),
      beds: int(b.beds || 0, 0, 20, "err_required"),
      baths: int(b.baths || 0, 0, 20, "err_required"),
      description: str(b.desc, 1500),
      phone,
      lat: null, lng: null,
    };
    const lat = Number(b.lat); const lng = Number(b.lng);
    if (b.lat != null && b.lng != null && lat > 31.0 && lat < 31.5 && lng > 32.0 && lng < 32.6) { out.lat = lat; out.lng = lng; }
    return out;
  }
  // تعديلات الأدمن على إعلانات الديمو (s1… / g1…) — الديمو مش متخزن في جدول listings،
  // فالتعديل بيتحفظ كـ JSON في صف الـ moderation ويُدمج مع الإعلان الأصلي عند العرض.
  function cleanSeedEdits(v) {
    if (v === null) return null;
    if (!v || typeof v !== "object" || Array.isArray(v)) fail(400, "err_generic");
    const out = {};
    const text = (key, max) => {
      if (v[key] == null) return;
      const s = String(v[key]).trim();
      if (s) out[key] = s.slice(0, max);
    };
    ["title_ar", "title_en"].forEach((k) => text(k, 90));
    ["address_ar", "address_en"].forEach((k) => text(k, 120));
    ["desc_ar", "desc_en"].forEach((k) => text(k, 1500));
    if (v.price != null) out.price = int(v.price, 1, 1e10, "err_required");
    if (v.size != null) out.size = int(v.size, 1, 100000, "err_required");
    if (v.beds != null) out.beds = int(v.beds, 0, 20, "err_required");
    if (v.baths != null) out.baths = int(v.baths, 0, 20, "err_required");
    if (v.type != null) { if (!TYPES.includes(v.type)) fail(400, "err_required"); out.type = v.type; }
    if (v.city != null) { if (!CITIES.includes(v.city)) fail(400, "err_required"); out.city = v.city; }
    if (v.purpose != null) { if (!["sale", "rent"].includes(v.purpose)) fail(400, "err_required"); out.purpose = v.purpose; }
    const phone = String(v.phone || "").replace(/[\s-]/g, "");
    if (phone) { if (!/^\+?\d{8,14}$/.test(phone)) fail(400, "err_phone"); out.phone = phone; }
    const lat = Number(v.lat); const lng = Number(v.lng);
    if (v.lat != null && v.lng != null && lat > 31.0 && lat < 31.5 && lng > 32.0 && lng < 32.6) { out.lat = lat; out.lng = lng; }
    return Object.keys(out).length ? out : null;
  }
  // تفاصيل البيع: السعر النهائي ونتيجته مقارنة بالسعر المعلن (نفس السعر / أعلى / أقل)
  function saleInfo(body, price, sold, prev) {
    if (!sold) return { sold_price: null, sale_result: null };
    const hasResult = body.saleResult != null && body.saleResult !== "";
    const hasPrice = body.soldPrice != null && body.soldPrice !== "";
    if (!hasResult && !hasPrice) {
      if (prev && prev.sold && prev.sold_price != null) {
        return {
          sold_price: Number(prev.sold_price),
          sale_result: SALE_RESULTS.includes(prev.sale_result) ? prev.sale_result : "same",
        };
      }
      return { sold_price: price == null ? null : price, sale_result: "same" };
    }
    let result = hasResult ? String(body.saleResult) : null;
    if (result != null && !SALE_RESULTS.includes(result)) fail(400, "err_sale_price");
    let soldPrice = hasPrice ? int(body.soldPrice, 1, 1e10, "err_sale_price") : null;
    const base = price != null ? Number(price) : null;
    if (base != null) {
      if (result == null) result = soldPrice > base ? "higher" : soldPrice < base ? "lower" : "same";
      if (result === "same") {
        if (soldPrice == null) soldPrice = base;
        else if (soldPrice !== base) fail(400, "err_sale_price");
      } else if (result === "higher") {
        if (soldPrice == null || soldPrice <= base) fail(400, "err_sale_price");
      } else if (result === "lower") {
        if (soldPrice == null || soldPrice >= base) fail(400, "err_sale_price");
      }
    } else {
      if (result == null) result = "same";
      if (soldPrice == null && result !== "same") fail(400, "err_sale_price");
    }
    return { sold_price: soldPrice, sale_result: result };
  }
  function cleanImage(v, maxChars) {
    if (typeof v !== "string" || v.length > maxChars) fail(400, "err_image_big");
    const m = v.match(IMG_RE);
    if (!m) fail(400, "err_generic");
    return { mime: m[1].toLowerCase(), data: m[2] };
  }
  async function listingExists(store, id) {
    if (typeof id !== "string" || id.length > 60) return null;
    if (SEED_RE.test(id)) return { seed: true };
    const l = await store.get("listings", { id });
    return l ? { seed: false, listing: l } : null;
  }
  async function ownListing(store, me, id) {
    const l = await store.get("listings", { id });
    if (!l) fail(404, "err_not_found");
    if (l.owner_id !== me.id && me.role !== "admin") fail(403, "err_forbidden");
    return l;
  }
  async function changePrice(store, l, price) {
    if (price === l.price) return;
    const t = now();
    await store.update("listings", { id: l.id }, { price, updated_at: t });
    await store.insert("price_history", { id: newId("p"), listing_id: l.id, price, created_at: t });
    if (price < l.price) {
      const favs = await store.find("favorites", { listing_id: l.id });
      for (const f of favs) {
        if (f.user_id !== l.owner_id) await notify(store, f.user_id, "price_drop", { title: l.title, price, purpose: l.purpose, old: l.price }, l.id);
      }
    }
  }
  async function freshListing(store, id) {
    const row = await store.get("listings", { id });
    const hist = await store.find("price_history", { listing_id: id }, { order: "created_at ASC" });
    return publicListing(row, hist);
  }

  async function removeListing(store, id) {
    const l = await store.get("listings", { id });
    if (l && l.video_url) await video.remove(l.video_url);
    await Promise.all([
      store.remove("listings", { id }),
      store.remove("listing_media", { listing_id: id }),
      store.remove("price_history", { listing_id: id }),
      store.remove("favorites", { listing_id: id }),
      store.remove("moderation", { listing_id: id }),
    ]);
  }
  // حذف الإعلانات اللي عدّى عليها 7 أيام من تاريخ تحديد "تم البيع"
  // الإعلانات الحقيقية بتتحذف من الجدول؛ إعلانات الديمو (المخزنة في moderation) بيفضل عليها
  // ختم البيع والتاريخ عشان الكلاينت يعتبرها محذوفة نهائياً بعد 7 أيام.
  async function purgeExpiredSold(store, nowMs = Date.now()) {
    const cutoff = nowMs - SOLD_TTL_MS;
    const expired = (at) => {
      if (at == null || at === "") return false;
      const ms = new Date(at).getTime();
      return Number.isFinite(ms) && ms <= cutoff;
    };
    const soldListings = await store.find("listings", { sold: true });
    for (const l of soldListings) if (expired(l.sold_at)) await removeListing(store, l.id);
  }
  async function alertMatches(store, l) {
    const [users, searches] = await Promise.all([store.listUsers(), store.find("saved_searches")]);
    const done = new Set([l.owner_id]);
    const vars = { title: l.title, area: l.city, price: l.price, purpose: l.purpose };
    const safe = (fn) => { try { return fn(); } catch (e) { return false; } };
    for (const s of searches) {
      if (done.has(s.user_id) || !safe(() => matchesSearch(l, s.criteria || {}))) continue;
      done.add(s.user_id);
      await notify(store, s.user_id, "search_match", { ...vars, name: s.name }, l.id);
    }
    for (const u of users) {
      if (done.has(u.id) || !u.prefs || safe(() => matchScore(l, u.prefs)) < 0.75) continue;
      done.add(u.id);
      await notify(store, u.id, "match", vars, l.id);
    }
  }

  const publicNotif = (n) => ({ id: n.id, kind: n.kind, vars: n.vars || {}, listingId: n.listing_id, read: !!n.is_read, createdAt: n.created_at });

  function publicChat(c, me) {
    const buyer = c.buyer_id === me.id;
    const readAt = buyer ? c.buyer_read_at : c.seller_read_at;
    return {
      id: c.id, listingId: c.listing_id, listingTitle: c.listing_title,
      role: buyer ? "buyer" : "seller",
      other: { id: buyer ? c.seller_id : c.buyer_id, name: buyer ? c.seller_name : c.buyer_name },
      lastBody: c.last_body || "", lastAt: c.last_at || c.created_at, lastMine: c.last_sender === me.id,
      unread: !!c.last_at && c.last_sender !== me.id && (!readAt || readAt < c.last_at),
    };
  }
  async function myChats(store, me) {
    const [a, b] = await Promise.all([
      store.find("conversations", { buyer_id: me.id }),
      store.find("conversations", { seller_id: me.id }),
    ]);
    return [...a, ...b];
  }
  async function chatFor(store, me, id) {
    const c = await store.get("conversations", { id });
    if (!c || (c.buyer_id !== me.id && c.seller_id !== me.id)) fail(404, "err_not_found");
    return c;
  }
  const publicMsg = (m, me) => ({ id: m.id, body: m.body, mine: m.sender_id === me.id, createdAt: m.created_at });

  function cleanCriteria(c) {
    if (!c || typeof c !== "object") fail(400, "err_generic");
    const num = (v) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n > 0 ? n : 0; };
    return {
      mode: c.mode === "rent" ? "rent" : "buy",
      city: CITIES.includes(c.city) ? c.city : "",
      type: TYPES.includes(c.type) ? c.type : "",
      min: num(c.min), max: num(c.max),
      beds: Math.min(10, num(c.beds)),
      q: str(c.q, 60),
      pano: !!c.pano,
    };
  }
  const publicSearch = (s) => ({ id: s.id, name: s.name, criteria: s.criteria || {}, createdAt: s.created_at });

  const routes = {
    async "GET /api/listings"({ req, store }) {
      const me = await requireUser(req, store);
      await purgeExpiredSold(store);
      const [rows, mods, hist] = await Promise.all([
        store.find("listings", {}, { order: "created_at DESC" }),
        store.find("moderation"),
        store.find("price_history", {}, { order: "created_at ASC" }),
      ]);
      const moderation = {};
      mods.forEach((m) => {
        const x = {};
        ["hidden", "featured", "verified"].forEach((k) => { if (m[k] != null) x[k] = !!m[k]; });
        if (m.sold != null) x.sold = !!m.sold;
        if (m.sold_at != null) x.soldAt = m.sold_at;
        if (m.sold_price != null) x.soldPrice = Number(m.sold_price);
        if (m.sale_result != null) x.saleResult = m.sale_result;
        if (m.edits && typeof m.edits === "object") x.edits = m.edits;
        if (m.deleted != null) x.deleted = !!m.deleted;
        moderation[m.listing_id] = x;
      });
      const byListing = {};
      hist.forEach((x) => { (byListing[x.listing_id] = byListing[x.listing_id] || []).push(x); });
      const visible = rows.filter((l) => me.role === "admin" || l.owner_id === me.id || !(moderation[l.id] && moderation[l.id].hidden));
      return { listings: visible.map((l) => publicListing(l, byListing[l.id])), moderation };
    },

    async "POST /api/listings"({ req, body, store }) {
      const me = await requireUser(req, store);
      if (!POSTER_ROLES.includes(me.role)) fail(403, "err_forbidden");
      await limit(`listing:${me.id}`, 30, 60 * 60 * 1000);
      const fields = cleanListing(body);
      const images = (Array.isArray(body.images) ? body.images : []).slice(0, MAX_IMAGES).map((x) => cleanImage(x, MAX_IMAGE_CHARS));
      const pano = body.pano ? cleanImage(body.pano, MAX_PANO_CHARS) : null;
      const videoUrl = video.clean(body.video, fail, [me.id]);
      const id = newId("l");
      const t = now();
      const row = await store.insert("listings", {
        id, owner_id: me.id, owner_name: me.name, ...fields,
        images: images.length, has_pano: !!pano, media_v: Date.now().toString(36), video_url: videoUrl,
        sold: false, sold_at: null,
        created_at: t, updated_at: t,
      });
      for (let i = 0; i < images.length; i++) await store.insert("listing_media", { listing_id: id, slot: String(i), ...images[i] });
      if (pano) await store.insert("listing_media", { listing_id: id, slot: "pano", ...pano });
      const hrow = await store.insert("price_history", { id: newId("p"), listing_id: id, price: fields.price, created_at: t });
      await notify(store, me.id, "published", { title: row.title }, id);
      await alertMatches(store, row);
      return { status: 201, data: { listing: publicListing(row, [hrow]) } };
    },

    async "PATCH /api/listings/:id"({ req, body, store, params }) {
      const me = await requireUser(req, store);
      await purgeExpiredSold(store);
      const l = await ownListing(store, me, params.id);
      const hasPrice = "price" in body;
      const hasSold = typeof body.sold === "boolean";
      if (!hasPrice && !hasSold) fail(400, "err_generic");
      const newPrice = hasPrice ? int(body.price, 1, 1e10, "err_required") : l.price;
      if (hasPrice) await changePrice(store, l, newPrice);
      if (hasSold) {
        const t = now();
        const soldAt = body.sold ? (l.sold ? l.sold_at : t) : null;
        const info = saleInfo(body, newPrice, body.sold, l);
        await store.update("listings", { id: l.id }, {
          sold: body.sold, sold_at: soldAt, sold_price: info.sold_price, sale_result: info.sale_result, updated_at: t,
        });
      }
      return { listing: await freshListing(store, l.id) };
    },

    async "PUT /api/listings/:id"({ req, body, store, params }) {
      const me = await requireUser(req, store);
      await purgeExpiredSold(store);
      const l = await ownListing(store, me, params.id);
      await limit(`listing-edit:${me.id}`, 60, 60 * 60 * 1000);
      const fields = cleanListing(body);
      const patch = { ...fields, updated_at: now(), media_v: Date.now().toString(36) };
      delete patch.price;
      if (typeof body.sold === "boolean") {
        patch.sold = body.sold;
        patch.sold_at = body.sold ? (l.sold ? l.sold_at : now()) : null;
        const info = saleInfo(body, fields.price, body.sold, l);
        patch.sold_price = info.sold_price;
        patch.sale_result = info.sale_result;
      }

      if (Array.isArray(body.images)) {
        const old = {};
        (await store.find("listing_media", { listing_id: l.id })).forEach((m) => { old[m.slot] = m; });
        const next = body.images.slice(0, MAX_IMAGES).map((x) => {
          const keep = typeof x === "string" && /^keep:[0-5]$/.test(x) ? old[x.slice(5)] : undefined;
          if (keep !== undefined) return keep ? { mime: keep.mime, data: keep.data } : null;
          return cleanImage(x, MAX_IMAGE_CHARS);
        }).filter(Boolean);
        for (let i = 0; i < MAX_IMAGES; i++) await store.remove("listing_media", { listing_id: l.id, slot: String(i) });
        for (let i = 0; i < next.length; i++) await store.insert("listing_media", { listing_id: l.id, slot: String(i), ...next[i] });
        patch.images = next.length;
      }
      if (body.pano === null) {
        await store.remove("listing_media", { listing_id: l.id, slot: "pano" });
        patch.has_pano = false;
      } else if (body.pano && body.pano !== "keep") {
        await store.upsert("listing_media", { listing_id: l.id, slot: "pano", ...cleanImage(body.pano, MAX_PANO_CHARS) });
        patch.has_pano = true;
      }
      if (body.video !== undefined && body.video !== "keep") {
        const nextVideo = video.clean(body.video, fail, [l.owner_id, me.id]);
        if (nextVideo !== l.video_url) {
          if (l.video_url) await video.remove(l.video_url);
          patch.video_url = nextVideo;
        }
      }
      await store.update("listings", { id: l.id }, patch);
      await changePrice(store, { ...l, ...patch }, fields.price);
      return { listing: await freshListing(store, l.id) };
    },

    async "DELETE /api/listings/:id"({ req, store, params }) {
      const me = await requireUser(req, store);
      const l = await ownListing(store, me, params.id);
      await removeListing(store, l.id);
      return { ok: true };
    },

    // تصفير تاريخ السعر (أدمن فقط): بيمسح كل الأسعار القديمة ويسيب السعر الحالي بس.
    // مفيد لو الإعلان اتحط بسعر غلط الأول وبعدين اتعدّل فظهرت زيادة سعرية مش منطقية.
    async "POST /api/listings/:id/reset-history"({ req, store, params }) {
      const me = await requireUser(req, store);
      if (me.role !== "admin") fail(403, "err_forbidden");
      const l = await store.get("listings", { id: params.id });
      if (!l) fail(404, "err_not_found");
      await store.remove("price_history", { listing_id: l.id });
      await store.insert("price_history", { id: newId("p"), listing_id: l.id, price: l.price, created_at: now() });
      return { listing: await freshListing(store, l.id) };
    },

    async "GET /api/media/:id/:slot"({ store, params }) {
      if (!/^(?:[0-5]|pano)$/.test(params.slot)) fail(404, "err_not_found");
      let m = await store.get("listing_media", { listing_id: params.id, slot: params.slot });
      if (!m) m = await store.get("seed_media", { listing_id: params.id, slot: params.slot });
      if (!m) fail(404, "err_not_found");
      return { raw: Buffer.from(m.data, "base64"), type: m.mime, cache: "public, max-age=31536000, s-maxage=31536000, immutable" };
    },

    // وسائط إعلانات الديمو (أدمن فقط): بتعيد بناء صور/بانوراما الإعلان في seed_media
    // وبتسجّل الناتج في تعديلات الأدمن، فالتغيير بيظهر لكل الزوار.
    async "PUT /api/admin/seed-media/:id"({ req, body, store, params }) {
      const me = await requireUser(req, store);
      if (me.role !== "admin") fail(403, "err_forbidden");
      if (!SEED_RE.test(params.id)) fail(404, "err_not_found");
      await limit(`seed-media:${me.id}`, 40, 60 * 60 * 1000);
      const id = params.id;
      const cur = (await store.get("moderation", { listing_id: id })) || {};
      const edits = { ...(cur.edits || {}) };
      const old = {};
      for (const row of await store.find("seed_media", { listing_id: id })) old[row.slot] = row;
      for (let i = 0; i < MAX_IMAGES; i++) await store.remove("seed_media", { listing_id: id, slot: String(i) });
      await store.remove("seed_media", { listing_id: id, slot: "pano" });
      const mediaV = Date.now().toString(36);
      const items = Array.isArray(body.images) ? body.images.slice(0, MAX_IMAGES) : [];
      const urls = [];
      let slot = 0;
      for (const it of items) {
        if (typeof it === "string" && /^assets\/listings\/[A-Za-z0-9._-]+\.jpg$/.test(it)) { urls.push(it); continue; }
        const kept = it && it.media != null ? old[String(Number(it.media))] : null;
        if (kept) {
          await store.insert("seed_media", { listing_id: id, slot: String(slot), mime: kept.mime, data: kept.data });
          urls.push(`/api/media/${id}/${slot}?v=${mediaV}`); slot++; continue;
        }
        if (it && typeof it.data === "string") {
          const c = cleanImage(it.data, MAX_IMAGE_CHARS);
          await store.insert("seed_media", { listing_id: id, slot: String(slot), ...c });
          urls.push(`/api/media/${id}/${slot}?v=${mediaV}`); slot++; continue;
        }
        fail(400, "err_generic");
      }
      edits.images = urls;
      if (body.pano === null) edits.pano = null;
      else if (typeof body.pano === "string" && body.pano.startsWith("data:")) {
        const c = cleanImage(body.pano, MAX_PANO_CHARS);
        await store.insert("seed_media", { listing_id: id, slot: "pano", ...c });
        edits.pano = `/api/media/${id}/pano?v=${mediaV}`;
      } else if (typeof body.pano === "string" && body.pano.startsWith("assets/")) {
        edits.pano = body.pano;
      } else if (typeof body.pano === "string" && body.pano.startsWith(`/api/media/${id}/pano`)) {
        if (old.pano) {
          await store.insert("seed_media", { listing_id: id, slot: "pano", mime: old.pano.mime, data: old.pano.data });
          edits.pano = `/api/media/${id}/pano?v=${mediaV}`;
        } else edits.pano = null;
      }
      if (body.video === null) edits.video = null;
      else if (typeof body.video === "string" && body.video && body.video !== "keep") edits.video = video.clean(body.video, fail, [me.id]);
      await store.upsert("moderation", {
        listing_id: id,
        hidden: cur.hidden ?? null,
        featured: cur.featured ?? null,
        verified: cur.verified ?? null,
        sold: cur.sold ?? null,
        sold_at: cur.sold_at ?? null,
        sold_price: cur.sold_price ?? null,
        sale_result: cur.sale_result ?? null,
        deleted: cur.deleted ?? null,
        edits,
      });
      return { edits };
    },

    async "PATCH /api/admin/moderation/:id"({ req, body, store, params }) {
      const me = await requireUser(req, store);
      if (me.role !== "admin") fail(403, "err_forbidden");
      await purgeExpiredSold(store);
      const found = await listingExists(store, params.id);
      if (!found) fail(404, "err_not_found");
      const cur = (await store.get("moderation", { listing_id: params.id })) || {};
      const patch = {};
      ["hidden", "featured", "verified"].forEach((k) => { if (typeof body[k] === "boolean") patch[k] = body[k]; });
      const hasSold = typeof body.sold === "boolean";
      const hasEdits = body.edits !== undefined;
      const hasDeleted = typeof body.deleted === "boolean";
      if (hasEdits && !found.seed) fail(400, "err_generic");
      if (hasDeleted && !found.seed) fail(400, "err_generic");
      if (!Object.keys(patch).length && !hasSold && !hasEdits && !hasDeleted) fail(400, "err_generic");
      const nowT = now();
      let modSold = cur.sold ?? null;
      let modSoldAt = cur.sold_at ?? null;
      let modSoldPrice = cur.sold_price ?? null;
      let modSaleResult = cur.sale_result ?? null;
      if (hasSold) {
        if (found.seed) {
          modSold = body.sold;
          modSoldAt = body.sold ? (cur.sold ? (cur.sold_at || nowT) : nowT) : null;
          const info = saleInfo(body, null, body.sold, null);
          modSoldPrice = info.sold_price;
          modSaleResult = info.sale_result;
        } else {
          const l = found.listing;
          const soldAt = body.sold ? (l.sold ? (l.sold_at || nowT) : nowT) : null;
          const info = saleInfo(body, l.price, body.sold, l);
          await store.update("listings", { id: l.id }, {
            sold: body.sold, sold_at: soldAt, sold_price: info.sold_price, sale_result: info.sale_result, updated_at: nowT,
          });
        }
      }
      if (!found.seed) {
        // حالة البيع/البيع للإعلانات الحقيقية متخزنة في جدول listings نفسه، مش في moderation
        modSold = null; modSoldAt = null; modSoldPrice = null; modSaleResult = null;
      }
      let modEdits = cur.edits ?? null;
      if (hasEdits) {
        const clean = cleanSeedEdits(body.edits);
        modEdits = body.edits === null ? null : { ...(modEdits || {}), ...(clean || {}) };
        if (modEdits && !Object.keys(modEdits).length) modEdits = null;
      }
      await store.upsert("moderation", {
        listing_id: params.id,
        hidden: "hidden" in patch ? patch.hidden : cur.hidden ?? null,
        featured: "featured" in patch ? patch.featured : cur.featured ?? null,
        verified: "verified" in patch ? patch.verified : cur.verified ?? null,
        sold: modSold,
        sold_at: modSoldAt,
        sold_price: modSoldPrice,
        sale_result: modSaleResult,
        edits: modEdits,
        deleted: hasDeleted ? body.deleted : cur.deleted ?? null,
      });
      if (!found.seed) {
        const l = found.listing;
        const kinds = [];
        if (patch.verified === true && !cur.verified) kinds.push("verified");
        if (patch.featured === true && !cur.featured) kinds.push("featured");
        if ("hidden" in patch && patch.hidden !== !!cur.hidden) kinds.push(patch.hidden ? "hidden" : "shown");
        for (const k of kinds) await notify(store, l.owner_id, k, { title: l.title }, l.id);
      }
      return { ok: true };
    },

    async "GET /api/favorites"({ req, store }) {
      const me = await requireUser(req, store);
      const rows = await store.find("favorites", { user_id: me.id }, { order: "created_at ASC" });
      return { ids: rows.map((r) => r.listing_id) };
    },
    async "POST /api/favorites/:id"({ req, store, params }) {
      const me = await requireUser(req, store);
      await limit(`fav:${me.id}`, 120, 60 * 1000);
      const found = await listingExists(store, params.id);
      if (!found) fail(404, "err_not_found");
      const had = await store.get("favorites", { user_id: me.id, listing_id: params.id });
      if (!had) {
        await store.upsert("favorites", { user_id: me.id, listing_id: params.id, created_at: now() });
        if (!found.seed && found.listing.owner_id !== me.id && (await store.hit(`favn:${me.id}:${params.id}`, 864e5)) === 1) {
          await notify(store, found.listing.owner_id, "fav", { title: found.listing.title }, params.id);
        }
      }
      return { ok: true };
    },
    async "DELETE /api/favorites/:id"({ req, store, params }) {
      const me = await requireUser(req, store);
      await store.remove("favorites", { user_id: me.id, listing_id: params.id });
      return { ok: true };
    },

    async "GET /api/notifications"({ req, store }) {
      const me = await requireUser(req, store);
      const [list, unread, chats] = await Promise.all([
        store.find("notifications", { user_id: me.id }, { order: "created_at DESC", limit: 50 }),
        store.find("notifications", { user_id: me.id, is_read: false }),
        myChats(store, me),
      ]);
      return {
        notifications: list.map(publicNotif),
        unread: unread.length,
        chatsUnread: chats.map((c) => publicChat(c, me)).filter((c) => c.unread).length,
      };
    },
    async "POST /api/notifications/read"({ req, body, store }) {
      const me = await requireUser(req, store);
      if (body.id) await store.update("notifications", { id: String(body.id), user_id: me.id }, { is_read: true });
      else await store.update("notifications", { user_id: me.id, is_read: false }, { is_read: true });
      return { ok: true };
    },

    async "GET /api/chats"({ req, store }) {
      const me = await requireUser(req, store);
      const list = (await myChats(store, me)).map((c) => publicChat(c, me))
        .sort((a, b) => String(b.lastAt).localeCompare(String(a.lastAt)));
      return { chats: list };
    },
    async "POST /api/chats"({ req, body, store }) {
      const me = await requireUser(req, store);
      await limit(`chatnew:${me.id}`, 30, 60 * 60 * 1000);
      const id = String(body.listingId || "");
      if (SEED_RE.test(id)) fail(400, "err_chat_demo");
      const l = await store.get("listings", { id });
      if (!l) fail(404, "err_not_found");
      if (l.owner_id === me.id) fail(400, "err_chat_self");
      let c = await store.get("conversations", { listing_id: l.id, buyer_id: me.id });
      if (!c) {
        const seller = await store.getUserById(l.owner_id);
        if (!seller) fail(404, "err_not_found");
        c = await store.insert("conversations", {
          id: newId("c"), listing_id: l.id, listing_title: l.title,
          buyer_id: me.id, seller_id: seller.id, buyer_name: me.name, seller_name: seller.name,
          last_body: null, last_sender: null, last_at: null, buyer_read_at: now(), seller_read_at: null, created_at: now(),
        });
      }
      return { chat: publicChat(c, me) };
    },
    async "GET /api/chats/:id/messages"({ req, store, params, query }) {
      const me = await requireUser(req, store);
      const c = await chatFor(store, me, params.id);
      const after = query.get("after");
      let msgs = await store.find("messages", { conversation_id: c.id }, { order: "created_at ASC" });
      if (after) msgs = msgs.filter((m) => m.created_at > after);
      msgs = msgs.slice(-200);
      let fresh = c;
      if (publicChat(c, me).unread) {
        const readKey = c.buyer_id === me.id ? "buyer_read_at" : "seller_read_at";
        fresh = (await store.update("conversations", { id: c.id }, { [readKey]: now() }))[0] || c;
      }
      return { chat: publicChat(fresh, me), messages: msgs.map((m) => publicMsg(m, me)) };
    },
    async "POST /api/chats/:id/messages"({ req, body, store, params }) {
      const me = await requireUser(req, store);
      await limit(`msg:${me.id}`, 40, 60 * 1000);
      const c = await chatFor(store, me, params.id);
      const text = str(body.body, 2000);
      if (!text) fail(400, "err_msg_empty");
      const t = now();
      const m = await store.insert("messages", { id: newId("m"), conversation_id: c.id, sender_id: me.id, body: text, created_at: t });
      const readKey = c.buyer_id === me.id ? "buyer_read_at" : "seller_read_at";
      await store.update("conversations", { id: c.id }, { last_body: text.slice(0, 200), last_sender: me.id, last_at: t, [readKey]: t });
      return { status: 201, data: { message: publicMsg(m, me) } };
    },

    async "GET /api/dashboard"({ req, store }) {
      const me = await requireUser(req, store);
      await purgeExpiredSold(store);
      const [mine, sellerChats] = await Promise.all([
        store.find("listings", { owner_id: me.id }),
        store.find("conversations", { seller_id: me.id }),
      ]);
      const stats = {};
      for (const l of mine) {
        const favs = await store.find("favorites", { listing_id: l.id });
        stats[l.id] = { favorites: favs.length, chats: 0, unread: 0 };
      }
      sellerChats.forEach((c) => {
        const s = stats[c.listing_id];
        if (!s) return;
        s.chats += 1;
        if (publicChat(c, me).unread) s.unread += 1;
      });
      return { listings: stats };
    },

    async "GET /api/uploads/config"({ req, store }) {
      await requireUser(req, store);
      return { video: video.mode(), maxMB: video.MAX_MB, types: Object.keys(video.TYPES) };
    },
    async "POST /api/uploads/blob"({ req, body, store }) {
      const me = await requireUser(req, store);
      if (!POSTER_ROLES.includes(me.role)) fail(403, "err_forbidden");
      if (video.mode() !== "blob") fail(503, "err_video_unavailable");
      await limit(`blob:${me.id}`, 30, 60 * 60 * 1000);
      try { return await video.blobToken(req, body, me.id); } catch (e) { return fail(400, "err_video"); }
    },
    async "POST /api/uploads/video"({ req, store }) {
      const me = await requireUser(req, store);
      if (!POSTER_ROLES.includes(me.role)) fail(403, "err_forbidden");
      if (video.mode() !== "local") fail(503, "err_video_unavailable");
      await limit(`video:${me.id}`, 30, 60 * 60 * 1000);
      return { status: 201, data: await video.saveLocal(req, fail, me.id) };
    },
    async "GET /api/video/:file"({ req, res, params }) {
      if (!video.serveLocal(req, res, params.file)) fail(404, "err_not_found");
      return { handled: true };
    },

    async "GET /api/searches"({ req, store }) {
      const me = await requireUser(req, store);
      const rows = await store.find("saved_searches", { user_id: me.id }, { order: "created_at DESC" });
      return { searches: rows.map(publicSearch) };
    },
    async "POST /api/searches"({ req, body, store }) {
      const me = await requireUser(req, store);
      const existing = await store.find("saved_searches", { user_id: me.id });
      if (existing.length >= MAX_SEARCHES) fail(400, "err_search_max");
      const criteria = cleanCriteria(body.criteria);
      const name = str(body.name, 60) || "—";
      const row = await store.insert("saved_searches", { id: newId("q"), user_id: me.id, name, criteria, created_at: now() });
      return { status: 201, data: { search: publicSearch(row) } };
    },
    async "DELETE /api/searches/:id"({ req, store, params }) {
      const me = await requireUser(req, store);
      await store.remove("saved_searches", { id: params.id, user_id: me.id });
      return { ok: true };
    },
  };

  const hooks = {
    async onRegister(store, user) {
      await notify(store, user.id, "welcome");
      await notify(store, user.id, "prefs_tip");
    },
    async onPassword(store, user) { await notify(store, user.id, "password"); },
    async onRole(store, userId, role) { await notify(store, userId, "role", { role }); },
    async onPrefs(store, userId) { await store.remove("notifications", { user_id: userId, kind: "prefs_tip" }); },
    async onName(store, userId, name) {
      await store.update("listings", { owner_id: userId }, { owner_name: name });
      await store.update("conversations", { buyer_id: userId }, { buyer_name: name });
      await store.update("conversations", { seller_id: userId }, { seller_name: name });
    },
    async purgeUser(store, userId) {
      const mine = await store.find("listings", { owner_id: userId });
      for (const l of mine) await removeListing(store, l.id);
      const chats = [
        ...(await store.find("conversations", { buyer_id: userId })),
        ...(await store.find("conversations", { seller_id: userId })),
      ];
      for (const c of chats) {
        await store.remove("messages", { conversation_id: c.id });
        await store.remove("conversations", { id: c.id });
      }
      await Promise.all([
        store.remove("favorites", { user_id: userId }),
        store.remove("notifications", { user_id: userId }),
        store.remove("saved_searches", { user_id: userId }),
      ]);
    },
  };

  return { routes, hooks };
};

module.exports.matchesSearch = matchesSearch;
module.exports.matchScore = matchScore;
