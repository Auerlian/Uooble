'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [8325],
  {
    1346: (S, P, s) => {
      s.d(P, { r: () => U });
      var n = s(4438),
        p = s(1626),
        d = s(6354),
        O = s(1036),
        k = s(8768),
        E = s(9601),
        v = s(6404);
      let U = (() => {
        class a {
          constructor() {
            (this.http = (0, n.WQX)(p.Qq)),
              (this.applicationConfigService = (0, n.WQX)(E.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(o) {
            const l = this.convertDateFromClient(o);
            return this.http.post(this.resourceUrl, l, { observe: 'response' }).pipe((0, d.T)(g => this.convertResponseFromServer(g)));
          }
          update(o) {
            const l = this.convertDateFromClient(o);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(o)}`, l, { observe: 'response' })
              .pipe((0, d.T)(g => this.convertResponseFromServer(g)));
          }
          partialUpdate(o) {
            const l = this.convertDateFromClient(o);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(o)}`, l, { observe: 'response' })
              .pipe((0, d.T)(g => this.convertResponseFromServer(g)));
          }
          find(o) {
            return this.http
              .get(`${this.resourceUrl}/${o}`, { observe: 'response' })
              .pipe((0, d.T)(l => this.convertResponseFromServer(l)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, d.T)(o => this.convertResponseFromServer(o)));
          }
          query(o) {
            const l = (0, v.$)(o);
            return this.http
              .get(this.resourceUrl, { params: l, observe: 'response' })
              .pipe((0, d.T)(g => this.convertResponseArrayFromServer(g)));
          }
          delete(o) {
            return this.http.delete(`${this.resourceUrl}/${o}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(o) {
            return o.id;
          }
          compareTeamProUser(o, l) {
            return o && l ? this.getTeamProUserIdentifier(o) === this.getTeamProUserIdentifier(l) : o === l;
          }
          addTeamProUserToCollectionIfMissing(o, ...l) {
            const g = l.filter(k.W);
            if (g.length > 0) {
              const C = o.map(y => this.getTeamProUserIdentifier(y));
              return [
                ...g.filter(y => {
                  const j = this.getTeamProUserIdentifier(y);
                  return !C.includes(j) && (C.push(j), !0);
                }),
                ...o,
              ];
            }
            return o;
          }
          convertDateFromClient(o) {
            return { ...o, creationtime: o.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(o) {
            return { ...o, creationtime: o.creationtime ? (0, O.A)(o.creationtime) : void 0 };
          }
          convertResponseFromServer(o) {
            return o.clone({ body: o.body ? this.convertDateFromServer(o.body) : null });
          }
          convertResponseArrayFromServer(o) {
            return o.clone({ body: o.body ? o.body.map(l => this.convertDateFromServer(l)) : null });
          }
          static {
            this.ɵfac = function (l) {
              return new (l || a)();
            };
          }
          static {
            this.ɵprov = n.jDH({ token: a, factory: a.ɵfac, providedIn: 'root' });
          }
        }
        return a;
      })();
    },
    2374: (S, P, s) => {
      s.d(P, { D: () => E });
      var n = s(4438),
        p = s(1626),
        d = s(8768),
        O = s(9601),
        k = s(6404);
      let E = (() => {
        class v {
          constructor() {
            (this.http = (0, n.WQX)(p.Qq)),
              (this.applicationConfigService = (0, n.WQX)(O.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/users'));
          }
          find(a) {
            return this.http.get(`${this.resourceUrl}/${a}`, { observe: 'response' });
          }
          findByLogin(a) {
            return this.http.get(`${this.resourceUrl}/by-login/${a}`, { observe: 'response' });
          }
          query(a) {
            const _ = (0, k.$)(a);
            return this.http.get(this.resourceUrl, { params: _, observe: 'response' });
          }
          getUserIdentifier(a) {
            return a.id;
          }
          compareUser(a, _) {
            return a && _ ? this.getUserIdentifier(a) === this.getUserIdentifier(_) : a === _;
          }
          addUserToCollectionIfMissing(a, ..._) {
            const o = _.filter(d.W);
            if (o.length > 0) {
              const l = a.map(C => this.getUserIdentifier(C));
              return [
                ...o.filter(C => {
                  const F = this.getUserIdentifier(C);
                  return !l.includes(F) && (l.push(F), !0);
                }),
                ...a,
              ];
            }
            return a;
          }
          static {
            this.ɵfac = function (_) {
              return new (_ || v)();
            };
          }
          static {
            this.ɵprov = n.jDH({ token: v, factory: v.ɵfac, providedIn: 'root' });
          }
        }
        return v;
      })();
    },
    8325: (S, P, s) => {
      s.r(P), s.d(P, { default: () => sn });
      var n = s(4438),
        p = s(4937),
        d = s(1413),
        O = s(7673),
        k = s(5964),
        E = s(6977),
        v = s(5558),
        U = s(9437),
        a = s(9417),
        _ = s(9543),
        o = s(1558),
        l = s(4573),
        g = s(5100),
        C = s(6949),
        F = s(7142);
      const y = [];
      var j = s(2374),
        D = s(6663),
        B = s(9700),
        X = s(551),
        G = s(1626),
        V = s(1346),
        $ = s(1886),
        T = s(177);
      const b = () => ['/home', '/'],
        L = c => ({ boxShadowNone: c }),
        A = c => ({ displayNone: c }),
        M = () => ({ exact: !0 }),
        N = () => ['/accessibility'],
        Y = (c, h) => ({ 'force-left': c, active: h }),
        f = c => ({ active: c }),
        z = () => ['/search-engine?filterType=society'],
        Q = () => ({ filterType: 'society' }),
        W = () => ['/search-engine?filterType=event'],
        J = () => ({ filterType: 'event' }),
        R = () => ['/profile', '/login', '/account', '/account/register'],
        q = () => ['/profile'],
        H = c => ({ 'force-left': c });
      function K(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.j41(0, 'button', 82),
            n.bIt('keydown.enter', function (e) {
              n.eBV(t);
              const i = n.XpG(4);
              return n.Njj(i.triggerClickAndClose(e));
            })('keydown.space', function (e) {
              n.eBV(t);
              const i = n.XpG(4);
              return n.Njj(i.triggerClickAndClose(e));
            }),
            n.EFF(1, '\n              Profile\n            '),
            n.k0s();
        }
        if (2 & c) {
          const t = n.XpG(4);
          n.Y8G('ngClass', n.eq3(4, f, t.isActivePage(n.lJ4(3, q))))('routerLink', '/team-pro-user/' + t.userId + '/view')(
            'routerLinkActiveOptions',
            n.lJ4(6, M),
          );
        }
      }
      function Z(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.j41(0, 'button', 83),
            n.bIt('keydown.enter', function (e) {
              n.eBV(t);
              const i = n.XpG(4);
              return n.Njj(i.triggerClickAndClose(e));
            })('keydown.space', function (e) {
              n.eBV(t);
              const i = n.XpG(4);
              return n.Njj(i.triggerClickAndClose(e));
            }),
            n.EFF(1, '\n              Admin\n            '),
            n.k0s();
        }
        2 & c && n.Y8G('routerLinkActiveOptions', n.lJ4(1, M));
      }
      function nn(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.j41(0, 'div', 74),
            n.bIt('keydown.escape', function () {
              n.eBV(t);
              const e = n.XpG(3);
              return n.Njj(e.closeUserMenuAndFocusButton());
            }),
            n.EFF(1, '\n          '),
            n.j41(2, 'div', 75),
            n.EFF(3, '\n            '),
            n.DNE(4, K, 2, 7, 'button', 76),
            n.EFF(5, '\n            '),
            n.j41(6, 'button', 77),
            n.bIt('keydown.enter', function (e) {
              n.eBV(t);
              const i = n.XpG(3);
              return n.Njj(i.triggerClickAndClose(e));
            })('keydown.space', function (e) {
              n.eBV(t);
              const i = n.XpG(3);
              return n.Njj(i.triggerClickAndClose(e));
            }),
            n.EFF(7, '\n              GDPR\n            '),
            n.k0s(),
            n.EFF(8, '\n            '),
            n.DNE(9, Z, 2, 2, 'button', 78),
            n.EFF(10, '\n            '),
            n.j41(11, 'button', 79),
            n.bIt('click', function () {
              n.eBV(t);
              const e = n.XpG(3);
              return n.Njj(e.triggerLogoutAndClose());
            })('keydown.enter', function () {
              n.eBV(t);
              const e = n.XpG(3);
              return n.Njj(e.triggerLogoutAndClose());
            })('keydown.space', function () {
              n.eBV(t);
              const e = n.XpG(3);
              return n.Njj(e.triggerLogoutAndClose());
            }),
            n.EFF(12, '\n              Sign Out\n            '),
            n.k0s(),
            n.EFF(13, '\n          '),
            n.k0s(),
            n.EFF(14, '\n          '),
            n.qSk(),
            n.j41(15, 'svg', 80),
            n.EFF(16, '\n            '),
            n.nrm(17, 'circle', 81),
            n.EFF(18, '\n          '),
            n.k0s(),
            n.EFF(19, '\n        '),
            n.k0s();
        }
        if (2 & c) {
          const t = n.XpG(3);
          n.AVh('menu-open', t.isUserMenuOpen()),
            n.R7$(4),
            n.Y8G('ngIf', !t.isSystemUser),
            n.R7$(2),
            n.Y8G('routerLinkActiveOptions', n.lJ4(5, M)),
            n.R7$(3),
            n.Y8G('ngIf', t.isAdmin());
        }
      }
      function tn(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.qex(0),
            n.EFF(1, '\n      '),
            n.EFF(2, '\n      '),
            n.j41(3, 'div', 70),
            n.bIt('focusout', function (e) {
              n.eBV(t);
              const i = n.XpG(2);
              return n.Njj(i.handleDropdownFocusOut(e));
            }),
            n.EFF(4, '\n        '),
            n.j41(5, 'button', 71),
            n.bIt('click', function () {
              n.eBV(t);
              const e = n.XpG(2);
              return n.Njj(e.toggleUserMenu());
            })('keydown.space', function (e) {
              n.eBV(t);
              const i = n.XpG(2);
              return n.Njj(i.toggleUserMenuFromKeyboard(e));
            })('keydown.enter', function (e) {
              n.eBV(t);
              const i = n.XpG(2);
              return n.Njj(i.toggleUserMenuFromKeyboard(e));
            }),
            n.EFF(6, '\n          '),
            n.j41(7, 'span', 47),
            n.EFF(8, '\n            '),
            n.qSk(),
            n.j41(9, 'svg', 72),
            n.EFF(10, '\n              '),
            n.j41(11, 'g', 31),
            n.EFF(12, '\n                '),
            n.nrm(13, 'path', 34),
            n.EFF(14, '\n                '),
            n.nrm(15, 'path', 37),
            n.EFF(16, '\n              '),
            n.k0s(),
            n.EFF(17, '\n            '),
            n.k0s(),
            n.EFF(18, '\n          '),
            n.k0s(),
            n.EFF(19, '\n          Options\n        '),
            n.k0s(),
            n.EFF(20, '\n        '),
            n.DNE(21, nn, 20, 6, 'div', 73),
            n.EFF(22, '\n      '),
            n.k0s(),
            n.EFF(23, '\n    '),
            n.bVm();
        }
        if (2 & c) {
          const t = n.XpG(2);
          n.R7$(5), n.BMQ('aria-expanded', t.isUserMenuOpen()), n.R7$(16), n.Y8G('ngIf', t.isUserMenuOpen());
        }
      }
      function en(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.EFF(0, '\n      '),
            n.EFF(1, '\n      '),
            n.j41(2, 'button', 84),
            n.bIt('click', function () {
              n.eBV(t);
              const e = n.XpG(2);
              return n.Njj(e.login());
            }),
            n.EFF(3, '\n        '),
            n.j41(4, 'span', 66),
            n.EFF(5, '\n          '),
            n.qSk(),
            n.j41(6, 'svg', 85),
            n.EFF(7, '\n            '),
            n.nrm(8, 'path', 86),
            n.EFF(9, '\n            '),
            n.nrm(10, 'path', 87),
            n.EFF(11, '\n          '),
            n.k0s(),
            n.EFF(12, '\n        '),
            n.k0s(),
            n.EFF(13, '\n        Sign In\n      '),
            n.k0s(),
            n.EFF(14, '\n    ');
        }
        if (2 & c) {
          const t = n.XpG(2);
          n.R7$(2), n.Y8G('ngClass', n.eq3(2, f, t.isActivePage(n.lJ4(1, R))));
        }
      }
      function on(c, h) {
        if (1 & c) {
          const t = n.RV6();
          n.j41(0, 'nav', 51),
            n.EFF(1, '\n  '),
            n.EFF(2, '\n  '),
            n.j41(3, 'div', 52),
            n.EFF(4, '\n    '),
            n.j41(5, 'h1', 53),
            n.bIt('keydown.enter', function () {
              n.eBV(t);
              const e = n.XpG();
              return n.Njj(e.navigateToHome());
            }),
            n.EFF(6, '\n      '),
            n.j41(7, 'span', 54),
            n.EFF(8, 'U'),
            n.k0s(),
            n.EFF(9, '\n      '),
            n.j41(10, 'span', 55),
            n.EFF(11, 'o'),
            n.k0s(),
            n.EFF(12, '\n      '),
            n.j41(13, 'span', 56),
            n.EFF(14, 'o'),
            n.k0s(),
            n.EFF(15, '\n      '),
            n.j41(16, 'span', 57),
            n.EFF(17, 'b'),
            n.k0s(),
            n.EFF(18, '\n      '),
            n.j41(19, 'span', 58),
            n.EFF(20, 'l'),
            n.k0s(),
            n.EFF(21, '\n      '),
            n.j41(22, 'span', 59),
            n.EFF(23, 'e'),
            n.k0s(),
            n.EFF(24, '\n    '),
            n.k0s(),
            n.EFF(25, '\n  '),
            n.k0s(),
            n.EFF(26, '\n\n  '),
            n.EFF(27, '\n  '),
            n.j41(28, 'div', 60),
            n.EFF(29, '\n    '),
            n.j41(30, 'form', 61),
            n.bIt('ngSubmit', function () {
              n.eBV(t);
              const e = n.XpG();
              return n.Njj(e.submitSearch());
            }),
            n.EFF(31, '\n      '),
            n.j41(32, 'label', 62),
            n.EFF(33, 'Search'),
            n.k0s(),
            n.EFF(34, '\n      '),
            n.j41(35, 'div', 6),
            n.EFF(36, '\n        '),
            n.j41(37, 'input', 63),
            n.mxI('ngModelChange', function (e) {
              n.eBV(t);
              const i = n.XpG();
              return n.DH7(i.searchQuery, e) || (i.searchQuery = e), n.Njj(e);
            }),
            n.k0s(),
            n.EFF(38, '\n        '),
            n.j41(39, 'button', 8),
            n.EFF(40, '\n          '),
            n.qSk(),
            n.j41(41, 'svg', 9),
            n.EFF(42, '\n            '),
            n.nrm(43, 'path', 10),
            n.EFF(44, '\n          '),
            n.k0s(),
            n.EFF(45, '\n        '),
            n.k0s(),
            n.EFF(46, '\n      '),
            n.k0s(),
            n.EFF(47, '\n    '),
            n.k0s(),
            n.EFF(48, '\n  '),
            n.k0s(),
            n.EFF(49, '\n\n  '),
            n.EFF(50, '\n\n  '),
            n.EFF(51, '\n  '),
            n.joV(),
            n.j41(52, 'div', 64),
            n.EFF(53, '\n    '),
            n.EFF(54, '\n    '),
            n.EFF(55, '\n    '),
            n.j41(56, 'button', 65),
            n.bIt('click', function () {
              n.eBV(t);
              const e = n.XpG();
              return n.Njj(e.searchAndNavigateAcessibility());
            }),
            n.EFF(57, '\n      '),
            n.j41(58, 'span', 66),
            n.EFF(59, '\n        '),
            n.qSk(),
            n.j41(60, 'svg', 67),
            n.EFF(61, '\n          '),
            n.nrm(62, 'path', 68),
            n.EFF(63, '\n        '),
            n.k0s(),
            n.EFF(64, '\n      '),
            n.k0s(),
            n.EFF(65, '\n      Settings\n    '),
            n.k0s(),
            n.EFF(66, '\n\n    '),
            n.EFF(67, '\n    '),
            n.DNE(68, tn, 24, 2, 'ng-container', 69),
            n.EFF(69, '\n    '),
            n.DNE(70, en, 15, 4, 'ng-template', null, 0, n.C5r),
            n.EFF(72, '\n  '),
            n.k0s(),
            n.EFF(73, '\n'),
            n.k0s();
        }
        if (2 & c) {
          const t = n.sdS(71),
            r = n.XpG();
          n.Y8G('ngClass', n.eq3(8, L, r.isActivePage(n.lJ4(7, b)))),
            n.R7$(3),
            n.Y8G('ngClass', n.eq3(11, A, r.isActivePage(n.lJ4(10, b)))),
            n.R7$(25),
            n.Y8G('ngClass', n.eq3(14, A, r.isActivePage(n.lJ4(13, b)))),
            n.R7$(9),
            n.R50('ngModel', r.searchQuery),
            n.R7$(19),
            n.Y8G('ngClass', n.eq3(17, f, r.isActivePage(n.lJ4(16, N)))),
            n.R7$(12),
            n.Y8G('ngIf', null !== r.account())('ngIfElse', t);
        }
      }
      function rn(c, h) {
        if (
          (1 & c &&
            (n.j41(0, 'button', 88),
            n.EFF(1, '\n      '),
            n.qSk(),
            n.j41(2, 'svg', 89),
            n.EFF(3, '\n        '),
            n.nrm(4, 'path', 90),
            n.EFF(5, '\n      '),
            n.k0s(),
            n.EFF(6, '\n    '),
            n.k0s()),
          2 & c)
        ) {
          const t = n.XpG();
          n.Y8G('ngClass', n.eq3(2, H, t.isActivePage('/home')))('routerLinkActiveOptions', n.lJ4(4, M));
        }
      }
      let sn = (() => {
        class c {
          constructor(t, r, e, i, u, m) {
            (this.accountService = t),
              (this.http = r),
              (this.themeService = e),
              (this.teamProUserService = i),
              (this.navbarService = u),
              (this.cdr = m),
              (this.searchQuery = ''),
              (this.currentUrl = ''),
              (this.isNavbarCollapsed = (0, n.vPA)(!0)),
              (this.version = ''),
              (this.account = (0, n.WQX)(l.D).trackCurrentAccount()),
              (this.entitiesNavbarItems = []),
              (this.visible$ = this.navbarService.visible$),
              (this.userId = void 0),
              (this.isSystemUser = !0),
              (this.isAdmin = (0, n.vPA)(!1)),
              (this.isUserMenuOpen = (0, n.vPA)(!1)),
              (this.destroy$ = new d.B()),
              (this.loginService = (0, n.WQX)(g.H)),
              (this.profileService = (0, n.WQX)(C.p)),
              (this.router = (0, n.WQX)(p.Ix)),
              (this.userService = (0, n.WQX)(j.D)),
              (this.accessibilityService = (0, n.WQX)(F.s)),
              (this.adminEffect = (0, n.QZP)(
                () => {
                  const w = this.account();
                  if (w?.authorities) {
                    const x =
                      Array.isArray(w.authorities) &&
                      w.authorities.some(I => ('string' == typeof I ? 'ROLE_ADMIN' === I : 'ROLE_ADMIN' === I.name));
                    this.isAdmin.set(x);
                  } else this.isAdmin.set(!1);
                },
                { allowSignalWrites: !0 },
              )),
              o.x && (this.version = o.x.toLowerCase().startsWith('v') ? o.x : `v${o.x}`);
          }
          ngOnInit() {
            (this.entitiesNavbarItems = y),
              this.profileService.getProfileInfo().subscribe(t => {
                (this.inProduction = t.inProduction), (this.openAPIEnabled = t.openAPIEnabled);
              }),
              (this.currentUrl = this.router.url),
              this.router.events
                .pipe(
                  (0, k.p)(t => t instanceof p.wF),
                  (0, E.Q)(this.destroy$),
                )
                .subscribe(t => {
                  (this.currentUrl = t.urlAfterRedirects), this.refreshUserId();
                }),
              this.refreshUserId();
          }
          ngOnDestroy() {
            this.destroy$.next(), this.destroy$.complete();
          }
          submitSearch() {
            const t = this.searchQuery.trim();
            t && (this.router.navigate(['/search-engine'], { queryParams: { q: t } }), (this.searchQuery = ''));
          }
          isActivePage(t) {
            return 'string' == typeof t
              ? '/' === t
                ? '/' === this.currentUrl
                : this.currentUrl.includes(t)
              : t.some(r => ('/' === r ? '/' === this.currentUrl : this.currentUrl.includes(r)));
          }
          login() {
            this.router.navigate(['/login']);
          }
          logout() {
            this.loginService.logout(), this.router.navigate(['']);
          }
          routeToAccessibility(t) {
            console.log('attempting to route to accessibility'), this.router.navigate(['/accessibility', t, 'edit']);
          }
          searchAndNavigateAcessibility() {
            const t = this.account();
            null !== t
              ? (console.log(t.id),
                this.teamProUserService.query().subscribe({
                  next: r => {
                    let i;
                    (i = (r.body ?? []).find(u => u.sysuser?.id.toString() === t.id.toString())),
                      i?.accessibility?.id
                        ? this.routeToAccessibility(i.accessibility.id)
                        : i
                          ? this.accessibilityService
                              .create({
                                id: null,
                                darkMode: !1,
                                highContrast: !1,
                                reducedMotion: !1,
                                landingPage: D.n.HOME,
                                language: B.T.ENGLISH,
                                fontSize: X.Z.DEFAULT,
                              })
                              .subscribe({
                                next: m => {
                                  console.log('New accessibility created:', m.body),
                                    this.teamProUserService
                                      .update({
                                        id: i.id,
                                        userID: i.userID,
                                        username: i.username,
                                        email: i.email,
                                        password: i.password,
                                        avatar: i.avatar,
                                        avatarContentType: i.avatarContentType,
                                        activated: i.activated,
                                        authority: i.authority,
                                        sysuser: i.sysuser,
                                        preferences: i.preferences,
                                        favoriteds: i.favoriteds,
                                        creationtime: i.creationtime,
                                        accessibility: m.body,
                                      })
                                      .subscribe({
                                        next: x => {
                                          console.log('Accessibility successfully linked to TeamProUser', x),
                                            m.body?.id && this.routeToAccessibility(m.body.id);
                                        },
                                        error(x) {
                                          console.error('Error updating TeamProUser:', x);
                                        },
                                      }),
                                    console.log('binded accessibility');
                                },
                                error(m) {
                                  console.error('Error creating new accessibility:', m);
                                },
                              })
                          : console.error('No matching user found');
                  },
                  error: r => {
                    console.error('Error fetching TeamProUsers:', r);
                  },
                }))
              : this.router.navigate(['/accessibility', 'dummy']);
          }
          goToProfile() {
            this.router.navigate(['/account']);
          }
          openSettings() {
            this.router.navigate(['/settings']);
          }
          toggleUserMenu() {
            const t = this.isUserMenuOpen();
            this.isUserMenuOpen.set(!t),
              t ||
                (this.cdr.detectChanges(),
                setTimeout(() => {
                  document.querySelector('.user-menu button:not([hidden]), .user-menu a:not([hidden])')?.focus();
                }, 0));
          }
          toggleUserMenuFromKeyboard(t) {
            t instanceof KeyboardEvent && ' ' === t.key && (t.preventDefault(), this.toggleUserMenu());
          }
          closeUserMenuAndFocusButton() {
            this.isUserMenuOpen() &&
              (this.isUserMenuOpen.set(!1),
              setTimeout(() => {
                document.querySelector('.user-dropdown-toggle')?.focus();
              }, 0));
          }
          handleDropdownFocusOut(t) {
            const r = t.currentTarget.closest('.user-dropdown');
            setTimeout(() => {
              const e = document.activeElement;
              this.isUserMenuOpen() && r && !r.contains(e) && this.isUserMenuOpen.set(!1);
            }, 50);
          }
          triggerClickAndClose(t) {
            if (t.target instanceof HTMLElement) {
              const r = t.target;
              'function' == typeof r.click && r.click();
            }
            this.closeUserMenuAndFocusButton();
          }
          triggerLogoutAndClose() {
            this.logout(), this.closeUserMenuAndFocusButton();
          }
          navigateToHome() {
            this.router.navigate(['/']);
          }
          refreshUserId() {
            this.teamProUserService
              .getCurrentUserTeamPro()
              .pipe(
                (0, v.n)(t => (0, O.of)(t.body?.id ?? -1)),
                (0, U.W)(() => (0, O.of)(-2)),
              )
              .subscribe(t => {
                (this.userId = t), (this.isSystemUser = -1 === t || -2 === t), this.cdr.markForCheck();
              });
          }
          static {
            this.ɵfac = function (r) {
              return new (r || c)(n.rXU(l.D), n.rXU(G.Qq), n.rXU(F.F), n.rXU(V.r), n.rXU($.q), n.rXU(n.gRc));
            };
          }
          static {
            this.ɵcmp = n.VBU({
              type: c,
              selectors: [['jhi-navbar']],
              standalone: !0,
              features: [n.aNF],
              decls: 159,
              vars: 49,
              consts: [
                ['signIn', ''],
                ['data-cy', 'navbar', 'class', 'navbar custom-navbar', 3, 'ngClass', 4, 'ngIf'],
                [1, 'mobile-nav'],
                [1, 'mobile-nav__top', 3, 'ngClass'],
                ['role', 'search', 1, 'navbar-search', 3, 'ngSubmit', 'ngClass'],
                ['for', 'mobile-nav-search-input', 1, 'visually-hidden'],
                [1, 'search-wrapper'],
                [
                  'id',
                  'mobile-nav-search-input',
                  'type',
                  'search',
                  'placeholder',
                  'Search...',
                  'aria-label',
                  'Search',
                  'name',
                  'searchQueryMobile',
                  'required',
                  '',
                  3,
                  'ngModelChange',
                  'ngModel',
                ],
                ['type', 'submit', 'aria-label', 'Submit search', 1, 'search-icon'],
                ['xmlns', 'http://www.w3.org/2000/svg', 'viewBox', '0 0 336 322', 2, 'width', '20px', 'height', '20px'],
                [
                  'd',
                  'M0 0 C20.66162192 17.30944137 34.45410661 38.88123728 41 65 C41.3403125 66.13695313 41.680625 67.27390625 42.03125 68.4453125 C51.91048721 104.69573937 38.56172986 139.62094839 23 172 C23.59458008 172.27239502 24.18916016 172.54479004 24.80175781 172.82543945 C26.94440556 173.97029488 28.42006637 175.12644698 30.171875 176.79296875 C30.749375 177.33695313 31.326875 177.8809375 31.921875 178.44140625 C32.82679688 179.30572266 32.82679688 179.30572266 33.75 180.1875 C35.01482622 181.37975422 36.28044417 182.57116911 37.546875 183.76171875 C38.14951172 184.32938965 38.75214844 184.89706055 39.37304688 185.48193359 C41.21262382 187.1983936 43.0912277 188.86094553 45 190.5 C49.40123794 194.29417064 53.62160481 198.28064077 57.86938477 202.24438477 C60.85325007 205.02354163 63.84532311 207.7783632 66.9375 210.4375 C72.04231349 214.85013539 76.93486355 219.49366564 81.8515625 224.11328125 C84.68419475 226.77471046 87.5349169 229.41481465 90.3984375 232.04296875 C113.36398617 253.20397299 113.36398617 253.20397299 113.9375 260.25 C112.0744226 267.7023096 108.17549261 272.5697553 102 277 C96.59851171 278.8004961 91.18715296 278.85508147 85.9375 276.5 C82.10181107 274.35049512 79.21900002 271.50717636 76.25 268.29296875 C74.44583169 266.45434583 72.6482348 264.83425375 70.6875 263.17578125 C63.04221724 256.55429387 56.09221195 249.14394705 48.98144531 241.9609375 C39.79632959 232.63873866 39.79632959 232.63873866 30.08398438 223.87890625 C27.15471661 221.2378982 24.42341762 218.41799718 21.671875 215.59375 C21.11028687 215.01955322 20.54869873 214.44535645 19.97009277 213.85375977 C17.62961148 211.45896455 15.29092209 209.06289149 12.97070312 206.6484375 C11.25735332 204.86882555 9.52878752 203.10527596 7.796875 201.34375 C7.27389832 200.79182983 6.75092163 200.23990967 6.21209717 199.67126465 C4.58363819 197.97255012 4.58363819 197.97255012 2 196 C-2.12152119 196.08543209 -5.18504908 199.11182742 -8.4375 201.4375 C-31.0858471 217.04626545 -54.49477287 223.10528452 -81.6875 223.25 C-83.50411133 223.26401855 -83.50411133 223.26401855 -85.35742188 223.27832031 C-93.41206055 223.24985095 -101.08402284 222.47186546 -109 221 C-110.11822144 220.79697266 -110.11822144 220.79697266 -111.2590332 220.58984375 C-142.12110321 214.58684429 -168.17566541 192.33640325 -185.66308594 167.01269531 C-192.70396071 156.41281006 -197.14172803 145.06970863 -201 133 C-201.33 131.99324219 -201.66 130.98648438 -202 129.94921875 C-204.30843964 122.63546046 -205.15594881 115.57324949 -205.16796875 107.8984375 C-205.17129715 107.14011627 -205.17462555 106.38179504 -205.17805481 105.60049438 C-205.18309114 104.00206096 -205.18546416 102.40361713 -205.18530273 100.80517578 C-205.18747515 98.40248515 -205.20562714 96.00026507 -205.22460938 93.59765625 C-205.27087609 81.42360964 -204.40158217 69.77818794 -200.375 58.1875 C-200.11557617 57.43178711 -199.85615234 56.67607422 -199.58886719 55.89746094 C-193.19279527 37.896765 -183.18113625 22.76644425 -170 9 C-168.95779297 7.86304687 -168.95779297 7.86304687 -167.89453125 6.703125 C-124.83257374 -38.79038203 -46.91214914 -38.5868945 0 0 Z M-130 11 C-130.98355469 11.54398438 -131.96710938 12.08796875 -132.98046875 12.6484375 C-152.45314529 24.16906864 -168.92500341 44.56245668 -176 66 C-176.37253906 67.05445312 -176.74507812 68.10890625 -177.12890625 69.1953125 C-184.76050044 94.24395963 -180.60419 121.97210603 -169 145 C-157.34431971 165.78992769 -138.03060136 185.53250198 -115 193 C-113.90171875 193.35835937 -112.8034375 193.71671875 -111.671875 194.0859375 C-101.90478703 197.17373885 -93.40376861 198.21341665 -83.18286133 198.24023438 C-80.96851947 198.24986509 -78.75513715 198.28088733 -76.54101562 198.3125 C-50.59877764 198.51056991 -28.88591194 186.92724376 -10.625 169.125 C-0.28569926 158.56982944 6.97581136 146.41567331 13 133 C13.42152344 132.07960937 13.84304687 131.15921875 14.27734375 130.2109375 C23.67692352 107.29724493 21.53823041 81.149062 12.65380859 58.54833984 C1.57167911 32.38988331 -20.36642437 13.60161587 -46.27392578 3.07617188 C-74.28363337 -7.67937 -104.41847428 -3.55812173 -130 11 Z ',
                  'transform',
                  'translate(217,38)',
                ],
                ['routerLink', '/user-preferences', 'routerLinkActive', 'active', 1, 'quiz-btn', 3, 'ngClass', 'routerLinkActiveOptions'],
                [
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  0,
                  'xmlns',
                  'xlink',
                  'http://www.w3.org/1999/xlink',
                  'version',
                  '1.1',
                  'id',
                  'Capa_1',
                  'width',
                  '24px',
                  'height',
                  '24px',
                  'viewBox',
                  '0 0 363.025 363.024',
                  0,
                  'xml',
                  'space',
                  'preserve',
                ],
                [
                  'd',
                  'M181.512,363.024C81.43,363.024,0,281.601,0,181.513C0,81.424,81.43,0,181.512,0    c100.083,0,181.513,81.424,181.513,181.513C363.025,281.601,281.595,363.024,181.512,363.024z M181.512,11.71    C87.88,11.71,11.71,87.886,11.71,181.513s76.17,169.802,169.802,169.802c93.633,0,169.803-76.175,169.803-169.802    S275.145,11.71,181.512,11.71z',
                ],
                [
                  'd',
                  'M163.444,221.184l-0.546-7.124c-1.644-14.805,3.291-30.98,16.994-47.426    c12.336-14.521,19.187-25.213,19.187-37.55c0-13.98-8.771-23.298-26.037-23.572c-9.872,0-20.833,3.29-27.684,8.497l-6.582-17.268    c9.046-6.582,24.667-10.968,39.194-10.968c31.526,0,45.771,19.464,45.771,40.292c0,18.641-10.413,32.073-23.564,47.694    c-12.065,14.249-16.451,26.314-15.625,40.289l0.275,7.125h-21.383V221.184z M157.411,259.558c0-10.139,6.853-17.269,16.448-17.269    c9.592,0,16.174,7.13,16.174,17.269c0,9.595-6.308,16.988-16.448,16.988C163.993,276.546,157.411,269.152,157.411,259.558z',
                ],
                [
                  'class',
                  'admin-btn',
                  'routerLink',
                  '/team-admin',
                  'routerLinkActive',
                  'active',
                  3,
                  'ngClass',
                  'routerLinkActiveOptions',
                  4,
                  'ngIf',
                ],
                ['aria-label', 'Settings', 1, 'settings-btn', 3, 'click', 'ngClass'],
                ['width', '24', 'height', '24', 'viewBox', '0 0 45.973 45.973', 'xmlns', 'http://www.w3.org/2000/svg'],
                [
                  'd',
                  'M43.454,18.443h-2.437c-0.453-1.766-1.16-3.42-2.082-4.933l1.752-1.756c0.473-0.473,0.733-1.104,0.733-1.774\n                c0-0.669-0.262-1.301-0.733-1.773l-2.92-2.917c-0.947-0.948-2.602-0.947-3.545-0.001l-1.826,1.815\n                C30.9,6.232,29.296,5.56,27.529,5.128V2.52c0-1.383-1.105-2.52-2.488-2.52h-4.128c-1.383,0-2.471,1.137-2.471,2.52v2.607\n                c-1.766,0.431-3.38,1.104-4.878,1.977l-1.825-1.815c-0.946-0.948-2.602-0.947-3.551-0.001L5.27,8.205\n                C4.802,8.672,4.535,9.318,4.535,9.978c0,0.669,0.259,1.299,0.733,1.772l1.752,1.76c-0.921,1.513-1.629,3.167-2.081,4.933H2.501\n                C1.117,18.443,0,19.555,0,20.935v4.125c0,1.384,1.117,2.471,2.501,2.471h2.438c0.452,1.766,1.159,3.43,2.079,4.943l-1.752,1.763\n                c-0.474,0.473-0.734,1.106-0.734,1.776s0.261,1.303,0.734,1.776l2.92,2.919c0.474,0.473,1.103,0.733,1.772,0.733\n                s1.299-0.261,1.773-0.733l1.833-1.816c1.498,0.873,3.112,1.545,4.878,1.978v2.604c0,1.383,1.088,2.498,2.471,2.498h4.128\n                c1.383,0,2.488-1.115,2.488-2.498v-2.605c1.767-0.432,3.371-1.104,4.869-1.977l1.817,1.812c0.474,0.475,1.104,0.735,1.775,0.735\n                c0.67,0,1.301-0.261,1.774-0.733l2.92-2.917c0.473-0.472,0.732-1.103,0.734-1.772c0-0.67-0.262-1.299-0.734-1.773l-1.75-1.77\n                c0.92-1.514,1.627-3.179,2.08-4.943h2.438c1.383,0,2.52-1.087,2.52-2.471v-4.125C45.973,19.555,44.837,18.443,43.454,18.443z\n                M22.976,30.85c-4.378,0-7.928-3.517-7.928-7.852c0-4.338,3.55-7.85,7.928-7.85c4.379,0,7.931,3.512,7.931,7.85\n                C30.906,27.334,27.355,30.85,22.976,30.85z',
                ],
                [1, 'mobile-nav__bottom'],
                [
                  'aria-label',
                  'Home',
                  'routerLink',
                  '/',
                  'routerLinkActive',
                  'active',
                  1,
                  'nav-button',
                  3,
                  'ngClass',
                  'routerLinkActiveOptions',
                ],
                [1, 'icon', 'home-icon'],
                ['xmlns', 'http://www.w3.org/2000/svg', 'width', '36', 'height', '36', 'viewBox', '-6 -6 60 60', 1, 'home-default'],
                [
                  'd',
                  'M39.5,43h-9c-1.381,0-2.5-1.119-2.5-2.5v-9c0-1.105-0.895-2-2-2h-4c-1.105,0-2,0.895-2,2v9c0,1.381-1.119,2.5-2.5,2.5h-9\n                  C7.119,43,6,41.881,6,40.5V21.413c0-2.299,1.054-4.471,2.859-5.893L23.071,4.321c0.545-0.428,1.313-0.428,1.857,0L39.142,15.52\n                  C40.947,16.942,42,19.113,42,21.411V40.5C42,41.881,40.881,43,39.5,43z',
                ],
                [
                  'version',
                  '1.0',
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  'width',
                  '32',
                  'height',
                  '32',
                  'viewBox',
                  '20 0 160.000000 200.000000',
                  'preserveAspectRatio',
                  'xMidYMid meet',
                  1,
                  'home-u',
                ],
                ['transform', 'translate(0.000000,200.000000) scale(0.100000,-0.100000)', 'stroke', 'none'],
                [
                  'd',
                  'M247 1723 l-29 -5 6 -446 c10 -720 15 -753 135 -884 100 -109 216\n                  -148 446 -148 177 0 242 11 332 55 73 36 156 114 190 179 48 91 59 242 62 867\n                  1 338 0 377 -15 383 -20 8 -237 8 -258 0 -13 -5 -15 -63 -16 -498 0 -270 -5\n                  -518 -10 -551 -11 -67 -42 -112 -109 -160 -42 -29 -46 -30 -159 -30 -130 0\n                  -168 13 -231 76 -75 74 -81 129 -81 705 l0 451 -52 7 c-56 6 -164 6 -211 -1z',
                ],
                [1, 'nav-label'],
                [
                  'aria-label',
                  'Societies',
                  'routerLink',
                  '/search-engine',
                  'routerLinkActive',
                  'active',
                  1,
                  'nav-button',
                  3,
                  'ngClass',
                  'queryParams',
                ],
                [1, 'icon', 'societies-icon'],
                [
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  'width',
                  '36',
                  'height',
                  '36',
                  'viewBox',
                  '25 0 250 229',
                  'preserveAspectRatio',
                  'xMidYMid meet',
                ],
                ['transform', 'translate(0,229) scale(0.1,-0.1)', 'stroke', 'none'],
                [
                  'd',
                  'M849 2080 c-143 -24 -256 -154 -266 -309 -10 -146 92 -294 231 -333 69 -19 170 -13 224 14 39 19 49 30 58 64 18 64 52 123 101 175 45 48 46 50 40 102 -19 187 -196 317 -388 287z',
                ],
                [
                  'd',
                  'M1916 2055 c-53 -26 -116 -82 -146 -131 -11 -17 -27 -58 -35 -91 l-16 -61 66 -65 c67 -67 110 -141 121 -209 4 -21 13 -43 21 -50 9 -7 55 -14 108 -16 84 -4 98 -2 154 23 67 30 126 87 163 157 20 37 23 58 23 143 0 85 -3 106 -23 143 -36 68 -92 123 -157 154 -52 24 -72 28 -145 28 -69 -1 -94 -5 -134 -25z',
                ],
                [
                  'd',
                  'M1403 1726 c-96 -31 -178 -110 -214 -205 -29 -77 -23 -184 14 -257 34 -67 119 -144 186 -168 74 -26 187 -19 256 16 61 32 129 103 158 166 32 68 31 199 -2 264 -58 120 -160 188 -286 195 -41 1 -87 -3 -112 -11z',
                ],
                [
                  'd',
                  'M1948 1392 c-24 -3 -28 -9 -38 -55 -13 -62 -49 -144 -86 -192 -15 -20 -25 -37 -23 -38 2 -1 33 -16 69 -32 71 -33 160 -113 205 -185 48 -77 68 -146 74 -265 l6 -110 45 3 c123 8 324 53 393 89 l29 14 -4 222 c-3 197 -6 228 -25 274 -47 118 -148 214 -266 252 -48 16 -95 21 -207 23 -80 2 -157 2 -172 0z',
                ],
                [
                  'd',
                  'M645 1372 c-75 -26 -135 -65 -187 -120 -96 -103 -118 -185 -118 -450 0 -211 -14 -187 127 -222 113 -28 218 -47 300 -55 l70 -7 7 97 c4 54 16 125 27 159 39 128 143 248 266 307 l62 30 -35 49 c-40 55 -68 123 -79 188 l-7 42 -191 0 c-156 -1 -202 -4 -242 -18z',
                ],
                [
                  'd',
                  'M1207 1016 c-120 -50 -205 -136 -249 -250 -21 -57 -23 -76 -23 -281 l0 -220 65 -18 c36 -10 121 -30 190 -45 113 -23 146 -26 340 -26 198 0 224 2 325 26 61 14 132 36 158 47 l48 21 -3 233 -3 233 -33 67 c-43 86 -113 156 -199 199 l-67 33 -246 3 c-239 2 -246 1 -303 -22z',
                ],
                [1, 'societies-line', 'line-1'],
                [1, 'societies-line', 'line-2'],
                [1, 'societies-line', 'line-3'],
                [1, 'societies-line', 'line-4'],
                [1, 'societies-line', 'line-5'],
                [
                  'aria-label',
                  'Events',
                  'routerLink',
                  '/search-engine',
                  'routerLinkActive',
                  'active',
                  1,
                  'nav-button',
                  3,
                  'ngClass',
                  'queryParams',
                ],
                ['width', '36', 'height', '36', 'viewBox', '0 0 24 24', 'xmlns', 'http://www.w3.org/2000/svg'],
                [
                  'd',
                  'M11.5245 3.46353C11.6741 3.00287 12.3259 3.00287 12.4755 3.46353L14.1329 8.56434C14.1998 8.77035 14.3918 8.90983 14.6084 8.90983H19.9717C20.4561 8.90983 20.6575 9.52964 20.2656 9.81434L15.9266 12.9668C15.7514 13.0941 15.678 13.3198 15.745 13.5258L17.4023 18.6266C17.552 19.0873 17.0248 19.4704 16.6329 19.1857L12.2939 16.0332C12.1186 15.9059 11.8814 15.9059 11.7061 16.0332L7.3671 19.1857C6.97524 19.4704 6.448 19.0873 6.59768 18.6266L8.25503 13.5258C8.32197 13.3198 8.24864 13.0941 8.07339 12.9668L3.73438 9.81434C3.34253 9.52964 3.54392 8.90983 4.02828 8.90983H9.39159C9.6082 8.90983 9.80018 8.77035 9.86712 8.56434L11.5245 3.46353Z',
                ],
                [
                  'aria-label',
                  'Profile',
                  'routerLinkActive',
                  'active',
                  1,
                  'nav-button',
                  3,
                  'ngClass',
                  'routerLink',
                  'routerLinkActiveOptions',
                ],
                [1, 'icon', 'profile-icon'],
                [
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  'width',
                  '36',
                  'height',
                  '36',
                  'viewBox',
                  '50 25 200 200',
                  'preserveAspectRatio',
                  'xMidYMid meet',
                  1,
                  'profile-default',
                ],
                [
                  'width',
                  '36',
                  'height',
                  '36',
                  'viewBox',
                  '0 0 36 36',
                  1,
                  'profile-circle',
                  2,
                  'position',
                  'absolute',
                  'top',
                  '0',
                  'left',
                  '0',
                ],
                [
                  'cx',
                  '18',
                  'cy',
                  '18',
                  'r',
                  '16',
                  'fill',
                  'none',
                  'stroke',
                  '#000',
                  'stroke-width',
                  '2',
                  'stroke-dasharray',
                  '100',
                  'stroke-dashoffset',
                  '100',
                ],
                ['data-cy', 'navbar', 1, 'navbar', 'custom-navbar', 3, 'ngClass'],
                [1, 'navbar-left', 3, 'ngClass'],
                ['routerLink', '/', 'aria-label', 'Uooble', 'tabindex', '0', 1, 'uooble-logo', 3, 'keydown.enter'],
                [1, 'letter', 'u'],
                [1, 'letter', 'o1'],
                [1, 'letter', 'o2'],
                [1, 'letter', 'b'],
                [1, 'letter', 'l'],
                [1, 'letter', 'e'],
                [1, 'navbar-center', 3, 'ngClass'],
                ['role', 'search', 1, 'navbar-search', 3, 'ngSubmit'],
                ['for', 'nav-search-input', 1, 'visually-hidden'],
                [
                  'id',
                  'nav-search-input',
                  'type',
                  'search',
                  'placeholder',
                  'Search...',
                  'aria-label',
                  'Search',
                  'name',
                  'searchQuery',
                  'required',
                  '',
                  3,
                  'ngModelChange',
                  'ngModel',
                ],
                [1, 'navbar-right'],
                [1, 'settings-btn', 'btn-light', 3, 'click', 'ngClass'],
                ['aria-hidden', 'true', 1, 'icon'],
                [
                  'width',
                  '16',
                  'height',
                  '16',
                  'fill',
                  'currentColor',
                  'viewBox',
                  '0 0 45.973 45.973',
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                ],
                [
                  'd',
                  'M43.454,18.443h-2.437c-0.453-1.766-1.16-3.42-2.082-4.933l1.752-1.756c0.473-0.473,0.733-1.104,0.733-1.774\n                c0-0.669-0.262-1.301-0.733-1.773l-2.92-2.917c-0.947-0.948-2.602-0.947-3.545-0.001l-1.826,1.815\n                C30.9,6.232,29.296,5.56,27.529,5.128V2.52c0-1.383-1.105-2.52-2.488-2.52h-4.128c-1.383,0-2.471,1.137-2.471,2.52v2.607\n                c-1.766,0.431-3.38,1.104-4.878,1.977l-1.825-1.815c-0.946-0.948-2.602-0.947-3.551-0.001L5.27,8.205\n                C4.802,8.672,4.535,9.318,4.535,9.978c0,0.669,0.259,1.299,0.733,1.772l1.752,1.76c-0.921,1.513-1.629,3.167-2.081,4.933H2.501\n                C1.117,18.443,0,19.555,0,20.935v4.125c0,1.384,1.117,2.471,2.501,2.471h2.438c0.452,1.766,1.159,3.43,2.079,4.943l-1.752,1.763\n                c-0.474,0.473-0.734,1.106-0.734,1.776s0.261,1.303,0.734,1.776l2.92,2.919c0.474,0.473,1.103,0.733,1.772,0.733\n                s1.299-0.261,1.773-0.733l1.833-1.816c1.498,0.873,3.112,1.545,4.878,1.978v2.604c0,1.383,1.088,2.498,2.471,2.498h4.128\n                c1.383,0,2.488-1.115,2.488-2.498v-2.605c1.767-0.432,3.371-1.104,4.869-1.977l1.817,1.812c0.474,0.475,1.104,0.735,1.775,0.735\n                c0.67,0,1.301-0.261,1.774-0.733l2.92-2.917c0.473-0.472,0.732-1.103,0.734-1.772c0-0.67-0.262-1.299-0.734-1.773l-1.75-1.77\n                c0.92-1.514,1.627-3.179,2.08-4.943h2.438c1.383,0,2.52-1.087,2.52-2.471v-4.125C45.973,19.555,44.837,18.443,43.454,18.443z\n                 M22.976,30.85c-4.378,0-7.928-3.517-7.928-7.852c0-4.338,3.55-7.85,7.928-7.85c4.379,0,7.931,3.512,7.931,7.85\n                 C30.906,27.334,27.355,30.85,22.976,30.85z',
                ],
                [4, 'ngIf', 'ngIfElse'],
                [1, 'user-dropdown', 3, 'focusout'],
                [
                  'tabindex',
                  '0',
                  'aria-haspopup',
                  'true',
                  1,
                  'user-dropdown-toggle',
                  'btn-light',
                  3,
                  'click',
                  'keydown.space',
                  'keydown.enter',
                ],
                [
                  'version',
                  '1.0',
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  'width',
                  '36',
                  'height',
                  '36',
                  'viewBox',
                  '50 25 200 200',
                  'preserveAspectRatio',
                  'xMidYMid meet',
                  1,
                  'profile-default',
                ],
                ['class', 'dropdown-wrapper', 3, 'menu-open', 'keydown.escape', 4, 'ngIf'],
                [1, 'dropdown-wrapper', 3, 'keydown.escape'],
                ['role', 'menu', 1, 'user-menu'],
                [
                  'class',
                  'btn-light',
                  'role',
                  'menuitem',
                  'aria-label',
                  'Profile',
                  'routerLinkActive',
                  'active',
                  3,
                  'ngClass',
                  'routerLink',
                  'routerLinkActiveOptions',
                  'keydown.enter',
                  'keydown.space',
                  4,
                  'ngIf',
                ],
                [
                  'role',
                  'menuitem',
                  'routerLink',
                  '/gdpr-policy',
                  'routerLinkActive',
                  'active',
                  1,
                  'btn-light',
                  3,
                  'keydown.enter',
                  'keydown.space',
                  'routerLinkActiveOptions',
                ],
                [
                  'class',
                  'btn-light',
                  'role',
                  'menuitem',
                  'routerLink',
                  '/team-admin',
                  'routerLinkActive',
                  'active',
                  3,
                  'routerLinkActiveOptions',
                  'keydown.enter',
                  'keydown.space',
                  4,
                  'ngIf',
                ],
                ['role', 'menuitem', 1, 'btn-light', 'sign-out', 3, 'click', 'keydown.enter', 'keydown.space'],
                [
                  'width',
                  '18',
                  'height',
                  '17',
                  'viewBox',
                  '0 0 36 36',
                  1,
                  'profile-circle',
                  2,
                  'position',
                  'absolute',
                  'top',
                  '11px',
                  'left',
                  '16px',
                ],
                [
                  'cx',
                  '18',
                  'cy',
                  '18',
                  'r',
                  '16',
                  'stroke',
                  '#000',
                  'stroke-width',
                  '2',
                  'fill',
                  'none',
                  'stroke-dasharray',
                  '100',
                  'stroke-dashoffset',
                  '100',
                ],
                [
                  'role',
                  'menuitem',
                  'aria-label',
                  'Profile',
                  'routerLinkActive',
                  'active',
                  1,
                  'btn-light',
                  3,
                  'keydown.enter',
                  'keydown.space',
                  'ngClass',
                  'routerLink',
                  'routerLinkActiveOptions',
                ],
                [
                  'role',
                  'menuitem',
                  'routerLink',
                  '/team-admin',
                  'routerLinkActive',
                  'active',
                  1,
                  'btn-light',
                  3,
                  'keydown.enter',
                  'keydown.space',
                  'routerLinkActiveOptions',
                ],
                [1, 'signin-btn', 'btn-light', 3, 'click', 'ngClass'],
                [
                  'width',
                  '24',
                  'height',
                  '24',
                  'viewBox',
                  '0 0 24 24',
                  'fill',
                  'currentColor',
                  'xmlns',
                  'http://www.w3.org/2000/svg',
                  2,
                  'overflow',
                  'visible',
                ],
                [
                  'd',
                  'M19 2c1.654 0 3 1.346 3 3v14c0 1.654-1.346 3-3 3h-14c-1.654 0-3-1.346-3-3v-14c0-1.654 1.346-3 3-3h14zm0-2h-14c-2.762 0-5 2.239-5 5v14c0 2.761 2.238 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5z',
                  1,
                  'square',
                ],
                [
                  'd',
                  'M1 12H19M19 12L12 5M19 12L12 19',
                  'stroke',
                  'currentColor',
                  'stroke-width',
                  '2',
                  'stroke-linecap',
                  'round',
                  'stroke-linejoin',
                  'round',
                  1,
                  'arrow',
                ],
                ['routerLink', '/team-admin', 'routerLinkActive', 'active', 1, 'admin-btn', 3, 'ngClass', 'routerLinkActiveOptions'],
                ['width', '24', 'height', '24', 'viewBox', '0 0 479.79 479.79', 'xmlns', 'http://www.w3.org/2000/svg'],
                [
                  'd',
                  'M478.409,116.617c-0.368-4.271-3.181-7.94-7.2-9.403c-4.029-1.472-8.539-0.47-11.57,2.556l-62.015,62.011l-68.749-21.768\n                l-21.768-68.748l62.016-62.016c3.035-3.032,4.025-7.543,2.563-11.565c-1.477-4.03-5.137-6.837-9.417-7.207\n                c-37.663-3.245-74.566,10.202-101.247,36.887c-36.542,36.545-46.219,89.911-29.083,135.399c-1.873,1.578-3.721,3.25-5.544,5.053\n                L19.386,373.152c-0.073,0.071-0.145,0.149-0.224,0.219c-24.345,24.346-24.345,63.959,0,88.309\n                c24.349,24.344,63.672,24.048,88.013-0.298c0.105-0.098,0.201-0.196,0.297-0.305l193.632-208.621\n                c1.765-1.773,3.404-3.628,4.949-5.532c45.5,17.167,98.9,7.513,135.474-29.056C468.202,191.181,481.658,154.275,478.409,116.617z\n                M75.98,435.38c-8.971,8.969-23.5,8.963-32.47,0c-8.967-8.961-8.967-23.502,0-32.466c8.97-8.963,23.499-8.963,32.47,0\n                C84.947,411.878,84.947,426.419,75.98,435.38z',
                ],
              ],
              template: function (r, e) {
                1 & r &&
                  (n.DNE(0, on, 74, 19, 'nav', 1),
                  n.nI1(1, 'async'),
                  n.EFF(2, '\n\n'),
                  n.EFF(3, '\n'),
                  n.j41(4, 'nav', 2),
                  n.EFF(5, '\n  '),
                  n.EFF(6, '\n  '),
                  n.j41(7, 'div', 3),
                  n.EFF(8, '\n    '),
                  n.j41(9, 'form', 4),
                  n.bIt('ngSubmit', function () {
                    return e.submitSearch();
                  }),
                  n.EFF(10, '\n      '),
                  n.j41(11, 'label', 5),
                  n.EFF(12, 'Search'),
                  n.k0s(),
                  n.EFF(13, '\n      '),
                  n.j41(14, 'div', 6),
                  n.EFF(15, '\n        '),
                  n.j41(16, 'input', 7),
                  n.mxI('ngModelChange', function (u) {
                    return n.DH7(e.searchQuery, u) || (e.searchQuery = u), u;
                  }),
                  n.k0s(),
                  n.EFF(17, '\n        '),
                  n.j41(18, 'button', 8),
                  n.EFF(19, '\n          '),
                  n.qSk(),
                  n.j41(20, 'svg', 9),
                  n.EFF(21, '\n            '),
                  n.nrm(22, 'path', 10),
                  n.EFF(23, '\n          '),
                  n.k0s(),
                  n.EFF(24, '\n        '),
                  n.k0s(),
                  n.EFF(25, '\n      '),
                  n.k0s(),
                  n.EFF(26, '\n    '),
                  n.k0s(),
                  n.EFF(27, '\n    '),
                  n.joV(),
                  n.j41(28, 'button', 11),
                  n.EFF(29, '\n      '),
                  n.qSk(),
                  n.j41(30, 'svg', 12),
                  n.EFF(31, '\n        '),
                  n.j41(32, 'g'),
                  n.EFF(33, '\n          '),
                  n.j41(34, 'g'),
                  n.EFF(35, '\n            '),
                  n.nrm(36, 'path', 13),
                  n.EFF(37, '\n          '),
                  n.k0s(),
                  n.EFF(38, '\n          '),
                  n.j41(39, 'g'),
                  n.EFF(40, '\n            '),
                  n.nrm(41, 'path', 14),
                  n.EFF(42, '\n          '),
                  n.k0s(),
                  n.EFF(43, '\n        '),
                  n.k0s(),
                  n.EFF(44, '\n      '),
                  n.k0s(),
                  n.EFF(45, '\n      Take a quiz to find societies\n    '),
                  n.k0s(),
                  n.EFF(46, '\n    '),
                  n.DNE(47, rn, 7, 5, 'button', 15),
                  n.EFF(48, '\n    '),
                  n.joV(),
                  n.j41(49, 'button', 16),
                  n.bIt('click', function () {
                    return e.searchAndNavigateAcessibility();
                  }),
                  n.EFF(50, '\n      '),
                  n.qSk(),
                  n.j41(51, 'svg', 17),
                  n.EFF(52, '\n        '),
                  n.nrm(53, 'path', 18),
                  n.EFF(54, '\n      '),
                  n.k0s(),
                  n.EFF(55, '\n    '),
                  n.k0s(),
                  n.EFF(56, '\n  '),
                  n.k0s(),
                  n.EFF(57, '\n\n  '),
                  n.EFF(58, '\n  '),
                  n.joV(),
                  n.j41(59, 'div', 19),
                  n.EFF(60, '\n    '),
                  n.j41(61, 'button', 20),
                  n.EFF(62, '\n      '),
                  n.j41(63, 'span', 21),
                  n.EFF(64, '\n        '),
                  n.EFF(65, '\n        '),
                  n.qSk(),
                  n.j41(66, 'svg', 22),
                  n.EFF(67, '\n          '),
                  n.nrm(68, 'path', 23),
                  n.EFF(69, '\n        '),
                  n.k0s(),
                  n.EFF(70, '\n        '),
                  n.j41(71, 'svg', 24),
                  n.EFF(72, '\n          '),
                  n.j41(73, 'g', 25),
                  n.EFF(74, '\n            '),
                  n.nrm(75, 'path', 26),
                  n.EFF(76, '\n          '),
                  n.k0s(),
                  n.EFF(77, '\n        '),
                  n.k0s(),
                  n.EFF(78, '\n      '),
                  n.k0s(),
                  n.EFF(79, '\n      '),
                  n.joV(),
                  n.j41(80, 'span', 27),
                  n.EFF(81, 'Home'),
                  n.k0s(),
                  n.EFF(82, '\n    '),
                  n.k0s(),
                  n.EFF(83, '\n    '),
                  n.j41(84, 'button', 28),
                  n.EFF(85, '\n      '),
                  n.j41(86, 'span', 29),
                  n.EFF(87, '\n        '),
                  n.qSk(),
                  n.j41(88, 'svg', 30),
                  n.EFF(89, '\n          '),
                  n.j41(90, 'g', 31),
                  n.EFF(91, '\n            '),
                  n.nrm(92, 'path', 32),
                  n.EFF(93, '\n            '),
                  n.nrm(94, 'path', 33),
                  n.EFF(95, '\n            '),
                  n.nrm(96, 'path', 34),
                  n.EFF(97, '\n            '),
                  n.nrm(98, 'path', 35),
                  n.EFF(99, '\n            '),
                  n.nrm(100, 'path', 36),
                  n.EFF(101, '\n            '),
                  n.nrm(102, 'path', 37),
                  n.EFF(103, '\n          '),
                  n.k0s(),
                  n.EFF(104, '\n        '),
                  n.k0s(),
                  n.EFF(105, '\n        '),
                  n.joV(),
                  n.nrm(106, 'span', 38),
                  n.EFF(107, '\n        '),
                  n.nrm(108, 'span', 39),
                  n.EFF(109, '\n        '),
                  n.nrm(110, 'span', 40),
                  n.EFF(111, '\n        '),
                  n.nrm(112, 'span', 41),
                  n.EFF(113, '\n        '),
                  n.nrm(114, 'span', 42),
                  n.EFF(115, '\n      '),
                  n.k0s(),
                  n.EFF(116, '\n      '),
                  n.j41(117, 'span', 27),
                  n.EFF(118, 'Societies'),
                  n.k0s(),
                  n.EFF(119, '\n    '),
                  n.k0s(),
                  n.EFF(120, '\n    '),
                  n.j41(121, 'button', 43),
                  n.EFF(122, '\n      '),
                  n.qSk(),
                  n.j41(123, 'svg', 44),
                  n.EFF(124, '\n        '),
                  n.nrm(125, 'path', 45),
                  n.EFF(126, '\n      '),
                  n.k0s(),
                  n.EFF(127, '\n      '),
                  n.joV(),
                  n.j41(128, 'span', 27),
                  n.EFF(129, 'Events'),
                  n.k0s(),
                  n.EFF(130, '\n    '),
                  n.k0s(),
                  n.EFF(131, '\n    '),
                  n.EFF(132, '\n    '),
                  n.j41(133, 'button', 46),
                  n.EFF(134, '\n      '),
                  n.j41(135, 'span', 47),
                  n.EFF(136, '\n        '),
                  n.qSk(),
                  n.j41(137, 'svg', 48),
                  n.EFF(138, '\n          '),
                  n.j41(139, 'g', 31),
                  n.EFF(140, '\n            '),
                  n.nrm(141, 'path', 34),
                  n.EFF(142, '\n            '),
                  n.nrm(143, 'path', 37),
                  n.EFF(144, '\n          '),
                  n.k0s(),
                  n.EFF(145, '\n        '),
                  n.k0s(),
                  n.EFF(146, '\n        '),
                  n.j41(147, 'svg', 49),
                  n.EFF(148, '\n          '),
                  n.nrm(149, 'circle', 50),
                  n.EFF(150, '\n        '),
                  n.k0s(),
                  n.EFF(151, '\n      '),
                  n.k0s(),
                  n.EFF(152, '\n      '),
                  n.joV(),
                  n.j41(153, 'span', 27),
                  n.EFF(154, 'Profile'),
                  n.k0s(),
                  n.EFF(155, '\n    '),
                  n.k0s(),
                  n.EFF(156, '\n  '),
                  n.k0s(),
                  n.EFF(157, '\n'),
                  n.k0s(),
                  n.EFF(158, '\n')),
                  2 & r &&
                    (n.Y8G('ngIf', n.bMT(1, 17, e.visible$)),
                    n.R7$(7),
                    n.Y8G('ngClass', n.eq3(20, L, e.isActivePage(n.lJ4(19, b)))),
                    n.R7$(2),
                    n.Y8G('ngClass', n.eq3(23, A, e.isActivePage(n.lJ4(22, b)))),
                    n.R7$(7),
                    n.R50('ngModel', e.searchQuery),
                    n.R7$(12),
                    n.Y8G('ngClass', n.eq3(26, A, !e.isActivePage(n.lJ4(25, b))))('routerLinkActiveOptions', n.lJ4(28, M)),
                    n.R7$(19),
                    n.Y8G('ngIf', e.isAdmin()),
                    n.R7$(2),
                    n.Y8G('ngClass', n.l_i(30, Y, e.isActivePage('/home'), e.isActivePage(n.lJ4(29, N)))),
                    n.R7$(12),
                    n.Y8G('ngClass', n.eq3(34, f, e.isActivePage(n.lJ4(33, b))))('routerLinkActiveOptions', n.lJ4(36, M)),
                    n.R7$(23),
                    n.Y8G('ngClass', n.eq3(38, f, e.isActivePage(n.lJ4(37, z))))('queryParams', n.lJ4(40, Q)),
                    n.R7$(37),
                    n.Y8G('ngClass', n.eq3(42, f, e.isActivePage(n.lJ4(41, W))))('queryParams', n.lJ4(44, J)),
                    n.R7$(12),
                    n.Y8G('ngClass', n.eq3(46, f, e.isActivePage(n.lJ4(45, R))))('routerLink', '/team-pro-user/' + e.userId + '/view')(
                      'routerLinkActiveOptions',
                      n.lJ4(48, M),
                    ));
              },
              dependencies: [p.iI, p.Wk, p.wQ, _.A, T.YU, T.bT, T.Jj, a.YN, a.qT, a.me, a.BC, a.cb, a.YS, a.vS, a.cV],
              styles: [
                '.visually-hidden[_ngcontent-%COMP%]{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}.navbar[_ngcontent-%COMP%]{position:relative;min-height:60px;font-family:sans-serif;box-shadow:0 1px 3px var(--t41-shadow-color);background-color:var(--t41-background-color)}.navbar-left[_ngcontent-%COMP%]{position:absolute;top:50%;left:0;transform:translateY(-50%);padding-left:1rem}.search-icon[_ngcontent-%COMP%]{position:absolute;left:0;top:50%;transform:translateY(-50%);opacity:1;pointer-events:none;background:none;border:none}.search-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-text-color)}.search-icon[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.settings-btn[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(120deg)}.admin-btn[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.user-menu[_ngcontent-%COMP%]   .btn-light[_ngcontent-%COMP%]:hover:not(.user-dropdown-toggle).sign-out{background-color:var(--t41-red);color:var(--t41-background-color);font-weight:700}@media (min-width: 768px){.user-signed-in[_ngcontent-%COMP%]   .navbar.signed-in[_ngcontent-%COMP%]{display:flex}.user-signed-in[_ngcontent-%COMP%]   .navbar.signed-out[_ngcontent-%COMP%]{display:none}.user-signed-out[_ngcontent-%COMP%]   .navbar.signed-out[_ngcontent-%COMP%]{display:flex}.user-signed-out[_ngcontent-%COMP%]   .navbar.signed-in[_ngcontent-%COMP%]{display:none}}@media (max-width: 768px){.mobile-nav[_ngcontent-%COMP%]{width:100%}.navbar[_ngcontent-%COMP%]{display:none}.mobile-nav[_ngcontent-%COMP%]{margin-bottom:60px}.mobile-nav__top[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:.5rem 1rem;background-color:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color);position:fixed;top:0;left:0;right:0;z-index:1000}.mobile-nav__top[_ngcontent-%COMP%]   .navbar-search[_ngcontent-%COMP%]{flex:1;margin-right:.5rem;position:relative}.mobile-nav__top[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;border-radius:4px;overflow:hidden}.mobile-nav__top[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%]{margin-left:0;opacity:.7;pointer-events:auto}.mobile-nav__top[_ngcontent-%COMP%]   .navbar-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{padding:.5rem;width:100%}.mobile-nav__top[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%]{background:none;border:none;padding:.5rem;cursor:pointer}.mobile-nav__top[_ngcontent-%COMP%]   .settings-btn[_ngcontent-%COMP%], .mobile-nav__top[_ngcontent-%COMP%]   .admin-btn[_ngcontent-%COMP%]{background:none;border:none;cursor:pointer;padding:.5rem}.mobile-nav__top[_ngcontent-%COMP%]   .settings-btn[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:rotate(120deg)}.mobile-nav__top[_ngcontent-%COMP%]   .admin-btn[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.force-left.admin-btn[_ngcontent-%COMP%]{right:60px}.mobile-nav__bottom[_ngcontent-%COMP%]{display:flex;justify-content:space-around;align-items:center;padding:.5rem 1rem 2rem;background-color:var(--t41-background-color);box-shadow:0 -1px 3px var(--t41-shadow-color);position:fixed;bottom:0;left:0;right:0;z-index:1000}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]{background:none;border:none;flex:1;display:flex;flex-direction:column;align-items:center;font-size:calc(.75rem * var(--font-coef));color:var(--t41-text-color, #333);padding:.5rem 0;cursor:pointer}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{margin-bottom:.25rem}.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transition:transform .3s ease,fill .3s ease}.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:scale(1.1)}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]{color:var(--t41-blue, #007bff);border-top:2px solid var(--t41-blue, #007bff)}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue, #007bff)}body[_ngcontent-%COMP%]{padding-top:56px;padding-bottom:56px}.home-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px;transition:transform .6s ease}.home-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{position:absolute;top:0;left:0;transition:opacity 1s ease,transform .6s ease}.home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%]{opacity:1;transform:rotate(0)}.home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%]{opacity:0;transform:rotate(0)}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]{transform:rotate(180deg)}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%]{opacity:0}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%]{opacity:1;transform:rotate(180deg)}.societies-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px}.societies-line[_ngcontent-%COMP%]{position:absolute;background-color:currentColor;height:2px;width:12px;opacity:0;transition:transform .3s ease,opacity .3s ease}.societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%]{top:50%;left:50%;transform-origin:center;transform:translate(-50%,-50%) scaleX(0)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%]{opacity:1;transform:translate(160%,-600%) rotate(-30deg) scaleX(.5)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%]{opacity:1;transform:translate(-52%,-1250%) rotate(90deg) scaleX(.6)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%]{opacity:1;transform:translate(-250%,-500%) rotate(20deg) scaleX(.5)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%]{opacity:1;transform:translate(70%,-1100%) rotate(120deg) scaleX(.55)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%]{opacity:1;transform:translate(-170%,-1100%) rotate(60deg) scaleX(.55)}.profile-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px}.mobile-nav__bottom[_ngcontent-%COMP%]   button[aria-label=Events][_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   button[aria-label=Events][_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(144deg)}}.user-dropdown-toggle[_ngcontent-%COMP%]:hover ~ .dropdown-wrapper[_ngcontent-%COMP%] > .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%], .dropdown-wrapper[_ngcontent-%COMP%]:hover > .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%], .profile-circle[_ngcontent-%COMP%]:hover   circle[_ngcontent-%COMP%], .nav-button[_ngcontent-%COMP%]:hover > .profile-icon[_ngcontent-%COMP%]   .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%], .nav-button.active[_ngcontent-%COMP%] > .profile-icon[_ngcontent-%COMP%]   .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%]{stroke-dashoffset:0;stroke:var(--t41-blue)}.navbar-center[_ngcontent-%COMP%]{position:absolute;top:50%;left:50%;width:33%;transform:translate(-50%,-50%)}.navbar-right[_ngcontent-%COMP%]{position:absolute;top:50%;right:0;transform:translateY(-50%);display:flex;align-items:center;gap:1rem;padding-right:1rem}nav[_ngcontent-%COMP%] > div[_ngcontent-%COMP%] > h1.uooble-logo[_ngcontent-%COMP%]{margin:0;font-size:calc(1.6em * var(--font-coef));font-weight:700;letter-spacing:-3px}.navbar-search[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]{position:relative;width:100%}.search-wrapper[_ngcontent-%COMP%]   input[type=search][_ngcontent-%COMP%]{width:100%;padding:.5rem 2rem .5rem .75rem;border:1px solid var(--t41-border-color, #ccc);border-radius:20px;font-size:calc(.9rem * var(--font-coef))}@keyframes _ngcontent-%COMP%_flicker2{0%{box-shadow:0 0 14px var(--flicker-color-1, #f44336)}10%{box-shadow:0 0 16px var(--flicker-color-2, #9c27b0)}20%{box-shadow:0 0 18px var(--flicker-color-3, #3f51b5)}30%{box-shadow:0 0 16px var(--flicker-color-4, #2196f3)}40%{box-shadow:0 0 10px var(--flicker-color-5, #00bcd4)}50%{box-shadow:0 0 16px var(--flicker-color-6, #009688)}60%{box-shadow:0 0 18px var(--flicker-color-7, #4caf50)}70%{box-shadow:0 0 16px var(--flicker-color-8, #ffeb3b)}80%{box-shadow:0 0 10px var(--flicker-color-9, #ff9800)}90%{box-shadow:0 0 18px var(--flicker-color-10, #e64a19)}to{box-shadow:0 0 16px var(--flicker-color-11, #ea4335)}}@keyframes _ngcontent-%COMP%_flicker3{0%{border-color:var(--flicker-border-1, #f44336)}10%{border-color:var(--flicker-border-2, #9c27b0)}20%{border-color:var(--flicker-border-3, #3f51b5)}30%{border-color:var(--flicker-border-4, #2196f3)}40%{border-color:var(--flicker-border-5, #00bcd4)}50%{border-color:var(--flicker-border-6, #009688)}60%{border-color:var(--flicker-border-7, #4caf50)}70%{border-color:var(--flicker-border-8, #ffeb3b)}80%{border-color:var(--flicker-border-9, #ff9800)}90%{border-color:var(--flicker-border-10, #e64a19)}to{border-color:var(--flicker-border-11, #ea4335)}}#nav-search-input[_ngcontent-%COMP%], #mobile-nav-search-input[_ngcontent-%COMP%]{padding-left:3rem;padding-right:.5rem;background-color:var(--t41-background-color);color:var(--t41-text-color)}#nav-search-input[_ngcontent-%COMP%]:hover, #nav-search-input[_ngcontent-%COMP%]:focus{animation:_ngcontent-%COMP%_flicker2 4s infinite}#mobile-nav-search-input[_ngcontent-%COMP%]:hover, #mobile-nav-search-input[_ngcontent-%COMP%]:focus{animation:_ngcontent-%COMP%_flicker3 4s infinite}#nav-search-input[_ngcontent-%COMP%]:focus-visible, #mobile-nav-search-input[_ngcontent-%COMP%]:focus-visible{outline:none}.search-icon[_ngcontent-%COMP%]{transition:transform .3s ease,color .3s ease}#nav-search-input[_ngcontent-%COMP%]:hover ~ .search-icon[_ngcontent-%COMP%], #nav-search-input[_ngcontent-%COMP%]:focus ~ .search-icon[_ngcontent-%COMP%], #mobile-nav-search-input[_ngcontent-%COMP%]:hover ~ .search-icon[_ngcontent-%COMP%], #mobile-nav-search-input[_ngcontent-%COMP%]:focus ~ .search-icon[_ngcontent-%COMP%]{transform:translateY(-50%) rotate(20deg) scale(1.1);color:var(--t41-blue, #4285f4);fill:var(--t41-blue)}#nav-search-input[_ngcontent-%COMP%]:hover ~ .search-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], #nav-search-input[_ngcontent-%COMP%]:focus ~ .search-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], #mobile-nav-search-input[_ngcontent-%COMP%]:hover ~ .search-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], #mobile-nav-search-input[_ngcontent-%COMP%]:focus ~ .search-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.btn-light[_ngcontent-%COMP%]{border:1px solid var(--t41-border-color, #dadce0);border-radius:4px;font-size:calc(.9rem * var(--font-coef));padding:.5rem 1rem;background-color:var(--t41-background-color);color:var(--t41-text-color);cursor:pointer;display:inline-flex;align-items:center;gap:.35rem;transition:background-color .2s,transform .2s,box-shadow .2s}.btn-light[_ngcontent-%COMP%]:hover:not(.user-dropdown-toggle){background-color:var(--t41-background-color);transform:translateY(-2px);box-shadow:0 4px 6px var(--t41-shadow-color)}.btn-light[_ngcontent-%COMP%]:active:not(.user-dropdown-toggle){transform:scale(.95);box-shadow:none}.btn-light[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:16px;height:16px;transition:transform .3s ease}.settings-btn[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(120deg);fill:var(--t41-blue)}.arrow[_ngcontent-%COMP%]{transform:translate(-6px);transition:transform .3s ease}.signin-btn[_ngcontent-%COMP%]:hover   .arrow[_ngcontent-%COMP%]{transform:translate(2px)}.user-dropdown[_ngcontent-%COMP%]{position:relative;display:inline-block}.user-dropdown-toggle[_ngcontent-%COMP%]{margin-bottom:0}.user-menu[_ngcontent-%COMP%]{position:absolute;top:calc(100% - 10px);left:0;min-width:80px;background:var(--t41-background-color);border:1px solid var(--t41-border-color, #dadce0);border-top:none;border-radius:0 0 4px 4px;box-shadow:0 4px 6px var(--t41-shadow-color);padding:.5rem;opacity:0;visibility:hidden;transform:translateY(-10px);transition:opacity .3s ease,visibility .3s ease,transform .3s ease;z-index:999}.dropdown-wrapper.menu-open[_ngcontent-%COMP%]   .user-menu[_ngcontent-%COMP%]{opacity:1;visibility:visible;transform:translateY(0)}.user-menu[_ngcontent-%COMP%]   button.btn-light[_ngcontent-%COMP%]{margin-top:8px}.user-menu[_ngcontent-%COMP%]   .btn-light[_ngcontent-%COMP%]{width:100%;margin:0;justify-content:flex-start}.user-menu[_ngcontent-%COMP%]   .btn-light[_ngcontent-%COMP%]:hover:not(.user-dropdown-toggle){background-color:var(--t41-background-color);transform:translateY(-1px);box-shadow:0 2px 4px #0000001a}.user-menu[_ngcontent-%COMP%]   .btn-light[_ngcontent-%COMP%]:hover:not(.user-dropdown-toggle).sign-out{background-color:var(--t41-red);color:var(--t41-background-color);border-color:var(--t41-red);font-weight:700}.mobile-nav__top[_ngcontent-%COMP%], .mobile-nav__bottom[_ngcontent-%COMP%]{display:none}@media (min-width: 768px){.user-signed-in[_ngcontent-%COMP%]   .navbar.signed-in[_ngcontent-%COMP%]{display:flex}.user-signed-in[_ngcontent-%COMP%]   .navbar.signed-out[_ngcontent-%COMP%]{display:none}.user-signed-out[_ngcontent-%COMP%]   .navbar.signed-out[_ngcontent-%COMP%]{display:flex}.user-signed-out[_ngcontent-%COMP%]   .navbar.signed-in[_ngcontent-%COMP%]{display:none}.navbar.custom-navbar[_ngcontent-%COMP%]{position:fixed!important;top:0;left:0;width:100%;z-index:1000}}@media (max-width: 768px){.mobile-nav[_ngcontent-%COMP%]{width:100%}.navbar[_ngcontent-%COMP%]{display:none}.mobile-nav[_ngcontent-%COMP%]{margin-bottom:60px}.mobile-nav__top[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:.5rem 1rem;background-color:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color);position:fixed;top:0;left:0;right:0;z-index:1000}.mobile-nav__top[_ngcontent-%COMP%]   .navbar-search[_ngcontent-%COMP%]{flex:1;margin-right:.5rem;position:relative}.mobile-nav__top[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]{display:flex;align-items:center;border-radius:4px;overflow:hidden}.mobile-nav__top[_ngcontent-%COMP%]   .search-wrapper[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%]{margin-left:.5rem;pointer-events:auto}.mobile-nav__top[_ngcontent-%COMP%]   .navbar-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{padding:.5rem;width:100%}.mobile-nav__top[_ngcontent-%COMP%]   .search-icon[_ngcontent-%COMP%]{background:none;border:none;padding:.5rem;cursor:pointer}.mobile-nav__top[_ngcontent-%COMP%]   .settings-btn[_ngcontent-%COMP%]{background:none;border:none;cursor:pointer;padding:.5rem}.mobile-nav__top[_ngcontent-%COMP%]   .settings-btn[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:rotate(120deg)}.mobile-nav__top[_ngcontent-%COMP%]   .quiz-btn[_ngcontent-%COMP%]{background:none;cursor:pointer;border-radius:.6rem}.mobile-nav__top[_ngcontent-%COMP%]   .quiz-btn[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:rotate(360deg);fill:var(--t41-blue);transition:.6s all}.mobile-nav__bottom[_ngcontent-%COMP%]{display:flex;justify-content:space-around;align-items:center;padding:.5rem 1rem 2rem;background-color:var(--t41-background-color);box-shadow:0 -1px 3px var(--t41-shadow-color);position:fixed;bottom:0;left:0;right:0;z-index:1000}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]{background:none;border:none;flex:1;display:flex;flex-direction:column;align-items:center;font-size:calc(.75rem * var(--font-coef));color:var(--t41-text-color);padding:.5rem 0;cursor:pointer}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{margin-bottom:.25rem}.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transition:transform .3s ease,fill .3s ease}.mobile-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:scale(1.1);fill:var(--t41-blue)}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]{color:var(--t41-blue);border-top:2px solid var(--t41-blue, #007bff)}.mobile-nav__bottom[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue, #007bff)}body[_ngcontent-%COMP%]{padding-top:56px;padding-bottom:56px}.home-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px;transition:transform .6s ease}.home-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{position:absolute;top:0;left:0;transition:opacity 1s ease,transform .6s ease}.home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%]{opacity:1;transform:rotate(0)}.home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%]{opacity:0;transform:rotate(0)}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]{transform:rotate(180deg)}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]   .home-default[_ngcontent-%COMP%]{opacity:0}.nav-button[_ngcontent-%COMP%]:hover   .home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .home-icon[_ngcontent-%COMP%]   .home-u[_ngcontent-%COMP%]{opacity:1;transform:rotate(180deg)}.societies-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px}.societies-line[_ngcontent-%COMP%]{position:absolute;background-color:var(--t41-blue);height:2px;width:12px;opacity:0;transition:transform .3s ease,opacity .3s ease}.societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%], .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%]{top:50%;left:50%;transform-origin:center;transform:translate(-50%,-50%) scaleX(0)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-1[_ngcontent-%COMP%]{opacity:1;transform:translate(160%,-600%) rotate(-30deg) scaleX(.5)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-2[_ngcontent-%COMP%]{opacity:1;transform:translate(-52%,-1250%) rotate(90deg) scaleX(.6)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-3[_ngcontent-%COMP%]{opacity:1;transform:translate(-250%,-500%) rotate(20deg) scaleX(.5)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-4[_ngcontent-%COMP%]{opacity:1;transform:translate(70%,-1100%) rotate(120deg) scaleX(.55)}.nav-button[_ngcontent-%COMP%]:hover   .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   .societies-icon[_ngcontent-%COMP%]   .line-5[_ngcontent-%COMP%]{opacity:1;transform:translate(-170%,-1100%) rotate(60deg) scaleX(.55)}.profile-icon[_ngcontent-%COMP%]{position:relative;display:inline-block;width:36px;height:36px}.mobile-nav__bottom[_ngcontent-%COMP%]   button[aria-label=Events][_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%], .active[_ngcontent-%COMP%]   button[aria-label=Events][_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(144deg)}}.profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%]{transition:stroke-dashoffset .5s ease-out}.user-dropdown-toggle[_ngcontent-%COMP%]:hover ~ .dropdown-wrapper[_ngcontent-%COMP%] > .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%], .dropdown-wrapper[_ngcontent-%COMP%]:hover > .profile-circle[_ngcontent-%COMP%]   circle[_ngcontent-%COMP%], .profile-circle[_ngcontent-%COMP%]:hover   circle[_ngcontent-%COMP%]{stroke-dashoffset:0;stroke:var(--t41-blue)}.user-dropdown-toggle[_ngcontent-%COMP%]:hover ~ .dropdown-wrapper[_ngcontent-%COMP%] > .profile-default[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], .dropdown-wrapper[_ngcontent-%COMP%]:hover > .profile-default[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], .profile-default[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.nav-button.active[_ngcontent-%COMP%]   .nav-label[_ngcontent-%COMP%]{color:var(--t41-blue)}',
              ],
            });
          }
        }
        return c;
      })();
    },
  },
]);
