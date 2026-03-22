'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7776],
  {
    1346: (T, m, t) => {
      t.d(m, { r: () => d });
      var n = t(4438),
        h = t(1626),
        s = t(6354),
        l = t(1036),
        v = t(8768),
        p = t(9601),
        c = t(6404);
      let d = (() => {
        class i {
          constructor() {
            (this.http = (0, n.WQX)(h.Qq)),
              (this.applicationConfigService = (0, n.WQX)(p.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(e) {
            const r = this.convertDateFromClient(e);
            return this.http.post(this.resourceUrl, r, { observe: 'response' }).pipe((0, s.T)(o => this.convertResponseFromServer(o)));
          }
          update(e) {
            const r = this.convertDateFromClient(e);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(e)}`, r, { observe: 'response' })
              .pipe((0, s.T)(o => this.convertResponseFromServer(o)));
          }
          partialUpdate(e) {
            const r = this.convertDateFromClient(e);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(e)}`, r, { observe: 'response' })
              .pipe((0, s.T)(o => this.convertResponseFromServer(o)));
          }
          find(e) {
            return this.http
              .get(`${this.resourceUrl}/${e}`, { observe: 'response' })
              .pipe((0, s.T)(r => this.convertResponseFromServer(r)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, s.T)(e => this.convertResponseFromServer(e)));
          }
          query(e) {
            const r = (0, c.$)(e);
            return this.http
              .get(this.resourceUrl, { params: r, observe: 'response' })
              .pipe((0, s.T)(o => this.convertResponseArrayFromServer(o)));
          }
          delete(e) {
            return this.http.delete(`${this.resourceUrl}/${e}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(e) {
            return e.id;
          }
          compareTeamProUser(e, r) {
            return e && r ? this.getTeamProUserIdentifier(e) === this.getTeamProUserIdentifier(r) : e === r;
          }
          addTeamProUserToCollectionIfMissing(e, ...r) {
            const o = r.filter(v.W);
            if (o.length > 0) {
              const a = e.map(U => this.getTeamProUserIdentifier(U));
              return [
                ...o.filter(U => {
                  const f = this.getTeamProUserIdentifier(U);
                  return !a.includes(f) && (a.push(f), !0);
                }),
                ...e,
              ];
            }
            return e;
          }
          convertDateFromClient(e) {
            return { ...e, creationtime: e.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(e) {
            return { ...e, creationtime: e.creationtime ? (0, l.A)(e.creationtime) : void 0 };
          }
          convertResponseFromServer(e) {
            return e.clone({ body: e.body ? this.convertDateFromServer(e.body) : null });
          }
          convertResponseArrayFromServer(e) {
            return e.clone({ body: e.body ? e.body.map(r => this.convertDateFromServer(r)) : null });
          }
          static {
            this.ɵfac = function (r) {
              return new (r || i)();
            };
          }
          static {
            this.ɵprov = n.jDH({ token: i, factory: i.ɵfac, providedIn: 'root' });
          }
        }
        return i;
      })();
    },
    7776: (T, m, t) => {
      t.r(m), t.d(m, { default: () => r });
      var n = t(5442),
        h = t(6160),
        s = t(4438),
        l = t(4937),
        v = t(7673),
        p = t(983),
        c = t(1397),
        d = t(1346);
      const u = o => {
          const a = o.params.id;
          return a
            ? (0, s.WQX)(d.r)
                .find(a)
                .pipe((0, c.Z)(P => (P.body ? (0, v.of)(P.body) : ((0, s.WQX)(l.Ix).navigate(['404']), p.w))))
            : (0, v.of)(null);
        },
        r = [
          {
            path: '',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(4569)])
                .then(t.bind(t, 4569))
                .then(o => o.TeamProUserComponent),
            data: { defaultSort: `id,${h.kg}` },
            canActivate: [n.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(5408)])
                .then(t.bind(t, 5408))
                .then(o => o.TeamProUserDetailComponent),
            resolve: { teamProUser: u },
            canActivate: [n.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(6375)])
                .then(t.bind(t, 6375))
                .then(o => o.TeamProUserUpdateComponent),
            resolve: { teamProUser: u },
            canActivate: [n.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(6375)])
                .then(t.bind(t, 6375))
                .then(o => o.TeamProUserUpdateComponent),
            resolve: { teamProUser: u },
            canActivate: [n.y],
          },
        ];
    },
  },
]);
