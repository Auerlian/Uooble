'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7956],
  {
    1346: (C, p, n) => {
      n.d(p, { r: () => _ });
      var e = n(4438),
        i = n(1626),
        g = n(6354),
        v = n(1036),
        F = n(8768),
        f = n(9601),
        b = n(6404);
      let _ = (() => {
        class m {
          constructor() {
            (this.http = (0, e.WQX)(i.Qq)),
              (this.applicationConfigService = (0, e.WQX)(f.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(t) {
            const o = this.convertDateFromClient(t);
            return this.http.post(this.resourceUrl, o, { observe: 'response' }).pipe((0, g.T)(l => this.convertResponseFromServer(l)));
          }
          update(t) {
            const o = this.convertDateFromClient(t);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(t)}`, o, { observe: 'response' })
              .pipe((0, g.T)(l => this.convertResponseFromServer(l)));
          }
          partialUpdate(t) {
            const o = this.convertDateFromClient(t);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(t)}`, o, { observe: 'response' })
              .pipe((0, g.T)(l => this.convertResponseFromServer(l)));
          }
          find(t) {
            return this.http
              .get(`${this.resourceUrl}/${t}`, { observe: 'response' })
              .pipe((0, g.T)(o => this.convertResponseFromServer(o)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, g.T)(t => this.convertResponseFromServer(t)));
          }
          query(t) {
            const o = (0, b.$)(t);
            return this.http
              .get(this.resourceUrl, { params: o, observe: 'response' })
              .pipe((0, g.T)(l => this.convertResponseArrayFromServer(l)));
          }
          delete(t) {
            return this.http.delete(`${this.resourceUrl}/${t}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(t) {
            return t.id;
          }
          compareTeamProUser(t, o) {
            return t && o ? this.getTeamProUserIdentifier(t) === this.getTeamProUserIdentifier(o) : t === o;
          }
          addTeamProUserToCollectionIfMissing(t, ...o) {
            const l = o.filter(F.W);
            if (l.length > 0) {
              const c = t.map(s => this.getTeamProUserIdentifier(s));
              return [
                ...l.filter(s => {
                  const a = this.getTeamProUserIdentifier(s);
                  return !c.includes(a) && (c.push(a), !0);
                }),
                ...t,
              ];
            }
            return t;
          }
          convertDateFromClient(t) {
            return { ...t, creationtime: t.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(t) {
            return { ...t, creationtime: t.creationtime ? (0, v.A)(t.creationtime) : void 0 };
          }
          convertResponseFromServer(t) {
            return t.clone({ body: t.body ? this.convertDateFromServer(t.body) : null });
          }
          convertResponseArrayFromServer(t) {
            return t.clone({ body: t.body ? t.body.map(o => this.convertDateFromServer(o)) : null });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || m)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: m, factory: m.ɵfac, providedIn: 'root' });
          }
        }
        return m;
      })();
    },
    7956: (C, p, n) => {
      n.r(p), n.d(p, { default: () => t });
      var e = n(4438),
        i = n(9417),
        g = n(4937),
        v = n(9543),
        F = n(5100),
        f = n(4573),
        b = n(1346),
        _ = n(7142);
      const m = ['username'];
      function E(o, l) {
        1 & o && (e.EFF(0, '\n        '), e.j41(1, 'div', 22), e.EFF(2, 'Invalid credentials. Try again.'), e.k0s(), e.EFF(3, '\n      '));
      }
      let t = (() => {
        class o {
          constructor() {
            (this.username = e.ebz.required('username')),
              (this.authenticationError = (0, e.vPA)(!1)),
              (this.account = (0, e.WQX)(f.D).trackCurrentAccount()),
              (this.loginForm = new i.gE({
                username: new i.MJ('', { nonNullable: !0, validators: [i.k0.required] }),
                password: new i.MJ('', { nonNullable: !0, validators: [i.k0.required] }),
                rememberMe: new i.MJ(!1, { nonNullable: !0, validators: [i.k0.required] }),
              })),
              (this.accountService = (0, e.WQX)(f.D)),
              (this.accessibilityService = (0, e.WQX)(_.s)),
              (this.teamProUserService = (0, e.WQX)(b.r)),
              (this.themeService = (0, e.WQX)(_.F)),
              (this.loginService = (0, e.WQX)(F.H)),
              (this.router = (0, e.WQX)(g.Ix));
          }
          ngOnInit() {
            this.accountService.identity().subscribe(() => {
              this.accountService.isAuthenticated() && this.router.navigate(['']);
            });
          }
          ngAfterViewInit() {
            this.username().nativeElement.focus();
          }
          login() {
            this.loginService.login(this.loginForm.getRawValue()).subscribe({
              next: () => {
                this.getUserSettingsandApply(),
                  this.authenticationError.set(!1),
                  this.router.getCurrentNavigation() || this.router.navigate(['']);
              },
              error: () => this.authenticationError.set(!0),
            });
          }
          getUserSettingsandApply() {
            const c = this.account();
            null !== c &&
              this.teamProUserService.query().subscribe({
                next: r => {
                  let a;
                  (a = (r.body ?? []).find(d => d.sysuser?.id.toString() === c.id.toString())),
                    a?.accessibility &&
                      (console.log('found matching user', a),
                      this.accessibilityService.query().subscribe({
                        next: h => {
                          const u = (h.body ?? []).find(P => P.id.toString() === a.accessibility?.id.toString());
                          u &&
                            (console.log('found matching user accessibility', u),
                            this.setCookie('darkMode', u.darkMode ? 'true' : 'false', 30),
                            this.setCookie('highContrast', u.highContrast ? 'true' : 'false', 30),
                            this.setCookie('reducedMotion', u.reducedMotion ? 'true' : 'false', 30),
                            this.setCookie('landingPage', u.landingPage ?? '', 30),
                            this.setCookie('language', u.language ?? '', 30),
                            this.setCookie('fontSize', u.fontSize?.toLowerCase() ?? '', 30),
                            this.applyCookies());
                        },
                        error(h) {
                          console.error('Error fetching accessibilities:', h);
                        },
                      }));
                },
                error(r) {
                  console.error('Error fetching TeamProUsers:', r);
                },
              });
          }
          getCookie(c) {
            const r = `${c}=`,
              s = document.cookie.split(';');
            for (const a of s) {
              const d = a.trim();
              if (0 === d.indexOf(r)) return d.substring(r.length, d.length);
            }
            return null;
          }
          applyCookies() {
            const c = 'true' === this.getCookie('darkMode'),
              r = 'true' === this.getCookie('highContrast');
            this.getCookie('reducedMotion'),
              this.getCookie('landingPage'),
              this.getCookie('language'),
              this.themeService.setTheme(r ? 'high-contrast' : c ? 'dark' : 'light');
            const h = this.getCookie('fontSize')?.toLowerCase() ?? 'default';
            this.themeService.setFontSize(h);
          }
          setCookie(c, r, s) {
            const a = new Date();
            a.setTime(a.getTime() + 24 * s * 60 * 60 * 1e3);
            const d = `expires=${a.toUTCString()}`;
            document.cookie = `${c}=${r};${d};path=/`;
          }
          static {
            this.ɵfac = function (r) {
              return new (r || o)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: o,
              selectors: [['jhi-login']],
              viewQuery: function (r, s) {
                1 & r && e.wEZ(s.username, m, 5), 2 & r && e.NyB();
              },
              standalone: !0,
              features: [e.aNF],
              decls: 65,
              vars: 3,
              consts: [
                ['username', ''],
                [1, 'login-page-white'],
                [1, 'login-grid'],
                [1, 'login-box-white'],
                [1, 'login-heading-white'],
                [1, 'cursor'],
                ['aria-label', 'Login form', 1, 'login-form', 3, 'ngSubmit', 'formGroup'],
                [1, 'form-group'],
                ['for', 'username', 1, 'form-label'],
                [
                  'id',
                  'username',
                  'type',
                  'text',
                  'placeholder',
                  'e.g. john_doe',
                  'formControlName',
                  'username',
                  'data-cy',
                  'username',
                  'autocomplete',
                  'username',
                  'aria-required',
                  'true',
                  'aria-label',
                  'Username',
                  1,
                  'form-control',
                  'login-input',
                ],
                ['for', 'password', 1, 'form-label'],
                [
                  'id',
                  'password',
                  'type',
                  'password',
                  'placeholder',
                  'e.g. Password1234!',
                  'formControlName',
                  'password',
                  'data-cy',
                  'password',
                  'autocomplete',
                  'current-password',
                  'aria-required',
                  'true',
                  'aria-label',
                  'Password',
                  1,
                  'form-control',
                  'login-input',
                ],
                [1, 'form-check', 2, 'display', 'flex', 'align-items', 'center', 'gap', '0.5rem'],
                ['type', 'checkbox', 'id', 'rememberMe', 'formControlName', 'rememberMe', 'aria-label', 'Remember Me'],
                ['for', 'rememberMe'],
                ['type', 'submit', 1, 'btn', 'btn-light', 3, 'disabled'],
                [1, 'login-links'],
                ['routerLink', '/account/reset/request', 'aria-label', 'Forgot password'],
                [1, 'divider'],
                ['routerLink', '/account/register', 'aria-label', 'Register new account'],
                [1, 'login-image-container'],
                ['src', '../../../../content/images/logo-jhipster.png', 'alt', 'Project Logo', 'aria-hidden', 'true', 1, 'login-logo'],
                ['role', 'alert', 'aria-live', 'assertive', 'data-cy', 'loginError', 1, 'alert', 'alert-danger'],
              ],
              template: function (r, s) {
                if (1 & r) {
                  const a = e.RV6();
                  e.j41(0, 'div', 1),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 2),
                    e.EFF(3, '\n    '),
                    e.EFF(4, '\n    '),
                    e.j41(5, 'div', 3),
                    e.EFF(6, '\n      '),
                    e.j41(7, 'h1', 4),
                    e.EFF(8, 'Login'),
                    e.j41(9, 'span', 5),
                    e.EFF(10, '_'),
                    e.k0s()(),
                    e.EFF(11, '\n\n      '),
                    e.DNE(12, E, 4, 0),
                    e.j41(13, 'form', 6),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(a), e.Njj(s.login());
                    }),
                    e.EFF(14, '\n        '),
                    e.j41(15, 'div', 7),
                    e.EFF(16, '\n          '),
                    e.j41(17, 'label', 8),
                    e.EFF(18, 'Username'),
                    e.k0s(),
                    e.EFF(19, '\n          '),
                    e.nrm(20, 'input', 9, 0),
                    e.EFF(22, '\n        '),
                    e.k0s(),
                    e.EFF(23, '\n\n        '),
                    e.j41(24, 'div', 7),
                    e.EFF(25, '\n          '),
                    e.j41(26, 'label', 10),
                    e.EFF(27, 'Password'),
                    e.k0s(),
                    e.EFF(28, '\n          '),
                    e.nrm(29, 'input', 11),
                    e.EFF(30, '\n        '),
                    e.k0s(),
                    e.EFF(31, '\n\n        '),
                    e.j41(32, 'div', 12),
                    e.EFF(33, '\n          '),
                    e.nrm(34, 'input', 13),
                    e.EFF(35, '\n          '),
                    e.j41(36, 'label', 14),
                    e.EFF(37, 'Remember Me'),
                    e.k0s(),
                    e.EFF(38, '\n        '),
                    e.k0s(),
                    e.EFF(39, '\n\n        '),
                    e.j41(40, 'button', 15),
                    e.EFF(41, 'Login'),
                    e.k0s(),
                    e.EFF(42, '\n      '),
                    e.k0s(),
                    e.EFF(43, '\n\n      '),
                    e.j41(44, 'div', 16),
                    e.EFF(45, '\n        '),
                    e.j41(46, 'a', 17),
                    e.EFF(47, 'Forgot password?'),
                    e.k0s(),
                    e.EFF(48, '\n        '),
                    e.j41(49, 'span', 18),
                    e.EFF(50, '|'),
                    e.k0s(),
                    e.EFF(51, '\n        '),
                    e.j41(52, 'a', 19),
                    e.EFF(53, 'Register'),
                    e.k0s(),
                    e.EFF(54, '\n      '),
                    e.k0s(),
                    e.EFF(55, '\n    '),
                    e.k0s(),
                    e.EFF(56, '\n\n    '),
                    e.EFF(57, '\n    '),
                    e.j41(58, 'div', 20),
                    e.EFF(59, '\n      '),
                    e.nrm(60, 'img', 21),
                    e.EFF(61, '\n    '),
                    e.k0s(),
                    e.EFF(62, '\n  '),
                    e.k0s(),
                    e.EFF(63, '\n'),
                    e.k0s(),
                    e.EFF(64, '\n');
                }
                2 & r &&
                  (e.R7$(12),
                  e.vxM(s.authenticationError() ? 12 : -1),
                  e.R7$(),
                  e.Y8G('formGroup', s.loginForm),
                  e.R7$(27),
                  e.Y8G('disabled', s.loginForm.invalid));
              },
              dependencies: [v.A, i.YN, i.qT, i.me, i.Zm, i.BC, i.cb, i.X1, i.j4, i.JD, g.iI, g.Wk],
              styles: [
                '.login-page-white[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;padding:2rem;background-color:var(--t41-background-color);scroll-behavior:smooth}.login-grid[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;width:100%;max-width:1000px;gap:2rem;align-items:center;justify-content:center;margin:0 auto}@media (max-width: 768px){.login-grid[_ngcontent-%COMP%]{flex-direction:column}}.login-box-white[_ngcontent-%COMP%]{flex:1 1 300px;background-color:var(--t41-box-background);padding:2rem;border-radius:10px;box-shadow:0 0 20px var(--t41-shadow-color);position:relative;margin:0 auto;transition:transform .2s ease,box-shadow .3s ease}.login-box-white[_ngcontent-%COMP%]:hover{transform:translateY(-4px);box-shadow:0 4px 24px var(--t41-shadow-color)}@media (max-width: 768px){.login-box-white[_ngcontent-%COMP%]{width:100%}}.alert[_ngcontent-%COMP%]{padding:1rem;border-radius:4px;margin-bottom:1rem;margin-top:-71px;font-size:calc(.9rem * var(--font-coef));text-align:center;font-family:Arial,sans-serif}.alert-danger[_ngcontent-%COMP%]{background-color:#f443361a;border:1px solid var(--t41-red, #f44336);color:var(--t41-text-color);font-weight:700}.high-contrast-theme[_ngcontent-%COMP%]   .alert-danger[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color);font-weight:900}.login-heading-white[_ngcontent-%COMP%]{font-size:calc(1.8rem * var(--font-coef));margin-bottom:1.5rem;color:var(--t41-text-color);font-weight:600}.login-heading-white[_ngcontent-%COMP%]   .cursor[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_blink 1s steps(2,start) infinite}@keyframes _ngcontent-%COMP%_blink{to{opacity:0}}.login-form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}@media (max-width: 480px){.login-form[_ngcontent-%COMP%]{gap:.75rem}}.login-input[_ngcontent-%COMP%]{background-color:var(--t41-background-color);border:1px solid var(--t41-border-color, #dadce0);padding:.5rem .75rem;border-radius:4px;font-size:calc(1rem * var(--font-coef));color:var(--t41-text-color);font-family:Arial,sans-serif}.login-input[_ngcontent-%COMP%]::placeholder{color:var(--t41-text-color);opacity:.7}.login-input[_ngcontent-%COMP%]:focus{border-color:var(--t41-blue);outline:none;box-shadow:0 0 0 2px #2196f333}.login-button[_ngcontent-%COMP%]{background:linear-gradient(to right,var(--t41-blue),var(--t41-blue-dark));color:var(--t41-background-color);padding:.5rem 1rem;border:none;border-radius:4px;font-weight:700;cursor:pointer;transition:transform .2s ease-in-out,box-shadow .2s ease-in-out}.login-button[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 4px 12px #2196f34d}.login-button[_ngcontent-%COMP%]:focus{outline:none;box-shadow:0 0 0 2px var(--t41-blue)}.login-button.selected[_ngcontent-%COMP%]{filter:drop-shadow(0 0 8px var(--t41-blue)) drop-shadow(0 0 12px var(--t41-blue-dark))!important}.high-contrast-theme[_ngcontent-%COMP%]   .login-button[_ngcontent-%COMP%]{background:var(--t41-text-color);color:var(--t41-box-background);box-shadow:none}.login-links[_ngcontent-%COMP%]{margin-top:1rem;font-size:calc(.9rem * var(--font-coef));text-align:center;color:var(--t41-text-color)}.login-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:var(--t41-blue);text-decoration:none}.login-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover{text-decoration:underline}.login-links[_ngcontent-%COMP%]   .divider[_ngcontent-%COMP%]{margin:0 .5rem}.login-image-container[_ngcontent-%COMP%]{flex:1 1 300px;text-align:center}.login-image-container[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{max-width:100%;max-height:420px;object-fit:contain;transition:transform 3s ease-in-out;animation:_ngcontent-%COMP%_floatUpDown 5s ease-in-out infinite;filter:drop-shadow(0 0 6px var(--t41-shadow-color))}@media (max-width: 768px){.login-image-container[_ngcontent-%COMP%]{display:none}}.dark-theme[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{filter:drop-shadow(0 0 6px var(--t41-blue))}.high-contrast-theme[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{filter:drop-shadow(0 0 6px var(--t41-text-color))}@keyframes _ngcontent-%COMP%_floatUpDown{0%,to{transform:translateY(0)}50%{transform:translateY(-10px)}}',
              ],
            });
          }
        }
        return o;
      })();
    },
  },
]);
