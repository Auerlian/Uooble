'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6839],
  {
    5738: (g, d, e) => {
      e.d(d, { Q: () => m });
      var o = e(4438),
        c = e(1626),
        r = e(6354),
        v = e(1036),
        h = e(8768),
        p = e(9601),
        l = e(6404);
      let m = (() => {
        class i {
          constructor() {
            (this.http = (0, o.WQX)(c.Qq)),
              (this.applicationConfigService = (0, o.WQX)(p.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/sessions'));
          }
          create(t) {
            const n = this.convertDateFromClient(t);
            return this.http.post(this.resourceUrl, n, { observe: 'response' }).pipe((0, r.T)(s => this.convertResponseFromServer(s)));
          }
          update(t) {
            const n = this.convertDateFromClient(t);
            return this.http
              .put(`${this.resourceUrl}/${this.getSessionIdentifier(t)}`, n, { observe: 'response' })
              .pipe((0, r.T)(s => this.convertResponseFromServer(s)));
          }
          partialUpdate(t) {
            const n = this.convertDateFromClient(t);
            return this.http
              .patch(`${this.resourceUrl}/${this.getSessionIdentifier(t)}`, n, { observe: 'response' })
              .pipe((0, r.T)(s => this.convertResponseFromServer(s)));
          }
          find(t) {
            return this.http
              .get(`${this.resourceUrl}/${t}`, { observe: 'response' })
              .pipe((0, r.T)(n => this.convertResponseFromServer(n)));
          }
          query(t) {
            const n = (0, l.$)(t);
            return this.http
              .get(this.resourceUrl, { params: n, observe: 'response' })
              .pipe((0, r.T)(s => this.convertResponseArrayFromServer(s)));
          }
          delete(t) {
            return this.http.delete(`${this.resourceUrl}/${t}`, { observe: 'response' });
          }
          getSessionIdentifier(t) {
            return t.id;
          }
          compareSession(t, n) {
            return t && n ? this.getSessionIdentifier(t) === this.getSessionIdentifier(n) : t === n;
          }
          addSessionToCollectionIfMissing(t, ...n) {
            const s = n.filter(h.W);
            if (s.length > 0) {
              const a = t.map(T => this.getSessionIdentifier(T));
              return [
                ...s.filter(T => {
                  const S = this.getSessionIdentifier(T);
                  return !a.includes(S) && (a.push(S), !0);
                }),
                ...t,
              ];
            }
            return t;
          }
          convertDateFromClient(t) {
            return { ...t, startTime: t.startTime?.toJSON() ?? null, endTime: t.endTime?.toJSON() ?? null };
          }
          convertDateFromServer(t) {
            return { ...t, startTime: t.startTime ? (0, v.A)(t.startTime) : void 0, endTime: t.endTime ? (0, v.A)(t.endTime) : void 0 };
          }
          convertResponseFromServer(t) {
            return t.clone({ body: t.body ? this.convertDateFromServer(t.body) : null });
          }
          convertResponseArrayFromServer(t) {
            return t.clone({ body: t.body ? t.body.map(n => this.convertDateFromServer(n)) : null });
          }
          static {
            this.ɵfac = function (n) {
              return new (n || i)();
            };
          }
          static {
            this.ɵprov = o.jDH({ token: i, factory: i.ɵfac, providedIn: 'root' });
          }
        }
        return i;
      })();
    },
    6839: (g, d, e) => {
      e.r(d), e.d(d, { default: () => n });
      var o = e(5442),
        c = e(6160),
        r = e(4438),
        v = e(4937),
        h = e(7673),
        p = e(983),
        l = e(1397),
        m = e(5738);
      const u = s => {
          const a = s.params.id;
          return a
            ? (0, r.WQX)(m.Q)
                .find(a)
                .pipe((0, l.Z)(f => (f.body ? (0, h.of)(f.body) : ((0, r.WQX)(v.Ix).navigate(['404']), p.w))))
            : (0, h.of)(null);
        },
        n = [
          {
            path: '',
            loadComponent: () =>
              e
                .e(2734)
                .then(e.bind(e, 2734))
                .then(s => s.SessionComponent),
            data: { defaultSort: `id,${c.kg}` },
            canActivate: [o.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              e
                .e(3126)
                .then(e.bind(e, 3126))
                .then(s => s.SessionDetailComponent),
            resolve: { session: u },
            canActivate: [o.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              e
                .e(6813)
                .then(e.bind(e, 6813))
                .then(s => s.SessionUpdateComponent),
            resolve: { session: u },
            canActivate: [o.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              e
                .e(6813)
                .then(e.bind(e, 6813))
                .then(s => s.SessionUpdateComponent),
            resolve: { session: u },
            canActivate: [o.y],
          },
        ];
    },
  },
]);
