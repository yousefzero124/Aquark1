const LI = (name) => `<i class="ic icon-${name}" aria-hidden="true"></i>`;
const FA = (cls) => `<i class="ic ${cls}" aria-hidden="true"></i>`;
const ICONS = {
  house: LI("house"),
  building: LI("building-2"),
  apartment: LI("building-2"),
  villa: LI("house"),
  duplex: LI("layers-2"),
  chalet: LI("tree-palm"),
  office: LI("briefcase-business"),
  land: LI("land-plot"),
  pin: LI("map-pin"),
  bed: LI("bed-double"),
  bath: LI("bath"),
  area: LI("scan"),
  heart: LI("heart"),
  globe: LI("globe"),
  menu: LI("menu"),
  close: LI("x"),
  search: LI("search"),
  filter: LI("sliders-horizontal"),
  phone: LI("phone"),
  chat: FA("fa-brands fa-whatsapp"),
  user: LI("user"),
  tag: LI("tag"),
  key: LI("key-round"),
  chart: LI("trending-up"),
  shield: LI("shield-check"),
  bolt: LI("zap"),
  star: LI("star"),
  upload: LI("cloud-upload"),
  plus: LI("plus"),
  logout: LI("log-out"),
  list: LI("layout-grid"),
  lock: LI("lock"),
  eye: LI("eye"),
  eyeOff: LI("eye-off"),
  gear: LI("settings"),
  sliders: LI("sliders-horizontal"),
  admin: LI("user-cog"),
  check: LI("check"),
  wallet: LI("wallet"),
  map: LI("map"),
  pen: LI("pen-line"),
  eraser: LI("eraser"),
  crosshairs: LI("locate-fixed"),
  external: LI("external-link"),
  envelope: LI("mail"),
  bell: LI("bell"),
  bellRing: LI("bell-ring"),
  bellOff: LI("bell-off"),
  verified: LI("badge-check"),
  priceDown: LI("trending-down"),
  message: LI("message-circle"),
  send: LI("send-horizontal"),
  pano: LI("rotate-3d"),
  video: LI("clapperboard"),
  compare: LI("scale"),
  trophy: LI("trophy"),
  share: LI("link"),
  calc: LI("calculator"),
  ai: LI("sparkles"),
  play: LI("play"),
  bellPlus: LI("bell-plus"),
  history: LI("chart-line"),
  back: LI("arrow-right"),
  edit: LI("pencil"),
  trash: LI("trash-2"),
  circle: LI("circle"),
  success: LI("circle-check"),
  error: LI("circle-alert"),
  info: LI("info"),
  hospital: LI("hospital"),
  pharmacy: LI("pill"),
  school: LI("school"),
  university: LI("graduation-cap"),
  restaurant: LI("utensils"),
  hotel: LI("hotel"),
  park: LI("trees"),
  market: LI("shopping-basket"),
  worship: LI("church"),
  public: LI("landmark"),
  clock: LI("clock"),
  coins: LI("coins"),
  whatsapp: FA("fa-brands fa-whatsapp"),
  facebook: FA("fa-brands fa-facebook-f"),
  instagram: FA("fa-brands fa-instagram"),
  xTwitter: FA("fa-brands fa-x-twitter"),
  tiktok: FA("fa-brands fa-tiktok"),
  youtube: FA("fa-brands fa-youtube"),
  google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>',
};
function waveIcon() { return `<span class="wave-ico" aria-hidden="true">${LI("hand")}</span>`; }

function icon(name, style = "") {
  return style ? ICONS[name].replace("<i ", `<i style="${style}" `) : ICONS[name];
}
const TYPE_ICON = { apartment: "apartment", villa: "villa", duplex: "duplex", chalet: "chalet", office: "office", land: "land" };

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function fmtNum(n) { return Number(n || 0).toLocaleString("en-US"); }
function fmtPrice(n) { return `${fmtNum(n)} ${t("currency")}`; }
function cityName(key) { return USER_AREAS[key] ? loc(USER_AREAS[key]) : key || "—"; }
function typeName(key) { return TYPES[key] ? loc(TYPES[key]) : key; }
function roleName(role) { return t(`role_${role}`); }
function uid(prefix = "id") { return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`; }
function safeNext(next) {
  if (!next || typeof next !== "string" || /[\\\s\u0000-\u001f]/.test(next) || /%(?:5c|09|0a|0d|00)/i.test(next)) return "/";
  try {
    const u = new URL(next, location.href);
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return "/";
    return u.pathname + u.search + u.hash;
  } catch (e) { return "/"; }
}
const COMMON_PASSWORDS = ["password", "password1", "password123", "12345678", "123456789", "1234567890", "qwerty123", "abc12345", "abcd1234", "1q2w3e4r", "iloveyou", "admin123", "passw0rd", "a1234567", "aa123456"];
function passwordProblem(p) {
  if (typeof p !== "string" || p.length < 8 || p.length > 200) return "err_pass_len";
  if (!/[a-z؀-ۿ]/i.test(p) || !/\d/.test(p)) return "err_pass_weak";
  if (COMMON_PASSWORDS.includes(p.toLowerCase())) return "err_pass_common";
  return null;
}
function imgFail(el) {
  const div = document.createElement("div");
  div.className = "img-fallback";
  div.innerHTML = ICONS.house;
  el.replaceWith(div);
}

const Store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  remove(key) { try { localStorage.removeItem(key); } catch (e) {  } },
};

const Api = {
  async call(method, path, body) {
    const opts = { method, credentials: "same-origin", headers: {} };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    let res;
    try { res = await fetch(path, opts); } catch (e) { throw new Error("err_network"); }
    let data = {};
    try { data = await res.json(); } catch (e) {  }
    if (!res.ok) {
      if (res.status === 401 && data.error === "err_session") Auth.forget();
      throw new Error(data.error || (res.status === 404 ? "err_no_server" : "err_server"));
    }
    return data;
  },
};

const Auth = {
  ROLES: ["buyer", "investor", "broker", "admin"],
  current() { return Store.get("aqarak_me", null); },
  users() {
    const me = this.current();
    const list = me && me.role === "admin" ? Store.get("aqarak_users_cache", []) : [];
    if (me && !list.some((u) => u.id === me.id)) list.push(me);
    return list;
  },
  remember(user) {
    try { Store.set("aqarak_me", user); } catch (e) {  }
    return user;
  },
  forget() {
    ["aqarak_me", "aqarak_users_cache", "aqarak_favs_cache", "aqarak_notifs_cache", "aqarak_listings_cache", "aqarak_moderation_cache", "aqarak_compare"]
      .forEach((k) => Store.remove(k));
  },
  async refresh() {
    try {
      const { user } = await Api.call("GET", "/api/auth/me");
      if (user) this.remember(user); else this.forget();
      return user;
    } catch (e) {
      return this.current();
    }
  },
  async register(payload) {
    const { user } = await Api.call("POST", "/api/auth/register", payload);
    return this.remember(user);
  },
  async login(email, password) {
    const { user } = await Api.call("POST", "/api/auth/login", { email, password });
    return this.remember(user);
  },
  async google(credential) {
    const data = await Api.call("POST", "/api/auth/google", { credential });
    if (data.user) this.remember(data.user);
    return data;
  },
  async logout() {
    try { await Api.call("POST", "/api/auth/logout", {}); } catch (e) {  }
    this.forget();
  },
  forgot(email) { return Api.call("POST", "/api/auth/forgot", { email }); },
  reset(email, code, password) { return Api.call("POST", "/api/auth/reset", { email, code, password }); },
  async updateMe(patch) {
    const { user } = await Api.call("PATCH", "/api/me", patch);
    this.remember(user);
    if (patch.prefs) Notifs.sync();
    return user;
  },
  async changePassword(current, password) {
    const { user } = await Api.call("POST", "/api/me/password", { current, password });
    Notifs.sync();
    return this.remember(user);
  },
  async deleteMe() {
    await Api.call("DELETE", "/api/me", {});
    this.forget();
  },
  async loadUsers() {
    const { users } = await Api.call("GET", "/api/admin/users");
    try { Store.set("aqarak_users_cache", users); } catch (e) {  }
    return users;
  },
  async setRole(id, role) {
    const { user } = await Api.call("PATCH", `/api/admin/users/${encodeURIComponent(id)}`, { role });
    return user;
  },
  async removeUser(id) {
    await Api.call("DELETE", `/api/admin/users/${encodeURIComponent(id)}`, {});
    Listings.sync();
  },
};
try {
  ["aqarak_users", "aqarak_session", "aqarak_listings", "aqarak_moderation"].forEach((k) => localStorage.removeItem(k));
  Object.keys(localStorage).filter((k) => /^aqarak_notifs_u_/.test(k)).forEach((k) => localStorage.removeItem(k));
} catch (e) {  }

const MOBILE_RE = /^(?:\+?20)?0?1[0125]\d{8}$/;
function normalizeMobile(v) { return String(v || "").replace(/[\s-]/g, ""); }

function compressImage(file, maxW = 1000, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, maxW / image.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function matchScore(l, prefs) {
  if (!prefs) return 0;
  let score = 0;
  let max = 0;
  if (prefs.purpose && prefs.purpose !== "both") {
    if ((prefs.purpose === "buy" ? "sale" : "rent") !== l.purpose) return 0;
    score += 2; max += 2;
  }
  if (prefs.types && prefs.types.length) { max += 3; if (prefs.types.includes(l.type)) score += 3; }
  if (prefs.cities && prefs.cities.length) { max += 3; if (prefs.cities.includes(l.city)) score += 3; }
  const budgetApplies = prefs.purpose !== "both" || l.purpose === "sale";
  if (budgetApplies && (prefs.budgetMin || prefs.budgetMax)) {
    max += 2;
    if (l.price >= (prefs.budgetMin || 0) && l.price <= (prefs.budgetMax || Infinity)) score += 2;
  }
  if (prefs.beds) { max += 1; if ((l.beds || 0) >= prefs.beds) score += 1; }
  return max ? score / max : 0;
}
function hasPrefs(user) { return !!(user && user.prefs); }
const POSTER_ROLES = ["broker", "investor", "admin"];
function canPost(user) { return !!(user && POSTER_ROLES.includes(user.role)); }
function canEditListing(l, user = Auth.current()) {
  return !!(user && l && (user.role === "admin" || (!Listings.isSeed(l.id) && l.ownerId === user.id)));
}

function canInvest(user = Auth.current()) { return !!(user && user.role === "investor"); }
const Invest = {
  DEFAULTS: { costsPct: 3, vacancyMonths: 1, expensesPct: 10, years: 5, growthPct: 10 },
  FALLBACK_YIELD: 7,
  estimateRent(l) {
    const round = (v) => Math.max(0, Math.round(v / 100) * 100);
    if (!l || !l.price) return { rent: 0, source: "none" };
    if (l.yield) return { rent: round((l.price * l.yield) / 100 / 12), source: "listing" };
    if (l.size) {
      const rents = Listings.all().filter((x) => x.purpose === "rent" && x.type === l.type && x.size > 0 && x.price > 0);
      const near = rents.filter((x) => x.city === l.city);
      const pool = near.length >= 3 ? near : rents;
      if (pool.length >= 3) {
        const perM = pool.map((x) => x.price / x.size).sort((a, b) => a - b);
        const mid = perM.length >> 1;
        const median = perM.length % 2 ? perM[mid] : (perM[mid - 1] + perM[mid]) / 2;
        return { rent: round(median * l.size), source: near.length >= 3 ? "area" : "type" };
      }
    }
    return { rent: round((l.price * this.FALLBACK_YIELD) / 100 / 12), source: "default" };
  },
  inputsFor(l) {
    const { rent, source } = this.estimateRent(l);
    return { price: l ? l.price || 0 : 0, rent, rentSource: source, ...this.DEFAULTS };
  },
  calc(inp) {
    const n = (v, min = 0, max = Infinity) => Math.min(max, Math.max(min, Number(v) || 0));
    const price = n(inp.price);
    const costsPct = n(inp.costsPct, 0, 100);
    const rent = n(inp.rent);
    const vacancy = n(inp.vacancyMonths, 0, 12);
    const expensesPct = n(inp.expensesPct, 0, 100);
    const years = n(inp.years, 1, 50);
    const growthPct = n(inp.growthPct, -50, 100);

    const costs = price * costsPct / 100;
    const cost = price + costs;
    const annualRent = rent * 12;
    const collected = rent * (12 - vacancy);
    const expenses = annualRent * expensesPct / 100;
    const annualNet = collected - expenses;
    const saleValue = price * Math.pow(1 + growthPct / 100, years);
    const capitalGain = saleValue - cost;
    const rentTotal = annualNet * years;
    const profit = rentTotal + capitalGain;
    const pct = (a, b) => (b > 0 ? (a / b) * 100 : null);
    const roi = pct(profit, cost);
    return {
      price, costs, cost, rent, annualRent, collected, expenses, annualNet,
      years, saleValue, capitalGain, rentTotal, profit,
      gross: pct(annualRent, price),
      net: pct(annualNet, price),
      payback: cost > 0 && annualNet > 0 ? cost / annualNet : null,
      roi,
      roiYear: roi != null && roi > -100 ? (Math.pow(1 + roi / 100, 1 / years) - 1) * 100 : null,
    };
  },
  quick(l) {
    if (!l || l.purpose !== "sale" || !l.price) return null;
    const inp = this.inputsFor(l);
    return { ...this.calc(inp), rentSource: inp.rentSource };
  },
  grade(net) {
    if (net == null) return null;
    if (net >= 7) return "great";
    if (net >= 5) return "good";
    if (net >= 3) return "fair";
    return "weak";
  },
  fmtPct(v) { return v == null ? "—" : `${(Math.round(v * 10) / 10).toLocaleString("en-US")}%`; },
  fmtYears(v) { return v == null ? "—" : t("inv_years_n", { n: (Math.round(v * 10) / 10).toLocaleString("en-US") }); },
};

const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail }));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const saveCache = (key, value) => { try { Store.set(key, value); } catch (e) {  } };

// الإعلان اللي يتحدد "تم البيع" بيتحذف تلقائياً بعد 7 أيام من تاريخ البيع
const SOLD_TTL_DAYS = 7;
const SOLD_TTL_MS = SOLD_TTL_DAYS * 864e5;
function saleExpired(l, now = Date.now()) {
  if (!l || !l.sold || !l.soldAt) return false;
  const ms = new Date(l.soldAt).getTime();
  return Number.isFinite(ms) && ms + SOLD_TTL_MS <= now;
}

const Moderation = {
  map: Store.get("aqarak_moderation_cache", {}),
  // تنظيف الكاش المحلي من أي مدخلات فاضية (ختم البيع المنتهي بيفضل عشان الإعلان يفضل محذوف)
  _clean() {
    let changed = false;
    Object.keys(this.map).forEach((id) => {
      const m = this.map[id];
      if (!m || typeof m !== "object" || !Object.keys(m).length) { delete this.map[id]; changed = true; }
    });
    if (changed) saveCache("aqarak_moderation_cache", this.map);
  },
  _flag(id, key, fallback) {
    const m = this.map[id];
    return m && key in m ? !!m[key] : !!fallback;
  },
  isHidden(id) { return this._flag(id, "hidden", false); },
  isDeleted(id) { return this._flag(id, "deleted", false); },
  isVerified(l) { return this._flag(l.id, "verified", l.verified); },
  isFeatured(l) { return this._flag(l.id, "featured", l.featured); },
  async set(id, patch) {
    await Api.call("PATCH", `/api/admin/moderation/${encodeURIComponent(id)}`, patch);
    const next = { ...patch };
    if ("sold" in next) {
      next.sold = !!next.sold;
      next.soldAt = next.sold ? new Date().toISOString() : null;
      if (!next.sold) { next.soldPrice = null; next.saleResult = null; }
    }
    this.map[id] = { ...(this.map[id] || {}), ...next };
    saveCache("aqarak_moderation_cache", this.map);
    emit("listings:changed");
  },
  setHidden(id, on) { return this.set(id, { hidden: !!on }); },
  setDeleted(id, on) { return this.set(id, { deleted: !!on }); },
  setFeatured(id, on) { return this.set(id, { featured: !!on }); },
  setVerified(id, on) { return this.set(id, { verified: !!on }); },
  setEdits(id, edits) {
    const cur = (this.map[id] && this.map[id].edits) || {};
    const next = edits === null ? null : { ...cur, ...edits };
    return this.set(id, { edits: next });
  },
  setSold(id, on, sale) {
    const patch = { sold: !!on };
    if (on && sale) {
      if (sale.saleResult) patch.saleResult = sale.saleResult;
      if (sale.soldPrice != null) patch.soldPrice = sale.soldPrice;
    }
    return this.set(id, patch);
  },
};
Moderation._clean();

const Listings = {
  server: Store.get("aqarak_listings_cache", []),
  user() { return this.server; },
  _merged(l) {
    const m = Moderation.map[l.id];
    if (!m) return l;
    const e = m.edits && typeof m.edits === "object" ? m.edits : null;
    const hasSold = "sold" in m;
    if (!e && !hasSold) return l;
    const out = { ...l };
    if (e) {
      // تعديلات الأدمن على إعلان ديمو: بتتدمج مع البيانات الأصلية في data.js
      const text = (base, ar, en) => {
        const b = base && typeof base === "object" ? base : { ar: base || "", en: base || "" };
        return { ar: ar || b.ar || "", en: en || b.en || "" };
      };
      if (e.title_ar || e.title_en) out.title = text(l.title, e.title_ar, e.title_en);
      if (e.address_ar || e.address_en) out.address = text(l.address, e.address_ar, e.address_en);
      if (e.desc_ar || e.desc_en) out.desc = text(l.desc, e.desc_ar, e.desc_en);
      ["price", "size", "beds", "baths"].forEach((k) => { if (e[k] != null) out[k] = Number(e[k]); });
      if (e.phone) out.phone = e.phone;
      if (e.type) out.type = e.type;
      if (e.city) out.city = e.city;
      if (e.purpose) out.purpose = e.purpose;
      if (e.lat != null && e.lng != null) { out.lat = Number(e.lat); out.lng = Number(e.lng); }
      if (Array.isArray(e.images)) out.images = e.images;
      if ("pano" in e) out.pano = e.pano || null;
      if ("video" in e) out.video = e.video || null;
      out.edited = true;
    }
    if (hasSold) {
      const sold = !!m.sold;
      out.sold = sold;
      out.soldAt = sold ? (m.soldAt || l.soldAt || null) : null;
      out.soldPrice = sold ? (m.soldPrice != null ? Number(m.soldPrice) : null) : null;
      out.saleResult = sold ? (m.saleResult || null) : null;
    }
    return out;
  },
  everything() {
    const now = Date.now();
    return [...this.server, ...SEED_LISTINGS]
      .map((l) => this._merged(l))
      .filter((l) => !saleExpired(l, now));
  },
  all() { return this.everything().filter((l) => !Moderation.isHidden(l.id) && !Moderation.isDeleted(l.id)); },
  get(id) { return this.everything().find((l) => l.id === id) || null; },
  isSeed(id) { return SEED_LISTINGS.some((l) => l.id === id); },
  byOwner(ownerId) { return this.everything().filter((l) => l.ownerId === ownerId); },
  _store() {
    saveCache("aqarak_listings_cache", this.server);
    emit("listings:changed");
  },
  async sync() {
    try {
      const data = await Api.call("GET", "/api/listings");
      const changed = !same(data.listings, this.server) || !same(data.moderation, Moderation.map);
      this.server = data.listings;
      Moderation.map = data.moderation || {};
      Moderation._clean();
      saveCache("aqarak_moderation_cache", Moderation.map);
      if (changed) this._store();
    } catch (e) {  }
  },
  async add(payload) {
    const { listing } = await Api.call("POST", "/api/listings", payload);
    this.server = [listing, ...this.server];
    this._store();
    Notifs.sync();
    return listing;
  },
  async update(id, payload) {
    const { listing } = await Api.call("PUT", `/api/listings/${encodeURIComponent(id)}`, payload);
    this.server = this.server.map((l) => (l.id === id ? listing : l));
    this._store();
    return listing;
  },
  async resetHistory(id) {
    const { listing } = await Api.call("POST", `/api/listings/${encodeURIComponent(id)}/reset-history`, {});
    this.server = this.server.map((l) => (l.id === id ? listing : l));
    this._store();
    return listing;
  },
  async setPrice(id, price) {
    const { listing } = await Api.call("PATCH", `/api/listings/${encodeURIComponent(id)}`, { price });
    this.server = this.server.map((l) => (l.id === id ? listing : l));
    this._store();
    return listing;
  },
  async setSold(id, sold, sale) {
    const l = this.get(id);
    const on = !!sold;
    const payload = { sold: on };
    if (on) {
      const result = sale && ["same", "higher", "lower"].includes(sale.saleResult) ? sale.saleResult : "same";
      const price = sale && sale.soldPrice != null ? Number(sale.soldPrice) : (l && result === "same" ? Number(l.price) : null);
      payload.saleResult = result;
      if (price != null && Number.isFinite(price) && price > 0) payload.soldPrice = Math.round(price);
    }
    if (this.isSeed(id)) {
      await Moderation.setSold(id, on, on ? payload : null);
      return this.get(id);
    }
    const { listing } = await Api.call("PATCH", `/api/listings/${encodeURIComponent(id)}`, payload);
    this.server = this.server.map((x) => (x.id === id ? listing : x));
    this._store();
    return listing;
  },
  async remove(id) {
    await Api.call("DELETE", `/api/listings/${encodeURIComponent(id)}`, {});
    this.server = this.server.filter((l) => l.id !== id);
    this._store();
  },
};

const ListingInsights = {
  DAY: 864e5,
  STAGNANT_DAYS: 60,
  start(l) {
    const t = new Date(l && l.createdAt).getTime();
    return Number.isFinite(t) ? t : Date.now();
  },
  end(l, now = Date.now()) {
    if (l && l.sold && l.soldAt) {
      const t = new Date(l.soldAt).getTime();
      if (Number.isFinite(t)) return t;
    }
    return now;
  },
  daysListed(l, now = Date.now()) {
    return Math.max(0, Math.floor((this.end(l, now) - this.start(l)) / this.DAY));
  },
  isStagnant(l, now = Date.now()) {
    return !!l && !l.sold && this.daysListed(l, now) >= this.STAGNANT_DAYS;
  },
  history(l) {
    return (l && l.priceHistory || []).filter((p) => p && p.price > 0 && p.at)
      .slice().sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime());
  },
  pctChange(l) {
    const pts = this.history(l);
    if (pts.length < 2 || !pts[0].price) return 0;
    return ((pts[pts.length - 1].price - pts[0].price) / pts[0].price) * 100;
  },
  statusKey(l) {
    return l && l.sold ? (l.purpose === "rent" ? "rented" : "sold") : "unsold";
  },
  saleExpiresAt(l) {
    const ms = l && l.sold && l.soldAt ? new Date(l.soldAt).getTime() : NaN;
    return Number.isFinite(ms) ? ms + SOLD_TTL_MS : null;
  },
  saleDaysLeft(l, now = Date.now()) {
    const at = this.saleExpiresAt(l);
    return at == null ? null : Math.max(0, Math.ceil((at - now) / this.DAY));
  },
  saleExpiryText(l, now = Date.now()) {
    const left = this.saleDaysLeft(l, now);
    if (left == null) return "";
    if (left <= 0) return t("sold_deletes_today");
    if (left === 1) return t("sold_deletes_tomorrow");
    return t("sold_deletes_in", { n: fmtNum(left) });
  },
  saleDiffPct(l) {
    const base = Number(l && l.price) || 0;
    const got = l && l.soldPrice != null ? Number(l.soldPrice) : null;
    return base && got != null ? Math.round(((got - base) / base) * 1000) / 10 : null;
  },
  saleResultChip(l) {
    const res = l && l.saleResult;
    if (!res) return "";
    const key = res === "higher" ? "sale_higher" : res === "lower" ? "sale_lower" : "sale_same";
    const ic = res === "higher" ? ICONS.chart : res === "lower" ? ICONS.priceDown : ICONS.check;
    const diff = this.saleDiffPct(l);
    const pct = diff == null ? "" : ` <bdi dir="ltr">${diff > 0 ? "+" : ""}${diff}%</bdi>`;
    return `<span class="status-chip sale-${res}">${ic}${esc(t(key))}${pct}</span>`;
  },
  statusChips(l) {
    const days = this.daysListed(l);
    const chips = [`<span class="status-chip ${l.sold ? "sold" : "available"}">${esc(t(this.statusKey(l)))}</span>`];
    if (l.sold) {
      chips.push(`<span class="status-chip age">${esc(t("sold_after_n", { n: fmtNum(days) }))}</span>`);
      if (l.soldPrice != null) {
        const got = `${fmtPrice(l.soldPrice)}${l.purpose === "rent" ? ` ${t("per_month")}` : ""}`;
        chips.push(`<span class="status-chip sale-price">${ICONS.tag}${esc(t(l.purpose === "rent" ? "rented_for_price" : "sold_for_price", { price: got }))}</span>`);
      }
      if (l.saleResult) chips.push(this.saleResultChip(l));
      const expiry = this.saleExpiryText(l);
      if (expiry) chips.push(`<span class="status-chip expiry">${ICONS.clock}${esc(expiry)}</span>`);
    } else if (this.isStagnant(l)) chips.push(`<span class="status-chip stagnant">${esc(t("stagnant_chip", { n: fmtNum(days) }))}</span>`);
    else chips.push(`<span class="status-chip age">${esc(t("listed_for_n", { n: fmtNum(days) }))}</span>`);
    return chips.join("");
  },
};

// نافذة سؤال سعر البيع/التأجير النهائي لما يتحدد العقار "تم البيع"
const SoldPrompt = {
  ask(l) {
    return new Promise((resolve) => {
      const isRent = l.purpose === "rent";
      const per = isRent ? ` ${t("per_month")}` : "";
      const priceTxt = fmtPrice(l.price);
      const priceFull = `${priceTxt}${per}`;
      const statusTxt = t(isRent ? "rented" : "sold");
      const promptTitle = t(isRent ? "rent_prompt_title" : "sold_prompt_title");
      const base = Number(l.price);
      let choice = "same";
      let done = false;
      const modal = openModal(`
        <div class="modal-pad sold-prompt">
          <span class="sold-prompt-ico">${ICONS.tag}</span>
          <h3>${esc(promptTitle)}</h3>
          <p class="sold-prompt-sub">${esc(t("sold_prompt_sub", { title: loc(l.title), status: statusTxt, price: priceFull }))}</p>
          <div class="sold-options" role="radiogroup" aria-label="${esc(promptTitle)}">
            <button type="button" class="sold-opt" data-sale="same" role="radio" aria-checked="true">
              <strong>${esc(t("sold_prompt_same"))}</strong>
              <small>${esc(priceFull)}</small>
            </button>
            <button type="button" class="sold-opt" data-sale="higher" role="radio" aria-checked="false">
              <strong>${esc(t("sold_prompt_higher"))}</strong>
              <small>${esc(t("sold_prompt_higher_sub", { price: priceFull }))}</small>
            </button>
            <button type="button" class="sold-opt" data-sale="lower" role="radio" aria-checked="false">
              <strong>${esc(t("sold_prompt_lower"))}</strong>
              <small>${esc(t("sold_prompt_lower_sub", { price: priceFull }))}</small>
            </button>
          </div>
          <div class="sold-price-field hidden">
            <label for="soldPriceInput">${esc(t(isRent ? "rent_price_label" : "sold_price_label"))}</label>
            <input class="input" id="soldPriceInput" type="number" inputmode="numeric" min="1" step="1" placeholder="${esc(t("sold_price_ph"))}">
            <small class="form-error hidden" data-sold-err></small>
          </div>
          <div class="sold-prompt-actions">
            <button type="button" class="btn btn-primary" data-sold-ok>${esc(t(isRent ? "rent_prompt_confirm" : "sold_prompt_confirm"))}</button>
            <button type="button" class="btn btn-ghost" data-sold-cancel>${esc(t("sold_prompt_cancel"))}</button>
          </div>
          <p class="sold-prompt-note">${ICONS.clock}<span>${esc(t("sold_expiry_note", { n: fmtNum(SOLD_TTL_DAYS) }))}</span></p>
        </div>`, { size: "sm", onClose: () => { if (!done) { done = true; resolve(null); } } });
      const el = modal.el;
      const input = el.querySelector("#soldPriceInput");
      const field = el.querySelector(".sold-price-field");
      const err = el.querySelector("[data-sold-err]");
      const opts = [...el.querySelectorAll("[data-sale]")];
      const finish = (value) => {
        if (done) return;
        done = true;
        modal.close();
        resolve(value);
      };
      const sync = () => {
        opts.forEach((b) => {
          const on = b.dataset.sale === choice;
          b.classList.toggle("active", on);
          b.setAttribute("aria-checked", String(on));
        });
        const custom = choice !== "same";
        field.classList.toggle("hidden", !custom);
        if (!custom) input.value = "";
        err.classList.add("hidden");
        input.classList.remove("invalid");
        if (custom) setTimeout(() => input.focus(), 30);
      };
      opts.forEach((b) => b.addEventListener("click", () => { if (choice !== b.dataset.sale) { choice = b.dataset.sale; sync(); } }));
      el.querySelector("[data-sold-cancel]").addEventListener("click", () => modal.close());
      const submit = () => {
        if (choice === "same") { finish({ saleResult: "same", soldPrice: base }); return; }
        const raw = Number(String(input.value).trim());
        const valid = Number.isFinite(raw) && raw > 0 && Math.round(raw) === raw;
        const ok = valid && (choice === "higher" ? raw > base : raw < base);
        if (!ok) {
          err.textContent = t(choice === "higher" ? "sold_price_higher_err" : "sold_price_lower_err", { price: `${priceTxt}${per}` });
          err.classList.remove("hidden");
          input.classList.add("invalid");
          input.focus();
          return;
        }
        finish({ saleResult: choice, soldPrice: Math.round(raw) });
      };
      el.querySelector("[data-sold-ok]").addEventListener("click", submit);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } });
      input.addEventListener("input", () => { err.classList.add("hidden"); input.classList.remove("invalid"); });
      sync();
    });
  },
};

const Market = {
  _openCity: null,
  median(nums) {
    const arr = nums.filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b);
    if (!arr.length) return 0;
    const m = arr.length >> 1;
    return arr.length % 2 ? arr[m] : (arr[m - 1] + arr[m]) / 2;
  },
  ppm(l) {
    return l && l.size > 0 && l.price > 0 ? l.price / l.size : 0;
  },
  districtStats(list = Listings.all(), now = Date.now()) {
    const out = {};
    Object.keys(CITIES).forEach((city) => {
      out[city] = { city, total: 0, sold: 0, unsold: 0, stagnant: 0, changeSum: 0, changeCount: 0, daysSum: 0, daysCount: 0, ppmList: [] };
    });
    list.forEach((l) => {
      const s = out[l.city];
      if (!s) return;
      s.total += 1;
      if (l.sold) s.sold += 1;
      else {
        s.unsold += 1;
        if (ListingInsights.isStagnant(l, now)) s.stagnant += 1;
      }
      if (ListingInsights.history(l).length >= 2) {
        s.changeSum += ListingInsights.pctChange(l);
        s.changeCount += 1;
      }
      s.daysSum += ListingInsights.daysListed(l, now);
      s.daysCount += 1;
      const ppm = this.ppm(l);
      if (ppm > 0 && l.purpose === "sale" && l.type !== "land") s.ppmList.push(ppm);
    });
    return Object.values(out).map((s) => ({
      city: s.city, total: s.total, sold: s.sold, unsold: s.unsold, stagnant: s.stagnant,
      soldRate: s.total ? Math.round((s.sold / s.total) * 100) : 0,
      stagnantRate: s.total ? Math.round((s.stagnant / s.total) * 100) : 0,
      avgChangePct: s.changeCount ? s.changeSum / s.changeCount : 0,
      changeCount: s.changeCount,
      avgDays: s.daysCount ? Math.round(s.daysSum / s.daysCount) : 0,
      avgPpm: s.ppmList.length ? Math.round(s.ppmList.reduce((a, b) => a + b, 0) / s.ppmList.length) : 0,
      medianPpm: Math.round(this.median(s.ppmList)),
    }));
  },
  overall(list = Listings.all(), now = Date.now()) {
    let sold = 0, stagnant = 0, unsold = 0, changeSum = 0, changeCount = 0, daysSum = 0;
    list.forEach((l) => {
      if (l.sold) sold += 1;
      else {
        unsold += 1;
        if (ListingInsights.isStagnant(l, now)) stagnant += 1;
      }
      if (ListingInsights.history(l).length >= 2) {
        changeSum += ListingInsights.pctChange(l);
        changeCount += 1;
      }
      daysSum += ListingInsights.daysListed(l, now);
    });
    const total = list.length;
    return {
      total, sold, unsold, stagnant,
      soldRate: total ? Math.round((sold / total) * 100) : 0,
      stagnantRate: total ? Math.round((stagnant / total) * 100) : 0,
      avgChangePct: changeCount ? changeSum / changeCount : 0,
      avgDays: total ? Math.round(daysSum / total) : 0,
    };
  },
  benchmark(l, list = Listings.all()) {
    const base = list.filter((x) => x.id !== l.id && x.purpose === l.purpose && x.size > 0 && x.price > 0);
    let pool = base.filter((x) => x.city === l.city && x.type === l.type);
    if (pool.length < 3) {
      const sameCity = base.filter((x) => x.city === l.city && !(l.purpose === "sale" && (x.type === "land" || l.type === "land")));
      if (sameCity.length >= 3) pool = sameCity;
    }
    if (pool.length < 3) {
      const sameType = base.filter((x) => x.type === l.type);
      if (sameType.length >= 3) pool = sameType;
    }
    if (pool.length < 3) pool = base;
    return { median: this.median(pool.map((x) => this.ppm(x))), sample: pool.length };
  },
  advice(l, list = Listings.all()) {
    if (!l || l.sold) return null;
    const days = ListingInsights.daysListed(l);
    const ppm = this.ppm(l);
    const bench = this.benchmark(l, list);
    const overPct = bench.median && ppm ? ((ppm - bench.median) / bench.median) * 100 : 0;
    const stagnant = days >= ListingInsights.STAGNANT_DAYS;
    const overpriced = bench.sample >= 3 && overPct > 15;
    return { days, ppm, median: bench.median, sample: bench.sample, overPct, stagnant, overpriced };
  },
  adviceText(a) {
    if (!a) return "";
    const p = Math.round(Math.abs(a.overPct));
    if (a.stagnant && a.overpriced) return t("advice_both", { n: fmtNum(a.days), p });
    if (a.stagnant) return t("advice_stagnant", { n: fmtNum(a.days) });
    if (a.overpriced) return t("advice_overpriced", { p });
    return t("advice_good");
  },
  pricePosition(l, list = Listings.all()) {
    const ppm = this.ppm(l);
    const bench = this.benchmark(l, list);
    if (!ppm || !bench.median) return null;
    const diff = ((ppm - bench.median) / bench.median) * 100;
    if (diff > 5) return { cls: "above", pct: Math.round(diff), key: "price_above_district" };
    if (diff < -5) return { cls: "below", pct: Math.round(-diff), key: "price_below_district" };
    return { cls: "inline", pct: 0, key: "price_inline_district" };
  },
  priceChangeChart(rows, list = Listings.all()) {
    const data = rows.filter((r) => r.total > 0);
    if (!data.length) return `<p class="hint">${esc(t("no_data"))}</p>`;
    const max = Math.max(1, ...data.map((r) => Math.abs(r.avgChangePct)));
    const open = this._openCity && data.some((r) => r.city === this._openCity) ? this._openCity : null;
    return `<div class="mc-chart">
      <p class="hint mc-hint">${ICONS.info}<span>${esc(t("market_drill_hint"))}</span></p>
      ${data.map((r) => {
        const pct = Math.round(r.avgChangePct * 10) / 10;
        const w = pct === 0 ? 0 : Math.max(2, Math.min(50, (Math.abs(pct) / max) * 50));
        const cls = pct > 0 ? "pos" : pct < 0 ? "neg" : "flat";
        const side = pct > 0 ? `left:50%;width:${w}%` : `right:50%;width:${w}%`;
        const label = cityName(r.city);
        const isOpen = open === r.city;
        return `<div class="mc-item">
          <button type="button" class="mc-row${isOpen ? " open" : ""}" data-mc-city="${esc(r.city)}" aria-expanded="${isOpen ? "true" : "false"}" title="${esc(`${label}: ${pct > 0 ? "+" : ""}${pct}%`)}">
            <span class="mc-label">${esc(label)}<small>${fmtNum(r.total)}</small><i class="mc-chev" aria-hidden="true"></i></span>
            <span class="mc-track" dir="ltr"><span class="mc-zero"></span>${pct !== 0 ? `<span class="mc-bar ${cls}" style="${side}"></span>` : ""}</span>
            <span class="mc-val ${cls}" dir="ltr">${pct > 0 ? "+" : ""}${pct}%</span>
          </button>
          ${this.priceDrill(r, list, isOpen)}
        </div>`;
      }).join("")}
    </div>`;
  },
  priceDrill(r, list = Listings.all(), open = false) {
    const items = list
      .filter((l) => l && l.city === r.city && ListingInsights.history(l).length >= 2)
      .map((l) => ({ l, pts: ListingInsights.history(l), pct: Math.round(ListingInsights.pctChange(l) * 10) / 10 }))
      .sort((a, b) => Math.abs(b.pct) - Math.abs(a.pct) || String(b.l.createdAt || "").localeCompare(String(a.l.createdAt || "")));
    const rowsHTML = items.length ? items.map(({ l, pts, pct }) => {
      const cls = pct > 0 ? "pos" : pct < 0 ? "neg" : "flat";
      const first = pts[0].price;
      const img = l.images && l.images[0]
        ? `<img src="${esc(l.images[0])}" alt="" loading="lazy" onerror="imgFail(this)">`
        : `<span class="img-fallback">${ICONS.house}</span>`;
      return `<button type="button" class="mc-prop" data-prop-id="${esc(l.id)}" title="${esc(t("market_drill_open"))}">
        <span class="mini-thumb">${img}</span>
        <span class="mc-prop-main">
          <strong>${esc(loc(l.title))}</strong>
          <small>${esc(typeName(l.type))} · ${esc(fmtNum(l.size))} ${esc(t("sqm"))} · ${esc(fmtPrice(l.price))}${l.purpose === "rent" ? ` ${esc(t("per_month"))}` : ""}${l.sold ? ` · ${esc(t(ListingInsights.statusKey(l)))}` : ""}</small>
          <small class="mc-prop-hist" dir="ltr"><bdi>${esc(fmtPrice(first))}</bdi> → <bdi>${esc(fmtPrice(l.price))}</bdi></small>
        </span>
        <span class="mc-val mc-prop-pct ${cls}" dir="ltr">${pct > 0 ? "+" : ""}${pct}%</span>
      </button>`;
    }).join("") : `<p class="hint">${esc(t("market_drill_empty"))}</p>`;
    return `<div class="mc-drill" data-mc-panel="${esc(r.city)}"${open ? "" : " hidden"}>
      <div class="mc-drill-head">
        <strong>${ICONS.chart}<span>${esc(t("market_drill_title", { city: cityName(r.city) }))}</span></strong>
        <small>${esc(t("market_drill_count", { n: fmtNum(items.length) }))}</small>
        <button type="button" class="mc-drill-close" data-mc-close aria-label="${esc(t("market_drill_close"))}" title="${esc(t("market_drill_close"))}">${ICONS.close}</button>
      </div>
      <div class="mc-drill-list">${rowsHTML}</div>
    </div>`;
  },
  barList(rows) {
    const list = rows.filter((r) => r.value > 0);
    if (!list.length) return `<p class="hint">${esc(t("no_data"))}</p>`;
    const max = Math.max(1, ...list.map((r) => r.value));
    return `<div class="bars">${list.map((r) => `
      <div class="bar-row" title="${esc(r.label)}: ${fmtNum(r.value)}">
        <span class="bar-label">${esc(r.label)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${(r.value / max) * 100}%"></span></span>
        <span class="bar-val">${fmtNum(r.value)}</span>
      </div>`).join("")}</div>`;
  },
  districtTable(rows) {
    return `<div class="table-wrap"><table class="data-table market-table">
      <thead><tr>
        <th>${esc(t("col_district"))}</th>
        <th>${esc(t("col_listings"))}</th>
        <th>${esc(t("col_sold"))}</th>
        <th>${esc(t("col_stagnant"))}</th>
        <th>${esc(t("col_avg_change"))}</th>
        <th>${esc(t("col_avg_days"))}</th>
        <th>${esc(t("col_price_m2"))}</th>
      </tr></thead>
      <tbody>${rows.map((r) => {
        const pct = Math.round(r.avgChangePct * 10) / 10;
        const cls = pct > 0 ? "pos" : pct < 0 ? "neg" : "flat";
        return `<tr>
          <td><strong>${esc(cityName(r.city))}</strong></td>
          <td>${fmtNum(r.total)}</td>
          <td>${fmtNum(r.sold)}</td>
          <td>${fmtNum(r.stagnant)} <small class="muted">(${fmtNum(r.stagnantRate)}%)</small></td>
          <td dir="ltr"><span class="mc-val ${cls}">${pct > 0 ? "+" : ""}${pct}%</span></td>
          <td>${fmtNum(r.avgDays)}</td>
          <td class="nowrap">${r.avgPpm ? esc(fmtPrice(r.avgPpm)) : "—"}</td>
        </tr>`;
      }).join("")}</tbody></table></div>`;
  },
  bestDistricts(list = Listings.all()) {
    const stats = this.districtStats(list);
    const priced = stats.filter((s) => s.avgPpm > 0);
    const minPpm = priced.length ? Math.min(...priced.map((s) => s.avgPpm)) : 0;
    const rows = stats.map((s) => {
      const service = typeof ServiceInsights !== "undefined" && CITY_CENTERS[s.city] ? ServiceInsights.serviceScore(CITY_CENTERS[s.city]) : 0;
      const priceScore = s.avgPpm && minPpm ? Math.min(100, (minPpm / s.avgPpm) * 100) : 50;
      return { ...s, service, priceScore: Math.round(priceScore), score: Math.round(service * 0.55 + priceScore * 0.45) };
    }).sort((a, b) => b.score - a.score || b.service - a.service);
    return rows.map((x, i) => ({ ...x, rank: i + 1, total: rows.length }));
  },
  bestRank(city, list = Listings.all()) {
    return this.bestDistricts(list).find((x) => x.city === city) || null;
  },
  summaryCards(list = Listings.all()) {
    const o = this.overall(list);
    const pct = Math.round(o.avgChangePct * 10) / 10;
    const cls = pct > 0 ? "pos" : pct < 0 ? "neg" : "flat";
    return [
      [ICONS.list, fmtNum(o.total), t("market_kpi_total")],
      [ICONS.tag, `${fmtNum(o.sold)} <small>(${fmtNum(o.soldRate)}%)</small>`, t("market_kpi_sold")],
      [ICONS.eye, fmtNum(o.unsold), t("market_kpi_unsold")],
      [ICONS.clock, `${fmtNum(o.stagnant)} <small>(${fmtNum(o.stagnantRate)}%)</small>`, t("market_kpi_stagnant")],
      [ICONS.clock, `${fmtNum(o.avgDays)}`, t("market_kpi_avg_days")],
      [ICONS.chart, `<span class="mc-val ${cls}" dir="ltr">${pct > 0 ? "+" : ""}${pct}%</span>`, t("market_kpi_avg_change")],
    ].map(([icon, val, label]) => `
      <div class="stat"><span class="ico">${icon}</span><div><strong>${val}</strong><span>${esc(label)}</span></div></div>`).join("");
  },
  adviceItems(list = Listings.all(), limit = 0, onlyImportant = false) {
    const items = list
      .filter((l) => l && !l.sold)
      .map((l) => ({ l, a: this.advice(l, list) }))
      .filter((x) => x.a);
    items.sort((x, y) => {
      const sx = (x.a.stagnant ? 2 : 0) + (x.a.overpriced ? 1 : 0);
      const sy = (y.a.stagnant ? 2 : 0) + (y.a.overpriced ? 1 : 0);
      return sy - sx || y.a.days - x.a.days;
    });
    const out = onlyImportant ? items.filter((x) => x.a.stagnant || x.a.overpriced) : items;
    return limit ? out.slice(0, limit) : out;
  },
  adviceListHTML(list = Listings.all(), opts = {}) {
    const limit = opts.limit === undefined ? 6 : opts.limit;
    const onlyImportant = opts.onlyImportant !== false;
    const items = this.adviceItems(list, limit, onlyImportant);
    if (!items.length) return `<p class="hint">${esc(t(opts.emptyKey || "advice_mine_empty"))}</p>`;
    return `<div class="advice-list">${items.map(({ l, a }) => {
      const warn = a.stagnant || a.overpriced;
      const img = l.images && l.images[0]
        ? `<img src="${esc(l.images[0])}" alt="" loading="lazy" onerror="imgFail(this)">`
        : `<span class="img-fallback">${ICONS.house}</span>`;
      return `<div class="advice-item ${warn ? "warn" : "good"}" data-prop-id="${esc(l.id)}" role="button" tabindex="0">
        <span class="mini-thumb">${img}</span>
        <div class="advice-main">
          <div class="advice-top">
            <strong>${esc(loc(l.title))}</strong>
            <span class="advice-price">${esc(fmtPrice(l.price))}${l.purpose === "rent" ? ` <small>${esc(t("per_month"))}</small>` : ""}</span>
          </div>
          <small>${esc(cityName(l.city))} · ${esc(typeName(l.type))} · ${esc(t("price_m2"))}: ${a.ppm ? esc(fmtPrice(Math.round(a.ppm))) : "—"}</small>
          <div class="chip-stack">${ListingInsights.statusChips(l)}</div>
          <p class="advice-text">${warn ? ICONS.bolt : ICONS.chart}<span>${esc(this.adviceText(a))}</span></p>
        </div>
      </div>`;
    }).join("")}</div>`;
  },
  bestDistrictsTable(rows) {
    if (!rows.length) return `<p class="hint">${esc(t("no_data"))}</p>`;
    const scoreCell = (n, strong) => {
      const pct = `${fmtNum(n)}%`;
      const html = `${fmtNum(n)} <small class="score-pct">${pct}</small>`;
      return strong ? `<strong class="score-val">${html}</strong>` : html;
    };
    return `<div class="table-wrap"><table class="data-table market-table best-table">
      <thead><tr>
        <th>${esc(t("col_rank"))}</th>
        <th>${esc(t("col_district"))}</th>
        <th>${esc(t("col_service_score"))}</th>
        <th>${esc(t("col_price_score"))}</th>
        <th>${esc(t("col_total_score"))}</th>
        <th>${esc(t("col_price_m2"))}</th>
      </tr></thead>
      <tbody>${rows.map((r) => `<tr>
        <td class="nowrap"><span class="rank-badge ${r.rank <= 3 ? "top" : ""}">#${fmtNum(r.rank)}</span></td>
        <td><strong>${esc(cityName(r.city))}</strong><small class="muted"> · ${esc(t("col_listings"))}: ${fmtNum(r.total)}</small></td>
        <td>${scoreCell(r.service)}</td>
        <td>${scoreCell(r.priceScore)}</td>
        <td>${scoreCell(r.score, true)}</td>
        <td class="nowrap">${r.avgPpm ? esc(fmtPrice(r.avgPpm)) : "—"}</td>
      </tr>`).join("")}</tbody></table></div>`;
  },
};

const Favs = {
  ids: Store.get("aqarak_favs_cache", []),
  list() { return this.ids; },
  has(id) { return this.ids.includes(id); },
  _set(ids) {
    this.ids = ids;
    saveCache("aqarak_favs_cache", ids);
  },
  async sync() {
    const me = Auth.current();
    if (!me) return;
    try {
      const oldKey = `aqarak_favs_${me.id}`;
      const old = Store.get(oldKey, null);
      if (Array.isArray(old)) {
        for (const id of old) { try { await Api.call("POST", `/api/favorites/${encodeURIComponent(id)}`, {}); } catch (e) {  } }
        Store.remove(oldKey);
      }
      const { ids } = await Api.call("GET", "/api/favorites");
      if (!same(ids, this.ids)) {
        this._set(ids);
        refreshFavButtons();
        emit("favs:changed", { synced: true });
      }
    } catch (e) {  }
  },
  toggle(id) {
    if (!Auth.current()) return null;
    const on = !this.has(id);
    this._set(on ? [...this.ids, id] : this.ids.filter((x) => x !== id));
    emit("favs:changed", { id, on });
    Api.call(on ? "POST" : "DELETE", `/api/favorites/${encodeURIComponent(id)}`, {}).catch((err) => {
      this._set(on ? this.ids.filter((x) => x !== id) : [...this.ids, id]);
      refreshFavButtons();
      emit("favs:changed", { id, on: !on });
      toast(t(err.message), "error");
    });
    return on;
  },
};
function canCompare(user = Auth.current()) { return !!(user && (user.role === "buyer" || user.role === "investor")); }
const Compare = {
  KEY: "aqarak_compare",
  MAX: 4,
  ids() { return (Store.get(this.KEY, []) || []).filter((id) => Listings.get(id)); },
  has(id) { return this.ids().includes(id); },
  _save(ids) { saveCache(this.KEY, ids); emit("compare:changed"); },
  toggle(id) {
    const ids = this.ids();
    if (ids.includes(id)) { this._save(ids.filter((x) => x !== id)); return false; }
    const l = Listings.get(id);
    if (!l) throw new Error("err_not_found");
    if (ids.length >= this.MAX) throw new Error("err_compare_max");
    const first = Listings.get(ids[0]);
    if (first && first.purpose !== l.purpose) throw new Error("err_compare_mix");
    this._save([...ids, id]);
    return true;
  },
  remove(id) { this._save(this.ids().filter((x) => x !== id)); },
  clear() { this._save([]); },
};
function refreshCompareButtons() {
  document.querySelectorAll("[data-compare]").forEach((b) => {
    const on = Compare.has(b.dataset.compare);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
    b.title = t(on ? "compare_remove" : "compare_add");
  });
  document.querySelectorAll("[data-compare-modal]").forEach((b) => {
    const on = Compare.has(b.dataset.compareModal);
    b.classList.toggle("on", on);
    b.querySelector("span").textContent = t(on ? "compare_remove" : "compare_add");
  });
}
function handleCompare(id) {
  if (!canCompare()) return;
  try {
    const on = Compare.toggle(id);
    toast(t(on ? "compare_added" : "compare_removed"), on ? "success" : "");
  } catch (err) {
    toast(t(err.message), "error");
  }
  refreshCompareButtons();
}
function renderCompareTray() {
  let tray = document.getElementById("cmpTray");
  const page = document.body.dataset.page;
  const ids = canCompare() && page !== "compare" && page !== "auth" ? Compare.ids() : [];
  if (!ids.length) { if (tray) tray.remove(); document.body.classList.remove("has-cmp-tray"); return; }
  if (!tray) {
    tray = document.createElement("div");
    tray.id = "cmpTray";
    tray.className = "cmp-tray";
    tray.setAttribute("role", "region");
    document.body.appendChild(tray);
  }
  document.body.classList.add("has-cmp-tray");
  const slots = Array.from({ length: Compare.MAX }, (_, i) => {
    const l = Listings.get(ids[i]);
    if (!l) return `<span class="cmp-slot cmp-slot-free">${ICONS.plus}</span>`;
    const img = l.images && l.images[0];
    return `<span class="cmp-slot" title="${esc(loc(l.title))}">
      ${img ? `<img src="${esc(img)}" alt="" onerror="imgFail(this)">` : `<span class="img-fallback">${ICONS.house}</span>`}
      <button type="button" class="cmp-x" data-cmp-remove="${esc(l.id)}" aria-label="${esc(t("compare_remove"))}">${ICONS.close}</button>
    </span>`;
  }).join("");
  tray.setAttribute("aria-label", t("page_compare"));
  tray.innerHTML = `
    <div class="cmp-tray-inner container">
      <div class="cmp-info">${ICONS.compare}<div><strong>${esc(t("compare_tray", { n: ids.length, max: Compare.MAX }))}</strong>
        <small>${esc(t(ids.length < 2 ? "compare_need2" : "compare_ready"))}</small></div></div>
      <div class="cmp-slots">${slots}</div>
      <div class="cmp-actions">
        <button type="button" class="btn btn-ghost btn-sm" data-cmp-clear>${esc(t("compare_clear"))}</button>
        <a class="btn btn-primary btn-sm${ids.length < 2 ? " disabled" : ""}" href="compare" ${ids.length < 2 ? 'aria-disabled="true" tabindex="-1"' : ""}>${ICONS.compare}<span>${esc(t("compare_now"))}</span></a>
      </div>
    </div>`;
}
document.addEventListener("compare:changed", () => { renderCompareTray(); refreshCompareButtons(); });
document.addEventListener("listings:changed", renderCompareTray);
document.addEventListener("click", (e) => {
  const rm = e.target.closest("[data-cmp-remove]");
  if (rm) { e.stopPropagation(); Compare.remove(rm.dataset.cmpRemove); return; }
  if (e.target.closest("[data-cmp-clear]")) { Compare.clear(); return; }
  const go = e.target.closest(".cmp-actions a.disabled");
  if (go) { e.preventDefault(); toast(t("compare_need2")); }
});
window.addEventListener("storage", (e) => { if (e.key === "aqarak_compare") { renderCompareTray(); refreshCompareButtons(); } });

function refreshFavButtons() {
  document.querySelectorAll("[data-fav]").forEach((b) => {
    const on = Favs.has(b.dataset.fav);
    b.classList.toggle("on", on);
    b.setAttribute("aria-label", t(on ? "fav_remove" : "fav_add"));
  });
}

const NOTIF_KINDS = {
  welcome:      { icon: "house",     tone: "yellow", link: "/" },
  prefs_tip:    { icon: "sliders",   tone: "yellow", link: "preferences" },
  match:        { icon: "star",      tone: "yellow" },
  search_match: { icon: "bellRing",  tone: "yellow", link: "properties" },
  price_drop:   { icon: "priceDown", tone: "green" },
  published:    { icon: "check",     tone: "green" },
  verified:     { icon: "shield",    tone: "green" },
  featured:     { icon: "star",      tone: "yellow" },
  hidden:       { icon: "eyeOff",    tone: "red" },
  shown:        { icon: "eye",       tone: "green" },
  fav:          { icon: "heart",     tone: "red" },
  role:         { icon: "user",      tone: "blue", link: "settings#profile" },
  password:     { icon: "lock",      tone: "blue", link: "settings#security" },
};
const Notifs = {
  data: Store.get("aqarak_notifs_cache", null) || { list: [], unread: 0, chats: 0 },
  list() { return this.data.list; },
  unread() { return this.data.unread; },
  chatsUnread() { return this.data.chats; },
  _set(data) {
    const changed = !same(data, this.data);
    this.data = data;
    saveCache("aqarak_notifs_cache", data);
    if (changed) emit("notifs:changed");
  },
  async sync() {
    if (!Auth.current()) return;
    try {
      const d = await Api.call("GET", "/api/notifications");
      this._set({ list: d.notifications, unread: d.unread, chats: d.chatsUnread });
    } catch (e) {  }
  },
  markRead(id) {
    const n = this.data.list.find((x) => x.id === id);
    if (!n || n.read) return;
    this._set({ ...this.data, list: this.data.list.map((x) => (x.id === id ? { ...x, read: true } : x)), unread: Math.max(0, this.data.unread - 1) });
    Api.call("POST", "/api/notifications/read", { id }).catch(() => {});
  },
  markAllRead() {
    this._set({ ...this.data, list: this.data.list.map((x) => ({ ...x, read: true })), unread: 0 });
    Api.call("POST", "/api/notifications/read", {}).catch(() => {});
  },
  text(n) {
    const v = n.vars || {};
    const per = v.purpose === "rent" ? ` ${t("per_month")}` : "";
    const vars = {
      title: loc(v.title) || "",
      area: v.area ? cityName(v.area) : "",
      price: v.price ? `${fmtPrice(v.price)}${per}` : "",
      old: v.old ? `${fmtPrice(v.old)}${per}` : "",
      name: v.name || "",
      role: v.role ? roleName(v.role) : "",
    };
    return { title: t(`notif_${n.kind}_t`, vars), body: t(`notif_${n.kind}_b`, vars) };
  },
};

function timeAgo(iso) {
  const sec = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (sec < 45) return t("just_now");
  const rtf = new Intl.RelativeTimeFormat(Lang.get() === "ar" ? "ar-EG" : "en", { numeric: "auto" });
  const min = Math.round(sec / 60);
  if (min < 60) return rtf.format(-min, "minute");
  const hr = Math.round(min / 60);
  if (hr < 24) return rtf.format(-hr, "hour");
  const day = Math.round(hr / 24);
  if (day < 7) return rtf.format(-day, "day");
  return new Date(iso).toLocaleDateString(Lang.get() === "ar" ? "ar-EG" : "en-US", { day: "numeric", month: "short" });
}

function toast(message, type = "") {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  const ic = type === "success" ? ICONS.success : type === "error" ? ICONS.error : ICONS.info;
  el.innerHTML = `${ic}<span>${esc(message)}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.transition = "opacity .3s"; el.style.opacity = "0"; }, type === "info-long" ? 9000 : 3200);
  setTimeout(() => el.remove(), type === "info-long" ? 9400 : 3600);
}

function openModal(html, { size = "", onClose = null } = {}) {
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `<div class="modal ${size}" role="dialog" aria-modal="true">
      <button class="modal-close" type="button" aria-label="${esc(t("close"))}">${ICONS.close}</button>
      ${html}
    </div>`;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    backdrop.remove();
    document.removeEventListener("keydown", onKey);
    if (!document.querySelector(".modal-backdrop")) document.body.style.overflow = "";
    if (typeof onClose === "function") onClose();
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
  backdrop.querySelector(".modal-close").addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  document.body.appendChild(backdrop);
  document.body.style.overflow = "hidden";
  return { el: backdrop.querySelector(".modal"), close };
}

function brandHTML(light = true) {
  return `<a href="/" class="brand" aria-label="${esc(t("brand"))}">
      <img class="brand-logo" src="assets/${light ? "logo-mark-light" : "logo-mark"}.svg" alt="" width="58" height="41">
      <span class="brand-name">${esc(t("brand"))}</span>
    </a>`;
}

function favCount() {
  if (!Auth.current()) return 0;
  const visible = new Set(Listings.all().map((l) => l.id));
  return Favs.list().filter((id) => visible.has(id)).length;
}
function updateFavBadge(animate) {
  const link = document.getElementById("favLink");
  if (!link) return;
  const n = favCount();
  const badge = document.getElementById("favCount");
  badge.textContent = n > 99 ? "99+" : n;
  badge.classList.toggle("hidden", !n);
  link.classList.toggle("has-favs", n > 0);
  link.setAttribute("aria-label", `${t("my_favs")}${n ? ` (${n})` : ""}`);
  if (animate) {
    link.classList.remove("bump");
    void link.offsetWidth;
    link.classList.add("bump");
  }
}
document.addEventListener("favs:changed", (e) => updateFavBadge(!(e.detail && e.detail.synced)));
document.addEventListener("listings:changed", () => updateFavBadge(false));

function updateNotifBadge(animate) {
  const btn = document.getElementById("notifBtn");
  if (!btn) return;
  const n = Notifs.unread();
  const badge = document.getElementById("notifCount");
  badge.textContent = n > 99 ? "99+" : n;
  badge.classList.toggle("hidden", !n);
  btn.querySelector(".ic").outerHTML = n ? ICONS.bellRing : ICONS.bell;
  btn.setAttribute("aria-label", `${t("notifs")}${n ? ` (${n})` : ""}`);
  if (animate && n) {
    btn.classList.remove("ring");
    void btn.offsetWidth;
    btn.classList.add("ring");
  }
}

function renderNotifPanel() {
  const panel = document.getElementById("notifPanel");
  if (!panel) return;
  const list = Notifs.list();
  const fresh = list.filter((n) => !n.read);
  const earlier = list.filter((n) => n.read);

  const row = (n) => {
    const k = NOTIF_KINDS[n.kind] || {};
    const { title, body } = Notifs.text(n);
    return `<button type="button" class="np-item${n.read ? "" : " unread"}" data-notif="${esc(n.id)}">
      <span class="np-ico tone-${k.tone || "yellow"}">${ICONS[k.icon] || ICONS.bell}</span>
      <span class="np-text">
        <span class="np-row1">
          <strong>${esc(title)}</strong>
          <time datetime="${esc(n.createdAt)}">${esc(timeAgo(n.createdAt))}</time>
        </span>
        ${body ? `<small>${esc(body)}</small>` : ""}
      </span>
    </button>`;
  };
  const group = (label, items) => items.length
    ? `<div class="np-group"><div class="np-group-label">${esc(label)}</div>${items.map(row).join("")}</div>` : "";

  panel.innerHTML = `
    <div class="np-head">
      <strong>${esc(t("notifs"))}</strong>
      ${fresh.length ? `<button type="button" class="np-readall" data-np-readall>${LI("check-check")}<span>${esc(t("notif_mark_all"))}</span></button>` : ""}
    </div>
    <div class="np-list">
      ${list.length
        ? group(t("notif_new"), fresh) + group(t("notif_earlier"), earlier)
        : `<div class="np-empty">
            <span class="np-empty-ico">${ICONS.bellOff}</span>
            <strong>${esc(t("notif_empty"))}</strong>
            <small>${esc(t("notif_empty_sub"))}</small>
          </div>`}
    </div>`;
}

function setNotifOpen(open) {
  const menu = document.getElementById("notifMenu");
  if (!menu) return;
  if (open) {
    renderNotifPanel();
    const um = document.querySelector(".user-menu");
    if (um) um.classList.remove("open");
  }
  menu.classList.toggle("open", open);
  document.getElementById("notifBtn").setAttribute("aria-expanded", String(open));
}

document.addEventListener("notifs:changed", () => {
  updateNotifBadge(true);
  const menu = document.getElementById("notifMenu");
  if (menu && menu.classList.contains("open")) renderNotifPanel();
});
window.addEventListener("storage", (e) => {
  if (e.key === "aqarak_notifs_cache") {
    Notifs.data = Store.get("aqarak_notifs_cache", null) || { list: [], unread: 0, chats: 0 };
    emit("notifs:changed");
  }
});

function updateChatBadge() {
  const link = document.getElementById("chatLink");
  if (!link) return;
  const n = Notifs.chatsUnread();
  const badge = document.getElementById("chatCount");
  badge.textContent = n > 99 ? "99+" : n;
  badge.classList.toggle("hidden", !n);
  link.classList.toggle("has-unread", n > 0);
  link.setAttribute("aria-label", `${t("messages")}${n ? ` (${n})` : ""}`);
}
document.addEventListener("notifs:changed", updateChatBadge);

document.addEventListener("click", (e) => {
  const menu = document.getElementById("notifMenu");
  if (!menu) return;
  if (e.target.closest("#notifBtn")) { setNotifOpen(!menu.classList.contains("open")); return; }
  if (e.target.closest("[data-np-readall]")) { Notifs.markAllRead(); renderNotifPanel(); return; }
  const item = e.target.closest("[data-notif]");
  if (item) {
    const n = Notifs.list().find((x) => x.id === item.dataset.notif);
    Notifs.markRead(item.dataset.notif);
    setNotifOpen(false);
    if (!n) return;
    const k = NOTIF_KINDS[n.kind] || {};
    if (n.listingId && Listings.get(n.listingId)) openDetails(n.listingId);
    else if (k.link) location.href = k.link;
    return;
  }
  if (menu.classList.contains("open") && !e.target.closest("#notifMenu")) setNotifOpen(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const menu = document.getElementById("notifMenu");
    if (menu && menu.classList.contains("open")) { setNotifOpen(false); document.getElementById("notifBtn").focus(); }
  }
});

function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const mode = params.get("mode") === "rent" ? "rent" : "buy";
  const favsOnly = params.get("favs") === "1";
  const user = Auth.current();

  const active = (name) => {
    if (name === "home") return page === "home";
    if (name === "buy") return page === "props" && !favsOnly && mode === "buy";
    if (name === "rent") return page === "props" && !favsOnly && mode === "rent";
    if (name === "sell") return page === "sell";
    if (name === "map") return page === "map";
    return false;
  };

  let actions = "";
  if (user) {
    const initial = esc((user.name || "?").trim().charAt(0).toUpperCase());
    const avatar = user.picture
      ? `<span class="avatar"><img src="${esc(user.picture)}" alt="" referrerpolicy="no-referrer"></span>`
      : `<span class="avatar">${initial}</span>`;
    const isAdmin = user.role === "admin";
    const hasMine = canPost(user) && !isAdmin;
    const favN = favCount();
    const unread = Notifs.unread();
    const chatsN = Notifs.chatsUnread();
    actions = `
      <a href="messages" class="fav-link chat-link${chatsN ? " has-unread" : ""} ${page === "messages" ? "active" : ""}" id="chatLink"
         aria-label="${esc(t("messages"))}${chatsN ? ` (${chatsN})` : ""}" title="${esc(t("messages"))}">
        ${ICONS.message}
        <span class="notif-count${chatsN ? "" : " hidden"}" id="chatCount">${chatsN > 99 ? "99+" : chatsN}</span>
      </a>
      <div class="notif-menu" id="notifMenu">
        <button type="button" class="fav-link notif-btn" id="notifBtn" aria-haspopup="true" aria-expanded="false"
                aria-label="${esc(t("notifs"))}${unread ? ` (${unread})` : ""}" title="${esc(t("notifs"))}">
          ${unread ? ICONS.bellRing : ICONS.bell}
          <span class="notif-count${unread ? "" : " hidden"}" id="notifCount">${unread > 99 ? "99+" : unread}</span>
        </button>
        <div class="notif-panel" id="notifPanel" role="dialog" aria-label="${esc(t("notifs"))}"></div>
      </div>
      <a href="properties?favs=1" class="fav-link${favN ? " has-favs" : ""} ${page === "props" && favsOnly ? "active" : ""}" id="favLink"
         aria-label="${esc(t("my_favs"))}${favN ? ` (${favN})` : ""}" title="${esc(t("my_favs"))}">
        ${ICONS.heart}
        <span class="fav-count${favN ? "" : " hidden"}" id="favCount">${favN > 99 ? "99+" : favN}</span>
      </a>
      <div class="user-menu">
        <button class="user-btn" type="button" aria-haspopup="true">
          ${avatar}<span class="user-name">${esc(user.name.split(" ")[0])}</span>
        </button>
        <div class="user-dropdown">
          <div class="ud-head">
            <strong>${esc(user.name)}</strong>
            <small>${esc(user.email)}</small><br>
            <span class="role-chip">${esc(roleName(user.role))}</span>
          </div>
          ${isAdmin ? `<a href="admin">${ICONS.chart}<span>${esc(t("nav_admin"))}</span></a>` : ""}
          ${hasMine ? `<a href="dashboard">${ICONS.building}<span>${esc(t("my_listings"))}</span></a>` : ""}          <a href="messages">${ICONS.message}<span>${esc(t("messages"))}</span></a>
          <a href="properties?favs=1">${ICONS.heart}<span>${esc(t("my_favs"))}</span></a>
          <a href="settings#prefs">${ICONS.sliders}<span>${esc(t("tab_prefs"))}</span></a>
          <a href="settings#profile">${ICONS.gear}<span>${esc(t("nav_settings"))}</span></a>
          <button type="button" class="logout" data-action="logout">${ICONS.logout}<span>${esc(t("logout"))}</span></button>
        </div>
      </div>`;
  } else {
    actions = `
      <a href="auth#login" class="btn btn-ghost" data-tab="login">${esc(t("login"))}</a>
      <a href="auth#signup" class="btn btn-primary btn-signup" data-tab="signup">${esc(t("signup"))}</a>`;
  }

  host.outerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        ${brandHTML()}
        ${user ? `
        <nav class="main-nav" id="mainNav">
          <a href="/" class="${active("home") ? "active" : ""}">${esc(t("nav_home"))}</a>
          <a href="properties?mode=buy" class="${active("buy") ? "active" : ""}">${esc(t("nav_buy"))}</a>
          <a href="properties?mode=rent" class="${active("rent") ? "active" : ""}">${esc(t("nav_rent"))}</a>
          <a href="map" class="${active("map") ? "active" : ""}">${icon("map", "margin-inline-end:6px")}${esc(t("nav_map"))}</a>
          <a href="sell" class="${active("sell") ? "active" : ""}">${esc(t("nav_sell"))}</a>
          <a href="#" class="nav-lang" data-action="lang">${icon("globe", "margin-inline-end:8px")}${esc(t("lang_switch"))}</a>
        </nav>` : ""}
        <div class="header-actions">
          <button class="lang-btn${user ? " lang-btn-top" : ""}" type="button" data-action="lang" aria-label="${esc(t("lang_switch"))}" title="${esc(t("lang_switch"))}">${ICONS.globe}<span>${esc(t("lang_switch"))}</span></button>
          ${actions}
          ${user ? `<button class="menu-toggle" type="button" data-action="menu" aria-label="${esc(t("menu"))}">${ICONS.menu}</button>` : ""}
        </div>
      </div>
    </header>`;
}

function renderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  host.outerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            ${brandHTML(true)}
            <p>${esc(t("footer_about"))}</p>
            <!-- أيقونات السوشيال ميديا اتشالت لحد ما يبقى فيه صفحات حقيقية.
                 لما تعملها: رجّع <div class="socials"> بلينكاتها (الأيقونات موجودة في ICONS والستايل في style.css) -->
          </div>
          <div>
            <h4>${esc(t("footer_links"))}</h4>
            <ul>
              <li><a href="properties?mode=buy">${esc(t("nav_buy"))}</a></li>
              <li><a href="properties?mode=rent">${esc(t("nav_rent"))}</a></li>
              <li><a href="map">${esc(t("nav_map"))}</a></li>
              <li><a href="sell">${esc(t("nav_sell"))}</a></li>
            </ul>
          </div>
          <div>
            <h4>${esc(t("footer_contact"))}</h4>
            <ul class="contact-list">
              <li>${ICONS.pin}<span>${esc(loc(CITY_NAME))}</span></li>
              <li>${ICONS.user}<a href="auth#signup">${esc(t("signup"))}</a></li>
              <li>${ICONS.lock}<a href="auth#login">${esc(t("login"))}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">${esc(t("rights"))}</div>
      </div>
    </footer>`;
}

function priceHTML(l) {
  return `${fmtPrice(l.price)}${l.purpose === "rent" ? ` <small>${esc(t("per_month"))}</small>` : ""}`;
}

function propCard(l) {
  const user = Auth.current();
  const fav = user && Favs.has(l.id);
  const showYield = user && user.role === "investor" && l.purpose === "sale" && l.yield;
  const cover = l.images && l.images[0];
  const media = cover
    ? `<img src="${esc(cover)}" alt="${esc(loc(l.title))}" loading="lazy" onerror="imgFail(this)">`
    : `<div class="img-fallback">${ICONS.house}</div>`;
  const meta = [];
  if (l.beds) meta.push(`<span>${ICONS.bed}${l.beds} ${esc(t("beds"))}</span>`);
  if (l.baths) meta.push(`<span>${ICONS.bath}${l.baths} ${esc(t("baths"))}</span>`);
  meta.push(`<span>${ICONS.area}${fmtNum(l.size)} ${esc(t("sqm"))}</span>`);

  return `
    <article class="prop-card${l.sold ? " is-sold" : ""}" data-prop-id="${esc(l.id)}" tabindex="0">
      <div class="prop-media">
        ${media}
        <span class="prop-tag ${l.purpose === "rent" ? "rent" : ""}">${esc(t(l.purpose === "rent" ? "for_rent" : "for_sale"))}</span>
        ${l.sold ? `<span class="sold-ribbon">${esc(t(ListingInsights.statusKey(l)))}</span>` : ""}
        ${Moderation.isVerified(l) ? `<span class="verified-badge">${ICONS.verified}${esc(t("verified"))}</span>` : ""}
        <button class="fav-btn ${fav ? "on" : ""}" type="button" data-fav="${esc(l.id)}"
                aria-label="${esc(t(fav ? "fav_remove" : "fav_add"))}">${ICONS.heart}</button>
        ${l.pano || l.video ? `<span class="media-chips">
          ${l.pano ? `<span class="pano-chip" title="${esc(t("pano_has"))}">${ICONS.pano}<bdi dir="ltr">360°</bdi></span>` : ""}
          ${l.video ? `<span class="pano-chip" title="${esc(t("video_has"))}">${ICONS.video}</span>` : ""}
        </span>` : ""}
        ${showYield ? `<span class="yield-chip">${esc(t("yield_chip", { v: l.yield }))}</span>` : ""}
        ${hasPrefs(user) && matchScore(l, user.prefs) >= 0.75 ? `<span class="match-chip">${ICONS.star}${esc(t("match_chip"))}</span>` : ""}
      </div>
      <div class="prop-body">
        <div class="prop-price-row">
          <div class="prop-price">${priceHTML(l)}</div>
          ${canCompare(user) ? `<button type="button" class="cmp-btn${Compare.has(l.id) ? " on" : ""}" data-compare="${esc(l.id)}" aria-pressed="${Compare.has(l.id)}"
            title="${esc(t(Compare.has(l.id) ? "compare_remove" : "compare_add"))}">${ICONS.compare}<span>${esc(t("compare"))}</span></button>` : ""}
        </div>
        <h3 class="prop-title">${esc(loc(l.title))}</h3>
        <div class="prop-loc">${ICONS.pin}<span>${esc(loc(l.address) || cityName(l.city))}</span></div>
        <div class="prop-meta">${meta.join("")}</div>
      </div>
    </article>`;
}

function setupHeroVideo(video, toggle) {
  if (!video) return;
  const cfg = window.AQARAK_CONFIG || {};
  if (cfg.HERO_POSTER_URL) video.poster = cfg.HERO_POSTER_URL;
  const reduce = false;
  if (!cfg.HERO_VIDEO_URL) { if (toggle) toggle.remove(); return; }
  video.muted = true;
  video.setAttribute("muted", "");
  video.autoplay = !reduce;
  video.src = cfg.HERO_VIDEO_URL;
  let userPaused = false;
  const tryPlay = () => { if (!reduce && !userPaused && video.paused) video.play().catch(() => {}); };
  video.addEventListener("canplay", tryPlay);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tryPlay(); });
  const setBtn = () => {
    if (!toggle) return;
    const playing = !video.paused;
    toggle.innerHTML = playing ? LI("pause") : LI("play");
    toggle.setAttribute("aria-label", t(playing ? "video_pause" : "video_play"));
    toggle.title = t(playing ? "video_pause" : "video_play");
  };
  video.addEventListener("play", setBtn);
  video.addEventListener("pause", setBtn);
  video.addEventListener("error", () => { video.removeAttribute("src"); if (toggle) toggle.remove(); });
  tryPlay();
  setBtn();
  if (toggle) toggle.addEventListener("click", () => {
    if (video.paused) { userPaused = false; video.play().catch(() => {}); }
    else { userPaused = true; video.pause(); }
  });
}

function hasCoords(l) { return typeof l.lat === "number" && typeof l.lng === "number"; }
function listingCoords(l) {
  if (hasCoords(l)) return [l.lat, l.lng];
  return CITY_CENTERS[l.city] || null;
}
function googleEmbedUrl(lat, lng, zoom = 15) {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&hl=${Lang.get()}&output=embed`;
}
function googleMapsLink(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

const AI = {
  _status: null,
  status() {
    if (!this._status) {
      this._status = Api.call("GET", "/api/ai/status")
        .catch(() => { this._status = null; return { sale: { ready: false, types: [] }, rent: { ready: false, types: [] } }; });
    }
    return this._status;
  },
  async supports(purpose, type) {
    const p = (await this.status())[purpose];
    return !!(p && p.ready && p.types.includes(type));
  },
  estimate(f) {
    return Api.call("POST", "/api/ai/estimate", {
      purpose: f.purpose, type: f.type, city: f.city, size: Number(f.size) || 0,
      beds: Number(f.beds) || 0, baths: Number(f.baths) || 0,
      ...(f.lat != null && f.lng != null ? { lat: f.lat, lng: f.lng } : {}),
    });
  },
  money(n, r) { return `${fmtPrice(n)}${r.period === "per_month" ? ` ${t("per_month")}` : ""}`; },
  noteText(n) {
    if (n.code === "size_range") return t("ai_note_size", { min: fmtNum(n.min), max: fmtNum(n.max) });
    if (n.code === "add_rooms") return t("ai_note_rooms");
    if (n.code === "low_conf") return t("ai_note_rough");
    if (n.code === "city_level" || n.code === "loc_unknown") return t("ai_note_city");
    return "";
  },
  compare(asking, r) {
    if (!(asking > 0)) return "";
    const pct = Math.round(((asking - r.estimate) / r.estimate) * 100);
    let cls = "mid", text;
    if (Math.abs(pct) < 5) { cls = "fair"; text = t("ai_vs_fair"); }
    else if (pct > 0) { cls = asking > r.high ? "high" : "mid"; text = t("ai_vs_above", { v: pct }); }
    else { cls = asking < r.low ? "low" : "mid"; text = t("ai_vs_below", { v: -pct }); }
    return `<div class="ai-vs ai-vs-${cls}">${esc(text)}</div>`;
  },
  resultHTML(r, asking) {
    const notes = r.notes.map((n) => AI.noteText(n)).filter(Boolean);
    return `
      ${r.rough ? `<div class="ai-test">${esc(t("ai_rough_note"))}</div>` : ""}
      <div class="ai-main">
        <small>${esc(t("ai_estimate"))}</small>
        <strong dir="auto">${esc(AI.money(r.estimate, r))}</strong>
      </div>
      <div class="ai-range" dir="auto">${esc(t("ai_range", { low: fmtNum(r.low), high: fmtNum(r.high) }))} ${esc(t("currency"))}</div>
      ${AI.compare(asking, r)}
      <div class="ai-meta">
        <span>${esc(t("ai_per_m2", { v: fmtNum(r.perM2) }))}</span>
        ${r.rough ? "" : `<span>${esc(t("ai_accuracy", { v: Math.round(r.errorPct) }))}</span>`}
      </div>
      ${notes.length ? `<ul class="ai-notes">${notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <small class="ai-disclaimer">${esc(t("ai_disclaimer"))}</small>`;
  },
  async mountDetails(box, l) {
    if (!box || !(await AI.supports(l.purpose, l.type)) || !box.isConnected) return;
    box.innerHTML = `
      <div class="ai-box-head"><span>${ICONS.ai}${esc(t("ai_title"))}</span><span class="ai-badge">AI</span></div>
      <p class="ai-sub">${esc(t("ai_sub_details"))}</p>
      <button type="button" class="btn btn-dark btn-sm" data-ai-run>${ICONS.ai}<span>${esc(t("ai_btn"))}</span></button>
      <div class="ai-out" data-ai-out aria-live="polite"></div>`;
    box.classList.remove("hidden");
    const btn = box.querySelector("[data-ai-run]");
    const out = box.querySelector("[data-ai-out]");
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      out.innerHTML = `<div class="ai-loading">${esc(t("ai_loading"))}</div>`;
      try {
        const r = await AI.estimate(l);
        out.innerHTML = AI.resultHTML(r, Number(l.price));
        btn.remove();
      } catch (err) {
        btn.disabled = false;
        out.innerHTML = `<div class="ai-error">${esc(t(err.message))}</div>`;
      }
    });
  },
};

function listingInsightHTML(l, coords) {
  const user = Auth.current();
  const canSeeAdvice = !!(user && ["investor", "broker", "admin"].includes(user.role));
  const a = Market.advice(l);
  const pos = Market.pricePosition(l);
  const statusKey = ListingInsights.statusKey(l);
  const days = ListingInsights.daysListed(l);
  const rank = Market.bestRank(l.city);
  const nearby = coords && typeof ServiceInsights !== "undefined"
    ? ServiceInsights.nearestServices(coords).sort((a, b) => (a.km == null ? 1e9 : a.km) - (b.km == null ? 1e9 : b.km))
    : [];
  const locale = Lang.get() === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const soldDate = l.sold && l.soldAt
    ? new Date(l.soldAt).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : "";
  const salePriceTxt = l.sold && l.soldPrice != null
    ? `${fmtPrice(l.soldPrice)}${l.purpose === "rent" ? ` ${t("per_month")}` : ""}` : "";
  const saleDiff = l.sold ? ListingInsights.saleDiffPct(l) : null;
  const saleResultTxt = l.sold && l.saleResult
    ? t(l.saleResult === "higher" ? "sale_higher" : l.saleResult === "lower" ? "sale_lower" : "sale_same") : "";
  const expiryTxt = l.sold ? ListingInsights.saleExpiryText(l) : "";
  return `
    <div class="detail-insights">
      <div class="di-grid">
        <div class="di-box">
          <small>${esc(t("insight_status"))}</small>
          <strong><span class="status-chip ${l.sold ? "sold" : "available"}">${esc(t(statusKey))}</span></strong>
          ${soldDate ? `<span>${esc(t("sold_on", { date: soldDate }))}</span>` : ""}
          ${salePriceTxt ? `<span class="di-sale">${esc(t("sold_for_price_label"))}: <bdi dir="ltr">${esc(salePriceTxt)}</bdi></span>` : ""}
          ${saleResultTxt ? `<span class="di-sale-result"><span class="status-chip sale-${esc(l.saleResult)}">${l.saleResult === "higher" ? ICONS.chart : l.saleResult === "lower" ? ICONS.priceDown : ICONS.check}${esc(saleResultTxt)}${saleDiff != null ? ` <bdi dir="ltr">(${saleDiff > 0 ? "+" : ""}${saleDiff}%)</bdi>` : ""}</span></span>` : ""}
          ${expiryTxt ? `<span class="di-expiry">${ICONS.clock}${esc(expiryTxt)}</span>` : ""}
        </div>
        <div class="di-box">
          <small>${esc(t("insight_age"))}</small>
          <strong>${esc(t(l.sold ? "sold_after_n" : "days_listed_n", { n: fmtNum(days) }))}</strong>
          ${ListingInsights.isStagnant(l) ? `<span class="status-chip stagnant">${esc(t("stagnant"))}</span>` : ""}
        </div>
        ${rank ? `<div class="di-box">
          <small>${esc(t("insight_best_district"))}</small>
          <strong>#${fmtNum(rank.rank)} ${esc(cityName(rank.city))}</strong>
          <span>${esc(t("best_score"))}: <bdi dir="ltr">${fmtNum(rank.score)}/100</bdi> · <bdi dir="ltr">${fmtNum(rank.score)}%</bdi></span>
        </div>` : ""}
      </div>
      ${canSeeAdvice && pos ? `<div class="advice-line ${pos.cls}">${ICONS.chart}<span><b>${esc(t("insight_advice"))}:</b> ${esc(t(pos.key, { p: fmtNum(pos.pct) }))}${a && (a.stagnant || a.overpriced) ? ` — ${esc(Market.adviceText(a))}` : ""}</span></div>` : ""}
      ${nearby.length ? `<div class="nearby-box">
        <h4>${ICONS.pin} ${esc(t("nearby_services_title"))}</h4>
        <div class="nearby-grid">${nearby.map((x) => `
          <div class="nearby-item">
            <span class="nearby-type">${ICONS[x.type] || ICONS.pin} ${esc(serviceTypeName(x.type))}</span>
            <strong>${esc(x.poi ? loc(x.poi.name) : "—")}</strong>
            <small>${esc(ServiceInsights.formatDistance(x.km))}</small>
          </div>`).join("")}</div>
      </div>` : ""}
    </div>`;
}

function openDetails(id) {
  const l = Listings.get(id);
  if (!l) return;
  const user = Auth.current();
  const fav = user && Favs.has(l.id);
  const images = (l.images && l.images.length) ? l.images : [];
  const coords = listingCoords(l);

  const panoBtn = l.pano || l.video
    ? `<div class="media-btns">
        ${l.video ? `<button type="button" class="pano-btn" data-open-video>${ICONS.play}<span>${esc(t("video_open"))}</span></button>` : ""}
        ${l.pano ? `<button type="button" class="pano-btn" data-open-pano>${ICONS.pano}<span>${esc(t("pano_open"))}</span></button>` : ""}
      </div>` : "";
  const gallery = images.length
    ? `<div class="gallery-main"><img id="galleryMain" src="${esc(images[0])}" alt="" onerror="imgFail(this)">${panoBtn}</div>
       ${images.length > 1 ? `<div class="gallery-thumbs">${images.map((src, i) =>
          `<img src="${esc(src)}" data-src="${esc(src)}" class="${i === 0 ? "active" : ""}" alt="" onerror="this.remove()">`).join("")}</div>` : ""}`
    : `<div class="gallery-main"><div class="img-fallback">${ICONS.house}</div>${panoBtn}</div>`;

  let investBox = "";
  const q = canInvest(user) ? Invest.quick(l) : null;
  if (q) {
    const grade = Invest.grade(q.net);
    const tile = (label, value, key) => `<div class="inv-tile${key ? ` inv-${key}` : ""}"><small>${esc(t(label))}</small><strong dir="auto">${esc(value)}</strong></div>`;
    investBox = `<div class="inv-box">
        <div class="inv-box-head">
          <span>${icon("calc")}${esc(t("invest_title"))}</span>
          ${grade ? `<span class="inv-grade g-${grade}">${esc(t(`inv_grade_${grade}`))}</span>` : ""}
        </div>
        <div class="inv-tiles">
          ${tile("inv_gross", Invest.fmtPct(q.gross))}
          ${tile("inv_net", Invest.fmtPct(q.net), "main")}
          ${tile("inv_payback", Invest.fmtYears(q.payback))}
          ${tile("inv_roi_n", Invest.fmtPct(q.roi))}
        </div>
        <div class="inv-box-foot">
          <small>${esc(t("inv_rent_est", { v: fmtPrice(q.rent) }))} · ${esc(t(`inv_src_${q.rentSource}`))}<br>${esc(t("inv_assume", { y: q.years, g: Invest.DEFAULTS.growthPct }))}</small>
          ${l.ownerId === user.id ? `<a class="btn btn-outline btn-sm" href="dashboard#calc=${encodeURIComponent(l.id)}">${ICONS.calc}<span>${esc(t("inv_open"))}</span></a>` : ""}
        </div>
      </div>`;
  }

  let contact;
  if (user) {
    const phone = String(l.phone || "").replace(/\D/g, "");
    const wa = phone.startsWith("0") ? `2${phone}` : phone;
    let chatBtn = "";
    if (Listings.isSeed(l.id)) chatBtn = `<small class="chat-note">${ICONS.message}${esc(t("chat_demo_note"))}</small>`;
    else if (l.ownerId !== user.id) chatBtn = `<button type="button" class="btn btn-outline btn-block" data-start-chat>${ICONS.message}${esc(t("chat_start"))}</button>`;
    contact = `
      <div class="owner"><span class="avatar">${esc((l.owner || "?").charAt(0))}</span>
        <div><small>${esc(t("listed_by"))}</small>${esc(l.owner || t("owner"))}</div></div>
      <div style="font-weight:800;font-size:18px;direction:ltr;text-align:center">${esc(l.phone || "")}</div>
      <a class="btn btn-primary btn-block" href="tel:${esc(phone)}">${ICONS.phone}${esc(t("call"))}</a>
      <a class="btn btn-whatsapp btn-block" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${icon("whatsapp", "font-size:19px")}${esc(t("whatsapp"))}</a>
      ${chatBtn}`;
  } else {
    contact = `
      <div style="text-align:center;color:var(--muted);font-weight:600">${icon("lock", "font-size:28px;display:block;margin:0 auto 8px;color:var(--yellow-dark)")}${esc(t("login_to_contact"))}</div>
      <a class="btn btn-primary btn-block" href="auth?next=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}#login">${esc(t("login"))}</a>`;
  }

  const facts = [
    [typeName(l.type), t("type")],
    [`${fmtNum(l.size)} ${t("sqm")}`, t("area")],
    [l.beds || "—", t("beds")],
    [l.baths || "—", t("baths")],
  ];

  const { el } = openModal(`
    ${gallery}
    <div class="modal-pad">
      <div class="detail-grid">
        <div>
          <div class="detail-head">
            <span class="prop-tag ${l.purpose === "rent" ? "rent" : ""}" style="position:static;display:inline-block;margin-bottom:10px">${esc(t(l.purpose === "rent" ? "for_rent" : "for_sale"))}</span>
            ${l.sold ? `<span class="status-chip sold" style="margin-inline-start:6px;vertical-align:3px">${esc(t(ListingInsights.statusKey(l)))}</span>` : ""}
            ${Moderation.isVerified(l) ? `<span class="verified-badge" style="margin-inline-start:6px;vertical-align:2px">${ICONS.verified}${esc(t("verified"))}</span>` : ""}
            <h2>${esc(loc(l.title))}</h2>
            <div class="prop-loc">${ICONS.pin}<span>${esc(loc(l.address))} — ${esc(cityName(l.city))}</span></div>
          </div>
          <div class="detail-price">${priceHTML(l)}</div>
          <div class="detail-facts">${facts.map(([v, k]) => `<div class="fact"><strong>${esc(v)}</strong><small>${esc(k)}</small></div>`).join("")}</div>
          ${listingInsightHTML(l, coords)}
          ${investBox}
          <div class="ai-box hidden" data-ai-box></div>
          <h3 style="margin:0 0 6px">${esc(t("description"))}</h3>
          <p style="margin:0;color:var(--ink-2);white-space:pre-line">${esc(loc(l.desc))}</p>
          ${priceHistoryHTML(l)}
          ${coords ? `
          <h3 style="margin:22px 0 8px">${icon("map", "color:var(--yellow-dark)")} ${esc(t("location_title"))}</h3>
          <div class="detail-map">
            <iframe src="${esc(googleEmbedUrl(coords[0], coords[1]))}" referrerpolicy="no-referrer-when-downgrade" title="${esc(t("location_title"))}" allowfullscreen></iframe>
          </div>
          ${hasCoords(l) ? "" : `<small class="hint">${esc(t("location_approx"))}</small>`}
          <div class="btn-row" style="margin-top:10px">
            <a class="btn btn-outline btn-sm" href="${esc(googleMapsLink(coords[0], coords[1]))}" target="_blank" rel="noopener">${ICONS.external}<span>${esc(t("open_gmaps"))}</span></a>
            <a class="btn btn-ghost btn-sm" href="map?focus=${encodeURIComponent(l.id)}">${ICONS.crosshairs}<span>${esc(t("nearby_on_map"))}</span></a>
          </div>` : ""}
        </div>
        <aside class="contact-card">
          ${canEditListing(l, user) ? `<a class="btn btn-dark btn-block" href="sell?edit=${encodeURIComponent(l.id)}&next=${encodeURIComponent(location.pathname.split("/").pop() + location.search + location.hash)}">${ICONS.edit}${esc(t("edit_listing"))}</a>` : ""}
          ${contact}
          <button class="btn btn-ghost btn-block fav-text-btn ${fav ? "on" : ""}" type="button" data-fav-modal="${esc(l.id)}">
            ${ICONS.heart}
            <span>${esc(t(fav ? "fav_remove" : "fav_add"))}</span>
          </button>
          ${canCompare(user) ? `<button class="btn btn-ghost btn-block cmp-text-btn ${Compare.has(l.id) ? "on" : ""}" type="button" data-compare-modal="${esc(l.id)}">
            ${ICONS.compare}<span>${esc(t(Compare.has(l.id) ? "compare_remove" : "compare_add"))}</span>
          </button>` : ""}
        </aside>
      </div>
    </div>`);

  el.querySelectorAll(".gallery-thumbs img").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const main = el.querySelector("#galleryMain");
      if (main) main.src = thumb.dataset.src;
      el.querySelectorAll(".gallery-thumbs img").forEach((x) => x.classList.toggle("active", x === thumb));
    });
  });
  el.addEventListener("click", async (e) => {
    const reset = e.target.closest("[data-reset-history]");
    if (!reset) return;
    if (!confirm(t("reset_history_confirm"))) return;
    reset.disabled = true;
    try {
      await Listings.resetHistory(reset.dataset.resetHistory);
      toast(t("reset_history_done"), "success");
      const section = el.querySelector(".price-history");
      const fresh = Listings.get(reset.dataset.resetHistory);
      if (section && fresh) { section.outerHTML = priceHistoryHTML(fresh); bindPriceChart(el); }
    } catch (err) {
      reset.disabled = false;
      toast(t(err.message), "error");
    }
  });
  const favBtn = el.querySelector("[data-fav-modal]");
  favBtn.addEventListener("click", () => {
    const on = handleFav(l.id);
    if (on === null) return;
    favBtn.classList.toggle("on", on);
    favBtn.querySelector("span").textContent = t(on ? "fav_remove" : "fav_add");
  });
  const panoOpen = el.querySelector("[data-open-pano]");
  if (panoOpen) panoOpen.addEventListener("click", () => openPano(l.pano, loc(l.title)));
  const videoOpen = el.querySelector("[data-open-video]");
  if (videoOpen) videoOpen.addEventListener("click", () => openVideo(l.video, loc(l.title)));
  const chatStart = el.querySelector("[data-start-chat]");
  if (chatStart) chatStart.addEventListener("click", async () => {
    chatStart.disabled = true;
    try {
      const { chat } = await Api.call("POST", "/api/chats", { listingId: l.id });
      location.href = `messages?c=${encodeURIComponent(chat.id)}`;
    } catch (err) {
      chatStart.disabled = false;
      toast(t(err.message), "error");
    }
  });
  bindPriceChart(el);
  AI.mountDetails(el.querySelector("[data-ai-box]"), l);
}

let pannellumReady = null;
function loadPannellum() {
  if (!pannellumReady) {
    loadCssOnce("https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.css");
    pannellumReady = loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/pannellum/2.5.6/pannellum.js")
      .catch((e) => { pannellumReady = null; throw e; });
  }
  return pannellumReady;
}
function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => reject(new Error("err_network"));
    document.head.appendChild(s);
  });
}
function loadCssOnce(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  document.head.appendChild(l);
}
async function openPano(src, title = "") {
  const { el, close } = openModal(`
    <div class="pano-wrap">
      <div class="pano-head">${ICONS.pano}<strong>${esc(t("pano_title"))}</strong>${title ? `<span>${esc(title)}</span>` : ""}</div>
      <div class="pano-view" id="panoView" dir="ltr"><div class="map-loading">${esc(t("pano_loading"))}</div></div>
      <small class="pano-hint">${esc(t("pano_hint"))}</small>
    </div>`, { size: "lg" });
  el.classList.add("modal-pano");
  try {
    await loadPannellum();
    const host = el.querySelector("#panoView");
    if (!host) return;
    host.innerHTML = "";
    window.pannellum.viewer(host, {
      type: "equirectangular",
      panorama: src,
      autoLoad: true,
      autoRotate: -2,
      autoRotateInactivityDelay: 4000,
      showZoomCtrl: true,
      showFullscreenCtrl: true,
      compass: false,
      hfov: 105,
      strings: { loadingLabel: t("pano_loading"), loadButtonLabel: t("pano_open") },
    });
  } catch (e) {
    const host = el.querySelector("#panoView");
    if (host) host.innerHTML = `<div class="map-loading">${esc(t("pano_error"))}</div>`;
    else close();
  }
}

function videoPlayerHTML(v) {
  if (!v) return "";
  if (v.type === "youtube") {
    return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0&autoplay=1" title="${esc(t("video_title"))}"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }
  return `<video src="${esc(v.url)}" controls autoplay playsinline preload="metadata"></video>`;
}
function openVideo(v, title = "") {
  const { el } = openModal(`
    <div class="pano-wrap">
      <div class="pano-head">${ICONS.video}<strong>${esc(t("video_title"))}</strong>${title ? `<span>${esc(title)}</span>` : ""}</div>
      <div class="video-view">${videoPlayerHTML(v)}</div>
    </div>`, { size: "lg" });
  el.classList.add("modal-pano");
}
function parseYouTube(url) {
  const s = String(url || "").trim();
  const m = s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? `youtube:${m[1]}` : null;
}

function openPriceEditor(l) {
  const { el, close } = openModal(`
    <form class="modal-pad" novalidate>
      <h2 style="margin:0 0 6px;font-size:22px">${ICONS.edit} ${esc(t("edit_price"))}</h2>
      <p class="hint" style="margin:0 0 14px">${esc(loc(l.title))}</p>
      <div class="form-group">
        <label for="newPrice">${esc(t(l.purpose === "rent" ? "l_price_rent" : "l_price"))}</label>
        <input class="input" id="newPrice" type="number" min="1" step="1000" dir="ltr" value="${esc(l.price)}">
        <small class="hint">${esc(t("edit_price_hint"))}</small>
      </div>
      <div class="alert alert-error hidden" data-error></div>
      <div class="btn-row" style="justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-cancel>${esc(t("cancel"))}</button>
        <button type="submit" class="btn btn-primary">${esc(t("save"))}</button>
      </div>
    </form>`, { size: "sm" });
  const f = el.querySelector("form");
  el.querySelector("[data-cancel]").addEventListener("click", close);
  const input = el.querySelector("#newPrice");
  input.select();
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const price = Number(input.value);
    const box = f.querySelector("[data-error]");
    if (!(price > 0)) { box.textContent = t("err_required"); box.classList.remove("hidden"); return; }
    const btn = f.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await Listings.setPrice(l.id, price);
      close();
      toast(t("price_updated"), "success");
    } catch (err) {
      btn.disabled = false;
      box.textContent = t(err.message);
      box.classList.remove("hidden");
    }
  });
}

function priceHistoryHTML(l) {
  const pts = (l.priceHistory || []).filter((p) => p && p.price && p.at);
  if (!pts.length) return "";
  const per = l.purpose === "rent" ? ` ${t("per_month")}` : "";
  const locale = Lang.get() === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const fmtDate = (iso, opts = { month: "short", year: "numeric" }) => new Date(iso).toLocaleDateString(locale, opts);
  const first = pts[0].price;
  const last = pts[pts.length - 1].price;
  const pct = first ? Math.round(((last - first) / first) * 1000) / 10 : 0;
  const trend = pts.length < 2 || pct === 0
    ? `<span class="ph-trend flat">${esc(t("hist_flat"))}</span>`
    : `<span class="ph-trend ${pct < 0 ? "down" : "up"}">${pct < 0 ? ICONS.priceDown : ICONS.chart}${esc(t(pct < 0 ? "hist_down" : "hist_up", { v: Math.abs(pct) }))}</span>`;

  const W = 560; const H = 170; const padL = 12; const padR = 12; const padT = 18; const padB = 30;
  const times = pts.map((p) => new Date(p.at).getTime());
  const t0 = Math.min(...times); const t1 = Math.max(...times);
  const prices = pts.map((p) => p.price);
  let lo = Math.min(...prices); let hi = Math.max(...prices);
  if (lo === hi) { lo *= 0.95; hi *= 1.05; }
  const span = hi - lo; lo -= span * 0.15; hi += span * 0.15;
  const x = (tm) => (t1 === t0 ? W / 2 : padL + ((tm - t0) / (t1 - t0)) * (W - padL - padR));
  const y = (p) => padT + (1 - (p - lo) / (hi - lo)) * (H - padT - padB);
  let d = "";
  pts.forEach((p, i) => {
    const px = x(times[i]); const py = y(p.price);
    if (i === 0) d += `M${px.toFixed(1)},${py.toFixed(1)}`;
    else d += ` H${px.toFixed(1)} V${py.toFixed(1)}`;
  });
  const lastX = x(times[times.length - 1]);
  const area = `${d} V${H - padB} H${x(times[0]).toFixed(1)} Z`;
  const dots = pts.map((p, i) => `
    <circle class="ph-dot${i === pts.length - 1 ? " last" : ""}" cx="${x(times[i]).toFixed(1)}" cy="${y(p.price).toFixed(1)}" r="${i === pts.length - 1 ? 5.5 : 4}"
      tabindex="0" data-ph="${i}"><title>${esc(fmtDate(p.at, { day: "numeric", month: "short", year: "numeric" }))}: ${esc(fmtPrice(p.price) + per)}</title></circle>`).join("");
  const labels = pts.length > 1
    ? `<text x="${x(times[0]).toFixed(1)}" y="${H - 8}" text-anchor="start" class="ph-axis">${esc(fmtDate(pts[0].at))}</text>
       <text x="${lastX.toFixed(1)}" y="${H - 8}" text-anchor="end" class="ph-axis">${esc(fmtDate(pts[pts.length - 1].at))}</text>` : "";

  const rows = [...pts].reverse().map((p, i, arr) => {
    const prev = arr[i + 1];
    const diff = prev ? p.price - prev.price : 0;
    const chip = !prev ? `<span class="ph-chip">${esc(t("hist_listed"))}</span>`
      : `<span class="ph-chip ${diff < 0 ? "down" : "up"}">${diff < 0 ? "−" : "+"}${esc(fmtNum(Math.abs(diff)))}</span>`;
    return `<li><span>${esc(fmtDate(p.at, { day: "numeric", month: "short", year: "numeric" }))}</span><strong>${esc(fmtPrice(p.price))}</strong>${chip}</li>`;
  }).join("");

  return `
    <section class="price-history">
      <div class="ph-head">
        <h3>${ICONS.history} ${esc(t("hist_title"))}</h3>
        ${trend}
        ${Auth.current() && Auth.current().role === "admin" && !Listings.isSeed(l.id) ? `<button type="button" class="btn btn-ghost btn-sm ph-reset" data-reset-history="${esc(l.id)}">${ICONS.history}${esc(t("reset_history"))}</button>` : ""}
      </div>
      ${pts.length > 1 ? `
      <div class="ph-chart">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("hist_title"))}" direction="ltr" style="direction:ltr">
          <line x1="${padL}" x2="${W - padR}" y1="${H - padB}" y2="${H - padB}" class="ph-base"/>
          <path d="${area}" class="ph-area"/>
          <path d="${d}" class="ph-line"/>
          ${dots}
          ${labels}
        </svg>
        <div class="ph-tip hidden" aria-hidden="true"></div>
      </div>` : `<p class="hint" style="margin:0 0 8px">${esc(t("hist_single"))}</p>`}
      <ul class="ph-list">${rows}</ul>
    </section>`;
}
function bindPriceChart(root) {
  const chart = root.querySelector(".ph-chart");
  if (!chart) return;
  const tip = chart.querySelector(".ph-tip");
  const show = (dot) => {
    const title = dot.querySelector("title");
    if (!title) return;
    tip.textContent = title.textContent;
    const box = chart.getBoundingClientRect();
    const r = dot.getBoundingClientRect();
    tip.style.left = `${r.left + r.width / 2 - box.left}px`;
    tip.style.top = `${r.top - box.top}px`;
    tip.classList.remove("hidden");
  };
  chart.querySelectorAll(".ph-dot").forEach((dot) => {
    dot.addEventListener("mouseenter", () => show(dot));
    dot.addEventListener("focus", () => show(dot));
    dot.addEventListener("mouseleave", () => tip.classList.add("hidden"));
    dot.addEventListener("blur", () => tip.classList.add("hidden"));
  });
}

function handleFav(id) {
  if (!Auth.current()) { toast(t("fav_login")); return null; }
  const on = Favs.toggle(id);
  toast(t(on ? "fav_added" : "fav_removed"), "success");
  document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach((b) => {
    b.classList.toggle("on", on);
    b.setAttribute("aria-label", t(on ? "fav_remove" : "fav_add"));
  });
  return on;
}

document.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) { e.stopPropagation(); handleFav(favBtn.dataset.fav); return; }

  const cmpBtn = e.target.closest("[data-compare], [data-compare-modal]");
  if (cmpBtn) { e.stopPropagation(); handleCompare(cmpBtn.dataset.compare || cmpBtn.dataset.compareModal); return; }

  const mcClose = e.target.closest("[data-mc-close]");
  if (mcClose) {
    e.stopPropagation();
    Market._openCity = null;
    const chart = mcClose.closest(".mc-chart");
    if (chart) {
      chart.querySelectorAll("[data-mc-city]").forEach((b) => { b.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });
      chart.querySelectorAll("[data-mc-panel]").forEach((p) => { p.hidden = true; });
    }
    return;
  }

  const mcRow = e.target.closest("[data-mc-city]");
  if (mcRow) {
    e.stopPropagation();
    const city = mcRow.dataset.mcCity;
    const chart = mcRow.closest(".mc-chart");
    const nextCity = mcRow.getAttribute("aria-expanded") === "true" ? null : city;
    Market._openCity = nextCity;
    if (chart) {
      chart.querySelectorAll("[data-mc-city]").forEach((b) => {
        const on = b.dataset.mcCity === nextCity;
        b.classList.toggle("open", on);
        b.setAttribute("aria-expanded", String(on));
        const panel = chart.querySelector(`[data-mc-panel="${CSS.escape(b.dataset.mcCity)}"]`);
        if (panel) panel.hidden = !on;
      });
    }
    return;
  }

  const card = e.target.closest("[data-prop-id]");
  if (card) { openDetails(card.dataset.propId); return; }

  const action = e.target.closest("[data-action]");
  if (action) {
    const a = action.dataset.action;
    if (a === "lang") Lang.toggle();
    if (a === "menu") document.getElementById("mainNav").classList.toggle("open");
    if (a === "logout") {
      action.disabled = true;
      Auth.logout().then(() => {
        sessionStorage.setItem("aqarak_flash", t("logged_out"));
        location.href = "/";
      });
    }
    return;
  }

  const userBtn = e.target.closest(".user-btn");
  const menu = document.querySelector(".user-menu");
  if (userBtn) { menu.classList.toggle("open"); setNotifOpen(false); return; }
  if (menu && !e.target.closest(".user-menu")) menu.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.matches && e.target.matches("[data-prop-id]")) openDetails(e.target.dataset.propId);
});

renderHeader();
renderFooter();
applyI18n();
renderCompareTray();

(function () {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

document.addEventListener("DOMContentLoaded", () => {
  if (!("IntersectionObserver" in window)) return;
  const targets = [...document.querySelectorAll("main .section, main .stats-band, main .cta")]
    .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  if (!targets.length) return;
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach((el) => io.observe(el));
});

if (!window.__aqarakRedirecting && document.body.dataset.page !== "auth") {
  const before = JSON.stringify(Auth.current());
  if (Auth.current()) {
    Listings.sync();
    Favs.sync();
    Notifs.sync();
    setInterval(() => { if (!document.hidden) Notifs.sync(); }, 45000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) { Notifs.sync(); Listings.sync(); }
    });
  }
  Auth.refresh().then((user) => {
    if (!user) {
      const here = location.pathname.split("/").pop() || "/";
      location.replace(`auth?next=${encodeURIComponent(here + location.search + location.hash)}#login`);
    } else if (JSON.stringify(user) !== before) {
      location.reload();
    }
  });
}

try {
  const flash = window.__aqarakRedirecting ? null : sessionStorage.getItem("aqarak_flash");
  if (flash) { sessionStorage.removeItem("aqarak_flash"); setTimeout(() => toast(flash, "success"), 150); }
} catch (e) {  }
