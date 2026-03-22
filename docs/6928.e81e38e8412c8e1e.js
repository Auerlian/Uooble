'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6928],
  {
    6928: (g, o, a) => {
      a.r(o), a.d(o, { PageDetailComponent: () => m });
      var n = a(4438),
        i = a(4937),
        c = a(9543),
        r = a(60),
        _ = a(8372),
        p = a(651);
      const d = t => ['/page', t, 'edit'],
        u = t => ['/society', t, 'view'];
      function j(t, E) {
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
          let e;
          const F = n.XpG(),
            s = n.XpG();
          n.R7$(3),
            n.Y8G('routerLink', n.eq3(2, u, null == (e = s.page().society) ? null : e.id)),
            n.R7$(),
            n.JRh(null == F.society ? null : F.society.id);
        }
      }
      function k(t, E) {
        if (1 & t) {
          const e = n.RV6();
          n.EFF(0, '\n      '),
            n.j41(1, 'div'),
            n.EFF(2, '\n        '),
            n.j41(3, 'h2', 2)(4, 'span'),
            n.EFF(5, 'Page'),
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
            n.EFF(27, 'Page URL'),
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
            n.EFF(37, 'Title'),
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
            n.EFF(47, 'Society'),
            n.k0s()(),
            n.EFF(48, '\n          '),
            n.j41(49, 'dd'),
            n.EFF(50, '\n            '),
            n.DNE(51, j, 7, 4),
            n.k0s(),
            n.EFF(52, '\n        '),
            n.k0s(),
            n.EFF(53, '\n\n        '),
            n.j41(54, 'button', 4),
            n.bIt('click', function () {
              n.eBV(e);
              const s = n.XpG();
              return n.Njj(s.previousState());
            }),
            n.EFF(55, '\n          '),
            n.nrm(56, 'fa-icon', 5),
            n.EFF(57, '\xa0'),
            n.j41(58, 'span'),
            n.EFF(59, 'Back'),
            n.k0s(),
            n.EFF(60, '\n        '),
            n.k0s(),
            n.EFF(61, '\n\n        '),
            n.j41(62, 'button', 6),
            n.EFF(63, '\n          '),
            n.nrm(64, 'fa-icon', 7),
            n.EFF(65, '\xa0'),
            n.j41(66, 'span'),
            n.EFF(67, 'Edit'),
            n.k0s(),
            n.EFF(68, '\n        '),
            n.k0s(),
            n.EFF(69, '\n      '),
            n.k0s(),
            n.EFF(70, '\n    ');
        }
        if (2 & t) {
          const e = E,
            F = n.XpG();
          n.R7$(22),
            n.JRh(e.id),
            n.R7$(10),
            n.JRh(e.pageURL),
            n.R7$(10),
            n.JRh(e.title),
            n.R7$(9),
            n.vxM(F.page().society ? 51 : -1),
            n.R7$(11),
            n.Y8G('routerLink', n.eq3(5, d, e.id));
        }
      }
      let m = (() => {
        class t {
          constructor() {
            this.page = (0, n.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (F) {
              return new (F || t)();
            };
          }
          static {
            this.ɵcmp = n.VBU({
              type: t,
              selectors: [['jhi-page-detail']],
              inputs: { page: [1, 'page'] },
              standalone: !0,
              features: [n.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'pageDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                [3, 'routerLink'],
              ],
              template: function (F, s) {
                if (
                  (1 & F &&
                    (n.j41(0, 'div', 0),
                    n.EFF(1, '\n  '),
                    n.j41(2, 'div', 1),
                    n.EFF(3, '\n    '),
                    n.DNE(4, k, 71, 7),
                    n.k0s(),
                    n.EFF(5, '\n'),
                    n.k0s(),
                    n.EFF(6, '\n')),
                  2 & F)
                ) {
                  let l;
                  n.R7$(4), n.vxM((l = s.page()) ? 4 : -1, l);
                }
              },
              dependencies: [c.A, r.aY, _.C, p.U, i.iI, i.Wk],
              encapsulation: 2,
            });
          }
        }
        return t;
      })();
    },
  },
]);
