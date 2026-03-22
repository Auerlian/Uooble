'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [664],
  {
    664: (D, m, a) => {
      a.r(m), a.d(m, { TeamAdminDetailComponent: () => A });
      var n = a(4438),
        d = a(4937),
        E = a(9543),
        l = a(2564),
        u = a(60),
        i = a(8372),
        c = a(651);
      const F = () => ({ null: '', STUDENT: 'STUDENT', ADMIN: 'ADMIN', SUPER_ADMIN: 'SUPER_ADMIN' }),
        o = e => ['/team-admin', e, 'edit'],
        f = e => ['/team-pro-user', e, 'view'];
      function j(e, p) {
        if (
          (1 & e &&
            (n.EFF(0, '\n              '),
            n.j41(1, 'div'),
            n.EFF(2, '\n                '),
            n.j41(3, 'a', 8),
            n.EFF(4),
            n.k0s(),
            n.EFF(5, '\n              '),
            n.k0s(),
            n.EFF(6, '\n            ')),
          2 & e)
        ) {
          let r;
          const t = n.XpG(),
            s = n.XpG();
          n.R7$(3),
            n.Y8G('routerLink', n.eq3(2, f, null == (r = s.teamAdmin().teamProUser) ? null : r.id)),
            n.R7$(),
            n.JRh(null == t.teamProUser ? null : t.teamProUser.id);
        }
      }
      function k(e, p) {
        if (1 & e) {
          const r = n.RV6();
          n.EFF(0, '\n      '),
            n.j41(1, 'div'),
            n.EFF(2, '\n        '),
            n.j41(3, 'h2', 2)(4, 'span'),
            n.EFF(5, 'Team Admin'),
            n.k0s()(),
            n.EFF(6, '\n\n        '),
            n.nrm(7, 'hr'),
            n.EFF(8, '\n\n        '),
            n.nrm(9, 'jhi-alert-error'),
            n.EFF(10, '\n\n        '),
            n.nrm(11, 'jhi-alert'),
            n.EFF(12, '\n\n        '),
            n.j41(13, 'dl', 3),
            n.EFF(14, '\n          '),
            n.j41(15, 'dt')(16, 'span'),
            n.EFF(17, 'ID'),
            n.k0s()(),
            n.EFF(18, '\n          '),
            n.j41(19, 'dd'),
            n.EFF(20, '\n            '),
            n.j41(21, 'span'),
            n.EFF(22),
            n.k0s(),
            n.EFF(23, '\n          '),
            n.k0s(),
            n.EFF(24, '\n          '),
            n.j41(25, 'dt')(26, 'span'),
            n.EFF(27, 'Admin Name'),
            n.k0s()(),
            n.EFF(28, '\n          '),
            n.j41(29, 'dd'),
            n.EFF(30, '\n            '),
            n.j41(31, 'span'),
            n.EFF(32),
            n.k0s(),
            n.EFF(33, '\n          '),
            n.k0s(),
            n.EFF(34, '\n          '),
            n.j41(35, 'dt')(36, 'span'),
            n.EFF(37, 'Role'),
            n.k0s()(),
            n.EFF(38, '\n          '),
            n.j41(39, 'dd'),
            n.EFF(40, '\n            '),
            n.j41(41, 'span'),
            n.EFF(42),
            n.k0s(),
            n.EFF(43, '\n          '),
            n.k0s(),
            n.EFF(44, '\n          '),
            n.j41(45, 'dt')(46, 'span'),
            n.EFF(47, 'Email'),
            n.k0s()(),
            n.EFF(48, '\n          '),
            n.j41(49, 'dd'),
            n.EFF(50, '\n            '),
            n.j41(51, 'span'),
            n.EFF(52),
            n.k0s(),
            n.EFF(53, '\n          '),
            n.k0s(),
            n.EFF(54, '\n          '),
            n.j41(55, 'dt')(56, 'span'),
            n.EFF(57, 'Created At'),
            n.k0s()(),
            n.EFF(58, '\n          '),
            n.j41(59, 'dd'),
            n.EFF(60, '\n            '),
            n.j41(61, 'span'),
            n.EFF(62),
            n.nI1(63, 'formatMediumDatetime'),
            n.k0s(),
            n.EFF(64, '\n          '),
            n.k0s(),
            n.EFF(65, '\n          '),
            n.j41(66, 'dt')(67, 'span'),
            n.EFF(68, 'Team Pro User'),
            n.k0s()(),
            n.EFF(69, '\n          '),
            n.j41(70, 'dd'),
            n.EFF(71, '\n            '),
            n.DNE(72, j, 7, 4),
            n.k0s(),
            n.EFF(73, '\n        '),
            n.k0s(),
            n.EFF(74, '\n\n        '),
            n.j41(75, 'button', 4),
            n.bIt('click', function () {
              n.eBV(r);
              const s = n.XpG();
              return n.Njj(s.previousState());
            }),
            n.EFF(76, '\n          '),
            n.nrm(77, 'fa-icon', 5),
            n.EFF(78, '\xa0'),
            n.j41(79, 'span'),
            n.EFF(80, 'Back'),
            n.k0s(),
            n.EFF(81, '\n        '),
            n.k0s(),
            n.EFF(82, '\n\n        '),
            n.j41(83, 'button', 6),
            n.EFF(84, '\n          '),
            n.nrm(85, 'fa-icon', 7),
            n.EFF(86, '\xa0'),
            n.j41(87, 'span'),
            n.EFF(88, 'Edit'),
            n.k0s(),
            n.EFF(89, '\n        '),
            n.k0s(),
            n.EFF(90, '\n      '),
            n.k0s(),
            n.EFF(91, '\n    ');
        }
        if (2 & e) {
          let r;
          const t = p,
            s = n.XpG();
          n.R7$(22),
            n.JRh(t.id),
            n.R7$(10),
            n.JRh(t.adminName),
            n.R7$(10),
            n.JRh(n.lJ4(9, F)[null !== (r = t.role) && void 0 !== r ? r : 'null']),
            n.R7$(10),
            n.JRh(t.email),
            n.R7$(10),
            n.JRh(n.bMT(63, 7, t.createdAt)),
            n.R7$(10),
            n.vxM(s.teamAdmin().teamProUser ? 72 : -1),
            n.R7$(11),
            n.Y8G('routerLink', n.eq3(10, o, t.id));
        }
      }
      let A = (() => {
        class e {
          constructor() {
            this.teamAdmin = (0, n.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (t) {
              return new (t || e)();
            };
          }
          static {
            this.ɵcmp = n.VBU({
              type: e,
              selectors: [['jhi-team-admin-detail']],
              inputs: { teamAdmin: [1, 'teamAdmin'] },
              standalone: !0,
              features: [n.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'teamAdminDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                [3, 'routerLink'],
              ],
              template: function (t, s) {
                if (
                  (1 & t &&
                    (n.j41(0, 'div', 0),
                    n.EFF(1, '\n  '),
                    n.j41(2, 'div', 1),
                    n.EFF(3, '\n    '),
                    n.DNE(4, k, 92, 12),
                    n.k0s(),
                    n.EFF(5, '\n'),
                    n.k0s(),
                    n.EFF(6, '\n')),
                  2 & t)
                ) {
                  let _;
                  n.R7$(4), n.vxM((_ = s.teamAdmin()) ? 4 : -1, _);
                }
              },
              dependencies: [E.A, u.aY, i.C, c.U, d.iI, d.Wk, l.kP],
              encapsulation: 2,
            });
          }
        }
        return e;
      })();
    },
    2564: (D, m, a) => {
      a.d(m, { hA: () => l, kP: () => u }), a(1036);
      var E = a(4438);
      let l = (() => {
          class i {
            transform(F) {
              return F ? F.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (o) {
                return new (o || i)();
              };
            }
            static {
              this.ɵpipe = E.EJ8({ name: 'formatMediumDate', type: i, pure: !0, standalone: !0 });
            }
          }
          return i;
        })(),
        u = (() => {
          class i {
            transform(F) {
              return F ? F.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (o) {
                return new (o || i)();
              };
            }
            static {
              this.ɵpipe = E.EJ8({ name: 'formatMediumDatetime', type: i, pure: !0, standalone: !0 });
            }
          }
          return i;
        })();
    },
  },
]);
