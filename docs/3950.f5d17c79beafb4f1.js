'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3950],
  {
    3950: (f, d, t) => {
      t.r(d), t.d(d, { default: () => g });
      var o = t(5442),
        l = t(6160),
        h = t(4438),
        c = t(4937),
        p = t(7673),
        v = t(983),
        r = t(1397),
        P = t(9586);
      const n = s => {
          const a = s.params.id;
          return a
            ? (0, h.WQX)(P.b)
                .find(a)
                .pipe((0, r.Z)(i => (i.body ? (0, p.of)(i.body) : ((0, h.WQX)(c.Ix).navigate(['404']), v.w))))
            : (0, p.of)(null);
        },
        g = [
          {
            path: '',
            loadComponent: () =>
              t
                .e(3844)
                .then(t.bind(t, 3844))
                .then(s => s.PageComponent),
            data: { defaultSort: `id,${l.kg}` },
            canActivate: [o.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(6928)
                .then(t.bind(t, 6928))
                .then(s => s.PageDetailComponent),
            resolve: { page: n },
            canActivate: [o.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              t
                .e(2076)
                .then(t.bind(t, 8561))
                .then(s => s.PageUpdateComponent),
            resolve: { page: n },
            canActivate: [o.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              t
                .e(2076)
                .then(t.bind(t, 8561))
                .then(s => s.PageUpdateComponent),
            resolve: { page: n },
            canActivate: [o.y],
          },
        ];
    },
    9586: (f, d, t) => {
      t.d(d, { b: () => v });
      var o = t(4438),
        l = t(1626),
        h = t(8768),
        c = t(9601),
        p = t(6404);
      let v = (() => {
        class r {
          constructor() {
            (this.http = (0, o.WQX)(l.Qq)),
              (this.applicationConfigService = (0, o.WQX)(c.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/pages'));
          }
          create(e) {
            return this.http.post(this.resourceUrl, e, { observe: 'response' });
          }
          update(e) {
            return this.http.put(`${this.resourceUrl}/${this.getPageIdentifier(e)}`, e, { observe: 'response' });
          }
          partialUpdate(e) {
            return this.http.patch(`${this.resourceUrl}/${this.getPageIdentifier(e)}`, e, { observe: 'response' });
          }
          find(e) {
            return this.http.get(`${this.resourceUrl}/${e}`, { observe: 'response' });
          }
          query(e) {
            const n = (0, p.$)(e);
            return this.http.get(this.resourceUrl, { params: n, observe: 'response' });
          }
          delete(e) {
            return this.http.delete(`${this.resourceUrl}/${e}`, { observe: 'response' });
          }
          getPageIdentifier(e) {
            return e.id;
          }
          comparePage(e, n) {
            return e && n ? this.getPageIdentifier(e) === this.getPageIdentifier(n) : e === n;
          }
          addPageToCollectionIfMissing(e, ...n) {
            const u = n.filter(h.W);
            if (u.length > 0) {
              const g = e.map(a => this.getPageIdentifier(a));
              return [
                ...u.filter(a => {
                  const i = this.getPageIdentifier(a);
                  return !g.includes(i) && (g.push(i), !0);
                }),
                ...e,
              ];
            }
            return e;
          }
          getBySociety(e) {
            return this.http.get(`${this.resourceUrl}/by-society/${e}`, { observe: 'response' });
          }
          static {
            this.ɵfac = function (n) {
              return new (n || r)();
            };
          }
          static {
            this.ɵprov = o.jDH({ token: r, factory: r.ɵfac, providedIn: 'root' });
          }
        }
        return r;
      })();
    },
  },
]);
