'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2966],
  {
    2966: (D, u, a) => {
      a.r(u), a.d(u, { TagDetailComponent: () => k });
      var t = a(4438),
        d = a(4937),
        l = a(9543),
        c = a(2564),
        p = a(60),
        F = a(8372),
        m = a(651);
      const s = e => ['/tag', e, 'edit'],
        o = e => ['/society', e, 'view'];
      function f(e, r) {
        if (
          (1 & e &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'span'),
            t.EFF(2, '\n                '),
            t.j41(3, 'a', 8),
            t.EFF(4),
            t.k0s(),
            t.EFF(5),
            t.k0s(),
            t.EFF(6, '\n            ')),
          2 & e)
        ) {
          const n = r.$implicit,
            i = r.$index,
            E = r.$count;
          t.R7$(3),
            t.Y8G('routerLink', t.eq3(3, o, n.id)),
            t.R7$(),
            t.JRh(null == n ? null : n.id),
            t.R7$(),
            t.SpI('', i === E - 1 ? '' : ', ', '\n              ');
        }
      }
      function j(e, r) {
        if (1 & e) {
          const n = t.RV6();
          t.EFF(0, '\n      '),
            t.j41(1, 'div'),
            t.EFF(2, '\n        '),
            t.j41(3, 'h2', 2)(4, 'span'),
            t.EFF(5, 'Tag'),
            t.k0s()(),
            t.EFF(6, '\n\n        '),
            t.nrm(7, 'hr'),
            t.EFF(8, '\n\n        '),
            t.nrm(9, 'jhi-alert-error'),
            t.EFF(10, '\n\n        '),
            t.nrm(11, 'jhi-alert'),
            t.EFF(12, '\n\n        '),
            t.j41(13, 'dl', 3),
            t.EFF(14, '\n          '),
            t.j41(15, 'dt')(16, 'span'),
            t.EFF(17, 'ID'),
            t.k0s()(),
            t.EFF(18, '\n          '),
            t.j41(19, 'dd'),
            t.EFF(20, '\n            '),
            t.j41(21, 'span'),
            t.EFF(22),
            t.k0s(),
            t.EFF(23, '\n          '),
            t.k0s(),
            t.EFF(24, '\n          '),
            t.j41(25, 'dt')(26, 'span'),
            t.EFF(27, 'Label'),
            t.k0s()(),
            t.EFF(28, '\n          '),
            t.j41(29, 'dd'),
            t.EFF(30, '\n            '),
            t.j41(31, 'span'),
            t.EFF(32),
            t.k0s(),
            t.EFF(33, '\n          '),
            t.k0s(),
            t.EFF(34, '\n          '),
            t.j41(35, 'dt')(36, 'span'),
            t.EFF(37, 'Created At'),
            t.k0s()(),
            t.EFF(38, '\n          '),
            t.j41(39, 'dd'),
            t.EFF(40, '\n            '),
            t.j41(41, 'span'),
            t.EFF(42),
            t.nI1(43, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(44, '\n          '),
            t.k0s(),
            t.EFF(45, '\n          '),
            t.j41(46, 'dt')(47, 'span'),
            t.EFF(48, 'Last Updated At'),
            t.k0s()(),
            t.EFF(49, '\n          '),
            t.j41(50, 'dd'),
            t.EFF(51, '\n            '),
            t.j41(52, 'span'),
            t.EFF(53),
            t.nI1(54, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(55, '\n          '),
            t.k0s(),
            t.EFF(56, '\n          '),
            t.j41(57, 'dt')(58, 'span'),
            t.EFF(59, 'Question'),
            t.k0s()(),
            t.EFF(60, '\n          '),
            t.j41(61, 'dd'),
            t.EFF(62, '\n            '),
            t.j41(63, 'span'),
            t.EFF(64),
            t.k0s(),
            t.EFF(65, '\n          '),
            t.k0s(),
            t.EFF(66, '\n          '),
            t.j41(67, 'dt')(68, 'span'),
            t.EFF(69, 'Societies'),
            t.k0s()(),
            t.EFF(70, '\n          '),
            t.j41(71, 'dd'),
            t.EFF(72, '\n            '),
            t.Z7z(73, f, 7, 5, null, null, t.Vm6),
            t.k0s(),
            t.EFF(75, '\n        '),
            t.k0s(),
            t.EFF(76, '\n\n        '),
            t.j41(77, 'button', 4),
            t.bIt('click', function () {
              t.eBV(n);
              const E = t.XpG();
              return t.Njj(E.previousState());
            }),
            t.EFF(78, '\n          '),
            t.nrm(79, 'fa-icon', 5),
            t.EFF(80, '\xa0'),
            t.j41(81, 'span'),
            t.EFF(82, 'Back'),
            t.k0s(),
            t.EFF(83, '\n        '),
            t.k0s(),
            t.EFF(84, '\n\n        '),
            t.j41(85, 'button', 6),
            t.EFF(86, '\n          '),
            t.nrm(87, 'fa-icon', 7),
            t.EFF(88, '\xa0'),
            t.j41(89, 'span'),
            t.EFF(90, 'Edit'),
            t.k0s(),
            t.EFF(91, '\n        '),
            t.k0s(),
            t.EFF(92, '\n      '),
            t.k0s(),
            t.EFF(93, '\n    ');
        }
        if (2 & e) {
          const n = r;
          t.R7$(22),
            t.JRh(n.id),
            t.R7$(10),
            t.JRh(n.label),
            t.R7$(10),
            t.JRh(t.bMT(43, 6, n.createdAt)),
            t.R7$(11),
            t.JRh(t.bMT(54, 8, n.lastUpdatedAt)),
            t.R7$(11),
            t.JRh(n.question),
            t.R7$(9),
            t.Dyx(n.societies),
            t.R7$(12),
            t.Y8G('routerLink', t.eq3(10, s, n.id));
        }
      }
      let k = (() => {
        class e {
          constructor() {
            this.tag = (0, t.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (i) {
              return new (i || e)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: e,
              selectors: [['jhi-tag-detail']],
              inputs: { tag: [1, 'tag'] },
              standalone: !0,
              features: [t.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'tagDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                [3, 'routerLink'],
              ],
              template: function (i, E) {
                if (
                  (1 & i &&
                    (t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.DNE(4, j, 94, 12),
                    t.k0s(),
                    t.EFF(5, '\n'),
                    t.k0s(),
                    t.EFF(6, '\n')),
                  2 & i)
                ) {
                  let _;
                  t.R7$(4), t.vxM((_ = E.tag()) ? 4 : -1, _);
                }
              },
              dependencies: [l.A, p.aY, F.C, m.U, d.iI, d.Wk, c.kP],
              encapsulation: 2,
            });
          }
        }
        return e;
      })();
    },
    2564: (D, u, a) => {
      a.d(u, { hA: () => c, kP: () => p }), a(1036);
      var l = a(4438);
      let c = (() => {
          class F {
            transform(s) {
              return s ? s.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (o) {
                return new (o || F)();
              };
            }
            static {
              this.ɵpipe = l.EJ8({ name: 'formatMediumDate', type: F, pure: !0, standalone: !0 });
            }
          }
          return F;
        })(),
        p = (() => {
          class F {
            transform(s) {
              return s ? s.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (o) {
                return new (o || F)();
              };
            }
            static {
              this.ɵpipe = l.EJ8({ name: 'formatMediumDatetime', type: F, pure: !0, standalone: !0 });
            }
          }
          return F;
        })();
    },
  },
]);
