'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6678],
  {
    6678: (p, l, t) => {
      t.r(l), t.d(l, { AnalyticsDetailComponent: () => u });
      var n = t(4438),
        F = t(4937),
        c = t(9543),
        r = t(60),
        E = t(8372),
        _ = t(651);
      function d(a, m) {
        if (1 & a) {
          const s = n.RV6();
          n.EFF(0, '\n      '),
            n.j41(1, 'div'),
            n.EFF(2, '\n        '),
            n.j41(3, 'h2', 2)(4, 'span'),
            n.EFF(5, 'Analytics'),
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
            n.EFF(24, '\n        '),
            n.k0s(),
            n.EFF(25, '\n\n        '),
            n.j41(26, 'button', 4),
            n.bIt('click', function () {
              n.eBV(s);
              const i = n.XpG();
              return n.Njj(i.previousState());
            }),
            n.EFF(27, '\n          '),
            n.nrm(28, 'fa-icon', 5),
            n.EFF(29, '\xa0'),
            n.j41(30, 'span'),
            n.EFF(31, 'Back'),
            n.k0s(),
            n.EFF(32, '\n        '),
            n.k0s(),
            n.EFF(33, '\n      '),
            n.k0s(),
            n.EFF(34, '\n    ');
        }
        2 & a && (n.R7$(22), n.JRh(m.id));
      }
      let u = (() => {
        class a {
          constructor() {
            this.analytics = (0, n.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (e) {
              return new (e || a)();
            };
          }
          static {
            this.ɵcmp = n.VBU({
              type: a,
              selectors: [['jhi-analytics-detail']],
              inputs: { analytics: [1, 'analytics'] },
              standalone: !0,
              features: [n.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'analyticsDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
              ],
              template: function (e, i) {
                if (
                  (1 & e &&
                    (n.j41(0, 'div', 0),
                    n.EFF(1, '\n  '),
                    n.j41(2, 'div', 1),
                    n.EFF(3, '\n    '),
                    n.DNE(4, d, 35, 1),
                    n.k0s(),
                    n.EFF(5, '\n'),
                    n.k0s(),
                    n.EFF(6, '\n')),
                  2 & e)
                ) {
                  let o;
                  n.R7$(4), n.vxM((o = i.analytics()) ? 4 : -1, o);
                }
              },
              dependencies: [c.A, r.aY, E.C, _.U, F.iI],
              encapsulation: 2,
            });
          }
        }
        return a;
      })();
    },
  },
]);
