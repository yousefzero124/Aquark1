// =========================================================
//  مسار واقعي على الطرق بين نقطتين (OSRM - مشي)
//  بيطلع المسار (path) للرسم + المسافة والوقت على الطريق الفعلي
//  لو الـ request فشل أو انتهى وقته، بيرجع null عشان نرجع للخط المستقيم
// =========================================================
const RoutePlanner = {
  ENDPOINT: "https://routing.openstreetmap.de/routed-foot/route/v1/foot/",
  cache: new Map(),
  pending: new Map(),

  _key(a, b) {
    return `${a[0].toFixed(5)},${a[1].toFixed(5)}|${b[0].toFixed(5)},${b[1].toFixed(5)}`;
  },

  between(a, b) {
    const key = this._key(a, b);
    if (this.cache.has(key)) return Promise.resolve(this.cache.get(key));
    if (this.pending.has(key)) return this.pending.get(key);

    const p = this._fetch(a, b)
      .then((r) => {
        if (r) {
          this.cache.set(key, r);
          if (this.cache.size > 500) this.cache.delete(this.cache.keys().next().value);
        }
        return r;
      })
      .finally(() => this.pending.delete(key));
    this.pending.set(key, p);
    return p;
  },

  async _fetch(a, b) {
    const url = `${this.ENDPOINT}${b[1]},${b[0]};${a[1]},${a[0]}?overview=full&geometries=geojson&steps=false`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9000);
    try {
      const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
      if (!res.ok) return null;
      const data = await res.json();
      const route = data && data.routes && data.routes[0];
      const coords = route && route.geometry && route.geometry.coordinates;
      if (!coords || coords.length < 2 || !route.distance) return null;
      return {
        // OSRM بيرجع [lng, lat] ونحتاج [lat, lng]
        path: coords.map(([lng, lat]) => [lat, lng]),
        distanceKm: route.distance / 1000,
        durationMin: Math.max(1, Math.round(route.duration / 60)),
      };
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  },
};