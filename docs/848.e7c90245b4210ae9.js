'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [848],
  {
    848: (y, a, n) => {
      n.r(a), n.d(a, { default: () => t });
      var s = n(5442),
        c = n(6160),
        o = n(4438),
        d = n(4937),
        l = n(7673),
        p = n(983),
        v = n(1397),
        g = n(4434);
      const f = r => {
          const h = r.params.id;
          return h
            ? (0, o.WQX)(g.y)
                .find(h)
                .pipe((0, v.Z)(u => (u.body ? (0, l.of)(u.body) : ((0, o.WQX)(d.Ix).navigate(['404']), p.w))))
            : (0, l.of)(null);
        },
        t = [
          {
            path: '',
            loadComponent: () =>
              Promise.all([n.e(3403), n.e(2076), n.e(1759)])
                .then(n.bind(n, 1759))
                .then(r => r.SearchEngineComponent),
            data: { defaultSort: `id,${c.kg}` },
          },
          {
            path: ':id/view',
            loadComponent: () =>
              Promise.all([n.e(3403), n.e(2640)])
                .then(n.bind(n, 2640))
                .then(r => r.SearchEngineDetailComponent),
            resolve: { searchEngine: f },
            canActivate: [s.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              Promise.all([n.e(3403), n.e(307)])
                .then(n.bind(n, 307))
                .then(r => r.SearchEngineUpdateComponent),
            resolve: { searchEngine: f },
            canActivate: [s.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              Promise.all([n.e(3403), n.e(307)])
                .then(n.bind(n, 307))
                .then(r => r.SearchEngineUpdateComponent),
            resolve: { searchEngine: f },
            canActivate: [s.y],
          },
        ];
    },
    4434: (y, a, n) => {
      n.d(a, { y: () => g });
      var s = n(4438),
        c = n(1626),
        o = n(6354),
        d = n(1036),
        l = n(8768),
        p = n(9601),
        v = n(6404);
      let g = (() => {
        class i {
          constructor() {
            (this.http = (0, s.WQX)(c.Qq)),
              (this.applicationConfigService = (0, s.WQX)(p.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/search-engines')),
              (this.queryUrl = this.applicationConfigService.getEndpointFor('api/search-engines/query'));
          }
          executeQuery(e) {
            let t = new c.Nl();
            return (
              e.q && (t = t.set('q', e.q)),
              e.filterType && (t = t.set('filterType', e.filterType)),
              e.sortBy && (t = t.set('sortBy', e.sortBy)),
              e.startDate && (t = t.set('startDate', e.startDate)),
              e.endDate && (t = t.set('endDate', e.endDate)),
              e.tagIds &&
                e.tagIds.length > 0 &&
                e.tagIds.forEach(r => {
                  t = t.append('tagIds', r.toString());
                }),
              void 0 !== e.page && (t = t.set('page', e.page.toString())),
              void 0 !== e.size && (t = t.set('size', e.size.toString())),
              this.http.get(this.queryUrl, { params: t, observe: 'response' })
            );
          }
          create(e) {
            const t = this.convertDateFromClient(e);
            return this.http.post(this.resourceUrl, t, { observe: 'response' }).pipe((0, o.T)(r => this.convertResponseFromServer(r)));
          }
          update(e) {
            const t = this.convertDateFromClient(e);
            return this.http
              .put(`${this.resourceUrl}/${this.getSearchEngineIdentifier(e)}`, t, { observe: 'response' })
              .pipe((0, o.T)(r => this.convertResponseFromServer(r)));
          }
          partialUpdate(e) {
            const t = this.convertDateFromClient(e);
            return this.http
              .patch(`${this.resourceUrl}/${this.getSearchEngineIdentifier(e)}`, t, { observe: 'response' })
              .pipe((0, o.T)(r => this.convertResponseFromServer(r)));
          }
          find(e) {
            return this.http
              .get(`${this.resourceUrl}/${e}`, { observe: 'response' })
              .pipe((0, o.T)(t => this.convertResponseFromServer(t)));
          }
          query(e) {
            const t = (0, v.$)(e);
            return this.http
              .get(this.resourceUrl, { params: t, observe: 'response' })
              .pipe((0, o.T)(r => this.convertResponseArrayFromServer(r)));
          }
          delete(e) {
            return this.http.delete(`${this.resourceUrl}/${e}`, { observe: 'response' });
          }
          getSearchEngineIdentifier(e) {
            return e.id;
          }
          compareSearchEngine(e, t) {
            return e && t ? this.getSearchEngineIdentifier(e) === this.getSearchEngineIdentifier(t) : e === t;
          }
          addSearchEngineToCollectionIfMissing(e, ...t) {
            const r = t.filter(l.W);
            if (r.length > 0) {
              const h = e.map(E => this.getSearchEngineIdentifier(E));
              return [
                ...r.filter(E => {
                  const m = this.getSearchEngineIdentifier(E);
                  return !h.includes(m) && (h.push(m), !0);
                }),
                ...e,
              ];
            }
            return e;
          }
          toggleFavourite(e, t) {
            const r = `/api/team-pro-users/me/favorites/${e}`;
            return (t ? this.http.post(r, {}) : this.http.delete(r)).pipe((0, o.T)(() => t));
          }
          toggleMembership(e) {
            return this.http.post('/api/society-memberships/toggle', { societyId: e }).pipe((0, o.T)(t => t.membership));
          }
          convertDateFromClient(e) {
            return { ...e, searchTime: e.searchTime?.toJSON() ?? null };
          }
          convertDateFromServer(e) {
            return { ...e, searchTime: e.searchTime ? (0, d.A)(e.searchTime) : void 0 };
          }
          convertResponseFromServer(e) {
            return e.clone({ body: e.body ? this.convertDateFromServer(e.body) : null });
          }
          convertResponseArrayFromServer(e) {
            return e.clone({ body: e.body ? e.body.map(t => this.convertDateFromServer(t)) : null });
          }
          static {
            this.ɵfac = function (t) {
              return new (t || i)();
            };
          }
          static {
            this.ɵprov = s.jDH({ token: i, factory: i.ɵfac, providedIn: 'root' });
          }
        }
        return i;
      })();
    },
  },
]);
