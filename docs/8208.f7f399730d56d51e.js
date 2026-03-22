'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [8208],
  {
    5827: (zt, h, l) => {
      l.r(h), l.d(h, { default: () => Wt });
      var t = l(4438),
        d = l(4937),
        C = l(1397),
        F = l(9543),
        u = l(1626),
        g = l(9601);
      let b = (() => {
        class e {
          constructor() {
            (this.http = (0, t.WQX)(u.Qq)), (this.applicationConfigService = (0, t.WQX)(g.a));
          }
          get(n) {
            return this.http.get(this.applicationConfigService.getEndpointFor('api/activate'), { params: new u.Nl().set('key', n) });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || e)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: e, factory: e.ɵfac, providedIn: 'root' });
          }
        }
        return e;
      })();
      function x(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 2),
          t.EFF(2, '\n        '),
          t.j41(3, 'span')(4, 'strong'),
          t.EFF(5, 'Your user account has been activated.'),
          t.k0s(),
          t.EFF(6, ' Please '),
          t.k0s(),
          t.EFF(7, '\n        '),
          t.j41(8, 'button', 3),
          t.EFF(9, 'sign in'),
          t.k0s(),
          t.EFF(10, '.\n      '),
          t.k0s(),
          t.EFF(11, '\n    '));
      }
      function k(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 4)(2, 'strong'),
          t.EFF(3, 'Your user could not be activated.'),
          t.k0s(),
          t.EFF(4, ' Please use the registration form to sign up.'),
          t.k0s(),
          t.EFF(5, '\n    '));
      }
      const P = {
        path: 'activate',
        component: (() => {
          class e {
            constructor() {
              (this.error = (0, t.vPA)(!1)),
                (this.success = (0, t.vPA)(!1)),
                (this.activateService = (0, t.WQX)(b)),
                (this.route = (0, t.WQX)(d.nX));
            }
            ngOnInit() {
              this.route.queryParams
                .pipe((0, C.Z)(n => this.activateService.get(n.key)))
                .subscribe({ next: () => this.success.set(!0), error: () => this.error.set(!0) });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || e)();
              };
            }
            static {
              this.ɵcmp = t.VBU({
                type: e,
                selectors: [['jhi-activate']],
                standalone: !0,
                features: [t.aNF],
                decls: 11,
                vars: 2,
                consts: [
                  [1, 'activate-container'],
                  [1, 'activate-box'],
                  [1, ''],
                  ['routerLink', '/login', 1, 'btn', 'btn-light'],
                  [1, 'alert', 'alert-danger'],
                ],
                template: function (o, s) {
                  1 & o &&
                    (t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'h1'),
                    t.EFF(5, 'Activation'),
                    t.k0s(),
                    t.EFF(6, '\n\n    '),
                    t.DNE(7, x, 12, 0)(8, k, 6, 0),
                    t.k0s(),
                    t.EFF(9, '\n'),
                    t.k0s(),
                    t.EFF(10, '\n')),
                    2 & o && (t.R7$(7), t.vxM(s.success() ? 7 : -1), t.R7$(), t.vxM(s.error() ? 8 : -1));
                },
                dependencies: [F.A, d.iI, d.Wk],
                styles: [
                  '.activate-container[_ngcontent-%COMP%]{display:flex;justify-content:center;padding:2rem;background-color:var(--t41-background-color);color:var(--t41-text-color)}.activate-box[_ngcontent-%COMP%]{background-color:var(--t41-box-background);padding:2rem;border-radius:10px;box-shadow:0 0 20px var(--t41-shadow-color);width:100%;max-width:600px}.activate-box[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:calc(1.8rem * var(--font-coef));font-weight:600;margin-bottom:1.5rem;color:var(--t41-text-color)}.alert[_ngcontent-%COMP%]{padding:1rem;border-radius:4px;margin-bottom:1rem;font-size:calc(.95rem * var(--font-coef));text-align:center}.alert-success[_ngcontent-%COMP%]{background-color:#34a8531a;border:1px solid var(--t41-green);color:var(--t41-text-color);font-weight:500}.alert-danger[_ngcontent-%COMP%]{background-color:#f443361a;border:1px solid var(--t41-red);color:#fff;font-weight:700}.alert[_ngcontent-%COMP%]   a.alert-link[_ngcontent-%COMP%]{text-decoration:underline;font-weight:600;color:var(--t41-blue)}.high-contrast-theme[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%], .high-contrast-theme[_ngcontent-%COMP%]   .alert-danger[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color)}.high-contrast-theme[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   a.alert-link[_ngcontent-%COMP%]{color:var(--t41-text-color)}',
                ],
              });
            }
          }
          return e;
        })(),
        title: 'Activation',
      };
      var _ = l(5442),
        r = l(9417),
        E = l(4573);
      let M = (() => {
          class e {
            constructor() {
              (this.http = (0, t.WQX)(u.Qq)), (this.applicationConfigService = (0, t.WQX)(g.a));
            }
            save(n, o) {
              return this.http.post(this.applicationConfigService.getEndpointFor('api/account/change-password'), {
                currentPassword: o,
                newPassword: n,
              });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || e)();
              };
            }
            static {
              this.ɵprov = t.jDH({ token: e, factory: e.ɵfac, providedIn: 'root' });
            }
          }
          return e;
        })(),
        f = (() => {
          class e {
            constructor() {
              (this.colors = ['#F00', '#F90', '#FF0', '#9F0', '#0F0']),
                (this.renderer = (0, t.WQX)(t.sFG)),
                (this.elementRef = (0, t.WQX)(t.aKT));
            }
            measureStrength(n) {
              let o = 0;
              const p = [/[a-z]+/.test(n), /[A-Z]+/.test(n), /\d+/.test(n), /[$-/:-?{-~!"^_`[\]]/g.test(n)].filter(Vt => Vt).length;
              return (
                (o += 2 * n.length + (n.length >= 10 ? 1 : 0)),
                (o += 10 * p),
                (o = n.length <= 6 ? Math.min(o, 10) : o),
                (o = 1 === p ? Math.min(o, 10) : o),
                (o = 2 === p ? Math.min(o, 20) : o),
                (o = 3 === p ? Math.min(o, 40) : o),
                o
              );
            }
            getColor(n) {
              let o = 0;
              return n > 10 && (o = n <= 20 ? 1 : n <= 30 ? 2 : n <= 40 ? 3 : 4), { idx: o + 1, color: this.colors[o] };
            }
            set passwordToCheck(n) {
              if (n) {
                const o = this.getColor(this.measureStrength(n)),
                  s = this.elementRef.nativeElement;
                s.className && this.renderer.removeClass(s, s.className);
                const i = s.getElementsByTagName('li');
                for (let c = 0; c < i.length; c++) this.renderer.setStyle(i[c], 'backgroundColor', c < o.idx ? o.color : '#DDD');
              }
            }
            static {
              this.ɵfac = function (o) {
                return new (o || e)();
              };
            }
            static {
              this.ɵcmp = t.VBU({
                type: e,
                selectors: [['jhi-password-strength-bar']],
                inputs: { passwordToCheck: 'passwordToCheck' },
                standalone: !0,
                features: [t.aNF],
                decls: 19,
                vars: 0,
                consts: [
                  ['id', 'strength'],
                  ['id', 'strengthBar'],
                  [1, 'point'],
                ],
                template: function (o, s) {
                  1 & o &&
                    (t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'small'),
                    t.EFF(3, 'Password strength:'),
                    t.k0s(),
                    t.EFF(4, '\n  '),
                    t.j41(5, 'ul', 1),
                    t.EFF(6, '\n    '),
                    t.nrm(7, 'li', 2),
                    t.EFF(8, '\n    '),
                    t.nrm(9, 'li', 2),
                    t.EFF(10, '\n    '),
                    t.nrm(11, 'li', 2),
                    t.EFF(12, '\n    '),
                    t.nrm(13, 'li', 2),
                    t.EFF(14, '\n    '),
                    t.nrm(15, 'li', 2),
                    t.EFF(16, '\n  '),
                    t.k0s(),
                    t.EFF(17, '\n'),
                    t.k0s(),
                    t.EFF(18, '\n'));
                },
                dependencies: [F.A],
                styles: [
                  'ul#strength[_ngcontent-%COMP%]{display:inline;list-style:none;margin:0 0 0 15px;padding:0;vertical-align:2px}.point[_ngcontent-%COMP%]{background:#ddd;border-radius:2px;display:inline-block;height:5px;margin-right:1px;width:20px}.point[_ngcontent-%COMP%]:last-child{margin:0!important}',
                ],
              });
            }
          }
          return e;
        })();
      var R = l(177);
      function j(e, a) {
        1 & e &&
          (t.EFF(0, '\n          '), t.j41(1, 'div', 12)(2, 'strong'), t.EFF(3, 'Password changed!'), t.k0s()(), t.EFF(4, '\n        '));
      }
      function y(e, a) {
        1 & e &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 13)(2, 'strong'),
          t.EFF(3, 'An error has occurred!'),
          t.k0s(),
          t.EFF(4, ' The password could not be changed.'),
          t.k0s(),
          t.EFF(5, '\n        '));
      }
      function O(e, a) {
        1 & e &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 13),
          t.EFF(2, 'The password and its confirmation do not match!'),
          t.k0s(),
          t.EFF(3, '\n        '));
      }
      function N(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your password is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function T(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, N, 4, 0),
            t.k0s(),
            t.EFF(4, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(21);
          t.R7$(3), t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1);
        }
      }
      function S(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your password is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function $(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your password is required to be at least 4 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Y(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your password cannot be longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function A(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, S, 4, 0)(4, $, 4, 0)(5, Y, 4, 0),
            t.k0s(),
            t.EFF(6, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(32);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function q(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your confirmation password is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function D(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your confirmation password is required to be at least 4 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function G(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 14),
          t.EFF(2, 'Your confirmation password cannot be longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function X(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, q, 4, 0)(4, D, 4, 0)(5, G, 4, 0),
            t.k0s(),
            t.EFF(6, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(45);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function I(e, a) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n      '),
            t.j41(1, 'div', 1),
            t.EFF(2, '\n        '),
            t.j41(3, 'h2'),
            t.EFF(4, '\n          Password for ['),
            t.j41(5, 'strong'),
            t.EFF(6),
            t.k0s(),
            t.EFF(7, ']\n        '),
            t.k0s(),
            t.EFF(8, '\n\n        '),
            t.DNE(9, j, 5, 0)(10, y, 6, 0)(11, O, 4, 0),
            t.j41(12, 'form', 2),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.changePassword());
            }),
            t.EFF(13, '\n          '),
            t.j41(14, 'div', 3),
            t.EFF(15, '\n            '),
            t.j41(16, 'label', 4),
            t.EFF(17, 'Current password'),
            t.k0s(),
            t.EFF(18, '\n            '),
            t.nrm(19, 'input', 5),
            t.EFF(20, '\n\n            '),
            t.SS7(21),
            t.EFF(22, '\n            '),
            t.DNE(23, T, 5, 1),
            t.k0s(),
            t.EFF(24, '\n\n          '),
            t.j41(25, 'div', 3),
            t.EFF(26, '\n            '),
            t.j41(27, 'label', 6),
            t.EFF(28, 'New password'),
            t.k0s(),
            t.EFF(29, '\n            '),
            t.nrm(30, 'input', 7),
            t.EFF(31, '\n\n            '),
            t.SS7(32),
            t.EFF(33, '\n            '),
            t.DNE(34, A, 7, 3),
            t.nrm(35, 'jhi-password-strength-bar', 8),
            t.EFF(36, '\n          '),
            t.k0s(),
            t.EFF(37, '\n\n          '),
            t.j41(38, 'div', 3),
            t.EFF(39, '\n            '),
            t.j41(40, 'label', 9),
            t.EFF(41, 'New password confirmation'),
            t.k0s(),
            t.EFF(42, '\n            '),
            t.nrm(43, 'input', 10),
            t.EFF(44, '\n\n            '),
            t.SS7(45),
            t.EFF(46, '\n            '),
            t.DNE(47, X, 7, 3),
            t.k0s(),
            t.EFF(48, '\n\n          '),
            t.j41(49, 'button', 11),
            t.EFF(50, 'Save'),
            t.k0s(),
            t.EFF(51, '\n        '),
            t.k0s(),
            t.EFF(52, '\n      '),
            t.k0s(),
            t.EFF(53, '\n    ');
        }
        if (2 & e) {
          const n = t.XpG();
          t.R7$(6),
            t.JRh(a.login),
            t.R7$(3),
            t.vxM(n.success() ? 9 : -1),
            t.R7$(),
            t.vxM(n.error() ? 10 : -1),
            t.R7$(),
            t.vxM(n.doNotMatch() ? 11 : -1),
            t.R7$(),
            t.Y8G('formGroup', n.passwordForm),
            t.R7$(9);
          const o = t.bH3(n.passwordForm.get('currentPassword'));
          t.R7$(2), t.vxM(o.invalid && (o.dirty || o.touched) ? 23 : -1), t.R7$(9);
          const s = t.bH3(n.passwordForm.get('newPassword'));
          t.R7$(2), t.vxM(s.invalid && (s.dirty || s.touched) ? 34 : -1), t.R7$(), t.Y8G('passwordToCheck', s.value), t.R7$(10);
          const i = t.bH3(n.passwordForm.get('confirmPassword'));
          t.R7$(2), t.vxM(i.invalid && (i.dirty || i.touched) ? 47 : -1), t.R7$(2), t.Y8G('disabled', n.passwordForm.invalid);
        }
      }
      const L = {
        path: 'password',
        component: (() => {
          class e {
            constructor() {
              (this.doNotMatch = (0, t.vPA)(!1)),
                (this.error = (0, t.vPA)(!1)),
                (this.success = (0, t.vPA)(!1)),
                (this.passwordForm = new r.gE({
                  currentPassword: new r.MJ('', { nonNullable: !0, validators: r.k0.required }),
                  newPassword: new r.MJ('', { nonNullable: !0, validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)] }),
                  confirmPassword: new r.MJ('', { nonNullable: !0, validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)] }),
                })),
                (this.passwordService = (0, t.WQX)(M)),
                (this.accountService = (0, t.WQX)(E.D));
            }
            ngOnInit() {
              this.account$ = this.accountService.identity();
            }
            changePassword() {
              this.error.set(!1), this.success.set(!1), this.doNotMatch.set(!1);
              const { newPassword: n, confirmPassword: o, currentPassword: s } = this.passwordForm.getRawValue();
              n !== o
                ? this.doNotMatch.set(!0)
                : this.passwordService.save(n, s).subscribe({ next: () => this.success.set(!0), error: () => this.error.set(!0) });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || e)();
              };
            }
            static {
              this.ɵcmp = t.VBU({
                type: e,
                selectors: [['jhi-password']],
                standalone: !0,
                features: [t.aNF],
                decls: 8,
                vars: 3,
                consts: [
                  [1, 'd-flex', 'justify-content-center'],
                  [1, 'col-md-8'],
                  ['name', 'form', 3, 'ngSubmit', 'formGroup'],
                  [1, 'mb-3'],
                  ['for', 'currentPassword', 1, 'form-label'],
                  [
                    'type',
                    'password',
                    'id',
                    'currentPassword',
                    'name',
                    'currentPassword',
                    'placeholder',
                    'Current password',
                    'formControlName',
                    'currentPassword',
                    'data-cy',
                    'currentPassword',
                    1,
                    'form-control',
                  ],
                  ['for', 'newPassword', 1, 'form-label'],
                  [
                    'type',
                    'password',
                    'id',
                    'newPassword',
                    'name',
                    'newPassword',
                    'placeholder',
                    'New password',
                    'formControlName',
                    'newPassword',
                    'data-cy',
                    'newPassword',
                    1,
                    'form-control',
                  ],
                  [3, 'passwordToCheck'],
                  ['for', 'confirmPassword', 1, 'form-label'],
                  [
                    'type',
                    'password',
                    'id',
                    'confirmPassword',
                    'name',
                    'confirmPassword',
                    'placeholder',
                    'Confirm the new password',
                    'formControlName',
                    'confirmPassword',
                    'data-cy',
                    'confirmPassword',
                    1,
                    'form-control',
                  ],
                  ['type', 'submit', 'data-cy', 'submit', 1, 'btn', 'btn-primary', 3, 'disabled'],
                  [1, 'alert', 'alert-success'],
                  [1, 'alert', 'alert-danger'],
                  [1, 'form-text', 'text-danger'],
                ],
                template: function (o, s) {
                  if (
                    (1 & o &&
                      (t.j41(0, 'div'),
                      t.EFF(1, '\n  '),
                      t.j41(2, 'div', 0),
                      t.EFF(3, '\n    '),
                      t.DNE(4, I, 54, 13),
                      t.nI1(5, 'async'),
                      t.k0s(),
                      t.EFF(6, '\n'),
                      t.k0s(),
                      t.EFF(7, '\n')),
                    2 & o)
                  ) {
                    let i;
                    t.R7$(4), t.vxM((i = t.bMT(5, 1, s.account$)) ? 4 : -1, i);
                  }
                },
                dependencies: [F.A, R.Jj, r.YN, r.qT, r.me, r.BC, r.cb, r.X1, r.j4, r.JD, f],
                encapsulation: 2,
              });
            }
          }
          return e;
        })(),
        title: 'Password',
        canActivate: [_.y],
      };
      let Q = (() => {
        class e {
          constructor() {
            (this.http = (0, t.WQX)(u.Qq)), (this.applicationConfigService = (0, t.WQX)(g.a));
          }
          save(n, o) {
            return this.http.post(this.applicationConfigService.getEndpointFor('api/account/reset-password/finish'), {
              key: n,
              newPassword: o,
            });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || e)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: e, factory: e.ɵfac, providedIn: 'root' });
          }
        }
        return e;
      })();
      const U = ['newPassword'];
      function W(e, a) {
        1 & e && (t.EFF(0, '\n      '), t.j41(1, 'div', 3), t.EFF(2, 'The reset key is missing.'), t.k0s(), t.EFF(3, '\n    '));
      }
      function B(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n        '),
          t.j41(3, 'span'),
          t.EFF(4, 'Choose a new password'),
          t.k0s(),
          t.EFF(5, '\n      '),
          t.k0s(),
          t.EFF(6, '\n    '));
      }
      function J(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 3),
          t.EFF(2, '\n        '),
          t.j41(3, 'span'),
          t.EFF(4, "Your password couldn't be reset. Remember a password request is only valid for 24 hours."),
          t.k0s(),
          t.EFF(5, '\n      '),
          t.k0s(),
          t.EFF(6, '\n    '));
      }
      function V(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 5),
          t.EFF(2, '\n        '),
          t.j41(3, 'span')(4, 'strong'),
          t.EFF(5, 'Your password has been reset.'),
          t.k0s(),
          t.EFF(6, ' Please '),
          t.k0s(),
          t.EFF(7, '\n        '),
          t.j41(8, 'button', 6),
          t.EFF(9, 'sign in'),
          t.k0s(),
          t.EFF(10, '.\n      '),
          t.k0s(),
          t.EFF(11, '\n    '));
      }
      function z(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 3),
          t.EFF(2, 'The password and its confirmation do not match!'),
          t.k0s(),
          t.EFF(3, '\n    '));
      }
      function H(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your password is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function Z(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your password is required to be at least 4 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function K(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your password cannot be longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function tt(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, H, 4, 0)(4, Z, 4, 0)(5, K, 4, 0),
            t.k0s(),
            t.EFF(6, '\n          ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(11);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function nt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your confirmation password is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function et(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your confirmation password is required to be at least 4 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function ot(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 15),
          t.EFF(2, 'Your confirmation password cannot be longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function rt(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, nt, 4, 0)(4, et, 4, 0)(5, ot, 4, 0),
            t.k0s(),
            t.EFF(6, '\n          ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(24);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function st(e, a) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n      '),
            t.j41(1, 'form', 7),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.finishReset());
            }),
            t.EFF(2, '\n        '),
            t.j41(3, 'div', 8),
            t.EFF(4, '\n          '),
            t.j41(5, 'label', 9),
            t.EFF(6, 'New password'),
            t.k0s(),
            t.EFF(7, '\n          '),
            t.nrm(8, 'input', 10, 0),
            t.EFF(10, '\n\n          '),
            t.SS7(11),
            t.EFF(12, '\n          '),
            t.DNE(13, tt, 7, 3),
            t.nrm(14, 'jhi-password-strength-bar', 11),
            t.EFF(15, '\n        '),
            t.k0s(),
            t.EFF(16, '\n\n        '),
            t.j41(17, 'div', 8),
            t.EFF(18, '\n          '),
            t.j41(19, 'label', 12),
            t.EFF(20, 'New password confirmation'),
            t.k0s(),
            t.EFF(21, '\n          '),
            t.nrm(22, 'input', 13),
            t.EFF(23, '\n\n          '),
            t.SS7(24),
            t.EFF(25, '\n          '),
            t.DNE(26, rt, 7, 3),
            t.k0s(),
            t.EFF(27, '\n\n        '),
            t.j41(28, 'button', 14),
            t.EFF(29, '\n          Validate new password\n        '),
            t.k0s(),
            t.EFF(30, '\n      '),
            t.k0s(),
            t.EFF(31, '\n    ');
        }
        if (2 & e) {
          const n = t.XpG();
          t.R7$(), t.Y8G('formGroup', n.passwordForm), t.R7$(10);
          const o = t.bH3(n.passwordForm.get('newPassword'));
          t.R7$(2), t.vxM(o.invalid && (o.dirty || o.touched) ? 13 : -1), t.R7$(), t.Y8G('passwordToCheck', o.value), t.R7$(10);
          const s = t.bH3(n.passwordForm.get('confirmPassword'));
          t.R7$(2), t.vxM(s.invalid && (s.dirty || s.touched) ? 26 : -1), t.R7$(2), t.Y8G('disabled', n.passwordForm.invalid);
        }
      }
      const at = {
        path: 'reset/finish',
        component: (() => {
          class e {
            constructor() {
              (this.newPassword = t.ebz.required('newPassword')),
                (this.initialized = (0, t.vPA)(!1)),
                (this.doNotMatch = (0, t.vPA)(!1)),
                (this.error = (0, t.vPA)(!1)),
                (this.success = (0, t.vPA)(!1)),
                (this.key = (0, t.vPA)('')),
                (this.passwordForm = new r.gE({
                  newPassword: new r.MJ('', { nonNullable: !0, validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)] }),
                  confirmPassword: new r.MJ('', { nonNullable: !0, validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)] }),
                })),
                (this.passwordResetFinishService = (0, t.WQX)(Q)),
                (this.route = (0, t.WQX)(d.nX));
            }
            ngOnInit() {
              this.route.queryParams.subscribe(n => {
                n.key && this.key.set(n.key), this.initialized.set(!0);
              });
            }
            ngAfterViewInit() {
              this.newPassword().nativeElement.focus();
            }
            finishReset() {
              this.doNotMatch.set(!1), this.error.set(!1);
              const { newPassword: n, confirmPassword: o } = this.passwordForm.getRawValue();
              n !== o
                ? this.doNotMatch.set(!0)
                : this.passwordResetFinishService
                    .save(this.key(), n)
                    .subscribe({ next: () => this.success.set(!0), error: () => this.error.set(!0) });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || e)();
              };
            }
            static {
              this.ɵcmp = t.VBU({
                type: e,
                selectors: [['jhi-password-reset-finish']],
                viewQuery: function (o, s) {
                  1 & o && t.wEZ(s.newPassword, U, 5), 2 & o && t.NyB();
                },
                standalone: !0,
                features: [t.aNF],
                decls: 15,
                vars: 6,
                consts: [
                  ['newPassword', ''],
                  [1, 'password-reset-finish-container'],
                  [1, 'password-reset-finish-box'],
                  [1, 'alert', 'alert-danger'],
                  [1, 'alert', 'alert-warning'],
                  [1, ''],
                  ['routerLink', '/login', 1, 'btn', 'btn-light'],
                  ['name', 'form', 3, 'ngSubmit', 'formGroup'],
                  [1, 'form-group'],
                  ['for', 'newPassword', 1, 'form-label'],
                  [
                    'type',
                    'password',
                    'id',
                    'newPassword',
                    'name',
                    'newPassword',
                    'placeholder',
                    'New password',
                    'formControlName',
                    'newPassword',
                    'data-cy',
                    'resetPassword',
                    1,
                    'form-control',
                  ],
                  [3, 'passwordToCheck'],
                  ['for', 'confirmPassword', 1, 'form-label'],
                  [
                    'type',
                    'password',
                    'id',
                    'confirmPassword',
                    'name',
                    'confirmPassword',
                    'placeholder',
                    'Confirm the new password',
                    'formControlName',
                    'confirmPassword',
                    'data-cy',
                    'confirmResetPassword',
                    1,
                    'form-control',
                  ],
                  [
                    'type',
                    'submit',
                    'data-cy',
                    'submit',
                    'onclick',
                    "window.scrollTo({ top: 0, behavior: 'smooth' });",
                    1,
                    'btn',
                    'btn-light',
                    3,
                    'disabled',
                  ],
                  [1, 'form-text', 'text-danger'],
                ],
                template: function (o, s) {
                  1 & o &&
                    (t.j41(0, 'div', 1),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 2),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'h1'),
                    t.EFF(5, 'Reset password'),
                    t.k0s(),
                    t.EFF(6, '\n\n    '),
                    t.DNE(7, W, 4, 0)(8, B, 7, 0)(9, J, 7, 0)(10, V, 12, 0)(11, z, 4, 0)(12, st, 32, 7),
                    t.k0s(),
                    t.EFF(13, '\n'),
                    t.k0s(),
                    t.EFF(14, '\n')),
                    2 & o &&
                      (t.R7$(7),
                      t.vxM(s.initialized() && !s.key() ? 7 : -1),
                      t.R7$(),
                      t.vxM(s.key() && !s.success() ? 8 : -1),
                      t.R7$(),
                      t.vxM(s.error() ? 9 : -1),
                      t.R7$(),
                      t.vxM(s.success() ? 10 : -1),
                      t.R7$(),
                      t.vxM(s.doNotMatch() ? 11 : -1),
                      t.R7$(),
                      t.vxM(s.key() && !s.success() ? 12 : -1));
                },
                dependencies: [F.A, d.iI, d.Wk, r.YN, r.qT, r.me, r.BC, r.cb, r.X1, r.j4, r.JD, f],
                styles: [
                  '.password-reset-finish-container[_ngcontent-%COMP%]{display:flex;justify-content:center;padding:2rem;background-color:var(--t41-background-color);color:var(--t41-text-color)}.password-reset-finish-box[_ngcontent-%COMP%]{background-color:var(--t41-box-background);padding:2rem;border-radius:10px;box-shadow:0 0 20px var(--t41-shadow-color);width:100%;max-width:500px}.password-reset-finish-box[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:calc(1.8rem * var(--font-coef));font-weight:600;margin-bottom:1.5rem;color:var(--t41-text-color)}.alert[_ngcontent-%COMP%]{padding:1rem;border-radius:4px;margin-bottom:1rem;font-size:calc(.95rem * var(--font-coef));text-align:center}.alert-warning[_ngcontent-%COMP%]{background-color:#ff98001a;border:1px solid var(--t41-orange);color:var(--t41-text-color);font-weight:700}.alert-success[_ngcontent-%COMP%]{background-color:#34a8531a;border:1px solid var(--t41-green);color:var(--t41-text-color);font-weight:700}.alert-danger[_ngcontent-%COMP%]{background-color:#f443361a;border:1px solid var(--t41-red);color:#fff;font-weight:700}.alert[_ngcontent-%COMP%]   a.alert-link[_ngcontent-%COMP%]{text-decoration:underline;font-weight:600;color:var(--t41-blue)}.high-contrast-theme[_ngcontent-%COMP%]   .alert-warning[_ngcontent-%COMP%], .high-contrast-theme[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%], .high-contrast-theme[_ngcontent-%COMP%]   .alert-danger[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color)}.high-contrast-theme[_ngcontent-%COMP%]   .alert[_ngcontent-%COMP%]   a.alert-link[_ngcontent-%COMP%]{color:var(--t41-text-color)}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.5rem;margin-top:1rem}label.form-label[_ngcontent-%COMP%]{font-weight:600;color:var(--t41-text-color)}input.form-control[_ngcontent-%COMP%]{background-color:var(--t41-background-color);border:1px solid var(--t41-border-color, #dadce0);padding:.5rem .75rem;border-radius:4px;font-size:calc(1rem * var(--font-coef));color:var(--t41-text-color);transition:border-color .2s ease-in-out,box-shadow .2s ease-in-out}input.form-control[_ngcontent-%COMP%]:focus{border-color:var(--t41-blue);outline:none;box-shadow:0 0 0 2px #2196f333}small.form-text.text-danger[_ngcontent-%COMP%]{color:var(--t41-red);font-weight:500;font-size:calc(.85rem * var(--font-coef));margin-top:.25rem}.high-contrast-theme[_ngcontent-%COMP%]   small.form-text.text-danger[_ngcontent-%COMP%]{color:var(--t41-text-color);font-weight:700}.btn-primary[_ngcontent-%COMP%]{background:var(--t41-background-color);background-color:var(--t41-background-color);color:var(--t41-text-color);border-radius:4px;font-weight:700;cursor:pointer;text-decoration:none;text-align:center;padding:.5rem 1rem;transition:transform .2s ease-in-out,box-shadow .2s ease-in-out;border:solid var(--t41-text-color) 1px}.btn-primary[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 4px 12px #2196f34d!important;text-decoration:none;background-color:var(--t41-blue)!important;background:var(--t41-blue)!important;color:var(--t41-background-color)!important}.btn-primary[_ngcontent-%COMP%]:focus{outline:none;box-shadow:0 0 0 2px var(--t41-blue)}',
                ],
              });
            }
          }
          return e;
        })(),
        title: 'Password',
      };
      let it = (() => {
        class e {
          constructor() {
            (this.http = (0, t.WQX)(u.Qq)), (this.applicationConfigService = (0, t.WQX)(g.a));
          }
          save(n) {
            return this.http.post(this.applicationConfigService.getEndpointFor('api/account/reset-password/init'), n);
          }
          static {
            this.ɵfac = function (o) {
              return new (o || e)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: e, factory: e.ɵfac, providedIn: 'root' });
          }
        }
        return e;
      })();
      var v = l(651);
      const lt = ['email'];
      function ct(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 9),
          t.EFF(2, 'Your email is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function dt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '), t.j41(1, 'small', 9), t.EFF(2, 'Your email is invalid.'), t.k0s(), t.EFF(3, '\n              '));
      }
      function mt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 9),
          t.EFF(2, 'Email must be at least 5 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function Ft(e, a) {
        1 & e &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 9),
          t.EFF(2, 'Email must be no longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function ut(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, ct, 4, 0)(4, dt, 4, 0)(5, mt, 4, 0)(6, Ft, 4, 0),
            t.k0s(),
            t.EFF(7, '\n          ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(17);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.email ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 5 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 6 : -1);
        }
      }
      function gt(e, a) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n      '),
            t.j41(1, 'div', 3),
            t.EFF(2, '\n        '),
            t.j41(3, 'span'),
            t.EFF(4, 'Enter the email address you used to register'),
            t.k0s(),
            t.EFF(5, '\n      '),
            t.k0s(),
            t.EFF(6, '\n\n      '),
            t.j41(7, 'form', 4),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.requestReset());
            }),
            t.EFF(8, '\n        '),
            t.j41(9, 'div', 5),
            t.EFF(10, '\n          '),
            t.j41(11, 'label', 6),
            t.EFF(12, 'Email'),
            t.k0s(),
            t.EFF(13, '\n          '),
            t.nrm(14, 'input', 7, 0),
            t.EFF(16, '\n\n          '),
            t.SS7(17),
            t.EFF(18, '\n          '),
            t.DNE(19, ut, 8, 4),
            t.k0s(),
            t.EFF(20, '\n\n        '),
            t.j41(21, 'button', 8),
            t.EFF(22, 'Reset password'),
            t.k0s(),
            t.EFF(23, '\n      '),
            t.k0s(),
            t.EFF(24, '\n    ');
        }
        if (2 & e) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('formGroup', n.resetRequestForm), t.R7$(10);
          const o = t.bH3(n.resetRequestForm.get('email'));
          t.R7$(2), t.vxM(o.invalid && (o.dirty || o.touched) ? 19 : -1), t.R7$(2), t.Y8G('disabled', n.resetRequestForm.invalid);
        }
      }
      function pt(e, a) {
        1 & e &&
          (t.EFF(0, '\n      '),
          t.j41(1, 'div', 10),
          t.EFF(2, '\n        '),
          t.j41(3, 'span'),
          t.EFF(4, 'Check your email for details on how to reset your password.'),
          t.k0s(),
          t.EFF(5, '\n      '),
          t.k0s(),
          t.EFF(6, '\n    '));
      }
      const ft = {
          path: 'reset/request',
          component: (() => {
            class e {
              constructor() {
                (this.email = t.ebz.required('email')),
                  (this.success = (0, t.vPA)(!1)),
                  (this.passwordResetInitService = (0, t.WQX)(it)),
                  (this.fb = (0, t.WQX)(r.ok)),
                  (this.resetRequestForm = this.fb.group({
                    email: ['', [r.k0.required, r.k0.minLength(5), r.k0.maxLength(254), r.k0.email]],
                  }));
              }
              ngAfterViewInit() {
                this.email().nativeElement.focus();
              }
              requestReset() {
                this.passwordResetInitService.save(this.resetRequestForm.get(['email']).value).subscribe(() => this.success.set(!0));
              }
              static {
                this.ɵfac = function (o) {
                  return new (o || e)();
                };
              }
              static {
                this.ɵcmp = t.VBU({
                  type: e,
                  selectors: [['jhi-password-reset-init']],
                  viewQuery: function (o, s) {
                    1 & o && t.wEZ(s.email, lt, 5), 2 & o && t.NyB();
                  },
                  standalone: !0,
                  features: [t.aNF],
                  decls: 13,
                  vars: 1,
                  consts: [
                    ['email', ''],
                    [1, 'password-reset-container'],
                    [1, 'password-reset-box'],
                    [1, 'alert', 'alert-warning'],
                    ['name', 'form', 3, 'ngSubmit', 'formGroup'],
                    [1, 'form-group'],
                    ['for', 'email', 1, 'form-label'],
                    [
                      'type',
                      'email',
                      'id',
                      'email',
                      'name',
                      'email',
                      'placeholder',
                      'Your email',
                      'formControlName',
                      'email',
                      'data-cy',
                      'emailResetPassword',
                      1,
                      'form-control',
                    ],
                    ['type', 'submit', 'data-cy', 'submit', 1, 'btn', 'btn-light', 3, 'disabled'],
                    [1, 'form-text', 'text-danger'],
                    [1, ''],
                  ],
                  template: function (o, s) {
                    1 & o &&
                      (t.j41(0, 'div', 1),
                      t.EFF(1, '\n  '),
                      t.j41(2, 'div', 2),
                      t.EFF(3, '\n    '),
                      t.j41(4, 'h1'),
                      t.EFF(5, 'Reset your password'),
                      t.k0s(),
                      t.EFF(6, '\n\n    '),
                      t.nrm(7, 'jhi-alert-error'),
                      t.EFF(8, '\n\n    '),
                      t.DNE(9, gt, 25, 4)(10, pt, 7, 0),
                      t.k0s(),
                      t.EFF(11, '\n'),
                      t.k0s(),
                      t.EFF(12, '\n')),
                      2 & o && (t.R7$(9), t.vxM(s.success() ? 10 : 9));
                  },
                  dependencies: [F.A, v.U, r.YN, r.qT, r.me, r.BC, r.cb, r.X1, r.j4, r.JD],
                  styles: [
                    '.password-reset-container[_ngcontent-%COMP%]{display:flex;justify-content:center;padding:2rem;background-color:var(--t41-background-color);color:var(--t41-text-color)}.password-reset-box[_ngcontent-%COMP%]{background-color:var(--t41-box-background);padding:2rem;border-radius:10px;box-shadow:0 0 20px var(--t41-shadow-color);width:100%;max-width:600px}.password-reset-box[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:calc(1.8rem * var(--font-coef));font-weight:600;margin-bottom:1.5rem;color:var(--t41-text-color)}.alert[_ngcontent-%COMP%]{padding:1rem;border-radius:4px;margin-bottom:1rem;font-size:calc(.95rem * var(--font-coef));text-align:center}.alert-warning[_ngcontent-%COMP%]{background-color:#ff98001a;border:1px solid var(--t41-orange);color:var(--t41-text-color);font-weight:700}.alert-success[_ngcontent-%COMP%]{background-color:#34a8531a;border:1px solid var(--t41-green);color:var(--t41-text-color);font-weight:500}.high-contrast-theme[_ngcontent-%COMP%]   .alert-warning[_ngcontent-%COMP%], .high-contrast-theme[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color)}form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1.5rem;margin-top:1rem}label.form-label[_ngcontent-%COMP%]{font-weight:600;color:var(--t41-text-color)}small.form-text.text-danger[_ngcontent-%COMP%]{color:var(--t41-red);font-weight:500;font-size:calc(.85rem * var(--font-coef));margin-top:.25rem}.high-contrast-theme[_ngcontent-%COMP%]   small.form-text.text-danger[_ngcontent-%COMP%]{color:var(--t41-text-color);font-weight:700}.btn-primary[_ngcontent-%COMP%]{background:var(--t41-background-color);background-color:var(--t41-background-color);color:var(--t41-text-color);border-radius:4px;font-weight:700;cursor:pointer;text-decoration:none;text-align:center;padding:.5rem 1rem;transition:transform .2s ease-in-out,box-shadow .2s ease-in-out;border:solid var(--t41-text-color) 1px}.btn-primary[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 4px 12px #2196f34d!important;text-decoration:none;background-color:var(--t41-blue)!important;background:var(--t41-blue)!important;color:var(--t41-background-color)!important}.btn-primary[_ngcontent-%COMP%]:focus{outline:none;box-shadow:0 0 0 2px var(--t41-blue)}',
                  ],
                });
              }
            }
            return e;
          })(),
          title: 'Password',
        },
        w = 'https://www.jhipster.tech/problem',
        ht = `${w}/email-already-used`,
        _t = `${w}/login-already-used`;
      let Et = (() => {
        class e {
          constructor() {
            (this.http = (0, t.WQX)(u.Qq)), (this.applicationConfigService = (0, t.WQX)(g.a));
          }
          save(n) {
            return this.http.post(this.applicationConfigService.getEndpointFor('api/register'), n);
          }
          static {
            this.ɵfac = function (o) {
              return new (o || e)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: e, factory: e.ɵfac, providedIn: 'root' });
          }
        }
        return e;
      })();
      const vt = ['login'];
      function wt(e, a) {
        1 & e &&
          (t.EFF(0, '\n        '),
          t.EFF(1, '\n        '),
          t.j41(2, 'div', 8),
          t.EFF(3, '\n          '),
          t.j41(4, 'h3'),
          t.EFF(5, '\u{1f389} Registration Successful!'),
          t.k0s(),
          t.EFF(6, '\n          '),
          t.j41(7, 'p', 9),
          t.EFF(8, '\n            '),
          t.j41(9, 'strong'),
          t.EFF(10, 'Welcome aboard!'),
          t.k0s(),
          t.nrm(11, 'br'),
          t.EFF(
            12,
            "\n            We've sent you an email to activate your account. After activating you'll be able to log in and make the most of Uooble.\n          ",
          ),
          t.k0s(),
          t.EFF(13, '\n          '),
          t.j41(14, 'div', 10),
          t.EFF(15, '\n            '),
          t.j41(16, 'button', 11),
          t.EFF(17, 'Go to Home'),
          t.k0s(),
          t.EFF(18, '\n            '),
          t.j41(19, 'button', 12),
          t.EFF(20, 'Go to Emails'),
          t.k0s(),
          t.EFF(21, '\n          '),
          t.k0s(),
          t.EFF(22, '\n        '),
          t.k0s(),
          t.EFF(23, '\n      '));
      }
      function Ct(e, a) {
        1 & e &&
          (t.EFF(0, '\n        '), t.j41(1, 'div', 13), t.EFF(2, 'Something went wrong. Please try again.'), t.k0s(), t.EFF(3, '\n      '));
      }
      function bt(e, a) {
        1 & e &&
          (t.EFF(0, '\n        '), t.j41(1, 'div', 13), t.EFF(2, 'Username must be one word (no spaces).'), t.k0s(), t.EFF(3, '\n      '));
      }
      function xt(e, a) {
        1 & e && (t.EFF(0, '\n        '), t.j41(1, 'div', 13), t.EFF(2, 'Username already registered.'), t.k0s(), t.EFF(3, '\n      '));
      }
      function kt(e, a) {
        1 & e && (t.EFF(0, '\n        '), t.j41(1, 'div', 13), t.EFF(2, 'Email already in use.'), t.k0s(), t.EFF(3, '\n      '));
      }
      function Pt(e, a) {
        1 & e && (t.EFF(0, '\n        '), t.j41(1, 'div', 13), t.EFF(2, 'Passwords do not match.'), t.k0s(), t.EFF(3, '\n      '));
      }
      function Mt(e, a) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n        '),
            t.EFF(1, '\n        '),
            t.j41(2, 'form', 14),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.register());
            }),
            t.EFF(3, '\n          '),
            t.EFF(4, '\n          '),
            t.j41(5, 'div', 15),
            t.EFF(6, '\n            '),
            t.j41(7, 'label', 16),
            t.EFF(8, 'Username'),
            t.k0s(),
            t.EFF(9, '\n            '),
            t.nrm(10, 'input', 17, 0),
            t.EFF(12, '\n            '),
            t.EFF(13, '\n          '),
            t.k0s(),
            t.EFF(14, '\n\n          '),
            t.EFF(15, '\n          '),
            t.j41(16, 'div', 15),
            t.EFF(17, '\n            '),
            t.j41(18, 'label', 18),
            t.EFF(19, 'Password'),
            t.k0s(),
            t.EFF(20, '\n            '),
            t.nrm(21, 'input', 19),
            t.EFF(22, '\n            '),
            t.nrm(23, 'jhi-password-strength-bar', 20),
            t.EFF(24, '\n          '),
            t.k0s(),
            t.EFF(25, '\n\n          '),
            t.EFF(26, '\n          '),
            t.j41(27, 'div', 15),
            t.EFF(28, '\n            '),
            t.j41(29, 'label', 21),
            t.EFF(30, 'Confirm Password'),
            t.k0s(),
            t.EFF(31, '\n            '),
            t.nrm(32, 'input', 22),
            t.EFF(33, '\n          '),
            t.k0s(),
            t.EFF(34, '\n\n          '),
            t.EFF(35, '\n          '),
            t.j41(36, 'div', 15),
            t.EFF(37, '\n            '),
            t.j41(38, 'label', 23),
            t.EFF(39, 'Email'),
            t.k0s(),
            t.EFF(40, '\n            '),
            t.nrm(41, 'input', 24),
            t.EFF(42, '\n          '),
            t.k0s(),
            t.EFF(43, '\n\n          '),
            t.EFF(44, '\n          '),
            t.j41(45, 'button', 25),
            t.EFF(46, '\n            Join\n          '),
            t.k0s(),
            t.EFF(47, '\n        '),
            t.k0s(),
            t.EFF(48, '\n      ');
        }
        if (2 & e) {
          let n;
          const o = t.XpG();
          t.R7$(2),
            t.Y8G('formGroup', o.registerForm),
            t.R7$(21),
            t.Y8G('passwordToCheck', (null == (n = o.registerForm.get('password')) ? null : n.value) || ''),
            t.R7$(22),
            t.Y8G('disabled', o.registerForm.invalid);
        }
      }
      function jt(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n        '),
            t.j41(1, 'h2'),
            t.EFF(2, '\n          User settings for ['),
            t.j41(3, 'strong'),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, ']\n        '),
            t.k0s(),
            t.EFF(6, '\n      ')),
          2 & e)
        ) {
          const n = t.XpG();
          t.R7$(4), t.JRh(n.settingsForm.value.login);
        }
      }
      function yt(e, a) {
        1 & e && (t.EFF(0, '\n        '), t.j41(1, 'div', 2)(2, 'strong'), t.EFF(3, 'Settings saved!'), t.k0s()(), t.EFF(4, '\n      '));
      }
      function Ot(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your first name is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Nt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your first name is required to be at least 1 character'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Tt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your first name cannot be longer than 50 characters'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function St(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, Ot, 4, 0)(4, Nt, 4, 0)(5, Tt, 4, 0),
            t.k0s(),
            t.EFF(6, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(10);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function $t(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your last name is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Yt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your last name is required to be at least 1 character'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function At(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your last name cannot be longer than 50 characters'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function qt(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, $t, 4, 0)(4, Yt, 4, 0)(5, At, 4, 0),
            t.k0s(),
            t.EFF(6, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(21);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 5 : -1);
        }
      }
      function Dt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your email is required.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Gt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your email is invalid.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Xt(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your email is required to be at least 5 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function It(e, a) {
        1 & e &&
          (t.EFF(0, '\n                  '),
          t.j41(1, 'small', 12),
          t.EFF(2, 'Your email cannot be longer than 50 characters.'),
          t.k0s(),
          t.EFF(3, '\n                '));
      }
      function Lt(e, a) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                '),
            t.DNE(3, Dt, 4, 0)(4, Gt, 4, 0)(5, Xt, 4, 0)(6, It, 4, 0),
            t.k0s(),
            t.EFF(7, '\n            ')),
          2 & e)
        ) {
          t.XpG();
          const n = t.r8f(32);
          t.R7$(3),
            t.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.email ? 4 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.minlength ? 5 : -1),
            t.R7$(),
            t.vxM(null != n && null != n.errors && n.errors.maxlength ? 6 : -1);
        }
      }
      function Qt(e, a) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n        '),
            t.j41(1, 'form', 3),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.save());
            }),
            t.EFF(2, '\n          '),
            t.j41(3, 'div', 4),
            t.EFF(4, '\n            '),
            t.j41(5, 'label', 5),
            t.EFF(6, 'First Name'),
            t.k0s(),
            t.EFF(7, '\n            '),
            t.nrm(8, 'input', 6),
            t.EFF(9, '\n\n            '),
            t.SS7(10),
            t.EFF(11, '\n            '),
            t.DNE(12, St, 7, 3),
            t.k0s(),
            t.EFF(13, '\n\n          '),
            t.j41(14, 'div', 4),
            t.EFF(15, '\n            '),
            t.j41(16, 'label', 7),
            t.EFF(17, 'Last Name'),
            t.k0s(),
            t.EFF(18, '\n            '),
            t.nrm(19, 'input', 8),
            t.EFF(20, '\n\n            '),
            t.SS7(21),
            t.EFF(22, '\n            '),
            t.DNE(23, qt, 7, 3),
            t.k0s(),
            t.EFF(24, '\n\n          '),
            t.j41(25, 'div', 4),
            t.EFF(26, '\n            '),
            t.j41(27, 'label', 9),
            t.EFF(28, 'Email'),
            t.k0s(),
            t.EFF(29, '\n            '),
            t.nrm(30, 'input', 10),
            t.EFF(31, '\n\n            '),
            t.SS7(32),
            t.EFF(33, '\n            '),
            t.DNE(34, Lt, 8, 4),
            t.k0s(),
            t.EFF(35, '\n\n          '),
            t.j41(36, 'button', 11),
            t.EFF(37, 'Save'),
            t.k0s(),
            t.EFF(38, '\n        '),
            t.k0s(),
            t.EFF(39, '\n      ');
        }
        if (2 & e) {
          const n = t.XpG();
          t.R7$(), t.Y8G('formGroup', n.settingsForm), t.R7$(9);
          const o = t.bH3(n.settingsForm.get('firstName'));
          t.R7$(2), t.vxM(o.invalid && (o.dirty || o.touched) ? 12 : -1), t.R7$(9);
          const s = t.bH3(n.settingsForm.get('lastName'));
          t.R7$(2), t.vxM(s.invalid && (s.dirty || s.touched) ? 23 : -1), t.R7$(9);
          const i = t.bH3(n.settingsForm.get('email'));
          t.R7$(2), t.vxM(i.invalid && (i.dirty || i.touched) ? 34 : -1), t.R7$(2), t.Y8G('disabled', n.settingsForm.invalid);
        }
      }
      const m = {},
        Wt = [
          P,
          L,
          at,
          ft,
          {
            path: 'register',
            component: (() => {
              class e {
                constructor() {
                  (this.doNotMatch = (0, t.vPA)(!1)),
                    (this.error = (0, t.vPA)(!1)),
                    (this.errorEmailExists = (0, t.vPA)(!1)),
                    (this.errorUserExists = (0, t.vPA)(!1)),
                    (this.errorInvalidUsername = (0, t.vPA)(!1)),
                    (this.success = (0, t.vPA)(!1)),
                    (this.registerForm = new r.gE({
                      login: new r.MJ('', {
                        nonNullable: !0,
                        validators: [
                          r.k0.required,
                          r.k0.minLength(1),
                          r.k0.maxLength(50),
                          r.k0.pattern('^[a-zA-Z0-9!$&*+=?^_`{|}~.-]+$|^[_.@A-Za-z0-9-]+$'),
                        ],
                      }),
                      email: new r.MJ('', {
                        nonNullable: !0,
                        validators: [r.k0.required, r.k0.minLength(5), r.k0.maxLength(254), r.k0.email],
                      }),
                      password: new r.MJ('', { nonNullable: !0, validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)] }),
                      confirmPassword: new r.MJ('', {
                        nonNullable: !0,
                        validators: [r.k0.required, r.k0.minLength(4), r.k0.maxLength(50)],
                      }),
                    })),
                    (this.registerService = (0, t.WQX)(Et));
                }
                ngAfterViewInit() {
                  this.login && this.login.nativeElement.focus();
                }
                scrollToTop() {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                register() {
                  this.doNotMatch.set(!1),
                    this.error.set(!1),
                    this.errorEmailExists.set(!1),
                    this.errorUserExists.set(!1),
                    this.errorInvalidUsername.set(!1);
                  const { login: n, email: o, password: s, confirmPassword: i } = this.registerForm.getRawValue();
                  /\s/.test(n)
                    ? this.errorInvalidUsername.set(!0)
                    : s === i
                      ? this.registerService.save({ login: n, email: o, password: s, langKey: 'en' }).subscribe({
                          next: () => {
                            this.success.set(!0);
                          },
                          error: c => this.processError(c),
                        })
                      : this.doNotMatch.set(!0);
                }
                processError(n) {
                  400 === n.status && n.error.type === _t
                    ? this.errorUserExists.set(!0)
                    : 400 === n.status && n.error.type === ht
                      ? this.errorEmailExists.set(!0)
                      : this.error.set(!0);
                }
                static {
                  this.ɵfac = function (o) {
                    return new (o || e)();
                  };
                }
                static {
                  this.ɵcmp = t.VBU({
                    type: e,
                    selectors: [['jhi-register']],
                    viewQuery: function (o, s) {
                      if ((1 & o && t.GBs(vt, 5), 2 & o)) {
                        let i;
                        t.mGM((i = t.lsd())) && (s.login = i.first);
                      }
                    },
                    standalone: !0,
                    features: [t.aNF],
                    decls: 28,
                    vars: 7,
                    consts: [
                      ['login', ''],
                      [1, 'register-page'],
                      [1, 'register-grid'],
                      [1, 'register-box'],
                      [1, 'register-heading'],
                      [1, 'cursor'],
                      [1, 'login-image-container'],
                      [
                        'src',
                        '../../../../content/images/logo-jhipster.png',
                        'alt',
                        'Project Logo',
                        'aria-hidden',
                        'true',
                        1,
                        'login-logo',
                      ],
                      ['role', 'alert', 'aria-live', 'assertive', 'data-cy', 'registrationSuccess', 1, ''],
                      [1, 'success-desc'],
                      [1, 'button-group'],
                      ['routerLink', '/', 'data-cy', 'goHome', 1, 'btn', 'btn-light'],
                      ['href', 'mailto:', 'data-cy', 'goEmails', 1, 'btn', 'btn-light'],
                      ['role', 'alert', 'aria-live', 'assertive', 1, 'alert', 'alert-danger'],
                      ['aria-label', 'Registration form', 1, 'register-form', 3, 'ngSubmit', 'formGroup'],
                      [1, 'form-group'],
                      ['for', 'login'],
                      [
                        'type',
                        'text',
                        'id',
                        'login',
                        'formControlName',
                        'login',
                        'placeholder',
                        'Your username',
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
                      ],
                      ['for', 'password'],
                      [
                        'type',
                        'password',
                        'id',
                        'password',
                        'formControlName',
                        'password',
                        'placeholder',
                        'New password',
                        'data-cy',
                        'firstPassword',
                        'autocomplete',
                        'new-password',
                        'aria-required',
                        'true',
                        'aria-label',
                        'Password',
                        1,
                        'form-control',
                      ],
                      [3, 'passwordToCheck'],
                      ['for', 'confirmPassword'],
                      [
                        'type',
                        'password',
                        'id',
                        'confirmPassword',
                        'formControlName',
                        'confirmPassword',
                        'placeholder',
                        'Confirm password',
                        'data-cy',
                        'secondPassword',
                        'autocomplete',
                        'new-password',
                        'aria-required',
                        'true',
                        'aria-label',
                        'Confirm password',
                        1,
                        'form-control',
                      ],
                      ['for', 'email'],
                      [
                        'type',
                        'email',
                        'id',
                        'email',
                        'formControlName',
                        'email',
                        'placeholder',
                        'Your email',
                        'data-cy',
                        'email',
                        'autocomplete',
                        'email',
                        'aria-required',
                        'true',
                        'aria-label',
                        'Email address',
                        1,
                        'form-control',
                      ],
                      [
                        'type',
                        'submit',
                        'data-cy',
                        'submit',
                        'aria-label',
                        'Submit registration',
                        'onclick',
                        "window.scrollTo({ top: 0, behavior: 'smooth' });",
                        1,
                        'btn',
                        'btn-light',
                        3,
                        'disabled',
                      ],
                    ],
                    template: function (o, s) {
                      1 & o &&
                        (t.j41(0, 'div', 1),
                        t.EFF(1, '\n  '),
                        t.j41(2, 'div', 2),
                        t.EFF(3, '\n    '),
                        t.EFF(4, '\n    '),
                        t.j41(5, 'div', 3),
                        t.EFF(6, '\n      '),
                        t.j41(7, 'h1', 4),
                        t.EFF(8, 'Register'),
                        t.j41(9, 'span', 5),
                        t.EFF(10, '_'),
                        t.k0s()(),
                        t.EFF(11, '\n\n      '),
                        t.DNE(12, wt, 24, 0)(13, Ct, 4, 0)(14, bt, 4, 0)(15, xt, 4, 0)(16, kt, 4, 0)(17, Pt, 4, 0)(18, Mt, 49, 3),
                        t.k0s(),
                        t.EFF(19, '\n\n    '),
                        t.EFF(20, '\n    '),
                        t.j41(21, 'div', 6),
                        t.EFF(22, '\n      '),
                        t.nrm(23, 'img', 7),
                        t.EFF(24, '\n    '),
                        t.k0s(),
                        t.EFF(25, '\n  '),
                        t.k0s(),
                        t.EFF(26, '\n'),
                        t.k0s(),
                        t.EFF(27, '\n')),
                        2 & o &&
                          (t.R7$(12),
                          t.vxM(s.success() ? 12 : -1),
                          t.R7$(),
                          t.vxM(s.error() ? 13 : -1),
                          t.R7$(),
                          t.vxM(s.errorInvalidUsername() ? 14 : -1),
                          t.R7$(),
                          t.vxM(s.errorUserExists() ? 15 : -1),
                          t.R7$(),
                          t.vxM(s.errorEmailExists() ? 16 : -1),
                          t.R7$(),
                          t.vxM(s.doNotMatch() ? 17 : -1),
                          t.R7$(),
                          t.vxM(s.success() ? -1 : 18));
                    },
                    dependencies: [F.A, d.iI, d.Wk, r.YN, r.qT, r.me, r.BC, r.cb, r.X1, r.j4, r.JD, f],
                    styles: [
                      '.register-page[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;padding:2rem;background-color:var(--t41-background-color);scroll-behavior:smooth}.register-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;width:100%;max-width:1000px;gap:2rem;align-items:center;margin:0 auto}@media (max-width: 768px){.register-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}.register-box[_ngcontent-%COMP%]{background-color:var(--t41-box-background);padding:2rem;border-radius:10px;box-shadow:0 0 20px var(--t41-shadow-color);position:relative;transition:transform .2s ease,box-shadow .3s ease}.register-box[_ngcontent-%COMP%]:hover{transform:translateY(-4px);box-shadow:0 4px 24px var(--t41-shadow-color)}.register-box[_ngcontent-%COMP%]:has(.alert-success){padding:0}.register-heading[_ngcontent-%COMP%]{font-size:calc(1.8rem * var(--font-coef));margin-bottom:1.5rem;color:var(--t41-text-color);font-weight:600;font-family:Arial,sans-serif}.register-heading[_ngcontent-%COMP%]   .cursor[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_blink 1s steps(2,start) infinite}@keyframes _ngcontent-%COMP%_blink{to{opacity:0}}.register-form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem;font-family:Arial,sans-serif}.register-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.5rem}.register-form[_ngcontent-%COMP%]   .form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-weight:600;color:var(--t41-text-color)}.register-form[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{background-color:var(--t41-background-color);border:1px solid var(--t41-border-color, #dadce0);padding:.5rem .75rem;border-radius:4px;font-size:calc(1rem * var(--font-coef));color:var(--t41-text-color)}.register-form[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]:focus{border-color:var(--t41-blue);outline:none;box-shadow:0 0 0 2px #2196f333}.register-button[_ngcontent-%COMP%]{background:linear-gradient(to right,var(--t41-blue),var(--t41-blue-dark));color:var(--t41-button-text-color, #ffffff);padding:.5rem 1rem;border:none;border-radius:4px;font-weight:700;font-family:Arial,sans-serif;cursor:pointer;transition:transform .2s ease-in-out,box-shadow .2s ease-in-out}.register-button[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 4px 12px #2196f34d}.register-button[_ngcontent-%COMP%]:focus{outline:none;box-shadow:0 0 0 2px var(--t41-blue)}.register-button.selected[_ngcontent-%COMP%]{filter:drop-shadow(0 0 8px var(--t41-blue)) drop-shadow(0 0 12px var(--t41-blue-dark))!important}.high-contrast-theme[_ngcontent-%COMP%]   .register-button[_ngcontent-%COMP%]{background:var(--t41-text-color);color:var(--t41-box-background);box-shadow:none}.alert[_ngcontent-%COMP%]{padding:1rem;border-radius:4px;margin-bottom:1rem;margin-top:-71px;font-size:calc(.9rem * var(--font-coef));text-align:center;font-family:Arial,sans-serif}.alert-success[_ngcontent-%COMP%]{background-color:#34a8531a;border:1px solid var(--t41-green, #34a853);color:var(--t41-text-color);font-weight:700}.high-contrast-theme[_ngcontent-%COMP%]   .alert-success[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color)}.alert-danger[_ngcontent-%COMP%]{background-color:#f443361a;border:1px solid var(--t41-red, #f44336);color:var(--t41-text-color);font-weight:700}.high-contrast-theme[_ngcontent-%COMP%]   .alert-danger[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:1px solid var(--t41-text-color);color:var(--t41-text-color)}.registration-success-message[_ngcontent-%COMP%]{background-color:#34a8531a;border:1px solid var(--t41-green, #34a853);border-radius:6px;padding:1.5rem;box-shadow:0 0 6px var(--t41-shadow-color);color:var(--t41-text-color);text-align:center}.registration-success-message[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:.5rem;color:var(--t41-text-color);font-size:calc(1.4rem * var(--font-coef));font-weight:600;font-family:Arial,sans-serif}.registration-success-message[_ngcontent-%COMP%]   .success-desc[_ngcontent-%COMP%]{margin-bottom:1rem;font-size:calc(1rem * var(--font-coef));color:var(--t41-text-color)}.registration-success-message[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]{display:inline-flex;gap:1rem}.high-contrast-theme[_ngcontent-%COMP%]   .registration-success-message[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border:2px solid var(--t41-text-color);color:var(--t41-text-color)}.btn-primary[_ngcontent-%COMP%]{background:var(--t41-background-color);color:var(--t41-text-color);border-radius:4px;border:1px solid var(--t41-text-color);font-weight:700;cursor:pointer;text-decoration:none;text-align:center;padding:.5rem 1rem;transition:transform .2s ease-in-out,box-shadow .2s ease-in-out;font-family:Arial,sans-serif}.btn-primary[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 4px 12px #2196f34d!important;text-decoration:none;background-color:var(--t41-blue)!important;color:var(--t41-background-color)!important}.btn-primary[_ngcontent-%COMP%]:focus{outline:none;box-shadow:0 0 0 2px var(--t41-blue)}.login-image-container[_ngcontent-%COMP%]{text-align:center}.login-image-container[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{max-width:100%;max-height:420px;object-fit:contain;transition:transform 3s ease-in-out;animation:_ngcontent-%COMP%_floatUpDown 5s ease-in-out infinite;filter:drop-shadow(0 0 6px var(--t41-shadow-color))}@media (max-width: 768px){.login-image-container[_ngcontent-%COMP%]{display:none}}.dark-theme[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{filter:drop-shadow(0 0 6px var(--t41-blue))}.high-contrast-theme[_ngcontent-%COMP%]   .login-logo[_ngcontent-%COMP%]{filter:drop-shadow(0 0 6px var(--t41-text-color))}@keyframes _ngcontent-%COMP%_floatUpDown{0%,to{transform:translateY(0)}50%{transform:translateY(-10px)}}',
                    ],
                  });
                }
              }
              return e;
            })(),
            title: 'Registration',
          },
          {
            path: 'settings',
            component: (() => {
              class e {
                constructor() {
                  (this.success = (0, t.vPA)(!1)),
                    (this.settingsForm = new r.gE({
                      firstName: new r.MJ(m.firstName, {
                        nonNullable: !0,
                        validators: [r.k0.required, r.k0.minLength(1), r.k0.maxLength(50)],
                      }),
                      lastName: new r.MJ(m.lastName, {
                        nonNullable: !0,
                        validators: [r.k0.required, r.k0.minLength(1), r.k0.maxLength(50)],
                      }),
                      email: new r.MJ(m.email, {
                        nonNullable: !0,
                        validators: [r.k0.required, r.k0.minLength(5), r.k0.maxLength(254), r.k0.email],
                      }),
                      langKey: new r.MJ(m.langKey, { nonNullable: !0 }),
                      activated: new r.MJ(m.activated, { nonNullable: !0 }),
                      authorities: new r.MJ(m.authorities, { nonNullable: !0 }),
                      imageUrl: new r.MJ(m.imageUrl, { nonNullable: !0 }),
                      login: new r.MJ(m.login, { nonNullable: !0 }),
                    })),
                    (this.accountService = (0, t.WQX)(E.D));
                }
                ngOnInit() {
                  this.accountService.identity().subscribe(n => {
                    n && this.settingsForm.patchValue(n);
                  });
                }
                save() {
                  this.success.set(!1);
                  const n = this.settingsForm.getRawValue();
                  this.accountService.save(n).subscribe(() => {
                    this.success.set(!0), this.accountService.authenticate(n);
                  });
                }
                static {
                  this.ɵfac = function (o) {
                    return new (o || e)();
                  };
                }
                static {
                  this.ɵcmp = t.VBU({
                    type: e,
                    selectors: [['jhi-settings']],
                    standalone: !0,
                    features: [t.aNF],
                    decls: 14,
                    vars: 3,
                    consts: [
                      [1, 'd-flex', 'justify-content-center'],
                      [1, 'col-md-8'],
                      [1, 'alert', 'alert-success'],
                      ['name', 'form', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                      [1, 'mb-3'],
                      ['for', 'firstName', 1, 'form-label'],
                      [
                        'type',
                        'text',
                        'id',
                        'firstName',
                        'name',
                        'firstName',
                        'placeholder',
                        'Your first name',
                        'formControlName',
                        'firstName',
                        'data-cy',
                        'firstname',
                        1,
                        'form-control',
                      ],
                      ['for', 'lastName', 1, 'form-label'],
                      [
                        'type',
                        'text',
                        'id',
                        'lastName',
                        'name',
                        'lastName',
                        'placeholder',
                        'Your last name',
                        'formControlName',
                        'lastName',
                        'data-cy',
                        'lastname',
                        1,
                        'form-control',
                      ],
                      ['for', 'email', 1, 'form-label'],
                      [
                        'type',
                        'email',
                        'id',
                        'email',
                        'name',
                        'email',
                        'placeholder',
                        'Your email',
                        'formControlName',
                        'email',
                        'data-cy',
                        'email',
                        1,
                        'form-control',
                      ],
                      ['type', 'submit', 'data-cy', 'submit', 1, 'btn', 'btn-primary', 3, 'disabled'],
                      [1, 'form-text', 'text-danger'],
                    ],
                    template: function (o, s) {
                      1 & o &&
                        (t.j41(0, 'div'),
                        t.EFF(1, '\n  '),
                        t.j41(2, 'div', 0),
                        t.EFF(3, '\n    '),
                        t.j41(4, 'div', 1),
                        t.EFF(5, '\n      '),
                        t.DNE(6, jt, 7, 1)(7, yt, 5, 0),
                        t.nrm(8, 'jhi-alert-error'),
                        t.EFF(9, '\n\n      '),
                        t.DNE(10, Qt, 40, 8),
                        t.k0s(),
                        t.EFF(11, '\n  '),
                        t.k0s(),
                        t.EFF(12, '\n'),
                        t.k0s(),
                        t.EFF(13, '\n')),
                        2 & o &&
                          (t.R7$(6),
                          t.vxM(s.settingsForm.value.login ? 6 : -1),
                          t.R7$(),
                          t.vxM(s.success() ? 7 : -1),
                          t.R7$(3),
                          t.vxM(s.settingsForm.value.login ? 10 : -1));
                    },
                    dependencies: [F.A, v.U, r.YN, r.qT, r.me, r.BC, r.cb, r.X1, r.j4, r.JD],
                    encapsulation: 2,
                  });
                }
              }
              return e;
            })(),
            title: 'Settings',
            canActivate: [_.y],
          },
        ];
    },
  },
]);
