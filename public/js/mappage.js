(function () {
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const focusId = params.get("focus");

  document.querySelectorAll("[data-ico]").forEach((el) => { el.outerHTML = ICONS[el.dataset.ico]; });
  document.querySelector(".circle-ico").outerHTML = ICONS.circle;
  $("typeSel").innerHTML = `<option value="">${esc(t("any_type"))}</option>` +
    Object.keys(TYPES).map((k) => `<option value="${k}">${esc(typeName(k))}</option>`).join("");

  const state = {
    purpose: "", type: "", budget: "", shape: null, tool: null, activeId: focusId || null,
    services: new Set(typeof DEFAULT_SERVICE_TYPES !== "undefined" ? DEFAULT_SERVICE_TYPES : Object.keys(SERVICE_TYPES)),
  };
  let map = null;
  let drawing = null;
  const markers = new Map();
  const poiMarkers = new Map();
  let serviceLines = [];

  function renderServiceChips() {
    $("serviceToggles").innerHTML = Object.keys(SERVICE_TYPES).map((type) => {
      const on = state.services.has(type);
      const count = SERVICE_POIS.filter((p) => p.type === type).length;
      return `<button type="button" class="service-chip${on ? " active" : ""}" data-service="${type}" aria-pressed="${on ? "true" : "false"}">
        ${ICONS[type] || ICONS.pin}<span>${esc(serviceTypeName(type))}</span><small>${fmtNum(count)}</small>
      </button>`;
    }).join("");
  }
  renderServiceChips();

  function filtered() {
    const max = Number(state.budget) || 0;
    return Listings.all().filter((l) => {
      if (!listingCoords(l)) return false;
      if (state.purpose && l.purpose !== state.purpose) return false;
      if (state.type && l.type !== state.type) return false;
      if (max && l.price > max) return false;
      return true;
    });
  }
  const inside = (l) => shapeContains(state.shape, listingCoords(l));

  function renderMarkers() {
    markers.forEach(({ marker }) => marker.remove());
    markers.clear();
    filtered().forEach((l) => {
      const [lat, lng] = listingCoords(l);
      const el = document.createElement("button");
      el.type = "button";
      el.className = `map-price ${l.purpose}`;
      el.innerHTML = `${ICONS[TYPE_ICON[l.type]] || ICONS.house}<span>${esc(fmtShortPrice(l.price))}</span>`;
      el.title = `${loc(l.title)} — ${fmtShortPrice(l.price)}`;
      if (state.shape && !inside(l)) el.classList.add("dim");
      const marker = map.addMarker(lat, lng, el, () => selectListing(l.id, true));
      markers.set(l.id, { marker, el });
    });
    highlight(state.activeId);
    updateCompact();
    renderServiceLines();
  }

  function renderServices() {
    poiMarkers.forEach(({ marker }) => marker.remove());
    poiMarkers.clear();
    if (!map) return;
    SERVICE_POIS.forEach((poi) => {
      if (!state.services.has(poi.type)) return;
      const el = document.createElement("button");
      el.type = "button";
      el.className = `map-poi ${poi.type}`;
      el.innerHTML = `${ICONS[poi.type] || ICONS.pin}<span class="map-poi-name">${esc(loc(poi.name))}</span>`;
      el.title = `${loc(poi.name)} — ${serviceTypeName(poi.type)}`;
      const marker = map.addMarker(poi.lat, poi.lng, el, () => {
        const active = state.activeId ? Listings.get(state.activeId) : null;
        const coords = active ? listingCoords(active) : null;
        const km = coords ? ServiceInsights.distanceKm(coords, [poi.lat, poi.lng]) : null;
        toast(`${loc(poi.name)} · ${serviceTypeName(poi.type)}${km != null ? ` · ${ServiceInsights.formatDistance(km)} ${t("from_selected")}` : ""}`);
      });
      poiMarkers.set(poi.id, { marker, el });
    });
  }

  function clearServiceLines() {
    serviceLines.forEach((line) => line.remove());
    serviceLines = [];
  }

  // خطوط من العقار المحدد لأقرب خدمة من كل نوع — مسارات واقعية على الطرق (OSRM)
  // بيظهر خط مستقيم مقفور مؤقتاً وبعدين يتبدأ بالمسار الفعلي لما يتوصّل
  let lineToken = 0;
  function renderServiceLines() {
    const token = ++lineToken;
    clearServiceLines();
    if (!map || !state.activeId) return;
    const l = Listings.get(state.activeId);
    const coords = l ? listingCoords(l) : null;
    if (!coords) return;

    const targets = Object.keys(SERVICE_TYPES)
      .filter((type) => state.services.has(type))
      .map((type) => {
        const best = ServiceInsights.nearestService(coords, type);
        return best ? { type, poi: best.poi, km: best.km } : null;
      })
      .filter(Boolean);
    if (!targets.length) return;

    const draw = (item, route) => {
      const color = SERVICE_TYPES[item.type].color;
      const label = route
        ? `${ServiceInsights.formatDistance(route.distanceKm)} · ${esc(t("route_minutes", { n: route.durationMin }))}`
        : ServiceInsights.formatDistance(item.km);
      const line = map.drawLine(
        route ? route.path[0] : coords,
        route ? route.path[route.path.length - 1] : [item.poi.lat, item.poi.lng],
        { color, label, path: route ? route.path : null, dashed: !route }
      );
      if (line) serviceLines.push(line);
      return line;
    };

    const entries = targets.map((item) => ({ item, line: draw(item, null) }));

    let i = 0;
    const worker = async () => {
      while (i < entries.length) {
        if (token !== lineToken) return;
        const entry = entries[i++];
        const route = await RoutePlanner.between(coords, [entry.item.poi.lat, entry.item.poi.lng]);
        if (token !== lineToken) return;
        if (entry.line) {
          entry.line.remove();
          const k = serviceLines.indexOf(entry.line);
          if (k > -1) serviceLines.splice(k, 1);
        }
        if (token !== lineToken) return;
        entry.line = draw(entry.item, route);
      }
    };
    Promise.all(Array.from({ length: Math.min(3, entries.length) }, worker));
  }

  function bestForList() {
    const base = filtered();
    const pool = base.length ? base : Listings.all().filter((l) => listingCoords(l));
    return pool
      .map((l) => ({ l, service: ServiceInsights.serviceScore(listingCoords(l)) }))
      .sort((a, b) => b.service - a.service || String(a.l.id).localeCompare(String(b.l.id)))
      .map((x, i) => ({ ...x, rank: i + 1, total: pool.length }));
  }

  function renderBestProps(rows) {
    const top = (rows || bestForList()).slice(0, 6);
    const host = $("bestAreas");
    if (!top.length) { host.innerHTML = ""; return; }
    host.innerHTML = `
      <div class="map-best-head">
        <strong>${ICONS.star} ${esc(t("map_rank_title"))}</strong>
        <small>${esc(t("map_rank_sub"))}</small>
      </div>
      <div class="map-best-list">${top.map((r) => `
        <button type="button" class="best-row" data-best-id="${esc(r.l.id)}" title="${esc(loc(r.l.title))}">
          <span class="rank-badge ${r.rank <= 3 ? "top" : ""}">#${fmtNum(r.rank)}</span>
          <span class="best-main">
            <strong>${esc(loc(r.l.title))}</strong>
            <small>${esc(cityName(r.l.city))} · ${esc(fmtPrice(r.l.price))}${r.l.purpose === "rent" ? ` ${esc(t("per_month"))}` : ""}</small>
          </span>
          <span class="best-score" title="${esc(t("services_score_n", { n: fmtNum(r.service) }))}">${fmtNum(r.service)}<small class="score-pct">${fmtNum(r.service)}%</small></span>
        </button>`).join("")}</div>`;
  }

  function updateCompact() {
    if (!map) return;
    $("map").classList.toggle("map-compact", map.getZoom() < 16 && markers.size > 30);
  }

  function highlight(id) {
    markers.forEach(({ marker, el }, key) => {
      const on = key === id;
      el.classList.toggle("active", on);
      marker.setOnTop(on);
    });
    document.querySelectorAll(".map-card").forEach((c) => c.classList.toggle("active", c.dataset.propId === id));
  }

  function selectListing(id, scrollList) {
    state.activeId = id;
    highlight(id);
    renderServiceLines();
    if (scrollList) {
      const card = document.querySelector(`.map-card[data-prop-id="${CSS.escape(id)}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderList(bestRows) {
    const all = filtered();
    const list = (state.shape ? all.filter(inside) : all)
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    const ranks = {};
    (bestRows || bestForList()).forEach((r) => { ranks[r.l.id] = r; });

    $("resultTitle").textContent = t(state.shape ? "in_area" : "on_map", { n: fmtNum(list.length) });
    $("resultSub").textContent = state.shape && state.shape.type === "circle"
      ? t("radius_km", { v: (state.shape.radius / 1000).toFixed(1) }) : "";

    $("results").innerHTML = list.length ? list.map((l) => {
      const coords = listingCoords(l);
      const rank = ranks[l.id];
      const services = coords ? ServiceInsights.nearestServices(coords)
        .filter((x) => x.km != null)
        .sort((a, b) => a.km - b.km)
        .slice(0, 5) : [];
      const svcHTML = services.map((x) =>
        `<span class="map-svc ${x.type}" title="${esc(`${serviceTypeName(x.type)}: ${loc(x.poi.name)} — ${ServiceInsights.formatDistance(x.km)}`)}">
          ${ICONS[x.type] || ICONS.pin}<b>${esc(ServiceInsights.formatDistance(x.km))}</b>
        </span>`).join("");
      return `
      <article class="map-card${l.sold ? " is-sold" : ""}" data-prop-id="${esc(l.id)}" tabindex="0">
        <span class="mini-thumb">${l.images && l.images[0]
          ? `<img src="${esc(l.images[0])}" alt="" loading="lazy" onerror="imgFail(this)">`
          : `<span class="img-fallback">${ICONS.house}</span>`}</span>
        <div>
          <div class="map-card-price">${priceHTML(l)}${l.sold ? ` <span class="status-chip sold">${esc(t(ListingInsights.statusKey(l)))}</span>` : ""}</div>
          <strong>${esc(loc(l.title))}</strong>
          <small>${ICONS[TYPE_ICON[l.type]]} ${esc(typeName(l.type))} · ${esc(cityName(l.city))}${rank ? ` · ${esc(t("rank_n", { n: fmtNum(rank.rank) }))}` : ""}</small>
        </div>
        ${svcHTML ? `<div class="map-card-services">${svcHTML}</div>` : ""}
        <span class="prop-tag ${l.purpose === "rent" ? "rent" : ""}">${esc(t(l.purpose === "rent" ? "for_rent" : "for_sale"))}</span>
      </article>`;
    }).join("")
      : `<div class="empty">${ICONS.search}<div>${esc(t(state.shape ? "no_in_area" : "no_results"))}</div></div>`;

    document.querySelectorAll(".map-card").forEach((card) => {
      card.addEventListener("mouseenter", () => selectListing(card.dataset.propId, false));
    });
    highlight(state.activeId);
  }

  function renderAll() {
    const best = bestForList();
    renderMarkers();
    renderServices();
    renderBestProps(best);
    renderList(best);
  }

  function setTool(tool) {
    state.tool = tool;
    document.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === tool));
    $("mapHint").textContent = t(tool === "pen" ? "hint_pen" : tool === "circle" ? "hint_circle" : "hint_idle");
  }

  function startTool(tool) {
    if (!map) return;
    if (drawing) { drawing.cancel(); drawing = null; }
    if (state.tool === tool) { setTool(null); return; }
    setTool(tool);
    drawing = GeoMap.startDrawing(map, tool, (result) => {
      drawing = null;
      setTool(null);
      if (!result) { toast(t("hint_small")); return; }
      if (state.shape) state.shape.shape.remove();
      state.shape = result;
      $("mapHint").textContent = t("hint_idle");
      document.querySelector('[data-tool="clear"]').disabled = false;
      renderAll();
    });
  }

  function clearShape() {
    if (state.shape) state.shape.shape.remove();
    state.shape = null;
    document.querySelector('[data-tool="clear"]').disabled = true;
    renderAll();
  }

  document.querySelector(".map-tools").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tool]");
    if (!b || b.disabled) return;
    if (b.dataset.tool === "clear") clearShape(); else startTool(b.dataset.tool);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawing) { drawing.cancel(); drawing = null; setTool(null); }
  });

  $("purposeSeg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-purpose]");
    if (!b) return;
    state.purpose = b.dataset.purpose;
    document.querySelectorAll("#purposeSeg [data-purpose]").forEach((x) => x.classList.toggle("active", x === b));
    renderAll();
  });
  $("typeSel").addEventListener("change", (e) => { state.type = e.target.value; renderAll(); });
  $("budgetInput").addEventListener("input", (e) => { state.budget = e.target.value; renderAll(); });

  $("serviceToggles").addEventListener("click", (e) => {
    const b = e.target.closest("[data-service]");
    if (!b) return;
    const type = b.dataset.service;
    if (state.services.has(type)) state.services.delete(type); else state.services.add(type);
    const on = state.services.has(type);
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    renderServices();
    renderServiceLines();
  });

  $("bestAreas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-best-id]");
    if (!b || !map) return;
    const l = Listings.get(b.dataset.bestId);
    const coords = l && listingCoords(l);
    if (!coords) return;
    map.setView(coords, 16);
    selectListing(l.id, true);
    $("map").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.addEventListener("listings:changed", () => {
    if (map) { renderAll(); return; }
    const best = bestForList();
    renderBestProps(best);
    renderList(best);
  });

  renderList();
  GeoMap.create($("map"), { center: MAP_CENTER, zoom: MAP_ZOOM, gestures: "greedy" })
    .then((m) => {
      map = m;
      $("map").querySelector(".map-loading")?.remove();
      $("osmNote").classList.toggle("hidden", m.engine !== "osm");
      renderAll();
      map.onZoom(updateCompact);
      const focus = focusId && Listings.get(focusId);
      if (focus && listingCoords(focus)) {
        map.setView(listingCoords(focus), 16);
        selectListing(focus.id, true);
      } else {
        map.fitPoints(filtered().map(listingCoords), 15);
      }
      // الخدمات من Google Places (لو فيه Google Maps API key) بدل القايمة المحلية
      ServiceData.load().then((ok) => {
        if (!ok) return;
        renderServiceChips();
        const hint = document.querySelector(".map-services-head small");
        if (hint) hint.textContent = t("services_from_google");
        renderAll();
      });
    })
    .catch(() => {
      $("map").innerHTML = `<div class="map-loading">${esc(t("map_error"))}</div>`;
    });
})();
