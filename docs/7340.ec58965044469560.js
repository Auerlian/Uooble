'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7340],
  {
    7340: (f, o, n) => {
      n.r(o), n.d(o, { UserPreferencesDetailComponent: () => _ });
      var e = n(4438),
        c = n(4937),
        E = n(9543),
        u = n(2564),
        d = n(60),
        t = n(8372),
        p = n(651);
      const a = s => ['/user-preferences', s, 'edit'];
      function F(s, j) {
        if (1 & s) {
          const r = e.RV6();
          e.EFF(0, '\n      '),
            e.j41(1, 'div'),
            e.EFF(2, '\n        '),
            e.j41(3, 'h2', 2)(4, 'span'),
            e.EFF(5, 'User Preferences'),
            e.k0s()(),
            e.EFF(6, '\n\n        '),
            e.nrm(7, 'hr'),
            e.EFF(8, '\n\n        '),
            e.nrm(9, 'jhi-alert-error'),
            e.EFF(10, '\n\n        '),
            e.nrm(11, 'jhi-alert'),
            e.EFF(12, '\n\n        '),
            e.j41(13, 'dl', 3),
            e.EFF(14, '\n          '),
            e.j41(15, 'dt')(16, 'span'),
            e.EFF(17, 'ID'),
            e.k0s()(),
            e.EFF(18, '\n          '),
            e.j41(19, 'dd'),
            e.EFF(20, '\n            '),
            e.j41(21, 'span'),
            e.EFF(22),
            e.k0s(),
            e.EFF(23, '\n          '),
            e.k0s(),
            e.EFF(24, '\n          '),
            e.j41(25, 'dt')(26, 'span'),
            e.EFF(27, 'Preferred Categories'),
            e.k0s()(),
            e.EFF(28, '\n          '),
            e.j41(29, 'dd'),
            e.EFF(30, '\n            '),
            e.j41(31, 'span'),
            e.EFF(32),
            e.k0s(),
            e.EFF(33, '\n          '),
            e.k0s(),
            e.EFF(34, '\n          '),
            e.j41(35, 'dt')(36, 'span'),
            e.EFF(37, 'Event Preference'),
            e.k0s()(),
            e.EFF(38, '\n          '),
            e.j41(39, 'dd'),
            e.EFF(40, '\n            '),
            e.j41(41, 'span'),
            e.EFF(42),
            e.k0s(),
            e.EFF(43, '\n          '),
            e.k0s(),
            e.EFF(44, '\n          '),
            e.j41(45, 'dt')(46, 'span'),
            e.EFF(47, 'Available Days'),
            e.k0s()(),
            e.EFF(48, '\n          '),
            e.j41(49, 'dd'),
            e.EFF(50, '\n            '),
            e.j41(51, 'span'),
            e.EFF(52),
            e.k0s(),
            e.EFF(53, '\n          '),
            e.k0s(),
            e.EFF(54, '\n          '),
            e.j41(55, 'dt')(56, 'span'),
            e.EFF(57, 'Selection Factors'),
            e.k0s()(),
            e.EFF(58, '\n          '),
            e.j41(59, 'dd'),
            e.EFF(60, '\n            '),
            e.j41(61, 'span'),
            e.EFF(62),
            e.k0s(),
            e.EFF(63, '\n          '),
            e.k0s(),
            e.EFF(64, '\n          '),
            e.j41(65, 'dt')(66, 'span'),
            e.EFF(67, 'Created At'),
            e.k0s()(),
            e.EFF(68, '\n          '),
            e.j41(69, 'dd'),
            e.EFF(70, '\n            '),
            e.j41(71, 'span'),
            e.EFF(72),
            e.nI1(73, 'formatMediumDatetime'),
            e.k0s(),
            e.EFF(74, '\n          '),
            e.k0s(),
            e.EFF(75, '\n          '),
            e.j41(76, 'dt')(77, 'span'),
            e.EFF(78, 'Last Updated At'),
            e.k0s()(),
            e.EFF(79, '\n          '),
            e.j41(80, 'dd'),
            e.EFF(81, '\n            '),
            e.j41(82, 'span'),
            e.EFF(83),
            e.nI1(84, 'formatMediumDatetime'),
            e.k0s(),
            e.EFF(85, '\n          '),
            e.k0s(),
            e.EFF(86, '\n        '),
            e.k0s(),
            e.EFF(87, '\n\n        '),
            e.j41(88, 'button', 4),
            e.bIt('click', function () {
              e.eBV(r);
              const l = e.XpG();
              return e.Njj(l.previousState());
            }),
            e.EFF(89, '\n          '),
            e.nrm(90, 'fa-icon', 5),
            e.EFF(91, '\xa0'),
            e.j41(92, 'span'),
            e.EFF(93, 'Back'),
            e.k0s(),
            e.EFF(94, '\n        '),
            e.k0s(),
            e.EFF(95, '\n\n        '),
            e.j41(96, 'button', 6),
            e.EFF(97, '\n          '),
            e.nrm(98, 'fa-icon', 7),
            e.EFF(99, '\xa0'),
            e.j41(100, 'span'),
            e.EFF(101, 'Edit'),
            e.k0s(),
            e.EFF(102, '\n        '),
            e.k0s(),
            e.EFF(103, '\n      '),
            e.k0s(),
            e.EFF(104, '\n    ');
        }
        if (2 & s) {
          const r = j;
          e.R7$(22),
            e.JRh(r.id),
            e.R7$(10),
            e.JRh(r.preferredCategories),
            e.R7$(10),
            e.JRh(r.eventPreference),
            e.R7$(10),
            e.JRh(r.availableDays),
            e.R7$(10),
            e.JRh(r.selectionFactors),
            e.R7$(10),
            e.JRh(e.bMT(73, 8, r.createdAt)),
            e.R7$(11),
            e.JRh(e.bMT(84, 10, r.lastUpdatedAt)),
            e.R7$(13),
            e.Y8G('routerLink', e.eq3(12, a, r.id));
        }
      }
      let _ = (() => {
        class s {
          constructor() {
            this.userPreferences = (0, e.hFB)(null);
          }
          previousState() {
            window.history.back();
          }
          static {
            this.ɵfac = function (i) {
              return new (i || s)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: s,
              selectors: [['jhi-user-preferences-detail']],
              inputs: { userPreferences: [1, 'userPreferences'] },
              standalone: !0,
              features: [e.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'userPreferencesDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
              ],
              template: function (i, l) {
                if (
                  (1 & i &&
                    (e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.DNE(4, F, 105, 14),
                    e.k0s(),
                    e.EFF(5, '\n'),
                    e.k0s(),
                    e.EFF(6, '\n')),
                  2 & i)
                ) {
                  let m;
                  e.R7$(4), e.vxM((m = l.userPreferences()) ? 4 : -1, m);
                }
              },
              dependencies: [E.A, d.aY, t.C, p.U, c.iI, c.Wk, u.kP],
              encapsulation: 2,
            });
          }
        }
        return s;
      })();
    },
    2564: (f, o, n) => {
      n.d(o, { hA: () => u, kP: () => d }), n(1036);
      var E = n(4438);
      let u = (() => {
          class t {
            transform(a) {
              return a ? a.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (F) {
                return new (F || t)();
              };
            }
            static {
              this.ɵpipe = E.EJ8({ name: 'formatMediumDate', type: t, pure: !0, standalone: !0 });
            }
          }
          return t;
        })(),
        d = (() => {
          class t {
            transform(a) {
              return a ? a.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (F) {
                return new (F || t)();
              };
            }
            static {
              this.ɵpipe = E.EJ8({ name: 'formatMediumDatetime', type: t, pure: !0, standalone: !0 });
            }
          }
          return t;
        })();
    },
  },
]);
