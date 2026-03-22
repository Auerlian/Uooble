'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7188],
  {
    7188: (j, F, o) => {
      o.r(F), o.d(F, { SocialMediaProfileDetailComponent: () => P });
      var n = o(4438),
        l = o(4937),
        c = o(9543),
        r = o(60),
        d = o(8372),
        _ = o(651);
      const p = () => ({
          null: '',
          DISCORD: 'DISCORD',
          INSTAGRAM: 'INSTAGRAM',
          FACEBOOK: 'FACEBOOK',
          TWITTER: 'TWITTER',
          WHATSAPP: 'WHATSAPP',
          YOUTUBE: 'YOUTUBE',
          OTHER: 'OTHER',
        }),
        u = t => ['/social-media-profile', t, 'edit'],
        f = t => ['/society', t, 'view'];
      function m(t, s) {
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
          let i;
          const e = n.XpG(),
            a = n.XpG();
          n.R7$(3),
            n.Y8G('routerLink', n.eq3(2, f, null == (i = a.socialMediaProfile().society) ? null : i.id)),
            n.R7$(),
            n.JRh(null == e.society ? null : e.society.id);
        }
      }
      function M(t, s) {
        if (1 & t) {
          const i = n.RV6();
          n.EFF(0, '\n      '),
            n.j41(1, 'div'),
            n.EFF(2, '\n        '),
            n.j41(3, 'h2', 2)(4, 'span'),
            n.EFF(5, 'Social Media Profile'),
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
            n.EFF(27, 'Type'),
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
            n.EFF(37, 'Url'),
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
            n.DNE(51, m, 7, 4),
            n.k0s(),
            n.EFF(52, '\n        '),
            n.k0s(),
            n.EFF(53, '\n\n        '),
            n.j41(54, 'button', 4),
            n.bIt('click', function () {
              n.eBV(i);
              const a = n.XpG();
              return n.Njj(a.previousState());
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
          let i;
          const e = s,
            a = n.XpG();
          n.R7$(22),
            n.JRh(e.id),
            n.R7$(10),
            n.JRh(n.lJ4(5, p)[null !== (i = e.type) && void 0 !== i ? i : 'null']),
            n.R7$(10),
            n.JRh(e.url),
            n.R7$(9),
            n.vxM(a.socialMediaProfile().society ? 51 : -1),
            n.R7$(11),
            n.Y8G('routerLink', n.eq3(6, u, e.id));
        }
      }
      let P = (() => {
        class t {
          constructor() {
            this.socialMediaProfile = (0, n.hFB)(null);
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
              selectors: [['jhi-social-media-profile-detail']],
              inputs: { socialMediaProfile: [1, 'socialMediaProfile'] },
              standalone: !0,
              features: [n.aNF],
              decls: 7,
              vars: 1,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['data-cy', 'socialMediaProfileDetailsHeading'],
                [1, 'row-md', 'jh-entity-details'],
                ['type', 'submit', 'data-cy', 'entityDetailsBackButton', 1, 'btn', 'btn-info', 3, 'click'],
                ['icon', 'arrow-left'],
                ['type', 'button', 1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                [3, 'routerLink'],
              ],
              template: function (e, a) {
                if (
                  (1 & e &&
                    (n.j41(0, 'div', 0),
                    n.EFF(1, '\n  '),
                    n.j41(2, 'div', 1),
                    n.EFF(3, '\n    '),
                    n.DNE(4, M, 71, 8),
                    n.k0s(),
                    n.EFF(5, '\n'),
                    n.k0s(),
                    n.EFF(6, '\n')),
                  2 & e)
                ) {
                  let E;
                  n.R7$(4), n.vxM((E = a.socialMediaProfile()) ? 4 : -1, E);
                }
              },
              dependencies: [c.A, r.aY, d.C, _.U, l.iI, l.Wk],
              encapsulation: 2,
            });
          }
        }
        return t;
      })();
    },
  },
]);
