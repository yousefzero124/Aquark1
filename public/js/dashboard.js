(function () {
  const $ = (id) => document.getElementById(id);
  const me = Auth.current();
  if (!me) return;
  if (me.role === "admin") { location.replace("admin"); return; }
  if (!["broker", "investor"].includes(me.role)) { location.replace("/"); return; }

  const investor = canInvest(me);
  let stats = {};

  document.title = `${t("brand")} | ${t("page_my_listings")}`;
  $("dashRole").textContent = roleName(me.role);
  $("dashHello").textContent = t("page_my_listings");
  $("dashSub").textContent = t("dash_sub_mine");
  $("dashKpis").classList.add("hidden");
  $("dashActions").innerHTML = `
    <a class="btn btn-primary" href="sell">${ICONS.plus}<span>${esc(t("dash_add"))}</span></a>
    <a class="btn btn-outline" href="messages">${ICONS.message}<span>${esc(t("messages"))}</span></a>`;

  const locale = Lang.get() === "ar" ? "ar-EG-u-nu-latn" : "en-US";
  const fmtDate = (iso) => (iso ? new Date(iso).toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) : "—");
  const thumb = (l) => `<span class="mini-thumb">${l.images && l.images[0]
    ? `<img src="${esc(l.images[0])}" alt="" loading="lazy" onerror="imgFail(this)">`
    : `<span class="img-fallback">${ICONS.house}</span>`}</span>`;

  // رسم صغير لسعر الإعلان عبر الزمن (خط متدرّج + مساحة + نقاط التغيير)
  function priceSparkHTML(l) {
    const pts = ListingInsights.history(l);
    if (pts.length < 2) return "";
    const per = l.purpose === "rent" ? ` ${t("per_month")}` : "";
    const first = pts[0].price;
    const last = pts[pts.length - 1].price;
    const pct = first ? ((last - first) / first) * 100 : 0;
    const up = pct >= 0;
    const W = 300, H = 64, padX = 8, padY = 10;
    const times = pts.map((p) => new Date(p.at).getTime());
    const t0 = Math.min(...times), t1 = Math.max(...times);
    const prices = pts.map((p) => p.price);
    let lo = Math.min(...prices), hi = Math.max(...prices);
    if (lo === hi) { lo *= 0.97; hi *= 1.03; }
    const x = (tm) => (t1 === t0 ? W / 2 : padX + ((tm - t0) / (t1 - t0)) * (W - padX * 2));
    const y = (p) => padY + (1 - (p - lo) / (hi - lo)) * (H - padY * 2);
    let d = "";
    pts.forEach((p, i) => {
      const px = x(times[i]).toFixed(1), py = y(p.price).toFixed(1);
      d += i === 0 ? `M${px},${py}` : ` H${px} V${py}`;
    });
    const area = `${d} V${H - padY} H${x(times[0]).toFixed(1)} Z`;
    const lastY = y(last).toFixed(1);
    const dots = pts.map((p, i) => `<circle class="spark-dot${i === pts.length - 1 ? " last" : ""}" cx="${x(times[i]).toFixed(1)}" cy="${y(p.price).toFixed(1)}" r="${i === pts.length - 1 ? 3.4 : 2.1}"><title>${esc(fmtPrice(p.price) + per)}</title></circle>`).join("");
    const pctTxt = `${pct > 0 ? "+" : ""}${Math.round(pct * 10) / 10}%`;
    return `<article class="my-price-card ${up ? "up" : "down"}">
      <header>
        <strong title="${esc(loc(l.title))}">${esc(loc(l.title))}</strong>
        <span class="chg-chip ${up ? "up" : "down"}" dir="ltr">${up ? ICONS.chart : ICONS.priceDown}${pctTxt}</span>
      </header>
      <svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t("chart_my_price_change"))}" style="direction:ltr">
        <line class="spark-guide" x1="${padX}" x2="${W - padX}" y1="${lastY}" y2="${lastY}"/>
        <path class="spark-area" d="${area}"/>
        <path class="spark-line" d="${d}"/>
        ${dots}
      </svg>
      <footer>
        <span>${esc(t("chart_from"))} <b>${esc(fmtPrice(first))}</b></span>
        <span>${esc(t("chart_to"))} <b>${esc(fmtPrice(last))}</b></span>
        <small>${esc(pts.length === 2 ? t("chart_one_change") : t("chart_changes_n", { n: fmtNum(pts.length - 1) }))}</small>
      </footer>
    </article>`;
  }

  function render() {
    const mine = Listings.byOwner(me.id);
    const rows = mine.map((l) => {
      const s = stats[l.id] || { favorites: 0, chats: 0, unread: 0 };
      const hidden = Moderation.isHidden(l.id);
      const hist = ListingInsights.history(l);
      const chg = hist.length >= 2 ? ListingInsights.pctChange(l) : null;
      const chgCls = chg > 0 ? "pos" : chg < 0 ? "neg" : "flat";
      return `<tr class="${hidden ? "is-hidden" : ""}">
        <td><div class="cell-listing" data-prop-id="${esc(l.id)}" style="cursor:pointer">${thumb(l)}
          <div><strong>${esc(loc(l.title))}</strong>
          <small>${esc(typeName(l.type))} · ${esc(cityName(l.city))} · ${esc(fmtDate(l.createdAt))}</small></div></div></td>
        <td class="nowrap">${esc(fmtPrice(l.price))}${l.purpose === "rent" ? ` <small class="muted">${esc(t("per_month"))}</small>` : ""}${chg != null ? `<br><small class="mc-val ${chgCls}" dir="ltr">${chg > 0 ? "+" : ""}${Math.round(chg * 10) / 10}%</small>` : ""}</td>
        <td class="nowrap"><span class="dash-count">${ICONS.heart}${fmtNum(s.favorites)}</span></td>
        <td class="nowrap"><a class="dash-count" href="messages">${ICONS.message}${fmtNum(s.chats)}${s.unread ? ` <span class="badge-new">${fmtNum(s.unread)}</span>` : ""}</a></td>
        <td><div class="chip-stack">
          ${ListingInsights.statusChips(l)}
          <span class="status-chip ${hidden ? "off" : "on"}">${esc(t(hidden ? "st_hidden" : "st_visible"))}</span>
          ${Moderation.isVerified(l) ? `<span class="status-chip featured">${ICONS.verified}${esc(t("verified"))}</span>` : ""}
          ${Moderation.isFeatured(l) ? `<span class="status-chip featured">${ICONS.star}${esc(t("st_featured"))}</span>` : ""}
          ${l.pano ? `<span class="status-chip">360°</span>` : ""}
          ${l.video ? `<span class="status-chip">${ICONS.video}${esc(t("video_open"))}</span>` : ""}
        </div></td>
        <td><div class="row-actions">
          <button type="button" class="btn btn-outline btn-sm" data-prop-id="${esc(l.id)}">${esc(t("view"))}</button>
          <a class="btn btn-outline btn-sm" href="sell?edit=${encodeURIComponent(l.id)}&next=dashboard">${ICONS.edit}<span>${esc(t("edit"))}</span></a>
          <button type="button" class="btn btn-outline btn-sm" data-price="${esc(l.id)}">${esc(t("edit_price"))}</button>
          <button type="button" class="btn btn-outline btn-sm" data-sold="${esc(l.id)}">${esc(t(l.sold ? "mark_unsold" : "mark_sold"))}</button>
          ${investor && l.purpose === "sale" ? `<button type="button" class="btn btn-outline btn-sm" data-analyze="${esc(l.id)}">${ICONS.calc}<span>${esc(t("inv_analyze"))}</span></button>` : ""}
          <button type="button" class="btn btn-danger btn-sm" data-delete="${esc(l.id)}">${esc(t("delete"))}</button>
        </div></td>
      </tr>`;
    }).join("");
    const body = mine.length
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr>
            <th>${esc(t("col_property"))}</th><th>${esc(t("col_price"))}</th><th>${esc(t("col_saves"))}</th>
            <th>${esc(t("col_chats"))}</th><th>${esc(t("col_state"))}</th><th>${esc(t("col_actions"))}</th>
          </tr></thead><tbody>${rows}</tbody></table></div>`
      : `<div class="dash-empty"><p>${esc(t("dash_empty_mine"))}</p>
          <a class="btn btn-primary btn-sm" href="sell">${ICONS.plus}<span>${esc(t("dash_add"))}</span></a></div>`;
    const changed = mine.filter((l) => ListingInsights.history(l).length >= 2);
    const changeBlock = changed.length
      ? `<section class="card dash-sec" id="sec-price-changes">
          <div class="dash-sec-head"><h2>${ICONS.chart}<span>${esc(t("chart_my_price_change"))}</span></h2></div>
          <p class="hint">${esc(t("chart_my_price_change_sub"))}</p>
          <div class="my-price-grid">${changed.map(priceSparkHTML).join("")}</div>
        </section>`
      : "";
    $("dashBody").innerHTML = `
      <section class="card dash-sec" id="sec-listings">
        <div class="dash-sec-head"><h2>${ICONS.building}<span>${esc(`${t("my_listings")} (${fmtNum(mine.length)})`)}</span></h2></div>
        ${body}
      </section>
      ${changeBlock}`;
  }

  function renderMarket() {
    const list = Listings.all();
    const stats = Market.districtStats(list);
    const best = Market.bestDistricts(list);
    const mine = Listings.byOwner(me.id);
    const stagnantCount = Market.adviceItems(list, 0, true).length;
    const mineBlock = mine.length
      ? `<div class="advice-block">
          <h3>${esc(t("advice_mine_title"))}</h3>
          ${Market.adviceListHTML(mine, { limit: 6, onlyImportant: false, emptyKey: "advice_mine_empty" })}
        </div>`
      : `<div class="advice-block">
          <h3>${esc(t("advice_mine_title"))}</h3>
          <p class="hint">${esc(t("advice_no_listings"))}</p>
        </div>`;
    const marketBlock = `<div class="advice-block">
        <h3>${esc(t("stagnant_title"))} <small class="muted">(${fmtNum(stagnantCount)})</small></h3>
        <p class="hint">${esc(t("stagnant_sub", { n: fmtNum(ListingInsights.STAGNANT_DAYS) }))}</p>
        ${Market.adviceListHTML(list, { limit: 6, onlyImportant: true, emptyKey: "stagnant_empty" })}
      </div>`;
    $("dashMarket").innerHTML = `
      <div class="kpis market-kpis">${Market.summaryCards(list)}</div>
      <div class="dash-cols">
        <section class="card dash-sec">
          <div class="dash-sec-head"><h2>${ICONS.chart}<span>${esc(t("chart_price_change"))}</span></h2></div>
          <p class="hint">${esc(t("chart_price_change_sub"))}</p>
          ${Market.priceChangeChart(stats, list)}
        </section>
        <section class="card dash-sec">
          <div class="dash-sec-head"><h2>${ICONS.star}<span>${esc(t("best_districts_title"))}</span></h2></div>
          <p class="hint">${esc(t("best_districts_sub"))}</p>
          ${Market.bestDistrictsTable(best)}
        </section>
      </div>
      <section class="card dash-sec">
        <div class="dash-sec-head"><h2>${ICONS.bolt}<span>${esc(t("advice_title"))}</span></h2></div>
        <div class="advice-cols">${mineBlock}${marketBlock}</div>
      </section>
      <section class="card dash-sec">
        <div class="dash-sec-head"><h2>${ICONS.list}<span>${esc(t("market_table_title"))}</span></h2></div>
        ${Market.districtTable(stats)}
        <p class="hint">${esc(t("stagnation_note", { n: fmtNum(ListingInsights.STAGNANT_DAYS) }))}</p>
      </section>`;
  }

  let calc = null;
  function showTab(hash) {
    const [tab, id] = String(hash || "").replace(/^#/, "").split("=");
    const isCalc = investor && tab === "calc";
    const isMarket = !isCalc && tab === "market";
    const key = isCalc ? "calc" : isMarket ? "market" : "listings";
    $("dashBody").classList.toggle("hidden", key !== "listings");
    $("dashMarket").classList.toggle("hidden", key !== "market");
    $("dashCalc").classList.toggle("hidden", key !== "calc");
    $("dashSub").textContent = t(isCalc ? "invest_sub" : isMarket ? "market_sub" : "dash_sub_mine");
    document.querySelectorAll("#dashTabs [data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === key));
    if (isMarket) { renderMarket(); return; }
    if (!isCalc) return;
    if (!calc) calc = InvestCalc.mount($("dashCalc"), {
      listings: () => Listings.byOwner(me.id),
      onSelect: (l) => history.replaceState(null, "", l ? `#calc=${encodeURIComponent(l.id)}` : "#calc"),
    });
    if (id) pendingId = calc.select(decodeURIComponent(id)) ? null : decodeURIComponent(id);
  }
  let pendingId = null;
  if (!investor) {
    const calcBtn = document.querySelector('#dashTabs [data-tab="calc"]');
    if (calcBtn) calcBtn.remove();
  }
  $("dashTabs").classList.remove("hidden");
  $("dashTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]");
    if (!b) return;
    history.replaceState(null, "", `#${b.dataset.tab}`);
    showTab(b.dataset.tab);
  });
  window.addEventListener("hashchange", () => showTab(location.hash));

  $("dashBody").addEventListener("click", async (e) => {
    const analyze = e.target.closest("[data-analyze]");
    if (analyze) {
      e.stopPropagation();
      history.replaceState(null, "", `#calc=${encodeURIComponent(analyze.dataset.analyze)}`);
      showTab(location.hash);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const priceBtn = e.target.closest("[data-price]");
    if (priceBtn) {
      e.stopPropagation();
      const l = Listings.get(priceBtn.dataset.price);
      if (l) openPriceEditor(l);
      return;
    }
    const soldBtn = e.target.closest("[data-sold]");
    if (soldBtn) {
      e.stopPropagation();
      const l = Listings.get(soldBtn.dataset.sold);
      if (!l) return;
      soldBtn.disabled = true;
      try {
        if (l.sold) {
          await Listings.setSold(l.id, false);
        } else {
          const sale = await SoldPrompt.ask(l);
          if (!sale) { soldBtn.disabled = false; return; }
          await Listings.setSold(l.id, true, sale);
        }
        toast(t("sold_updated"), "success");
      } catch (err) {
        soldBtn.disabled = false;
        toast(t(err.message), "error");
      }
      return;
    }
    const del = e.target.closest("[data-delete]");
    if (del) {
      e.stopPropagation();
      if (!confirm(t("confirm_delete"))) return;
      del.disabled = true;
      try { await Listings.remove(del.dataset.delete); toast(t("deleted")); } catch (err) { del.disabled = false; toast(t(err.message), "error"); }
    }
  }, true);

  render();
  showTab(location.hash);
  Api.call("GET", "/api/dashboard").then((d) => { stats = d.listings || {}; render(); }).catch(() => {});
  document.addEventListener("listings:changed", () => {
    render();
    if (!$("dashMarket").classList.contains("hidden")) renderMarket();
    if (!calc) return;
    if (pendingId && calc.select(pendingId)) pendingId = null;
    else calc.refresh();
  });
})();
