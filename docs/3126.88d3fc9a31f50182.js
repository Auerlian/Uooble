'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3126],
  {
    3126: (j, E, s) => {
      s.r(E), s.d(E, { SessionDetailComponent: () => M });
      var n = s(4438),
        u = s(4937),
        l = s(9543),
        d = s(2564),
        p = s(60),
        a = s(8372),
        _ = s(651);
      const i = () => ({ null: '', MOBILE: 'MOBILE', DESKTOP: 'DESKTOP', TABLET: 'TABLET', OTHER: 'OTHER' }),
        r = t => ['/session', t, 'edit'],
        k = t => ['/page', t, 'view'],
        D = t => ['/team-pro-user', t, 'view'];
      function f(t, c) {
        if (
          (1 & t &&
            (n.EFF(0, '\n              '),
            n.j41(1, 'div'),
            n.EFF(2, '\n                '),
            n.j41(3, 'a', 8),
            n.EFF(4),
            n.k0s(),
            n.EFF(5, '\n              '),
            n.k0s(),
            n.EFF(6, '\n            ')),
          2 & t)
        ) {
          let F;
          const e = n.XpG(),
            o = n.XpG();
          n.R7$(3),
            n.Y8G('routerLink', n.eq3(2, k, null == (F = o.session().page) ? null : F.id)),
            n.R7$(),
            n.JRh(null == e.page ? null : e.page.id);
        }
      }
      function h(t, c) {
        if (
          (1 & t &&
            (n.EFF(0, '\n              '),
            n.j41(1, 'div'),
            n.EFF(2, '\n                '),
            n.j41(3, 'a', 8),
            n.EFF(4),
            n.k0s(),
            n.EFF(5, '\n              '),
            n.k0s(),
            n.EFF(6, '\n            ')),
          2 & t)
        ) {
          let F;
          const e = n.XpG(),
            o = n.XpG();
          n.R7$(3),
            n.Y8G('routerLink', n.eq3(2, D, null == (F = o.session().user) ? null : F.id)),
            n.R7$(),
            n.JRh(null == e.user ? null : e.user.id);
        }
      }
      function R(t, c) {
        if (1 & t) {
          const F = n.RV6();
          n.EFF(0, '\n      '),
            n.j41(1, 'div'),
            n.EFF(2, '\n        '),
            n.j41(3, 'h2', 2)(4, 'span'),
            n.EFF(5, 'Session'),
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
            n.EFF(27, 'Start Time'),
            n.k0s()(),
            n.EFF(28, '\n          '),
            n.j41(29, 'dd'),
            n.EFF(30, '\n            '),
            n.j41(31, 'span'),
            n.EFF(32),
            n.nI1(33, 'formatMediumDatetime'),
            n.k0s(),
            n.EFF(34, '\n          '),
            n.k0s(),
            n.EFF(35, '\n          '),
            n.j41(36, 'dt')(37, 'span'),
            n.EFF(38, 'End Time'),
            n.k0s()(),
            n.EFF(39, '\n          '),
            n.j41(40, 'dd'),
            n.EFF(41, '\n            '),
            n.j41(42, 'span'),
            n.EFF(43),
            n.nI1(44, 'formatMediumDatetime'),
            n.k0s(),
            n.EFF(45, '\n          '),
            n.k0s(),
            n.EFF(46, '\n          '),
            n.j41(47, 'dt')(48, 'span'),
            n.EFF(49, 'Browser'),
            n.k0s()(),
            n.EFF(50, '\n          '),
            n.j41(51, 'dd'),
            n.EFF(52, '\n            '),
            n.j41(53, 'span'),
            n.EFF(54),
            n.k0s(),
            n.EFF(55, '\n          '),
            n.k0s(),
            n.EFF(56, '\n          '),
            n.j41(57, 'dt')(58, 'span'),
            n.EFF(59, 'Ip Address'),
            n.k0s()(),
            n.EFF(60, '\n          '),
            n.j41(61, 'dd'),
            n.EFF(62, '\n            '),
            n.j41(63, 'span'),
            n.EFF(64),
            n.k0s(),
            n.EFF(65, '\n          '),
            n.k0s(),
            n.EFF(66, '\n          '),
            n.j41(67, 'dt')(68, 'span'),
            n.EFF(69, 'Device Type'),
            n.k0s()(),
            n.EFF(70, '\n          '),
            n.j41(71, 'dd'),
            n.EFF(72, '\n            '),
            n.j41(73, 'span'),
            n.EFF(74),
            n.k0s(),
            n.EFF(75, '\n          '),
            n.k0s(),
            n.EFF(76, '\n          '),
            n.j41(77, 'dt')(78, 'span'),
            n.EFF(79, 'Page'),
            n.k0s()(),
            n.EFF(80, '\n          '),
            n.j41(81, 'dd'),
            n.EFF(82, '\n            '),
            n.DNE(83, f, 7, 4),
            n.k0s(),
            n.EFF(84, '\n          '),
            n.j41(85, 'dt')(86, 'span'),
            n.EFF(87, 'User'),
            n.k0s()(),
            n.EFF(88, '\n          '),
            n.j41(89, 'dd'),
            n.EFF(90, '\n            '),
            n.DNE(91, h, 7, 4),
            n.k0s(),
            n.EFF(92, '\n        '),
            n.k0s(),
            n.EFF(93, '\n\n        '),
            n.j41(94, 'button', 4),
            n.bIt('click', function () {
              n.eBV(F);
              const o = n.XpG();
              return n.Njj(o.previousState());
            }),
            n.EFF(95, '\n          '),
            n.nrm(96, 'fa-icon', 5),
            n.EFF(97, '\xa0'),
            n.j41(98, 'span'),
            n.EFF(99, 'Back'),
            n.k0s(),
            n.EFF(100, '\n        '),
            n.k0s(),
            n.EFF(101, '\n\n        '),
            n.j41(102, 'button', 6),
            n.EFF(103, '\n          '),
            n.nrm(104, 'fa-icon', 7),
            n.EFF(105, '\xa0'),
            n.j41(106, 'span'),
            n.EFF(107, 'Edit'),
            n.k0s(),
            n.EFF(108, '\n        '),
            n.k0s(),
            n.EFF(109, '\n      '),
            n.k0s(),
            n.EFF(110, '\n    ');
        }
        if (2 & t) {
          let F;
          const e = c,
            o = n.XpG();
          n.R7$(22),
            n.JRh(e.id),
            n.R7$(10),
            n.JRh(n.bMT(33, 9, e.startTime)),
            n.R7$(11),
            n.JRh(n.bMT(44, 11, e.endTime)),
            n.R7$(11),
            n.JRh(e.browser),
            n.R7$(10),
            n.JRh(e.ipAddress),
            n.R7$(10),
            n.JRh(n.lJ4(13, i)[null !== (F = e.deviceType) && void 0 !== F ? F : 'null']),
            n.R7$(9),
            n.vxM(o.session().page ? 83 : -1),
            n.R7$(8),
            n.vxM(o.session().user ? 91 : -1),
            n.R7$(11),
            n.Y8G('routerLink', n.eq3(14, r, e.id));
        }
      }
      let M = (() => {
        class t {
          constructor() {
            this.session = (0, n.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (e) {
              return new (e || t)();
            };
          }
          static {
            this.ɵcmp = n.VBU({
              type: t,
              selectors: [['jhi-session-detail']],
              inputs: { session: [1, 'session'] },
              standalone: !0,
              features: [n.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'sessionDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                [3, 'routerLink'],
              ],
              template: function (e, o) {
                if (
                  (1 & e &&
                    (n.j41(0, 'div', 0),
                    n.EFF(1, '\n  '),
                    n.j41(2, 'div', 1),
                    n.EFF(3, '\n    '),
                    n.DNE(4, R, 111, 16),
                    n.k0s(),
                    n.EFF(5, '\n'),
                    n.k0s(),
                    n.EFF(6, '\n')),
                  2 & e)
                ) {
                  let m;
                  n.R7$(4), n.vxM((m = o.session()) ? 4 : -1, m);
                }
              },
              dependencies: [l.A, p.aY, a.C, _.U, u.iI, u.Wk, d.kP],
              encapsulation: 2,
            });
          }
        }
        return t;
      })();
    },
    2564: (j, E, s) => {
      s.d(E, { hA: () => d, kP: () => p }), s(1036);
      var l = s(4438);
      let d = (() => {
          class a {
            transform(i) {
              return i ? i.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (r) {
                return new (r || a)();
              };
            }
            static {
              this.ɵpipe = l.EJ8({ name: 'formatMediumDate', type: a, pure: !0, standalone: !0 });
            }
          }
          return a;
        })(),
        p = (() => {
          class a {
            transform(i) {
              return i ? i.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (r) {
                return new (r || a)();
              };
            }
            static {
              this.ɵpipe = l.EJ8({ name: 'formatMediumDatetime', type: a, pure: !0, standalone: !0 });
            }
          }
          return a;
        })();
    },
  },
]);
