(function () {
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const focusId = params.get("focus");

  document.querySelectorAll("[data-ico]").forEach((el) => { el.outerHTML = ICONS[el.dataset.ico]; });
  document.querySelector(".circle-ico").outerHTML = ICONS.circle;
  $("typeSel").innerHTML = `<option value="">${esc(t("any_type"))}</option>` +
    Object.keys(TYPES).map((k) => `<option value="${k}">${esc(typeName(k))}</option>`).join("");

  const state = {
    purpose: "", type: "", shape: null, tool: null, activeId: focusId || null,
    services: new Set(Object.keys(SERVICE_TYPES)),
  };
  let map = null;
  let drawing = null;
  const markers = new Map();
  const poiMarkers = new Map();

  $("serviceToggles").innerHTML = Object.keys(SERVICE_TYPES).map((type) => {
    const count = SERVICE_POIS.filter((p) => p.type === type).length;
    return `<button type="button" class="service-chip active" data-service="${type}" aria-pressed="true">
      ${ICONS[type] || ICONS.pin}<span>${esc(serviceTypeName(type))}</span><small>${fmtNum(count)}</small>
    </button>`;
  }).join("");

  function filtered() {
    return Listings.all().filter((l) => {
      if (!listingCoords(l)) return false;
      if (state.purpose && l.purpose !== state.purpose) return false;
      if (state.type && l.type !== state.type) return false;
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

  function bestForList() {
    const base = filtered();
    return Market.bestDistricts(base.length ? base : Listings.all());
  }

  function renderBestAreas(rows) {
    const top = (rows || bestForList()).slice(0, 6);
    const host = $("bestAreas");
    if (!top.length) { host.innerHTML = ""; return; }
    host.innerHTML = `
      <div class="map-best-head">
        <strong>${ICONS.star} ${esc(t("map_rank_title"))}</strong>
        <small>${esc(t("map_rank_sub"))}</small>
      </div>
      <div class="map-best-list">${top.map((r) => `
        <button type="button" class="best-row" data-best-city="${esc(r.city)}" title="${esc(cityName(r.city))}">
          <span class="rank-badge ${r.rank <= 3 ? "top" : ""}">#${fmtNum(r.rank)}</span>
          <span class="best-main">
            <strong>${esc(cityName(r.city))}</strong>
            <small>${esc(t("services_score_n", { n: fmtNum(r.service) }))} · ${esc(t("price_score_n", { n: fmtNum(r.priceScore) }))}</small>
          </span>
          <span class="best-score">${fmtNum(r.score)}</span>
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
    (bestRows || bestForList()).forEach((r) => { ranks[r.city] = r; });

    $("resultTitle").textContent = t(state.shape ? "in_area" : "on_map", { n: fmtNum(list.length) });
    $("resultSub").textContent = state.shape && state.shape.type === "circle"
      ? t("radius_km", { v: (state.shape.radius / 1000).toFixed(1) }) : "";

    $("results").innerHTML = list.length ? list.map((l) => {
      const coords = listingCoords(l);
      const rank = ranks[l.city];
      const services = coords ? ServiceInsights.nearestServices(coords) : [];
      const svcHTML = services.map((x) => x.km == null ? "" :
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
    renderBestAreas(best);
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

  $("serviceToggles").addEventListener("click", (e) => {
    const b = e.target.closest("[data-service]");
    if (!b) return;
    const type = b.dataset.service;
    if (state.services.has(type)) state.services.delete(type); else state.services.add(type);
    const on = state.services.has(type);
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    renderServices();
  });

  $("bestAreas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-best-city]");
    if (!b || !map) return;
    map.setView(CITY_CENTERS[b.dataset.bestCity], 14);
    $("map").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.addEventListener("listings:changed", () => {
    if (map) { renderAll(); return; }
    const best = bestForList();
    renderBestAreas(best);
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
    })
    .catch(() => {
      $("map").innerHTML = `<div class="map-loading">${esc(t("map_error"))}</div>`;
    });
})();
