'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7720],
  {
    7460: (P, d, t) => {
      t.d(d, { H: () => u });
      var o = t(4438),
        h = t(1626),
        s = t(6354),
        c = t(1036),
        p = t(8768),
        l = t(9601),
        v = t(6404);
      let u = (() => {
        class i {
          constructor() {
            (this.http = (0, o.WQX)(h.Qq)),
              (this.applicationConfigService = (0, o.WQX)(l.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/user-preferences'));
          }
          create(e) {
            const n = this.convertDateFromClient(e);
            return this.http.post(this.resourceUrl, n, { observe: 'response' }).pipe((0, s.T)(r => this.convertResponseFromServer(r)));
          }
          update(e) {
            const n = this.convertDateFromClient(e);
            return this.http
              .put(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(e)}`, n, { observe: 'response' })
              .pipe((0, s.T)(r => this.convertResponseFromServer(r)));
          }
          partialUpdate(e) {
            const n = this.convertDateFromClient(e);
            return this.http
              .patch(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(e)}`, n, { observe: 'response' })
              .pipe((0, s.T)(r => this.convertResponseFromServer(r)));
          }
          find(e) {
            return this.http
              .get(`${this.resourceUrl}/${e}`, { observe: 'response' })
              .pipe((0, s.T)(n => this.convertResponseFromServer(n)));
          }
          query(e) {
            const n = (0, v.$)(e);
            return this.http
              .get(this.resourceUrl, { params: n, observe: 'response' })
              .pipe((0, s.T)(r => this.convertResponseArrayFromServer(r)));
          }
          delete(e) {
            return this.http.delete(`${this.resourceUrl}/${e}`, { observe: 'response' });
          }
          getUserPreferencesIdentifier(e) {
            return e.id;
          }
          compareUserPreferences(e, n) {
            return e && n ? this.getUserPreferencesIdentifier(e) === this.getUserPreferencesIdentifier(n) : e === n;
          }
          addUserPreferencesToCollectionIfMissing(e, ...n) {
            const r = n.filter(p.W);
            if (r.length > 0) {
              const a = e.map(U => this.getUserPreferencesIdentifier(U));
              return [
                ...r.filter(U => {
                  const g = this.getUserPreferencesIdentifier(U);
                  return !a.includes(g) && (a.push(g), !0);
                }),
                ...e,
              ];
            }
            return e;
          }
          getRecommendations() {
            return this.http.get(`${this.resourceUrl}/recommendations`);
          }
          getQuizTagsGroupedByQuestion() {
            return this.http.get('/api/tags/by-question');
          }
          convertDateFromClient(e) {
            return { ...e, createdAt: e.createdAt?.toJSON() ?? null, lastUpdatedAt: e.lastUpdatedAt?.toJSON() ?? null };
          }
          convertDateFromServer(e) {
            return {
              ...e,
              createdAt: e.createdAt ? (0, c.A)(e.createdAt) : void 0,
              lastUpdatedAt: e.lastUpdatedAt ? (0, c.A)(e.lastUpdatedAt) : void 0,
            };
          }
          convertResponseFromServer(e) {
            return e.clone({ body: e.body ? this.convertDateFromServer(e.body) : null });
          }
          convertResponseArrayFromServer(e) {
            return e.clone({ body: e.body ? e.body.map(n => this.convertDateFromServer(n)) : null });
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
    5339: (P, d, t) => {
      t.r(d), t.d(d, { default: () => n });
      var o = t(5442),
        h = t(6160),
        s = t(4438),
        c = t(4937),
        p = t(7673),
        l = t(983),
        v = t(1397),
        u = t(7460);
      const f = r => {
          const a = r.params.id;
          return a
            ? (0, s.WQX)(u.H)
                .find(a)
                .pipe((0, v.Z)(m => (m.body ? (0, p.of)(m.body) : ((0, s.WQX)(c.Ix).navigate(['404']), l.w))))
            : (0, p.of)(null);
        },
        n = [
          {
            path: '',
            loadComponent: () =>
              t
                .e(5871)
                .then(t.bind(t, 5871))
                .then(r => r.QuizComponent),
            data: { defaultSort: `id,${h.kg}` },
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(7340)
                .then(t.bind(t, 7340))
                .then(r => r.UserPreferencesDetailComponent),
            resolve: { userPreferences: f },
            canActivate: [o.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              t
                .e(7495)
                .then(t.bind(t, 7495))
                .then(r => r.UserPreferencesUpdateComponent),
            resolve: { userPreferences: f },
            canActivate: [o.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              t
                .e(7495)
                .then(t.bind(t, 7495))
                .then(r => r.UserPreferencesUpdateComponent),
            resolve: { userPreferences: f },
            canActivate: [o.y],
          },
          {
            path: 'quiz-result',
            loadComponent: () =>
              t
                .e(2739)
                .then(t.bind(t, 2739))
                .then(r => r.QuizResultComponent),
          },
        ];
    },
  },
]);
