(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [1783],
  {
    9586: (f1, X, b) => {
      'use strict';
      b.d(X, { b: () => Z });
      var y = b(4438),
        Y = b(1626),
        q = b(8768),
        E = b(9601),
        N = b(6404);
      let Z = (() => {
        class $ {
          constructor() {
            (this.http = (0, y.WQX)(Y.Qq)),
              (this.applicationConfigService = (0, y.WQX)(E.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/pages'));
          }
          create(A) {
            return this.http.post(this.resourceUrl, A, { observe: 'response' });
          }
          update(A) {
            return this.http.put(`${this.resourceUrl}/${this.getPageIdentifier(A)}`, A, { observe: 'response' });
          }
          partialUpdate(A) {
            return this.http.patch(`${this.resourceUrl}/${this.getPageIdentifier(A)}`, A, { observe: 'response' });
          }
          find(A) {
            return this.http.get(`${this.resourceUrl}/${A}`, { observe: 'response' });
          }
          query(A) {
            const n1 = (0, N.$)(A);
            return this.http.get(this.resourceUrl, { params: n1, observe: 'response' });
          }
          delete(A) {
            return this.http.delete(`${this.resourceUrl}/${A}`, { observe: 'response' });
          }
          getPageIdentifier(A) {
            return A.id;
          }
          comparePage(A, n1) {
            return A && n1 ? this.getPageIdentifier(A) === this.getPageIdentifier(n1) : A === n1;
          }
          addPageToCollectionIfMissing(A, ...n1) {
            const w = n1.filter(q.W);
            if (w.length > 0) {
              const O = A.map(Q => this.getPageIdentifier(Q));
              return [
                ...w.filter(Q => {
                  const s1 = this.getPageIdentifier(Q);
                  return !O.includes(s1) && (O.push(s1), !0);
                }),
                ...A,
              ];
            }
            return A;
          }
          getBySociety(A) {
            return this.http.get(`${this.resourceUrl}/by-society/${A}`, { observe: 'response' });
          }
          static {
            this.ɵfac = function (n1) {
              return new (n1 || $)();
            };
          }
          static {
            this.ɵprov = y.jDH({ token: $, factory: $.ɵfac, providedIn: 'root' });
          }
        }
        return $;
      })();
    },
    1783: (f1, X, b) => {
      'use strict';
      b.r(X), b.d(X, { SocietyDetailComponent: () => fM });
      var y = b(177),
        Y = b(7673),
        q = b(7468),
        E = b(6354),
        N = b(4668),
        Z = b(5558),
        $ = b(8141),
        r = b(4438),
        A = b(882),
        n1 = b(4573);
      const w = ['*'];
      let O = (() => {
        class n {
          constructor(e, c) {
            (this.analyticsService = e), (this.accountService = c);
          }
          ngOnInit() {
            this.startTime = new Date();
          }
          ngOnDestroy() {
            const e = new Date(),
              c = {
                startTime: this.startTime.toISOString(),
                endTime: e.toISOString(),
                browser: this.getBrowserInfo(),
                deviceType: this.getDeviceType(),
                pageId: this.pageId,
              };
            console.log('session', c), void 0 !== this.pageId && this.analyticsService.recordSession(c).subscribe();
          }
          getBrowserInfo() {
            const e = navigator.userAgent;
            return e.includes('Firefox')
              ? 'Firefox'
              : e.includes('Edg')
                ? 'Edge'
                : e.includes('Chrome') && !e.includes('Edg')
                  ? 'Chrome'
                  : e.includes('Safari') && !e.includes('Chrome')
                    ? 'Safari'
                    : 'Unknown';
          }
          getDeviceType() {
            const e = navigator.userAgent;
            return /Mobi|Android/i.test(e)
              ? 'MOBILE'
              : /Tablet|iPad/i.test(e)
                ? 'TABLET'
                : /Windows|Macintosh/i.test(e)
                  ? 'DESKTOP'
                  : 'OTHER';
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)(r.rXU(A.c), r.rXU(n1.D));
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-analytics-tracker-wrapper']],
              inputs: { pageId: 'pageId' },
              standalone: !0,
              features: [r.aNF],
              ngContentSelectors: w,
              decls: 5,
              vars: 0,
              consts: [[1, 'analytics-wrapper']],
              template: function (c, o) {
                1 & c && (r.NAR(), r.j41(0, 'div', 0), r.EFF(1, '\n  '), r.SdG(2), r.EFF(3, '\n'), r.k0s(), r.EFF(4, '\n'));
              },
              dependencies: [y.MD],
              encapsulation: 2,
            });
          }
        }
        return n;
      })();
      var D = b(60),
        Q = b(4937);
      const s1 = n => ({ favorite: n }),
        J = n => ['/society-admin', n],
        P1 = () => ({ exact: !0 });
      function n2(n, t) {
        if ((1 & n && r.nrm(0, 'img', 23), 2 & n)) {
          const e = r.XpG();
          r.Y8G('src', 'data:' + e.society.logoContentType + ';base64,' + e.society.logo, r.B4B);
        }
      }
      function z2(n, t) {
        1 & n && (r.j41(0, 'li', 24), r.EFF(1, '\u{1f44a}'), r.k0s());
      }
      function c2(n, t) {
        1 & n && (r.j41(0, 'li', 24), r.EFF(1, '\u{1f1fa}\u{1f1f8}'), r.k0s());
      }
      function u3(n, t) {
        1 & n && (r.j41(0, 'li', 24), r.EFF(1, '\u{1f525}'), r.k0s());
      }
      function o2(n, t) {
        if ((1 & n && (r.j41(0, 'li', 25), r.EFF(1), r.k0s()), 2 & n)) {
          const e = t.$implicit;
          r.R7$(), r.SpI('\n          ', e.label, '\n        ');
        }
      }
      function s0(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'button', 9),
            r.bIt('click', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.joinToggle.emit());
            }),
            r.EFF(1, '\n      '),
            r.j41(2, 'span', 26),
            r.EFF(3, '\n        '),
            r.qSk(),
            r.j41(4, 'svg', 27),
            r.EFF(5, '\n          '),
            r.nrm(6, 'path', 28),
            r.EFF(7, '\n        '),
            r.k0s(),
            r.EFF(8, '\n      '),
            r.k0s(),
            r.EFF(9, '\n      Join\xa0Society\n    '),
            r.k0s();
        }
      }
      function l0(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'button', 9),
            r.bIt('click', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.openMembership.emit());
            }),
            r.EFF(1, '\n      '),
            r.j41(2, 'span', 29),
            r.EFF(3, '\n        '),
            r.qSk(),
            r.j41(4, 'svg', 30),
            r.EFF(5, '\n          '),
            r.nrm(6, 'path', 31),
            r.EFF(7, '\n        '),
            r.k0s(),
            r.EFF(8, '\n      '),
            r.k0s(),
            r.EFF(9, '\n      View\xa0my\xa0membership\n    '),
            r.k0s();
        }
      }
      function d0(n, t) {
        if (
          (1 & n &&
            (r.j41(0, 'button', 32),
            r.EFF(1, '\n      '),
            r.j41(2, 'span', 33),
            r.EFF(3, '\n        '),
            r.qSk(),
            r.j41(4, 'svg', 34),
            r.EFF(5, '\n          '),
            r.nrm(6, 'path', 35),
            r.EFF(7, '\n        '),
            r.k0s(),
            r.EFF(8, '\n      '),
            r.k0s(),
            r.EFF(9, '\n      Admin\xa0Page\n    '),
            r.k0s()),
          2 & n)
        ) {
          const e = r.XpG();
          r.Y8G('routerLink', r.eq3(2, J, e.society.id))('routerLinkActiveOptions', r.lJ4(4, P1));
        }
      }
      function f0(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'button', 36),
            r.bIt('click', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.joinToggle.emit());
            }),
            r.EFF(1, '\n    '),
            r.j41(2, 'span', 26),
            r.EFF(3, '\n      '),
            r.qSk(),
            r.j41(4, 'svg', 37),
            r.EFF(5, '\n        '),
            r.nrm(6, 'path', 28),
            r.EFF(7, '\n      '),
            r.k0s(),
            r.EFF(8, '\n    '),
            r.k0s(),
            r.EFF(9, '\n    Join Society\n  '),
            r.k0s();
        }
      }
      function u0(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'button', 36),
            r.bIt('click', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.openMembership.emit());
            }),
            r.EFF(1, '\n    '),
            r.j41(2, 'span', 29),
            r.EFF(3, '\n      '),
            r.qSk(),
            r.j41(4, 'svg', 38),
            r.EFF(5, '\n        '),
            r.nrm(6, 'path', 31),
            r.EFF(7, '\n      '),
            r.k0s(),
            r.EFF(8, '\n    '),
            r.k0s(),
            r.EFF(9, '\n    My\xa0Membership\n  '),
            r.k0s();
        }
      }
      function g0(n, t) {
        if (
          (1 & n &&
            (r.j41(0, 'button', 39),
            r.EFF(1, '\n    '),
            r.j41(2, 'span', 33),
            r.EFF(3, '\n      '),
            r.qSk(),
            r.j41(4, 'svg', 40),
            r.EFF(5, '\n        '),
            r.nrm(6, 'path', 41),
            r.EFF(7, '\n      '),
            r.k0s(),
            r.EFF(8, '\n    '),
            r.k0s(),
            r.EFF(9, '\n  '),
            r.k0s()),
          2 & n)
        ) {
          const e = r.XpG();
          r.Y8G('routerLink', r.eq3(2, J, e.society.id))('routerLinkActiveOptions', r.lJ4(4, P1));
        }
      }
      let h0 = (() => {
          class n {
            constructor() {
              (this.isMember = !1),
                (this.membershipId = null),
                (this.isFavorite = !1),
                (this.isAdmin = !1),
                (this.sticky = !1),
                (this.showContactPopup = !1),
                (this.joinToggle = new r.bkB()),
                (this.favoriteToggle = new r.bkB()),
                (this.openMembership = new r.bkB()),
                (this.contactToggle = new r.bkB());
            }
            get noTags() {
              return 0 === (this.society.tags?.length ?? 0);
            }
            static {
              this.ɵfac = function (c) {
                return new (c || n)();
              };
            }
            static {
              this.ɵcmp = r.VBU({
                type: n,
                selectors: [['jhi-society-header']],
                inputs: {
                  society: 'society',
                  isMember: 'isMember',
                  membershipId: 'membershipId',
                  isFavorite: 'isFavorite',
                  isAdmin: 'isAdmin',
                  sticky: 'sticky',
                  showContactPopup: 'showContactPopup',
                },
                outputs: {
                  joinToggle: 'joinToggle',
                  favoriteToggle: 'favoriteToggle',
                  openMembership: 'openMembership',
                  contactToggle: 'contactToggle',
                },
                standalone: !0,
                features: [r.aNF],
                decls: 93,
                vars: 23,
                consts: [
                  [1, 'desktop-header'],
                  [1, 'flex', 'header-elements'],
                  ['class', 'society-logo', 'alt', 'Society logo', 3, 'src', 4, 'ngIf'],
                  [1, 'header-text'],
                  [1, 'tag-holder'],
                  ['class', 'tag fake-tag', 'aria-hidden', 'true', 4, 'ngIf'],
                  ['class', 'tag', 4, 'ngFor', 'ngForOf'],
                  [1, 'header-controls'],
                  ['class', 'btn-light', 'type', 'button', 3, 'click', 4, 'ngIf'],
                  ['type', 'button', 1, 'btn-light', 3, 'click'],
                  ['aria-hidden', 'true', 1, 'icon', 'star'],
                  ['width', '24', 'height', '24', 'viewBox', '0 0 24 24', 1, 'star', 3, 'ngClass'],
                  [
                    'd',
                    'M11.5245 3.46353C11.6741 3.00287 12.3259 3.00287 12.4755 3.46353L14.1329 8.56434C14.1998 8.77035 14.3918 8.90983 14.6084 8.90983H19.9717C20.4561 8.90983 20.6575 9.52964 20.2656 9.81434L15.9266 12.9668C15.7514 13.0941 15.678 13.3198 15.745 13.5258L17.4023 18.6266C17.552 19.0873 17.0248 19.4704 16.6329 19.1857L12.2939 16.0332C12.1186 15.9059 11.8814 15.9059 11.7061 16.0332L7.3671 19.1857C6.97524 19.4704 6.448 19.0873 6.59768 18.6266L8.25503 13.5258C8.32197 13.3198 8.24864 13.0941 8.07339 12.9668L3.73438 9.81434C3.34253 9.52964 3.54392 8.90983 4.02828 8.90983H9.39159C9.6082 8.90983 9.80018 8.77035 9.86712 8.56434L11.5245 3.46353Z',
                  ],
                  [
                    'class',
                    'btn-light',
                    'type',
                    'button',
                    'routerLinkActive',
                    'active',
                    3,
                    'routerLink',
                    'routerLinkActiveOptions',
                    4,
                    'ngIf',
                  ],
                  [1, 'mobile-header-controls'],
                  ['class', 'nav-button addBorder', 'type', 'button', 3, 'click', 4, 'ngIf'],
                  ['type', 'button', 1, 'nav-button', 3, 'click'],
                  ['width', '36', 'height', '36', 'viewBox', '0 0 24 24', 1, 'star-mobile', 3, 'ngClass'],
                  [
                    'class',
                    'nav-button',
                    'type',
                    'button',
                    'routerLinkActive',
                    'active',
                    3,
                    'routerLink',
                    'routerLinkActiveOptions',
                    4,
                    'ngIf',
                  ],
                  [1, 'nav-button', 'social', 3, 'click'],
                  ['aria-hidden', 'true', 1, 'icon', 'social'],
                  ['width', '36', 'height', '36', 'viewBox', '0 0 78.667 78.667'],
                  [
                    'd',
                    'M9.49,73.833c-1.493,0-2.943-0.24-4.309-0.713l-3.113-1.077l2.392-2.265c3.165-2.997,3.964-6.455,4.016-9.046\n                          C3.004,54.666,0,47.097,0,39.334c0-19.023,17.645-34.5,39.333-34.5s39.334,15.477,39.334,34.5\n                          c0,19.022-17.646,34.498-39.334,34.498c-6.458,0-12.827-1.399-18.505-4.057C18.689,71.289,14.366,73.833,9.49,73.833z\n                          M20.361,65.078l1.148,0.581c5.397,2.729,11.561,4.173,17.824,4.173c19.483,0,35.334-13.682,35.334-30.498\n                          c0-16.818-15.851-30.5-35.334-30.5S4,22.516,4,39.334c0,6.99,2.814,13.823,7.925,19.238l0.52,0.552l0.024,0.757\n                          c0.087,2.72-0.401,6.407-2.818,9.951c4.63-0.074,8.89-3.298,9.705-3.95L20.361,65.078z',
                  ],
                  ['alt', 'Society logo', 1, 'society-logo', 3, 'src'],
                  ['aria-hidden', 'true', 1, 'tag', 'fake-tag'],
                  [1, 'tag'],
                  ['aria-hidden', 'true', 1, 'icon', 'add'],
                  ['width', '24', 'height', '24', 'viewBox', '0 0 30 30'],
                  [
                    'd',
                    'M15,3C8.373,3,3,8.373,3,15c0,6.627,5.373,12,12,12s12-5.373,12-12C27,8.373,21.627,3,15,3z M21,16h-5v5 c0,0.553-0.448,1-1,1s-1-0.447-1-1v-5H9c-0.552,0-1-0.447-1-1s0.448-1,1-1h5V9c0-0.553,0.448-1,1-1s1,0.447,1,1v5h5 c0.552,0,1,0.447,1,1S21.552,16,21,16z',
                  ],
                  ['aria-hidden', 'true', 1, 'icon', 'tick'],
                  ['width', '24', 'height', '24', 'viewBox', '0 0 24 24'],
                  [
                    'd',
                    'M12,2C6.486,2,2,6.486,2,12s4.486,10,10,10s10-4.486,10-10S17.514,2,12,2z M11,16.768l-4.376-4.376l1.768-1.768L11,13.232 l4.615-4.615l1.768,1.768L11,16.768z',
                  ],
                  ['type', 'button', 'routerLinkActive', 'active', 1, 'btn-light', 3, 'routerLink', 'routerLinkActiveOptions'],
                  ['aria-hidden', 'true', 1, 'icon', 'admin'],
                  ['width', '24', 'height', '24', 'viewBox', '0 0 479.79 479.79'],
                  [
                    'd',
                    'M478.409,116.617c-0.368-4.271-3.181-7.94-7.2-9.403c-4.029-1.472-8.539-0.47-11.57,2.556l-62.015,62.011l-68.749-21.768\n                            l-21.768-68.748l62.016-62.016c3.035-3.032,4.025-7.543,2.563-11.565c-1.477-4.03-5.137-6.837-9.417-7.207\n                            c-37.663-3.245-74.566,10.202-101.247,36.887c-36.542,36.545-46.219,89.911-29.083,135.399c-1.873,1.578-3.721,3.25-5.544,5.053\n                            L19.386,373.152c-0.073,0.071-0.145,0.149-0.224,0.219c-24.345,24.346-24.345,63.959,0,88.309\n                            c24.349,24.344,63.672,24.048,88.013-0.298c0.105-0.098,0.201-0.196,0.297-0.305l193.632-208.621\n                            c1.765-1.773,3.404-3.628,4.949-5.532c45.5,17.167,98.9,7.513,135.474-29.056C468.202,191.181,481.658,154.275,478.409,116.617z\n                            M75.98,435.38c-8.971,8.969-23.5,8.963-32.47,0c-8.967-8.961-8.967-23.502,0-32.466c8.97-8.963,23.499-8.963,32.47,0\n                            C84.947,411.878,84.947,426.419,75.98,435.38z',
                  ],
                  ['type', 'button', 1, 'nav-button', 'addBorder', 3, 'click'],
                  ['width', '36', 'height', '36', 'viewBox', '0 0 30 30'],
                  ['width', '36', 'height', '36', 'viewBox', '0 0 24 24'],
                  ['type', 'button', 'routerLinkActive', 'active', 1, 'nav-button', 3, 'routerLink', 'routerLinkActiveOptions'],
                  ['width', '36', 'height', '36', 'viewBox', '0 0 479.79 479.79'],
                  [
                    'd',
                    'M478.409,116.617c-0.368-4.271-3.181-7.94-7.2-9.403c-4.029-1.472-8.539-0.47-11.57,2.556l-62.015,62.011l-68.749-21.768\n                          l-21.768-68.748l62.016-62.016c3.035-3.032,4.025-7.543,2.563-11.565c-1.477-4.03-5.137-6.837-9.417-7.207\n                          c-37.663-3.245-74.566,10.202-101.247,36.887c-36.542,36.545-46.219,89.911-29.083,135.399c-1.873,1.578-3.721,3.25-5.544,5.053\n                          L19.386,373.152c-0.073,0.071-0.145,0.149-0.224,0.219c-24.345,24.346-24.345,63.959,0,88.309\n                          c24.349,24.344,63.672,24.048,88.013-0.298c0.105-0.098,0.201-0.196,0.297-0.305l193.632-208.621\n                          c1.765-1.773,3.404-3.628,4.949-5.532c45.5,17.167,98.9,7.513,135.474-29.056C468.202,191.181,481.658,154.275,478.409,116.617z\n                          M75.98,435.38c-8.971,8.969-23.5,8.963-32.47,0c-8.967-8.961-8.967-23.502,0-32.466c8.97-8.963,23.499-8.963,32.47,0\n                          C84.947,411.878,84.947,426.419,75.98,435.38z',
                  ],
                ],
                template: function (c, o) {
                  1 & c &&
                    (r.EFF(0, '\n'),
                    r.j41(1, 'header', 0),
                    r.EFF(2, '\n  '),
                    r.j41(3, 'div', 1),
                    r.EFF(4, '\n    '),
                    r.EFF(5, '\n    '),
                    r.DNE(6, n2, 1, 1, 'img', 2),
                    r.EFF(7, '\n\n    '),
                    r.EFF(8, '\n    '),
                    r.j41(9, 'div', 3),
                    r.EFF(10, '\n      '),
                    r.j41(11, 'h1'),
                    r.EFF(12),
                    r.k0s(),
                    r.EFF(13, '\n\n      '),
                    r.j41(14, 'ul', 4),
                    r.EFF(15, '\n        '),
                    r.EFF(16, '\n        '),
                    r.DNE(17, z2, 2, 0, 'li', 5),
                    r.EFF(18, '\n        '),
                    r.DNE(19, c2, 2, 0, 'li', 5),
                    r.EFF(20, '\n        '),
                    r.DNE(21, u3, 2, 0, 'li', 5),
                    r.EFF(22, '\n\n        '),
                    r.EFF(23, '\n        '),
                    r.DNE(24, o2, 2, 1, 'li', 6),
                    r.EFF(25, '\n      '),
                    r.k0s(),
                    r.EFF(26, '\n    '),
                    r.k0s(),
                    r.EFF(27, '\n  '),
                    r.k0s(),
                    r.EFF(28, '\n\n  '),
                    r.EFF(29, '\n  '),
                    r.j41(30, 'div', 7),
                    r.EFF(31, '\n    '),
                    r.EFF(32, '\n    '),
                    r.DNE(33, s0, 10, 0, 'button', 8),
                    r.EFF(34, '\n\n    '),
                    r.EFF(35, '\n    '),
                    r.DNE(36, l0, 10, 0, 'button', 8),
                    r.EFF(37, '\n\n    '),
                    r.EFF(38, '\n    '),
                    r.j41(39, 'button', 9),
                    r.bIt('click', function () {
                      return o.favoriteToggle.emit();
                    }),
                    r.EFF(40, '\n      '),
                    r.j41(41, 'span', 10),
                    r.EFF(42, '\n        '),
                    r.EFF(43, '\n        '),
                    r.qSk(),
                    r.j41(44, 'svg', 11),
                    r.EFF(45, '\n          '),
                    r.nrm(46, 'path', 12),
                    r.EFF(47, '\n        '),
                    r.k0s(),
                    r.EFF(48, '\n      '),
                    r.k0s(),
                    r.EFF(49),
                    r.k0s(),
                    r.EFF(50, '\n\n    '),
                    r.EFF(51, '\n    '),
                    r.DNE(52, d0, 10, 5, 'button', 13),
                    r.EFF(53, '\n  '),
                    r.k0s(),
                    r.EFF(54, '\n'),
                    r.k0s(),
                    r.EFF(55, '\n\n'),
                    r.EFF(56, '\n'),
                    r.joV(),
                    r.j41(57, 'div', 14),
                    r.EFF(58, '\n  '),
                    r.EFF(59, '\n  '),
                    r.DNE(60, f0, 10, 0, 'button', 15),
                    r.EFF(61, '\n\n  '),
                    r.EFF(62, '\n  '),
                    r.DNE(63, u0, 10, 0, 'button', 15),
                    r.EFF(64, '\n\n  '),
                    r.EFF(65, '\n  '),
                    r.j41(66, 'button', 16),
                    r.bIt('click', function () {
                      return o.favoriteToggle.emit();
                    }),
                    r.EFF(67, '\n    '),
                    r.j41(68, 'span', 10),
                    r.EFF(69, '\n      '),
                    r.qSk(),
                    r.j41(70, 'svg', 17),
                    r.EFF(71, '\n        '),
                    r.nrm(72, 'path', 12),
                    r.EFF(73, '\n      '),
                    r.k0s(),
                    r.EFF(74, '\n    '),
                    r.k0s(),
                    r.EFF(75, '\n  '),
                    r.k0s(),
                    r.EFF(76, '\n\n  '),
                    r.EFF(77, '\n  '),
                    r.DNE(78, g0, 10, 5, 'button', 18),
                    r.EFF(79, '\n\n  '),
                    r.EFF(80, '\n  '),
                    r.joV(),
                    r.j41(81, 'button', 19),
                    r.bIt('click', function () {
                      return o.contactToggle.emit();
                    }),
                    r.EFF(82, '\n    '),
                    r.j41(83, 'span', 20),
                    r.EFF(84, '\n      '),
                    r.qSk(),
                    r.j41(85, 'svg', 21),
                    r.EFF(86, '\n        '),
                    r.nrm(87, 'path', 22),
                    r.EFF(88, '\n      '),
                    r.k0s(),
                    r.EFF(89, '\n    '),
                    r.k0s(),
                    r.EFF(90, '\n  '),
                    r.k0s(),
                    r.EFF(91, '\n'),
                    r.k0s(),
                    r.EFF(92, '\n')),
                    2 & c &&
                      (r.R7$(6),
                      r.Y8G('ngIf', o.society.logo),
                      r.R7$(6),
                      r.JRh(o.society.title),
                      r.R7$(5),
                      r.Y8G('ngIf', o.noTags),
                      r.R7$(2),
                      r.Y8G('ngIf', o.noTags),
                      r.R7$(2),
                      r.Y8G('ngIf', o.noTags),
                      r.R7$(3),
                      r.Y8G('ngForOf', o.society.tags),
                      r.R7$(9),
                      r.Y8G('ngIf', !o.isMember),
                      r.R7$(3),
                      r.Y8G('ngIf', o.isMember && o.membershipId),
                      r.R7$(8),
                      r.Y8G('ngClass', r.eq3(19, s1, o.isFavorite)),
                      r.R7$(5),
                      r.SpI('\n      ', o.isFavorite ? 'Remove from Favorites' : 'Add to Favorites', '\n    '),
                      r.R7$(3),
                      r.Y8G('ngIf', o.isAdmin),
                      r.R7$(5),
                      r.AVh('sticky', o.sticky),
                      r.R7$(3),
                      r.Y8G('ngIf', !o.isMember),
                      r.R7$(3),
                      r.Y8G('ngIf', o.isMember && o.membershipId),
                      r.R7$(7),
                      r.Y8G('ngClass', r.eq3(21, s1, o.isFavorite)),
                      r.R7$(8),
                      r.Y8G('ngIf', o.isAdmin),
                      r.R7$(3),
                      r.AVh('selected', o.showContactPopup));
                },
                dependencies: [y.MD, y.YU, y.Sq, y.bT, D.dX, Q.wQ, Q.Wk],
                styles: [
                  '@charset "UTF-8";.society-detail-wrapper[_ngcontent-%COMP%]{display:grid;grid-template-columns:3fr 1fr;gap:2rem;max-width:1200px;margin:auto;padding:1rem}@media (max-width: 768px){.society-detail-wrapper[_ngcontent-%COMP%]{grid-template-columns:1fr;padding-top:0}}@media (min-width: 768px){.detail-main[_ngcontent-%COMP%]{width:calc(min(100vw,1200px) - 6rem - 445px)}}.detail-sidebar[_ngcontent-%COMP%]{position:sticky;top:80px;align-self:start;max-width:445px;width:445px;overflow:hidden}@media (min-width: 768px){.detail-sidebar.sticky[_ngcontent-%COMP%]{position:fixed;top:155px;right:max((100vw - 1151px) / 2,1rem)}}@media (max-width: 768px){.detail-sidebar[_ngcontent-%COMP%]{display:none}}.contact-us[_ngcontent-%COMP%]{background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:12px;box-shadow:0 4px 12px #0000000d;padding:1.5rem}.contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:1.5rem;color:var(--t41-text-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;padding:.75rem 1rem;border:2px solid;border-radius:20px;text-decoration:none;width:396px;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}@media (max-width: 768px){.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{width:calc(100vw - 6rem)}}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{flex:0 0 auto;margin-right:.75rem;font-size:1.25rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%]{flex:0 0 auto;font-weight:600;margin-right:1rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:underline;font-weight:400;text-wrap:wrap}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-facebook);color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-instagram);color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-discord);color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-twitter);color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-whatsapp);color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-youtube);color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-website);color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-email);color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--t41-blue-dark);color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@media (max-width: 768px){.contact-backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;background:#0006;z-index:998}.contact-popup[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:120px;max-height:calc(100% - 120px);background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:16px 16px 0 0;box-shadow:0 -4px 16px #0000001a;padding:1rem;overflow-y:auto;z-index:999;transform:translateY(100%);animation:slideUp .3s ease-out forwards}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]{border:none;box-shadow:none}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]{position:absolute;top:.5rem;right:1rem;background:none;border:none;font-size:1.4rem;cursor:pointer;color:var(--t41-text-color);transition:transform .3s}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover{transform:rotate(180deg)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.25rem}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-facebook);color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-instagram);color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-discord);color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-twitter);color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-whatsapp);color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-youtube);color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-website);color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-email);color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--t41-blue-dark);color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@keyframes slideUp{0%{transform:translateY(100%)}to{transform:translateY(0)}}}.society-logo[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;height:120px;border-radius:20px;border:1px solid var(--t41-border-color)}.society-logo[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.society-logo[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.tag[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;background:var(--t41-background-color);color:var(--t41-text-color);border:1px solid var(--t41-border-color);font-weight:700;padding:4px 12px;border-radius:20px;display:inline-flex;gap:4px}.tag[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.tag[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.tag.fake-tag[_ngcontent-%COMP%]{margin-right:4px}.info-card[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;max-width:100%;margin:0 auto;padding:1.75rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:10px;box-shadow:0 4px 12px #0000000d;display:flex;flex-direction:column;gap:1.5rem}@media (max-width: 768px){.info-card[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}}.info-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:1.5rem;font-weight:600;color:var(--t41-text-color);border-bottom:1px solid var(--t41-border-color);padding-bottom:.5rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]{flex:1 1 100%}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.75rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:1.1rem;font-weight:400;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem;margin-top:.5rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%]{padding:.25rem .75rem;border-radius:999px;font-size:.85rem;text-transform:uppercase;border:1px solid var(--t41-border-color)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]{background:var(--t41-accent-bg);color:var(--t41-accent-text)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.open[_ngcontent-%COMP%]{background:var(--t41-green);color:var(--t41-background-color);border-color:var(--t41-green)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.closed[_ngcontent-%COMP%]{background:var(--t41-red);color:var(--t41-background-color);border-color:var(--t41-red)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.25rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]{word-break:break-word}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{margin:0 0 1rem;line-height:1.6}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .blurb[_ngcontent-%COMP%]{margin:0 0 1rem;font-style:italic}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]{padding:.25rem .75rem;background:var(--t41-border);border-radius:999px;font-size:.85rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]{display:flex;gap:2rem;flex-wrap:wrap;border-top:1px solid var(--t41-border-color);padding-top:1rem;margin-top:1rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]{text-align:center}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:.9rem;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:700}.header-controls[_ngcontent-%COMP%]{display:grid;grid-gap:8px;width:fit-content;margin-left:auto;margin-top:2px}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:block;text-align:start;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .add[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-90deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .tick[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(360deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .star[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-144deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .admin[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{float:left;padding-right:8px}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transition:transform .3s ease,fill .3s ease}.mobile-header-controls[_ngcontent-%COMP%]{display:none}@media (max-width: 768px){.mobile-header-controls[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:8px;padding:.5rem 0;background:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color);z-index:500;margin:2px 0 16px}.mobile-header-controls.sticky[_ngcontent-%COMP%]{position:fixed;top:50px;left:0;right:0;z-index:500;padding-left:16px}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]{background:none;display:flex;align-items:center;color:var(--t41-text-color);padding:.5rem;cursor:pointer;border-radius:20px;max-width:fit-content;border:none;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{box-shadow:none}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:scale(1.1)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .add[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-90deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .tick[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(360deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .star[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-144deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .admin[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{margin-bottom:.25rem;transition:transform .3s ease,fill .3s ease}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%]{color:var(--t41-blue);border-top:2px solid var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button.addBorder[_ngcontent-%COMP%]{border:1px solid var(--t41-border-color)}}body[_ngcontent-%COMP%]{font-family:Roboto,sans-serif;line-height:1.6;max-width:1200px;margin:auto}.header-elements[_ngcontent-%COMP%]{display:inline-flex}.header-text[_ngcontent-%COMP%]{padding:14px 14px 0;margin-bottom:-14px}.tag-holder[_ngcontent-%COMP%]{padding-top:6px;padding-left:0}.flex[_ngcontent-%COMP%]{display:flex}.star.active[_ngcontent-%COMP%]{background-color:var(--t41-orange)}.main-nav[_ngcontent-%COMP%]{display:inline-flex;gap:8px;padding:20px 0 12px;width:100%;margin-bottom:16px;background:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color)}.main-nav.sticky[_ngcontent-%COMP%]{position:fixed;top:60px;left:0;right:0;z-index:500;padding:12px 0 12px 16px;max-width:1200px;margin:0 auto;box-shadow:0 1px 0 0 var(--t41-shadow-color)}header[_ngcontent-%COMP%]:has(.sticky){margin-bottom:72px}@media (max-width: 768px){header[_ngcontent-%COMP%]:has(.sticky){margin-bottom:92px}.header-controls[_ngcontent-%COMP%], .tag-holder[_ngcontent-%COMP%], .main-nav[_ngcontent-%COMP%]{display:none}.society-detail-wrapper[_ngcontent-%COMP%]{padding-top:0;display:block}}.reviews-section[_ngcontent-%COMP%]{padding:1.5rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:8px}.reviews-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-top:0}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .inline-stars[_ngcontent-%COMP%]{font-size:1.2rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .avg-value[_ngcontent-%COMP%]{font-weight:700;font-size:1.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .total-reviews[_ngcontent-%COMP%]{background:transparent;border:1px solid var(--t41-border-color);border-radius:999px;padding:.25rem .75rem;font-weight:600}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]{display:flex;gap:1rem;margin-bottom:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{flex:1;border:1px solid var(--t41-border-color);border-radius:8px;padding:.75rem;resize:vertical}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .selectable-star[_ngcontent-%COMP%]{cursor:pointer;opacity:.4;transition:opacity .2s}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .selectable-star.filled[_ngcontent-%COMP%]{opacity:1}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{align-self:flex-end}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]{background:#fff;border:1px solid var(--t41-border-color);border-radius:8px;padding:1rem;display:flex;flex-direction:column;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .inline-stars.small[_ngcontent-%COMP%]{font-size:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%]{color:var(--t41-text-muted);font-size:.85rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .comment[_ngcontent-%COMP%]{margin:0}.desktop-header[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:1rem 0 6px}.desktop-header[_ngcontent-%COMP%]   .header-elements[_ngcontent-%COMP%]{display:flex;align-items:center}.desktop-header[_ngcontent-%COMP%]   .society-logo[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;width:96px;height:96px;border-radius:12px;border:1px solid var(--t41-border-color);object-fit:cover}.desktop-header[_ngcontent-%COMP%]   .society-logo[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.desktop-header[_ngcontent-%COMP%]   .society-logo[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]{flex:1;margin-left:1rem;display:flex;flex-direction:column}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:2rem;font-weight:700;color:var(--t41-text-color);line-height:1}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .tag-holder[_ngcontent-%COMP%]{margin-top:.5rem;display:flex;gap:.5rem}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .tag-holder[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;padding:.25rem .75rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:16px;font-size:.85rem;font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;justify-content:center}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .tag-holder[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.desktop-header[_ngcontent-%COMP%]   .header-text[_ngcontent-%COMP%]   .tag-holder[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;align-items:center;gap:.5rem;padding:.5rem 1rem;white-space:nowrap;border:1px solid var(--t41-border-color);border-radius:24px;background:var(--t41-background-color);font-size:1rem;font-weight:500;color:var(--t41-text-color);cursor:pointer;transition:background .2s,border-color .2s}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{display:inline-flex;align-items:center;justify-content:center;margin-top:.1rem}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:1.2em;height:1.2em;transition:transform .3s,fill .3s;fill:var(--t41-text-color)}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg.star[_ngcontent-%COMP%]{stroke-width:2;stroke:var(--t41-text-color);fill:var(--t41-orange);fill-opacity:0}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg.favorite[_ngcontent-%COMP%]{fill-opacity:1;stroke:var(--t41-orange)}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:var(--t41-background-hover);border-color:var(--t41-blue)}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%], .desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%]{background:var(--t41-blue-light);border-color:var(--t41-blue);color:var(--t41-blue)}.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], .desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}@media (max-width: 768px){.desktop-header[_ngcontent-%COMP%]   .header-controls[_ngcontent-%COMP%], ul.tag-holder[_ngcontent-%COMP%]{display:none!important}.header-text[_ngcontent-%COMP%]{margin-bottom:0;padding:0}.mobile-header-controls[_ngcontent-%COMP%]{display:flex;align-items:center;padding:16px 0 .5rem;z-index:500}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]{all:unset;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:color .2s;width:3.2rem;height:3.2rem;border-radius:50%;color:var(--t41-text-muted)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{width:1.5em;height:1.5em;transition:transform .3s,fill .3s;fill:var(--t41-text-color)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg.star-mobile[_ngcontent-%COMP%]{stroke-width:2;stroke:var(--t41-text-color);fill:var(--t41-orange);fill-opacity:0}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg.favorite[_ngcontent-%COMP%]{fill-opacity:1;stroke:var(--t41-orange)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{color:var(--t41-text-color);box-shadow:none!important}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:scale(1.2)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]{color:var(--t41-blue);background:var(--t41-blue-light)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button.selected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add), .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick){flex:0 0 auto;padding:.2rem 2.2rem;border-radius:20px;background:var(--t41-background-color);border:1px solid var(--t41-border-color);color:var(--t41-text-color);font-size:1rem;font-weight:500;display:flex;align-items:center;gap:1rem;text-wrap:wrap;width:100px}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add)   .icon[_ngcontent-%COMP%], .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick)   .icon[_ngcontent-%COMP%]{order:2}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add)   span[_ngcontent-%COMP%], .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick)   span[_ngcontent-%COMP%]{order:1}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add):hover, .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick):hover{background:var(--t41-background-color);border-color:var(--t41-blue);color:var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add).selected, .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick).selected{background:var(--t41-blue-light);border-color:var(--t41-blue);color:var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.add).selected   svg[_ngcontent-%COMP%], .mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:has(.tick).selected   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}}',
                ],
                changeDetection: 0,
              });
            }
          }
          return n;
        })(),
        m0 = (() => {
          class n {
            constructor() {
              (this.sticky = !1),
                (this.activeSection = null),
                (this.scrollOffset = 154),
                (this.activationOffset = 154),
                (this.sectionEls = []);
            }
            ngAfterViewInit() {
              (this.sectionEls = [
                { el: document.getElementById('info-section'), key: 'info' },
                { el: document.getElementById('calendar-section'), key: 'calendar' },
                { el: document.getElementById('reviews-section'), key: 'reviews' },
              ]),
                this.onScroll();
            }
            onScroll() {
              let e = null;
              for (const { el: c, key: o } of this.sectionEls) c.getBoundingClientRect().top <= this.activationOffset && (e = o);
              this.activeSection = e;
            }
            scrollTo(e) {
              const c = document.getElementById(e);
              if (!c) return;
              const a = c.getBoundingClientRect().top + window.scrollY - this.scrollOffset;
              window.scrollTo({ top: a, behavior: 'smooth' });
            }
            static {
              this.ɵfac = function (c) {
                return new (c || n)();
              };
            }
            static {
              this.ɵcmp = r.VBU({
                type: n,
                selectors: [['jhi-society-nav']],
                hostBindings: function (c, o) {
                  1 & c &&
                    r.bIt(
                      'scroll',
                      function () {
                        return o.onScroll();
                      },
                      !1,
                      r.tSv,
                    );
                },
                inputs: { sticky: 'sticky' },
                standalone: !0,
                features: [r.aNF],
                decls: 13,
                vars: 8,
                consts: [
                  [1, 'main-nav'],
                  ['type', 'button', 1, 'btn', 'btn-light', 3, 'click'],
                ],
                template: function (c, o) {
                  1 & c &&
                    (r.EFF(0, '\n'),
                    r.j41(1, 'nav', 0),
                    r.EFF(2, '\n  '),
                    r.j41(3, 'button', 1),
                    r.bIt('click', function () {
                      return o.scrollTo('info-section');
                    }),
                    r.EFF(4, '\n    Society Info\n  '),
                    r.k0s(),
                    r.EFF(5, '\n\n  '),
                    r.j41(6, 'button', 1),
                    r.bIt('click', function () {
                      return o.scrollTo('calendar-section');
                    }),
                    r.EFF(7, '\n    Calendar\n  '),
                    r.k0s(),
                    r.EFF(8, '\n\n  '),
                    r.j41(9, 'button', 1),
                    r.bIt('click', function () {
                      return o.scrollTo('reviews-section');
                    }),
                    r.EFF(10, '\n    Reviews\n  '),
                    r.k0s(),
                    r.EFF(11, '\n'),
                    r.k0s(),
                    r.EFF(12, '\n')),
                    2 & c &&
                      (r.R7$(),
                      r.AVh('sticky', o.sticky),
                      r.R7$(2),
                      r.AVh('active', 'info' === o.activeSection),
                      r.R7$(3),
                      r.AVh('active', 'calendar' === o.activeSection),
                      r.R7$(3),
                      r.AVh('active', 'reviews' === o.activeSection));
                },
                dependencies: [y.MD],
                styles: [
                  '@charset "UTF-8";.main-nav[_ngcontent-%COMP%]{display:inline-flex;gap:8px;padding:24px 0 12px;width:100%;margin-bottom:16px;background:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color)}.main-nav.sticky[_ngcontent-%COMP%]{position:fixed;top:60px;left:0;right:0;z-index:500;padding-left:16px;padding-top:16px;max-width:1200px;margin:0 auto;box-shadow:0 1px 0 0 var(--t41-shadow-color)}.main-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:1px solid var(--t41-border-color);background:none;border-radius:6px;padding:.4rem .9rem;cursor:pointer;transition:background .2s ease}.main-nav[_ngcontent-%COMP%]   button.selected[_ngcontent-%COMP%], .main-nav[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:var(--t41-background-hover);border-color:var(--t41-blue);color:var(--t41-blue)}@media (max-width: 768px){.main-nav[_ngcontent-%COMP%]{display:none}}',
                ],
                changeDetection: 0,
              });
            }
          }
          return n;
        })();
      var c1 = b(5383);
      const gt = {
        prefix: 'far',
        iconName: 'star',
        icon: [
          576,
          512,
          [11088, 61446],
          'f005',
          'M287.9 0c9.2 0 17.6 5.2 21.6 13.5l68.6 141.3 153.2 22.6c9 1.3 16.5 7.6 19.3 16.3s.5 18.1-5.9 24.5L433.6 328.4l26.2 155.6c1.5 9-2.2 18.1-9.7 23.5s-17.3 6-25.3 1.7l-137-73.2L151 509.1c-8.1 4.3-17.9 3.7-25.3-1.7s-11.2-14.5-9.7-23.5l26.2-155.6L31.1 218.2c-6.5-6.4-8.7-15.9-5.9-24.5s10.3-14.9 19.3-16.3l153.2-22.6L266.3 13.5C270.4 5.2 278.7 0 287.9 0zm0 79L235.4 187.2c-3.5 7.1-10.2 12.1-18.1 13.3L99 217.9 184.9 303c5.5 5.5 8.1 13.3 6.8 21L171.4 443.7l105.2-56.2c7.1-3.8 15.6-3.8 22.6 0l105.2 56.2L384.2 324.1c-1.3-7.7 1.2-15.5 6.8-21l85.9-85.1L358.6 200.5c-7.8-1.2-14.6-6.1-18.1-13.3L287.9 79z',
        ],
      };
      function Oc(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'fa-icon', 2),
            r.bIt('click', function () {
              const o = r.eBV(e).index,
                a = r.XpG();
              return r.Njj(a.onRate(o + 1));
            })('keydown.enter', function () {
              const o = r.eBV(e).index,
                a = r.XpG();
              return r.Njj(a.onRate(o + 1));
            }),
            r.k0s();
        }
        if (2 & n) {
          const e = t.$implicit,
            c = r.XpG();
          r.Y8G('ngClass', e)('icon', 'full' === e ? c.solidStar : 'half' === e ? c.halfStar : c.emptyStar);
        }
      }
      let ge = (() => {
        class n {
          constructor() {
            (this.rating = 0),
              (this.maxStars = 5),
              (this.size = '1.2rem'),
              (this.color = 'var(--t41-orange)'),
              (this.hoverColor = 'var(--t41-orange-dark)'),
              (this.spacing = '2px'),
              (this.ratingChange = new r.bkB()),
              (this.solidStar = c1.yy),
              (this.halfStar = c1.uAg),
              (this.emptyStar = gt);
          }
          trackByIndex(e) {
            return e;
          }
          onRate(e) {
            this.ratingChange.emit(e);
          }
          get stars() {
            const e = [];
            let c = Math.max(0, Math.min(this.maxStars, this.rating));
            for (let o = 1; o <= this.maxStars; o++) e.push(c >= 1 ? 'full' : c >= 0.5 ? 'half' : 'empty'), (c -= 1);
            return e;
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)();
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-app-rating-stars']],
              inputs: {
                rating: 'rating',
                maxStars: 'maxStars',
                size: 'size',
                color: 'color',
                hoverColor: 'hoverColor',
                spacing: 'spacing',
              },
              outputs: { ratingChange: 'ratingChange' },
              standalone: !0,
              features: [r.aNF],
              decls: 5,
              vars: 11,
              consts: [
                ['role', 'img', 1, 'rating-stars'],
                ['class', 'star', 'tabindex', '0', 3, 'ngClass', 'icon', 'click', 'keydown.enter', 4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                ['tabindex', '0', 1, 'star', 3, 'click', 'keydown.enter', 'ngClass', 'icon'],
              ],
              template: function (c, o) {
                1 & c && (r.j41(0, 'span', 0), r.EFF(1, '\n  '), r.DNE(2, Oc, 1, 2, 'fa-icon', 1), r.EFF(3, '\n'), r.k0s(), r.EFF(4, '\n')),
                  2 & c &&
                    (r.xc7('--star-size', o.size)('--star-color', o.color)('--star-hover-color', o.hoverColor)('--star-spacing', o.spacing),
                    r.BMQ('aria-label', o.rating + ' out of ' + o.maxStars + ' stars'),
                    r.R7$(2),
                    r.Y8G('ngForOf', o.stars)('ngForTrackBy', o.trackByIndex));
              },
              dependencies: [y.MD, y.YU, y.Sq, D.aY],
              styles: [
                '@charset "UTF-8";@keyframes _ngcontent-%COMP%_breathe{0%,to{transform:scale(1)}50%{transform:scale(1.3)}}.rating-stars[_ngcontent-%COMP%]{display:inline-flex;--star-size: 1.2rem;--star-color: var(--t41-orange);--star-hover-color: var(--t41-orange-dark);--star-spacing: 2px}.rating-stars[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%]{margin-right:var(--star-spacing);font-size:var(--star-size);color:var(--star-color);transition:transform .3s ease,filter .3s ease,color .3s ease;cursor:pointer;outline:none}.rating-stars[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%]:hover, .rating-stars[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%]:focus{transform:scale(1.1);color:var(--star-hover-color);filter:drop-shadow(0 0 4px var(--t41-shadow-color))}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_breathe 1.2s ease infinite}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]:nth-child(1){animation-delay:0s}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]:nth-child(2){animation-delay:.2s}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]:nth-child(3){animation-delay:.4s}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]:nth-child(4){animation-delay:.6s}.rating-stars[_ngcontent-%COMP%]:hover   .star.full[_ngcontent-%COMP%]:nth-child(5){animation-delay:.8s}.rating-stars[_ngcontent-%COMP%]   .star[_ngcontent-%COMP%]:last-child{margin-right:0}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      const Pc = (n, t) => ({ open: n, closed: t });
      function zc(n, t) {
        if ((1 & n && (r.j41(0, 'h2'), r.EFF(1), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.R7$(), r.JRh(e.society.tagline);
        }
      }
      function yc(n, t) {
        if ((1 & n && (r.j41(0, 'small'), r.EFF(1), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.R7$(), r.SpI(' (', e.reviewCount, ' reviews) ');
        }
      }
      function xc(n, t) {
        if (
          (1 & n && (r.j41(0, 'p', 15), r.EFF(1, '\n      '), r.j41(2, 'strong'), r.EFF(3, 'Why we exist:'), r.k0s(), r.EFF(4), r.k0s()),
          2 & n)
        ) {
          const e = r.XpG();
          r.R7$(4), r.SpI('\n      ', e.society.searchInfo, '\n    ');
        }
      }
      function wc(n, t) {
        if ((1 & n && (r.j41(0, 'span', 18), r.EFF(1), r.k0s()), 2 & n)) {
          const e = t.$implicit;
          r.R7$(), r.SpI('\n        ', e, '\n      ');
        }
      }
      function kc(n, t) {
        if ((1 & n && (r.j41(0, 'div', 16), r.EFF(1, '\n      '), r.DNE(2, wc, 2, 1, 'span', 17), r.EFF(3, '\n    '), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.R7$(2), r.Y8G('ngForOf', e.keywords)('ngForTrackBy', e.trackByIndex);
        }
      }
      let Ec = (() => {
        class n {
          constructor() {
            (this.feedbacks = []), (this.sticky = !1);
          }
          get memberCount() {
            return this.society.memberships?.length ?? 0;
          }
          get eventCount() {
            return this.society.events?.length ?? 0;
          }
          get keywords() {
            return this.society.keywords?.split(',').map(e => e.trim()) ?? [];
          }
          get hasKeywords() {
            return !!this.society.keywords?.length;
          }
          trackByIndex(e, c) {
            return c;
          }
          get ownFeedbacks() {
            return this.feedbacks.filter(e => e.society?.id === this.society.id);
          }
          get reviewCount() {
            return this.ownFeedbacks.length;
          }
          get ratingAverage() {
            const e = this.ownFeedbacks;
            return 0 === e.length ? 0 : e.reduce((c, o) => c + (o.rating ?? 0), 0) / e.length;
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)();
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-info-card']],
              inputs: { society: 'society', feedbacks: 'feedbacks', sticky: 'sticky' },
              standalone: !0,
              features: [r.aNF],
              decls: 65,
              vars: 16,
              consts: [
                ['id', 'info-section', 1, 'info-card'],
                [1, 'info-header'],
                [1, 'titles'],
                [4, 'ngIf'],
                [1, 'badges'],
                [1, 'badge', 'category'],
                [1, 'badge', 'status', 3, 'ngClass'],
                [1, 'rating'],
                [1, 'inline-stars', 3, 'rating'],
                [1, 'info-body'],
                [1, 'description'],
                ['class', 'blurb', 4, 'ngIf'],
                ['class', 'tags', 4, 'ngIf'],
                [1, 'info-stats'],
                [1, 'stat'],
                [1, 'blurb'],
                [1, 'tags'],
                ['class', 'pill', 4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                [1, 'pill'],
              ],
              template: function (c, o) {
                1 & c &&
                  (r.EFF(0, '\n'),
                  r.j41(1, 'section', 0),
                  r.EFF(2, '\n  '),
                  r.j41(3, 'div', 1),
                  r.EFF(4, '\n    '),
                  r.j41(5, 'div', 2),
                  r.EFF(6, '\n      '),
                  r.j41(7, 'h1'),
                  r.EFF(8, 'Society Info'),
                  r.k0s(),
                  r.EFF(9, '\n      '),
                  r.DNE(10, zc, 2, 1, 'h2', 3),
                  r.EFF(11, '\n    '),
                  r.k0s(),
                  r.EFF(12, '\n\n    '),
                  r.j41(13, 'div', 4),
                  r.EFF(14, '\n      '),
                  r.j41(15, 'span', 5),
                  r.EFF(16),
                  r.k0s(),
                  r.EFF(17, '\n\n      '),
                  r.j41(18, 'span', 6),
                  r.EFF(19),
                  r.k0s(),
                  r.EFF(20, '\n\n      '),
                  r.j41(21, 'div', 7),
                  r.EFF(22, '\n        '),
                  r.nrm(23, 'jhi-app-rating-stars', 8),
                  r.EFF(24, '\n        '),
                  r.DNE(25, yc, 2, 1, 'small', 3),
                  r.EFF(26, '\n      '),
                  r.k0s(),
                  r.EFF(27, '\n    '),
                  r.k0s(),
                  r.EFF(28, '\n  '),
                  r.k0s(),
                  r.EFF(29, '\n\n  '),
                  r.EFF(30, '\n  '),
                  r.j41(31, 'div', 9),
                  r.EFF(32, '\n    '),
                  r.j41(33, 'p', 10),
                  r.EFF(34),
                  r.k0s(),
                  r.EFF(35, '\n\n    '),
                  r.DNE(36, xc, 5, 1, 'p', 11),
                  r.EFF(37, '\n\n    '),
                  r.EFF(38, '\n    '),
                  r.DNE(39, kc, 4, 2, 'div', 12),
                  r.EFF(40, '\n  '),
                  r.k0s(),
                  r.EFF(41, '\n\n  '),
                  r.EFF(42, '\n  '),
                  r.j41(43, 'div', 13),
                  r.EFF(44, '\n    '),
                  r.j41(45, 'div', 14),
                  r.EFF(46, '\n      '),
                  r.j41(47, 'strong'),
                  r.EFF(48, 'Members'),
                  r.k0s(),
                  r.EFF(49, '\n      '),
                  r.j41(50, 'span'),
                  r.EFF(51),
                  r.k0s(),
                  r.EFF(52, '\n    '),
                  r.k0s(),
                  r.EFF(53, '\n    '),
                  r.j41(54, 'div', 14),
                  r.EFF(55, '\n      '),
                  r.j41(56, 'strong'),
                  r.EFF(57, 'Events'),
                  r.k0s(),
                  r.EFF(58, '\n      '),
                  r.j41(59, 'span'),
                  r.EFF(60),
                  r.k0s(),
                  r.EFF(61, '\n    '),
                  r.k0s(),
                  r.EFF(62, '\n  '),
                  r.k0s(),
                  r.EFF(63, '\n'),
                  r.k0s(),
                  r.EFF(64, '\n')),
                  2 & c &&
                    (r.R7$(),
                    r.AVh('sticky', o.sticky),
                    r.R7$(9),
                    r.Y8G('ngIf', o.society.tagline),
                    r.R7$(6),
                    r.JRh(o.society.category),
                    r.R7$(2),
                    r.Y8G('ngClass', r.l_i(13, Pc, o.society.active, !o.society.active)),
                    r.R7$(),
                    r.SpI('\n        ', o.society.active ? 'Active' : 'Inactive', '\n      '),
                    r.R7$(4),
                    r.Y8G('rating', o.ratingAverage),
                    r.R7$(2),
                    r.Y8G('ngIf', o.reviewCount > 0),
                    r.R7$(9),
                    r.JRh(o.society.description),
                    r.R7$(2),
                    r.Y8G('ngIf', o.society.searchInfo),
                    r.R7$(3),
                    r.Y8G('ngIf', o.hasKeywords),
                    r.R7$(12),
                    r.JRh(o.memberCount),
                    r.R7$(9),
                    r.JRh(o.eventCount));
              },
              dependencies: [y.MD, y.YU, y.Sq, y.bT, ge],
              styles: [
                '@charset "UTF-8";.info-card[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;padding:1.75rem;margin:0 auto;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:10px;box-shadow:0 4px 12px #0000000d;display:flex;flex-direction:column;gap:1.5rem}.info-card.sticky[_ngcontent-%COMP%]{margin-top:88px}@media (max-width: 768px){.info-card[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}.info-card.sticky[_ngcontent-%COMP%]{margin-top:116px}}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]{justify-content:space-between;flex-wrap:wrap;padding-bottom:1rem;border-bottom:1px solid var(--t41-border-color)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]{flex:1 1 100%}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.75rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:1.1rem;font-weight:400;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem;margin-top:.5rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%]{padding:.25rem .75rem;border-radius:999px;font-size:.85rem;text-transform:uppercase;border:1px solid var(--t41-border-color)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]{background:var(--t41-accent-bg);color:var(--t41-accent-text)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.open[_ngcontent-%COMP%]{background:var(--t41-green);color:var(--t41-background-color);border-color:var(--t41-green)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.closed[_ngcontent-%COMP%]{background:var(--t41-red);color:var(--t41-background-color);border-color:var(--t41-red)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.25rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{margin:0 0 1rem;line-height:1.6}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .blurb[_ngcontent-%COMP%]{margin:0 0 1rem;font-style:italic}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]{padding:.25rem .75rem;background:var(--t41-border);border-radius:999px;font-size:.85rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]{display:flex;gap:2rem;flex-wrap:wrap;border-top:1px solid var(--t41-border-color);padding-top:1rem;margin-top:1rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]{text-align:center}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:.9rem;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:700}@media (max-width: 576px){.info-card[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}.info-card.sticky[_ngcontent-%COMP%]{margin-top:116px}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:.75rem;border-bottom:none;padding-bottom:0}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]{width:100%}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]{justify-content:flex-start;flex-wrap:wrap;gap:.5rem;margin-top:0}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%], .info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .blurb[_ngcontent-%COMP%]{font-size:.95rem;line-height:1.5}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]{justify-content:flex-start;gap:.5rem}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]{font-size:.8rem;padding:.25rem .5rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem;border-top:none;padding-top:0}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]{width:100%;text-align:left}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font-size:.85rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.1rem}}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      var a2,
        z,
        he,
        me,
        U1,
        D1,
        pe,
        Ce,
        ve,
        x2 = {},
        Me = [],
        Sc = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
      function m1(n, t) {
        for (var e in t) n[e] = t[e];
        return n;
      }
      function _e(n) {
        var t = n.parentNode;
        t && t.removeChild(n);
      }
      function m(n, t, e) {
        var c,
          o,
          a,
          i = {};
        for (a in t) 'key' == a ? (c = t[a]) : 'ref' == a ? (o = t[a]) : (i[a] = t[a]);
        if (
          (arguments.length > 2 && (i.children = arguments.length > 3 ? a2.call(arguments, 2) : e),
          'function' == typeof n && null != n.defaultProps)
        )
          for (a in n.defaultProps) void 0 === i[a] && (i[a] = n.defaultProps[a]);
        return r2(n, i, c, o, null);
      }
      function r2(n, t, e, c, o) {
        var a = {
          type: n,
          props: t,
          key: e,
          ref: c,
          __k: null,
          __: null,
          __b: 0,
          __e: null,
          __d: void 0,
          __c: null,
          __h: null,
          constructor: void 0,
          __v: o ?? ++he,
        };
        return null == o && null != z.vnode && z.vnode(a), a;
      }
      function F(n) {
        return n.children;
      }
      function be(n, t, e) {
        '-' === t[0] ? n.setProperty(t, e ?? '') : (n[t] = null == e ? '' : 'number' != typeof e || Sc.test(t) ? e : e + 'px');
      }
      function w2(n, t, e, c, o) {
        var a;
        t: if ('style' === t)
          if ('string' == typeof e) n.style.cssText = e;
          else {
            if (('string' == typeof c && (n.style.cssText = c = ''), c)) for (t in c) (e && t in e) || be(n.style, t, '');
            if (e) for (t in e) (c && e[t] === c[t]) || be(n.style, t, e[t]);
          }
        else if ('o' === t[0] && 'n' === t[1])
          (a = t !== (t = t.replace(/Capture$/, ''))),
            (t = t.toLowerCase() in n ? t.toLowerCase().slice(2) : t.slice(2)),
            n.l || (n.l = {}),
            (n.l[t + a] = e),
            e ? c || n.addEventListener(t, a ? Pe : Oe, a) : n.removeEventListener(t, a ? Pe : Oe, a);
        else if ('dangerouslySetInnerHTML' !== t) {
          if (o) t = t.replace(/xlink(H|:h)/, 'h').replace(/sName$/, 's');
          else if (
            'width' !== t &&
            'height' !== t &&
            'href' !== t &&
            'list' !== t &&
            'form' !== t &&
            'tabIndex' !== t &&
            'download' !== t &&
            t in n
          )
            try {
              n[t] = e ?? '';
              break t;
            } catch {}
          'function' == typeof e || (null == e || (!1 === e && -1 == t.indexOf('-')) ? n.removeAttribute(t) : n.setAttribute(t, e));
        }
      }
      function Oe(n) {
        U1 = !0;
        try {
          return this.l[n.type + !1](z.event ? z.event(n) : n);
        } finally {
          U1 = !1;
        }
      }
      function Pe(n) {
        U1 = !0;
        try {
          return this.l[n.type + !0](z.event ? z.event(n) : n);
        } finally {
          U1 = !1;
        }
      }
      function o1(n, t) {
        (this.props = n), (this.context = t);
      }
      function i2(n, t) {
        if (null == t) return n.__ ? i2(n.__, n.__.__k.indexOf(n) + 1) : null;
        for (var e; t < n.__k.length; t++) if (null != (e = n.__k[t]) && null != e.__e) return e.__e;
        return 'function' == typeof n.type ? i2(n) : null;
      }
      function ze(n) {
        var t, e;
        if (null != (n = n.__) && null != n.__c) {
          for (n.__e = n.__c.base = null, t = 0; t < n.__k.length; t++)
            if (null != (e = n.__k[t]) && null != e.__e) {
              n.__e = n.__c.base = e.__e;
              break;
            }
          return ze(n);
        }
      }
      function Lc(n) {
        U1 ? setTimeout(n) : Ce(n);
      }
      function M3(n) {
        ((!n.__d && (n.__d = !0) && D1.push(n) && !k2.__r++) || pe !== z.debounceRendering) && ((pe = z.debounceRendering) || Lc)(k2);
      }
      function k2() {
        var n, t, e, c, o, a, i, s;
        for (
          D1.sort(function (l, f) {
            return l.__v.__b - f.__v.__b;
          });
          (n = D1.shift());

        )
          n.__d &&
            ((t = D1.length),
            (c = void 0),
            (o = void 0),
            (i = (a = (e = n).__v).__e),
            (s = e.__P) &&
              ((c = []),
              ((o = m1({}, a)).__v = a.__v + 1),
              _3(s, a, o, e.__n, void 0 !== s.ownerSVGElement, null != a.__h ? [i] : null, c, i ?? i2(a), a.__h),
              Ee(c, a),
              a.__e != i && ze(a)),
            D1.length > t &&
              D1.sort(function (l, f) {
                return l.__v.__b - f.__v.__b;
              }));
        k2.__r = 0;
      }
      function ye(n, t, e, c, o, a, i, s, l, f) {
        var d,
          h,
          g,
          u,
          C,
          M,
          v,
          _ = (c && c.__k) || Me,
          P = _.length;
        for (e.__k = [], d = 0; d < t.length; d++)
          if (
            null !=
            (u = e.__k[d] =
              null == (u = t[d]) || 'boolean' == typeof u
                ? null
                : 'string' == typeof u || 'number' == typeof u || 'bigint' == typeof u
                  ? r2(null, u, null, null, u)
                  : Array.isArray(u)
                    ? r2(F, { children: u }, null, null, null)
                    : u.__b > 0
                      ? r2(u.type, u.props, u.key, u.ref ? u.ref : null, u.__v)
                      : u)
          ) {
            if (((u.__ = e), (u.__b = e.__b + 1), null === (g = _[d]) || (g && u.key == g.key && u.type === g.type))) _[d] = void 0;
            else
              for (h = 0; h < P; h++) {
                if ((g = _[h]) && u.key == g.key && u.type === g.type) {
                  _[h] = void 0;
                  break;
                }
                g = null;
              }
            _3(n, u, (g = g || x2), o, a, i, s, l, f),
              (C = u.__e),
              (h = u.ref) && g.ref != h && (v || (v = []), g.ref && v.push(g.ref, null, u), v.push(h, u.__c || C, u)),
              null != C
                ? (null == M && (M = C),
                  'function' == typeof u.type && u.__k === g.__k ? (u.__d = l = xe(u, l, n)) : (l = we(n, u, g, _, C, l)),
                  'function' == typeof e.type && (e.__d = l))
                : l && g.__e == l && l.parentNode != n && (l = i2(g));
          }
        for (e.__e = M, d = P; d--; )
          null != _[d] &&
            ('function' == typeof e.type && null != _[d].__e && _[d].__e == e.__d && (e.__d = ke(c).nextSibling), Ae(_[d], _[d]));
        if (v) for (d = 0; d < v.length; d++) Se(v[d], v[++d], v[++d]);
      }
      function xe(n, t, e) {
        for (var c, o = n.__k, a = 0; o && a < o.length; a++)
          (c = o[a]) && ((c.__ = n), (t = 'function' == typeof c.type ? xe(c, t, e) : we(e, c, c, o, c.__e, t)));
        return t;
      }
      function p1(n, t) {
        return (
          (t = t || []),
          null == n ||
            'boolean' == typeof n ||
            (Array.isArray(n)
              ? n.some(function (e) {
                  p1(e, t);
                })
              : t.push(n)),
          t
        );
      }
      function we(n, t, e, c, o, a) {
        var i, s, l;
        if (void 0 !== t.__d) (i = t.__d), (t.__d = void 0);
        else if (null == e || o != a || null == o.parentNode)
          t: if (null == a || a.parentNode !== n) n.appendChild(o), (i = null);
          else {
            for (s = a, l = 0; (s = s.nextSibling) && l < c.length; l += 1) if (s == o) break t;
            n.insertBefore(o, a), (i = a);
          }
        return void 0 !== i ? i : o.nextSibling;
      }
      function ke(n) {
        var t, e, c;
        if (null == n.type || 'string' == typeof n.type) return n.__e;
        if (n.__k) for (t = n.__k.length - 1; t >= 0; t--) if ((e = n.__k[t]) && (c = ke(e))) return c;
        return null;
      }
      function _3(n, t, e, c, o, a, i, s, l) {
        var f,
          d,
          h,
          g,
          u,
          C,
          M,
          v,
          _,
          P,
          S,
          k,
          G,
          R,
          j,
          H = t.type;
        if (void 0 !== t.constructor) return null;
        null != e.__h && ((l = e.__h), (s = t.__e = e.__e), (t.__h = null), (a = [s])), (f = z.__b) && f(t);
        try {
          t: if ('function' == typeof H) {
            if (
              ((v = t.props),
              (_ = (f = H.contextType) && c[f.__c]),
              (P = f ? (_ ? _.props.value : f.__) : c),
              e.__c
                ? (M = (d = t.__c = e.__c).__ = d.__E)
                : ('prototype' in H && H.prototype.render
                    ? (t.__c = d = new H(v, P))
                    : ((t.__c = d = new o1(v, P)), (d.constructor = H), (d.render = Hc)),
                  _ && _.sub(d),
                  (d.props = v),
                  d.state || (d.state = {}),
                  (d.context = P),
                  (d.__n = c),
                  (h = d.__d = !0),
                  (d.__h = []),
                  (d._sb = [])),
              null == d.__s && (d.__s = d.state),
              null != H.getDerivedStateFromProps &&
                (d.__s == d.state && (d.__s = m1({}, d.__s)), m1(d.__s, H.getDerivedStateFromProps(v, d.__s))),
              (g = d.props),
              (u = d.state),
              (d.__v = t),
              h)
            )
              null == H.getDerivedStateFromProps && null != d.componentWillMount && d.componentWillMount(),
                null != d.componentDidMount && d.__h.push(d.componentDidMount);
            else {
              if (
                (null == H.getDerivedStateFromProps && v !== g && null != d.componentWillReceiveProps && d.componentWillReceiveProps(v, P),
                (!d.__e && null != d.shouldComponentUpdate && !1 === d.shouldComponentUpdate(v, d.__s, P)) || t.__v === e.__v)
              ) {
                for (
                  t.__v !== e.__v && ((d.props = v), (d.state = d.__s), (d.__d = !1)),
                    t.__e = e.__e,
                    t.__k = e.__k,
                    t.__k.forEach(function (L1) {
                      L1 && (L1.__ = t);
                    }),
                    S = 0;
                  S < d._sb.length;
                  S++
                )
                  d.__h.push(d._sb[S]);
                (d._sb = []), d.__h.length && i.push(d);
                break t;
              }
              null != d.componentWillUpdate && d.componentWillUpdate(v, d.__s, P),
                null != d.componentDidUpdate &&
                  d.__h.push(function () {
                    d.componentDidUpdate(g, u, C);
                  });
            }
            if (((d.context = P), (d.props = v), (d.__P = n), (k = z.__r), (G = 0), 'prototype' in H && H.prototype.render)) {
              for (d.state = d.__s, d.__d = !1, k && k(t), f = d.render(d.props, d.state, d.context), R = 0; R < d._sb.length; R++)
                d.__h.push(d._sb[R]);
              d._sb = [];
            } else
              do {
                (d.__d = !1), k && k(t), (f = d.render(d.props, d.state, d.context)), (d.state = d.__s);
              } while (d.__d && ++G < 25);
            (d.state = d.__s),
              null != d.getChildContext && (c = m1(m1({}, c), d.getChildContext())),
              h || null == d.getSnapshotBeforeUpdate || (C = d.getSnapshotBeforeUpdate(g, u)),
              (j = null != f && f.type === F && null == f.key ? f.props.children : f),
              ye(n, Array.isArray(j) ? j : [j], t, e, c, o, a, i, s, l),
              (d.base = t.__e),
              (t.__h = null),
              d.__h.length && i.push(d),
              M && (d.__E = d.__ = null),
              (d.__e = !1);
          } else
            null == a && t.__v === e.__v
              ? ((t.__k = e.__k), (t.__e = e.__e))
              : (t.__e = (function Dc(n, t, e, c, o, a, i, s) {
                  var l,
                    f,
                    d,
                    h = e.props,
                    g = t.props,
                    u = t.type,
                    C = 0;
                  if (('svg' === u && (o = !0), null != a))
                    for (; C < a.length; C++)
                      if ((l = a[C]) && 'setAttribute' in l == !!u && (u ? l.localName === u : 3 === l.nodeType)) {
                        (n = l), (a[C] = null);
                        break;
                      }
                  if (null == n) {
                    if (null === u) return document.createTextNode(g);
                    (n = o ? document.createElementNS('http://www.w3.org/2000/svg', u) : document.createElement(u, g.is && g)),
                      (a = null),
                      (s = !1);
                  }
                  if (null === u) h === g || (s && n.data === g) || (n.data = g);
                  else {
                    if (
                      ((a = a && a2.call(n.childNodes)),
                      (f = (h = e.props || x2).dangerouslySetInnerHTML),
                      (d = g.dangerouslySetInnerHTML),
                      !s)
                    ) {
                      if (null != a) for (h = {}, C = 0; C < n.attributes.length; C++) h[n.attributes[C].name] = n.attributes[C].value;
                      (d || f) &&
                        ((d && ((f && d.__html == f.__html) || d.__html === n.innerHTML)) || (n.innerHTML = (d && d.__html) || ''));
                    }
                    if (
                      ((function Ac(n, t, e, c, o) {
                        var a;
                        for (a in e) 'children' === a || 'key' === a || a in t || w2(n, a, null, e[a], c);
                        for (a in t)
                          (o && 'function' != typeof t[a]) ||
                            'children' === a ||
                            'key' === a ||
                            'value' === a ||
                            'checked' === a ||
                            e[a] === t[a] ||
                            w2(n, a, t[a], e[a], c);
                      })(n, g, h, o, s),
                      d)
                    )
                      t.__k = [];
                    else if (
                      ((C = t.props.children),
                      ye(n, Array.isArray(C) ? C : [C], t, e, c, o && 'foreignObject' !== u, a, i, a ? a[0] : e.__k && i2(e, 0), s),
                      null != a)
                    )
                      for (C = a.length; C--; ) null != a[C] && _e(a[C]);
                    s ||
                      ('value' in g &&
                        void 0 !== (C = g.value) &&
                        (C !== n.value || ('progress' === u && !C) || ('option' === u && C !== h.value)) &&
                        w2(n, 'value', C, h.value, !1),
                      'checked' in g && void 0 !== (C = g.checked) && C !== n.checked && w2(n, 'checked', C, h.checked, !1));
                  }
                  return n;
                })(e.__e, t, e, c, o, a, i, l));
          (f = z.diffed) && f(t);
        } catch (L1) {
          (t.__v = null), (l || null != a) && ((t.__e = s), (t.__h = !!l), (a[a.indexOf(s)] = null)), z.__e(L1, t, e);
        }
      }
      function Ee(n, t) {
        z.__c && z.__c(t, n),
          n.some(function (e) {
            try {
              (n = e.__h),
                (e.__h = []),
                n.some(function (c) {
                  c.call(e);
                });
            } catch (c) {
              z.__e(c, e.__v);
            }
          });
      }
      function Se(n, t, e) {
        try {
          'function' == typeof n ? n(t) : (n.current = t);
        } catch (c) {
          z.__e(c, e);
        }
      }
      function Ae(n, t, e) {
        var c, o;
        if ((z.unmount && z.unmount(n), (c = n.ref) && ((c.current && c.current !== n.__e) || Se(c, null, t)), null != (c = n.__c))) {
          if (c.componentWillUnmount)
            try {
              c.componentWillUnmount();
            } catch (a) {
              z.__e(a, t);
            }
          (c.base = c.__P = null), (n.__c = void 0);
        }
        if ((c = n.__k)) for (o = 0; o < c.length; o++) c[o] && Ae(c[o], t, e || 'function' != typeof n.type);
        e || null == n.__e || _e(n.__e), (n.__ = n.__e = n.__d = void 0);
      }
      function Hc(n, t, e) {
        return this.constructor(n, e);
      }
      function z1(n, t, e) {
        var c, o, a;
        z.__ && z.__(n, t),
          (o = (c = 'function' == typeof e) ? null : (e && e.__k) || t.__k),
          (a = []),
          _3(
            t,
            (n = ((!c && e) || t).__k = m(F, null, [n])),
            o || x2,
            x2,
            void 0 !== t.ownerSVGElement,
            !c && e ? [e] : o ? null : t.firstChild ? a2.call(t.childNodes) : null,
            a,
            !c && e ? e : o ? o.__e : t.firstChild,
            c,
          ),
          Ee(a, n);
      }
      (a2 = Me.slice),
        (z = {
          __e: function (n, t, e, c) {
            for (var o, a, i; (t = t.__); )
              if ((o = t.__c) && !o.__)
                try {
                  if (
                    ((a = o.constructor) && null != a.getDerivedStateFromError && (o.setState(a.getDerivedStateFromError(n)), (i = o.__d)),
                    null != o.componentDidCatch && (o.componentDidCatch(n, c || {}), (i = o.__d)),
                    i)
                  )
                    return (o.__E = o);
                } catch (s) {
                  n = s;
                }
            throw n;
          },
        }),
        (he = 0),
        (me = function (n) {
          return null != n && void 0 === n.constructor;
        }),
        (U1 = !1),
        (o1.prototype.setState = function (n, t) {
          var e;
          (e = null != this.__s && this.__s !== this.state ? this.__s : (this.__s = m1({}, this.state))),
            'function' == typeof n && (n = n(m1({}, e), this.props)),
            n && m1(e, n),
            null != n && this.__v && (t && this._sb.push(t), M3(this));
        }),
        (o1.prototype.forceUpdate = function (n) {
          this.__v && ((this.__e = !0), n && this.__h.push(n), M3(this));
        }),
        (o1.prototype.render = F),
        (D1 = []),
        (Ce = 'function' == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout),
        (k2.__r = 0),
        (ve = 0);
      var I,
        b3,
        He,
        Ne = [],
        E2 = [],
        Re = z.__b,
        Te = z.__r,
        Fe = z.diffed,
        Ve = z.__c,
        Ie = z.unmount;
      function jc() {
        for (var n; (n = Ne.shift()); )
          if (n.__P && n.__H)
            try {
              n.__H.__h.forEach(A2), n.__H.__h.forEach(z3), (n.__H.__h = []);
            } catch (t) {
              (n.__H.__h = []), z.__e(t, n.__v);
            }
      }
      (z.__b = function (n) {
        (I = null), Re && Re(n);
      }),
        (z.__r = function (n) {
          Te && Te(n);
          var t = (I = n.__c).__H;
          t &&
            (b3 === I
              ? ((t.__h = []),
                (I.__h = []),
                t.__.forEach(function (e) {
                  e.__N && (e.__ = e.__N), (e.__V = E2), (e.__N = e.i = void 0);
                }))
              : (t.__h.forEach(A2), t.__h.forEach(z3), (t.__h = []))),
            (b3 = I);
        }),
        (z.diffed = function (n) {
          Fe && Fe(n);
          var t = n.__c;
          t &&
            t.__H &&
            (t.__H.__h.length && ((1 !== Ne.push(t) && He === z.requestAnimationFrame) || ((He = z.requestAnimationFrame) || Uc)(jc)),
            t.__H.__.forEach(function (e) {
              e.i && (e.__H = e.i), e.__V !== E2 && (e.__ = e.__V), (e.i = void 0), (e.__V = E2);
            })),
            (b3 = I = null);
        }),
        (z.__c = function (n, t) {
          t.some(function (e) {
            try {
              e.__h.forEach(A2),
                (e.__h = e.__h.filter(function (c) {
                  return !c.__ || z3(c);
                }));
            } catch (c) {
              t.some(function (o) {
                o.__h && (o.__h = []);
              }),
                (t = []),
                z.__e(c, e.__v);
            }
          }),
            Ve && Ve(n, t);
        }),
        (z.unmount = function (n) {
          Ie && Ie(n);
          var t,
            e = n.__c;
          e &&
            e.__H &&
            (e.__H.__.forEach(function (c) {
              try {
                A2(c);
              } catch (o) {
                t = o;
              }
            }),
            (e.__H = void 0),
            t && z.__e(t, e.__v));
        });
      var Ue = 'function' == typeof requestAnimationFrame;
      function Uc(n) {
        var t,
          e = function () {
            clearTimeout(c), Ue && cancelAnimationFrame(t), setTimeout(n);
          },
          c = setTimeout(e, 100);
        Ue && (t = requestAnimationFrame(e));
      }
      function A2(n) {
        var t = I,
          e = n.__c;
        'function' == typeof e && ((n.__c = void 0), e()), (I = t);
      }
      function z3(n) {
        var t = I;
        (n.__c = n.__()), (I = t);
      }
      function x3(n, t) {
        for (var e in n) if ('__source' !== e && !(e in t)) return !0;
        for (var c in t) if ('__source' !== c && n[c] !== t[c]) return !0;
        return !1;
      }
      function k3(n) {
        this.props = n;
      }
      ((k3.prototype = new o1()).isPureReactComponent = !0),
        (k3.prototype.shouldComponentUpdate = function (n, t) {
          return x3(this.props, n) || x3(this.state, t);
        });
      var qe = z.__b;
      (z.__b = function (n) {
        n.type && n.type.__f && n.ref && ((n.props.ref = n.ref), (n.ref = null)), qe && qe(n);
      }),
        typeof Symbol < 'u' && Symbol.for && Symbol.for('react.forward_ref');
      var Zc = z.__e;
      z.__e = function (n, t, e, c) {
        if (n.then)
          for (var o, a = t; (a = a.__); )
            if ((o = a.__c) && o.__c) return null == t.__e && ((t.__e = e.__e), (t.__k = e.__k)), o.__c(n, t);
        Zc(n, t, e, c);
      };
      var Ze = z.unmount;
      function $e(n, t, e) {
        return (
          n &&
            (n.__c &&
              n.__c.__H &&
              (n.__c.__H.__.forEach(function (c) {
                'function' == typeof c.__c && c.__c();
              }),
              (n.__c.__H = null)),
            null !=
              (n = (function We(n, t) {
                for (var e in t) n[e] = t[e];
                return n;
              })({}, n)).__c && (n.__c.__P === e && (n.__c.__P = t), (n.__c = null)),
            (n.__k =
              n.__k &&
              n.__k.map(function (c) {
                return $e(c, t, e);
              }))),
          n
        );
      }
      function Qe(n, t, e) {
        return (
          n &&
            ((n.__v = null),
            (n.__k =
              n.__k &&
              n.__k.map(function (c) {
                return Qe(c, t, e);
              })),
            n.__c && n.__c.__P === t && (n.__e && e.insertBefore(n.__e, n.__d), (n.__c.__e = !0), (n.__c.__P = e))),
          n
        );
      }
      function L2() {
        (this.__u = 0), (this.t = null), (this.__b = null);
      }
      function Xe(n) {
        var t = n.__.__c;
        return t && t.__a && t.__a(n);
      }
      function s2() {
        (this.u = null), (this.o = null);
      }
      (z.unmount = function (n) {
        var t = n.__c;
        t && t.__R && t.__R(), t && !0 === n.__h && (n.type = null), Ze && Ze(n);
      }),
        ((L2.prototype = new o1()).__c = function (n, t) {
          var e = t.__c,
            c = this;
          null == c.t && (c.t = []), c.t.push(e);
          var o = Xe(c.__v),
            a = !1,
            i = function () {
              a || ((a = !0), (e.__R = null), o ? o(s) : s());
            };
          e.__R = i;
          var s = function () {
              if (!--c.__u) {
                if (c.state.__a) {
                  var f = c.state.__a;
                  c.__v.__k[0] = Qe(f, f.__c.__P, f.__c.__O);
                }
                var d;
                for (c.setState({ __a: (c.__b = null) }); (d = c.t.pop()); ) d.forceUpdate();
              }
            },
            l = !0 === t.__h;
          c.__u++ || l || c.setState({ __a: (c.__b = c.__v.__k[0]) }), n.then(i, i);
        }),
        (L2.prototype.componentWillUnmount = function () {
          this.t = [];
        }),
        (L2.prototype.render = function (n, t) {
          if (this.__b) {
            if (this.__v.__k) {
              var e = document.createElement('div'),
                c = this.__v.__k[0].__c;
              this.__v.__k[0] = $e(this.__b, e, (c.__O = c.__P));
            }
            this.__b = null;
          }
          var o = t.__a && m(F, null, n.fallback);
          return o && (o.__h = null), [m(F, null, t.__a ? null : n.children), o];
        });
      var Je = function (n, t, e) {
        if ((++e[1] === e[0] && n.o.delete(t), n.props.revealOrder && ('t' !== n.props.revealOrder[0] || !n.o.size)))
          for (e = n.u; e; ) {
            for (; e.length > 3; ) e.pop()();
            if (e[1] < e[0]) break;
            n.u = e = e[2];
          }
      };
      function Qc(n) {
        return (
          (this.getChildContext = function () {
            return n.context;
          }),
          n.children
        );
      }
      function Xc(n) {
        var t = this,
          e = n.i;
        (t.componentWillUnmount = function () {
          z1(null, t.l), (t.l = null), (t.i = null);
        }),
          t.i && t.i !== e && t.componentWillUnmount(),
          n.__v
            ? (t.l ||
                ((t.i = e),
                (t.l = {
                  nodeType: 1,
                  parentNode: e,
                  childNodes: [],
                  appendChild: function (c) {
                    this.childNodes.push(c), t.i.appendChild(c);
                  },
                  insertBefore: function (c, o) {
                    this.childNodes.push(c), t.i.appendChild(c);
                  },
                  removeChild: function (c) {
                    this.childNodes.splice(this.childNodes.indexOf(c) >>> 1, 1), t.i.removeChild(c);
                  },
                })),
              z1(m(Qc, { context: t.context }, n.__v), t.l))
            : t.l && t.componentWillUnmount();
      }
      ((s2.prototype = new o1()).__a = function (n) {
        var t = this,
          e = Xe(t.__v),
          c = t.o.get(n);
        return (
          c[0]++,
          function (o) {
            var a = function () {
              t.props.revealOrder ? (c.push(o), Je(t, n, c)) : o();
            };
            e ? e(a) : a();
          }
        );
      }),
        (s2.prototype.render = function (n) {
          (this.u = null), (this.o = new Map());
          var t = p1(n.children);
          n.revealOrder && 'b' === n.revealOrder[0] && t.reverse();
          for (var e = t.length; e--; ) this.o.set(t[e], (this.u = [1, 0, this.u]));
          return n.children;
        }),
        (s2.prototype.componentDidUpdate = s2.prototype.componentDidMount =
          function () {
            var n = this;
            this.o.forEach(function (t, e) {
              Je(n, e, t);
            });
          });
      var tn = (typeof Symbol < 'u' && Symbol.for && Symbol.for('react.element')) || 60103,
        Jc =
          /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,
        Kc = typeof document < 'u',
        to = function (n) {
          return (typeof Symbol < 'u' && 'symbol' == typeof Symbol() ? /fil|che|rad/i : /fil|che|ra/i).test(n);
        };
      (o1.prototype.isReactComponent = {}),
        ['componentWillMount', 'componentWillReceiveProps', 'componentWillUpdate'].forEach(function (n) {
          Object.defineProperty(o1.prototype, n, {
            configurable: !0,
            get: function () {
              return this['UNSAFE_' + n];
            },
            set: function (t) {
              Object.defineProperty(this, n, { configurable: !0, writable: !0, value: t });
            },
          });
        });
      var en = z.event;
      function co() {}
      function oo() {
        return this.cancelBubble;
      }
      function ao() {
        return this.defaultPrevented;
      }
      z.event = function (n) {
        return en && (n = en(n)), (n.persist = co), (n.isPropagationStopped = oo), (n.isDefaultPrevented = ao), (n.nativeEvent = n);
      };
      var cn = {
          configurable: !0,
          get: function () {
            return this.class;
          },
        },
        on = z.vnode;
      z.vnode = function (n) {
        var t = n.type,
          e = n.props,
          c = e;
        if ('string' == typeof t) {
          var o = -1 === t.indexOf('-');
          for (var a in ((c = {}), e)) {
            var i = e[a];
            (Kc && 'children' === a && 'noscript' === t) ||
              ('value' === a && 'defaultValue' in e && null == i) ||
              ('defaultValue' === a && 'value' in e && null == e.value
                ? (a = 'value')
                : 'download' === a && !0 === i
                  ? (i = '')
                  : /ondoubleclick/i.test(a)
                    ? (a = 'ondblclick')
                    : /^onchange(textarea|input)/i.test(a + t) && !to(e.type)
                      ? (a = 'oninput')
                      : /^onfocus$/i.test(a)
                        ? (a = 'onfocusin')
                        : /^onblur$/i.test(a)
                          ? (a = 'onfocusout')
                          : /^on(Ani|Tra|Tou|BeforeInp|Compo)/.test(a)
                            ? (a = a.toLowerCase())
                            : o && Jc.test(a)
                              ? (a = a.replace(/[A-Z0-9]/g, '-$&').toLowerCase())
                              : null === i && (i = void 0),
              /^oninput$/i.test(a) && ((a = a.toLowerCase()), c[a] && (a = 'oninputCapture')),
              (c[a] = i));
          }
          'select' == t &&
            c.multiple &&
            Array.isArray(c.value) &&
            (c.value = p1(e.children).forEach(function (s) {
              s.props.selected = -1 != c.value.indexOf(s.props.value);
            })),
            'select' == t &&
              null != c.defaultValue &&
              (c.value = p1(e.children).forEach(function (s) {
                s.props.selected = c.multiple ? -1 != c.defaultValue.indexOf(s.props.value) : c.defaultValue == s.props.value;
              })),
            (n.props = c),
            e.class != e.className &&
              ((cn.enumerable = 'className' in e),
              null != e.className && (c.class = e.className),
              Object.defineProperty(c, 'className', cn));
        }
        (n.$$typeof = tn), on && on(n);
      };
      var an = z.__r;
      z.__r = function (n) {
        an && an(n);
      };
      const ln = [],
        E3 = new Map();
      function S3(n) {
        ln.push(n),
          E3.forEach(t => {
            fn(t, n);
          });
      }
      function dn(n) {
        let t = E3.get(n);
        if (!t || !t.isConnected) {
          if (((t = n.querySelector('style[data-fullcalendar]')), !t)) {
            (t = document.createElement('style')), t.setAttribute('data-fullcalendar', '');
            const e = (function bo() {
              return (
                void 0 === A3 &&
                  (A3 = (function Oo() {
                    const n = document.querySelector('meta[name="csp-nonce"]');
                    if (n && n.hasAttribute('content')) return n.getAttribute('content');
                    const t = document.querySelector('script[nonce]');
                    return (t && t.nonce) || '';
                  })()),
                A3
              );
            })();
            e && (t.nonce = e);
            const c = n === document ? document.head : n,
              o = n === document ? c.querySelector('script,link[rel=stylesheet],link[as=style],style') : c.firstChild;
            c.insertBefore(t, o);
          }
          E3.set(n, t),
            (function _o(n) {
              for (const t of ln) fn(n, t);
            })(t);
        }
      }
      function fn(n, t) {
        const { sheet: e } = n,
          c = e.cssRules.length;
        t.split('}').forEach((o, a) => {
          (o = o.trim()) && e.insertRule(o + '}', c + a);
        });
      }
      let A3;
      typeof document < 'u' && dn(document),
        S3(
          ':root{--fc-small-font-size:.85em;--fc-page-bg-color:#fff;--fc-neutral-bg-color:hsla(0,0%,82%,.3);--fc-neutral-text-color:grey;--fc-border-color:#ddd;--fc-button-text-color:#fff;--fc-button-bg-color:#2c3e50;--fc-button-border-color:#2c3e50;--fc-button-hover-bg-color:#1e2b37;--fc-button-hover-border-color:#1a252f;--fc-button-active-bg-color:#1a252f;--fc-button-active-border-color:#151e27;--fc-event-bg-color:#3788d8;--fc-event-border-color:#3788d8;--fc-event-text-color:#fff;--fc-event-selected-overlay-color:rgba(0,0,0,.25);--fc-more-link-bg-color:#d0d0d0;--fc-more-link-text-color:inherit;--fc-event-resizer-thickness:8px;--fc-event-resizer-dot-total-width:8px;--fc-event-resizer-dot-border-width:1px;--fc-non-business-color:hsla(0,0%,84%,.3);--fc-bg-event-color:#8fdf82;--fc-bg-event-opacity:0.3;--fc-highlight-color:rgba(188,232,241,.3);--fc-today-bg-color:rgba(255,220,40,.15);--fc-now-indicator-color:red}.fc-not-allowed,.fc-not-allowed .fc-event{cursor:not-allowed}.fc{display:flex;flex-direction:column;font-size:1em}.fc,.fc *,.fc :after,.fc :before{box-sizing:border-box}.fc table{border-collapse:collapse;border-spacing:0;font-size:1em}.fc th{text-align:center}.fc td,.fc th{padding:0;vertical-align:top}.fc a[data-navlink]{cursor:pointer}.fc a[data-navlink]:hover{text-decoration:underline}.fc-direction-ltr{direction:ltr;text-align:left}.fc-direction-rtl{direction:rtl;text-align:right}.fc-theme-standard td,.fc-theme-standard th{border:1px solid var(--fc-border-color)}.fc-liquid-hack td,.fc-liquid-hack th{position:relative}@font-face{font-family:fcicons;font-style:normal;font-weight:400;src:url("data:application/x-font-ttf;charset=utf-8;base64,AAEAAAALAIAAAwAwT1MvMg8SBfAAAAC8AAAAYGNtYXAXVtKNAAABHAAAAFRnYXNwAAAAEAAAAXAAAAAIZ2x5ZgYydxIAAAF4AAAFNGhlYWQUJ7cIAAAGrAAAADZoaGVhB20DzAAABuQAAAAkaG10eCIABhQAAAcIAAAALGxvY2ED4AU6AAAHNAAAABhtYXhwAA8AjAAAB0wAAAAgbmFtZXsr690AAAdsAAABhnBvc3QAAwAAAAAI9AAAACAAAwPAAZAABQAAApkCzAAAAI8CmQLMAAAB6wAzAQkAAAAAAAAAAAAAAAAAAAABEAAAAAAAAAAAAAAAAAAAAABAAADpBgPA/8AAQAPAAEAAAAABAAAAAAAAAAAAAAAgAAAAAAADAAAAAwAAABwAAQADAAAAHAADAAEAAAAcAAQAOAAAAAoACAACAAIAAQAg6Qb//f//AAAAAAAg6QD//f//AAH/4xcEAAMAAQAAAAAAAAAAAAAAAQAB//8ADwABAAAAAAAAAAAAAgAANzkBAAAAAAEAAAAAAAAAAAACAAA3OQEAAAAAAQAAAAAAAAAAAAIAADc5AQAAAAABAWIAjQKeAskAEwAAJSc3NjQnJiIHAQYUFwEWMjc2NCcCnuLiDQ0MJAz/AA0NAQAMJAwNDcni4gwjDQwM/wANIwz/AA0NDCMNAAAAAQFiAI0CngLJABMAACUBNjQnASYiBwYUHwEHBhQXFjI3AZ4BAA0N/wAMJAwNDeLiDQ0MJAyNAQAMIw0BAAwMDSMM4uINIwwNDQAAAAIA4gC3Ax4CngATACcAACUnNzY0JyYiDwEGFB8BFjI3NjQnISc3NjQnJiIPAQYUHwEWMjc2NCcB87e3DQ0MIw3VDQ3VDSMMDQ0BK7e3DQ0MJAzVDQ3VDCQMDQ3zuLcMJAwNDdUNIwzWDAwNIwy4twwkDA0N1Q0jDNYMDA0jDAAAAgDiALcDHgKeABMAJwAAJTc2NC8BJiIHBhQfAQcGFBcWMjchNzY0LwEmIgcGFB8BBwYUFxYyNwJJ1Q0N1Q0jDA0Nt7cNDQwjDf7V1Q0N1QwkDA0Nt7cNDQwkDLfWDCMN1Q0NDCQMt7gMIw0MDNYMIw3VDQ0MJAy3uAwjDQwMAAADAFUAAAOrA1UAMwBoAHcAABMiBgcOAQcOAQcOARURFBYXHgEXHgEXHgEzITI2Nz4BNz4BNz4BNRE0JicuAScuAScuASMFITIWFx4BFx4BFx4BFREUBgcOAQcOAQcOASMhIiYnLgEnLgEnLgE1ETQ2Nz4BNz4BNz4BMxMhMjY1NCYjISIGFRQWM9UNGAwLFQkJDgUFBQUFBQ4JCRULDBgNAlYNGAwLFQkJDgUFBQUFBQ4JCRULDBgN/aoCVgQIBAQHAwMFAQIBAQIBBQMDBwQECAT9qgQIBAQHAwMFAQIBAQIBBQMDBwQECASAAVYRGRkR/qoRGRkRA1UFBAUOCQkVDAsZDf2rDRkLDBUJCA4FBQUFBQUOCQgVDAsZDQJVDRkLDBUJCQ4FBAVVAgECBQMCBwQECAX9qwQJAwQHAwMFAQICAgIBBQMDBwQDCQQCVQUIBAQHAgMFAgEC/oAZEhEZGRESGQAAAAADAFUAAAOrA1UAMwBoAIkAABMiBgcOAQcOAQcOARURFBYXHgEXHgEXHgEzITI2Nz4BNz4BNz4BNRE0JicuAScuAScuASMFITIWFx4BFx4BFx4BFREUBgcOAQcOAQcOASMhIiYnLgEnLgEnLgE1ETQ2Nz4BNz4BNz4BMxMzFRQWMzI2PQEzMjY1NCYrATU0JiMiBh0BIyIGFRQWM9UNGAwLFQkJDgUFBQUFBQ4JCRULDBgNAlYNGAwLFQkJDgUFBQUFBQ4JCRULDBgN/aoCVgQIBAQHAwMFAQIBAQIBBQMDBwQECAT9qgQIBAQHAwMFAQIBAQIBBQMDBwQECASAgBkSEhmAERkZEYAZEhIZgBEZGREDVQUEBQ4JCRUMCxkN/asNGQsMFQkIDgUFBQUFBQ4JCBUMCxkNAlUNGQsMFQkJDgUEBVUCAQIFAwIHBAQIBf2rBAkDBAcDAwUBAgICAgEFAwMHBAMJBAJVBQgEBAcCAwUCAQL+gIASGRkSgBkSERmAEhkZEoAZERIZAAABAOIAjQMeAskAIAAAExcHBhQXFjI/ARcWMjc2NC8BNzY0JyYiDwEnJiIHBhQX4uLiDQ0MJAzi4gwkDA0N4uINDQwkDOLiDCQMDQ0CjeLiDSMMDQ3h4Q0NDCMN4uIMIw0MDOLiDAwNIwwAAAABAAAAAQAAa5n0y18PPPUACwQAAAAAANivOVsAAAAA2K85WwAAAAADqwNVAAAACAACAAAAAAAAAAEAAAPA/8AAAAQAAAAAAAOrAAEAAAAAAAAAAAAAAAAAAAALBAAAAAAAAAAAAAAAAgAAAAQAAWIEAAFiBAAA4gQAAOIEAABVBAAAVQQAAOIAAAAAAAoAFAAeAEQAagCqAOoBngJkApoAAQAAAAsAigADAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAA4ArgABAAAAAAABAAcAAAABAAAAAAACAAcAYAABAAAAAAADAAcANgABAAAAAAAEAAcAdQABAAAAAAAFAAsAFQABAAAAAAAGAAcASwABAAAAAAAKABoAigADAAEECQABAA4ABwADAAEECQACAA4AZwADAAEECQADAA4APQADAAEECQAEAA4AfAADAAEECQAFABYAIAADAAEECQAGAA4AUgADAAEECQAKADQApGZjaWNvbnMAZgBjAGkAYwBvAG4Ac1ZlcnNpb24gMS4wAFYAZQByAHMAaQBvAG4AIAAxAC4AMGZjaWNvbnMAZgBjAGkAYwBvAG4Ac2ZjaWNvbnMAZgBjAGkAYwBvAG4Ac1JlZ3VsYXIAUgBlAGcAdQBsAGEAcmZjaWNvbnMAZgBjAGkAYwBvAG4Ac0ZvbnQgZ2VuZXJhdGVkIGJ5IEljb01vb24uAEYAbwBuAHQAIABnAGUAbgBlAHIAYQB0AGUAZAAgAGIAeQAgAEkAYwBvAE0AbwBvAG4ALgAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=") format("truetype")}.fc-icon{speak:none;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:inline-block;font-family:fcicons!important;font-style:normal;font-variant:normal;font-weight:400;height:1em;line-height:1;text-align:center;text-transform:none;-moz-user-select:none;user-select:none;width:1em}.fc-icon-chevron-left:before{content:"\\e900"}.fc-icon-chevron-right:before{content:"\\e901"}.fc-icon-chevrons-left:before{content:"\\e902"}.fc-icon-chevrons-right:before{content:"\\e903"}.fc-icon-minus-square:before{content:"\\e904"}.fc-icon-plus-square:before{content:"\\e905"}.fc-icon-x:before{content:"\\e906"}.fc .fc-button{border-radius:0;font-family:inherit;font-size:inherit;line-height:inherit;margin:0;overflow:visible;text-transform:none}.fc .fc-button:focus{outline:1px dotted;outline:5px auto -webkit-focus-ring-color}.fc .fc-button{-webkit-appearance:button}.fc .fc-button:not(:disabled){cursor:pointer}.fc .fc-button{background-color:transparent;border:1px solid transparent;border-radius:.25em;display:inline-block;font-size:1em;font-weight:400;line-height:1.5;padding:.4em .65em;text-align:center;-moz-user-select:none;user-select:none;vertical-align:middle}.fc .fc-button:hover{text-decoration:none}.fc .fc-button:focus{box-shadow:0 0 0 .2rem rgba(44,62,80,.25);outline:0}.fc .fc-button:disabled{opacity:.65}.fc .fc-button-primary{background-color:var(--fc-button-bg-color);border-color:var(--fc-button-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:hover{background-color:var(--fc-button-hover-bg-color);border-color:var(--fc-button-hover-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:disabled{background-color:var(--fc-button-bg-color);border-color:var(--fc-button-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:focus{box-shadow:0 0 0 .2rem rgba(76,91,106,.5)}.fc .fc-button-primary:not(:disabled).fc-button-active,.fc .fc-button-primary:not(:disabled):active{background-color:var(--fc-button-active-bg-color);border-color:var(--fc-button-active-border-color);color:var(--fc-button-text-color)}.fc .fc-button-primary:not(:disabled).fc-button-active:focus,.fc .fc-button-primary:not(:disabled):active:focus{box-shadow:0 0 0 .2rem rgba(76,91,106,.5)}.fc .fc-button .fc-icon{font-size:1.5em;vertical-align:middle}.fc .fc-button-group{display:inline-flex;position:relative;vertical-align:middle}.fc .fc-button-group>.fc-button{flex:1 1 auto;position:relative}.fc .fc-button-group>.fc-button.fc-button-active,.fc .fc-button-group>.fc-button:active,.fc .fc-button-group>.fc-button:focus,.fc .fc-button-group>.fc-button:hover{z-index:1}.fc-direction-ltr .fc-button-group>.fc-button:not(:first-child){border-bottom-left-radius:0;border-top-left-radius:0;margin-left:-1px}.fc-direction-ltr .fc-button-group>.fc-button:not(:last-child){border-bottom-right-radius:0;border-top-right-radius:0}.fc-direction-rtl .fc-button-group>.fc-button:not(:first-child){border-bottom-right-radius:0;border-top-right-radius:0;margin-right:-1px}.fc-direction-rtl .fc-button-group>.fc-button:not(:last-child){border-bottom-left-radius:0;border-top-left-radius:0}.fc .fc-toolbar{align-items:center;display:flex;justify-content:space-between}.fc .fc-toolbar.fc-header-toolbar{margin-bottom:1.5em}.fc .fc-toolbar.fc-footer-toolbar{margin-top:1.5em}.fc .fc-toolbar-title{font-size:1.75em;margin:0}.fc-direction-ltr .fc-toolbar>*>:not(:first-child){margin-left:.75em}.fc-direction-rtl .fc-toolbar>*>:not(:first-child){margin-right:.75em}.fc-direction-rtl .fc-toolbar-ltr{flex-direction:row-reverse}.fc .fc-scroller{-webkit-overflow-scrolling:touch;position:relative}.fc .fc-scroller-liquid{height:100%}.fc .fc-scroller-liquid-absolute{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-scroller-harness{direction:ltr;overflow:hidden;position:relative}.fc .fc-scroller-harness-liquid{height:100%}.fc-direction-rtl .fc-scroller-harness>.fc-scroller{direction:rtl}.fc-theme-standard .fc-scrollgrid{border:1px solid var(--fc-border-color)}.fc .fc-scrollgrid,.fc .fc-scrollgrid table{table-layout:fixed;width:100%}.fc .fc-scrollgrid table{border-left-style:hidden;border-right-style:hidden;border-top-style:hidden}.fc .fc-scrollgrid{border-bottom-width:0;border-collapse:separate;border-right-width:0}.fc .fc-scrollgrid-liquid{height:100%}.fc .fc-scrollgrid-section,.fc .fc-scrollgrid-section table,.fc .fc-scrollgrid-section>td{height:1px}.fc .fc-scrollgrid-section-liquid>td{height:100%}.fc .fc-scrollgrid-section>*{border-left-width:0;border-top-width:0}.fc .fc-scrollgrid-section-footer>*,.fc .fc-scrollgrid-section-header>*{border-bottom-width:0}.fc .fc-scrollgrid-section-body table,.fc .fc-scrollgrid-section-footer table{border-bottom-style:hidden}.fc .fc-scrollgrid-section-sticky>*{background:var(--fc-page-bg-color);position:sticky;z-index:3}.fc .fc-scrollgrid-section-header.fc-scrollgrid-section-sticky>*{top:0}.fc .fc-scrollgrid-section-footer.fc-scrollgrid-section-sticky>*{bottom:0}.fc .fc-scrollgrid-sticky-shim{height:1px;margin-bottom:-1px}.fc-sticky{position:sticky}.fc .fc-view-harness{flex-grow:1;position:relative}.fc .fc-view-harness-active>.fc-view{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-col-header-cell-cushion{display:inline-block;padding:2px 4px}.fc .fc-bg-event,.fc .fc-highlight,.fc .fc-non-business{bottom:0;left:0;position:absolute;right:0;top:0}.fc .fc-non-business{background:var(--fc-non-business-color)}.fc .fc-bg-event{background:var(--fc-bg-event-color);opacity:var(--fc-bg-event-opacity)}.fc .fc-bg-event .fc-event-title{font-size:var(--fc-small-font-size);font-style:italic;margin:.5em}.fc .fc-highlight{background:var(--fc-highlight-color)}.fc .fc-cell-shaded,.fc .fc-day-disabled{background:var(--fc-neutral-bg-color)}a.fc-event,a.fc-event:hover{text-decoration:none}.fc-event.fc-event-draggable,.fc-event[href]{cursor:pointer}.fc-event .fc-event-main{position:relative;z-index:2}.fc-event-dragging:not(.fc-event-selected){opacity:.75}.fc-event-dragging.fc-event-selected{box-shadow:0 2px 7px rgba(0,0,0,.3)}.fc-event .fc-event-resizer{display:none;position:absolute;z-index:4}.fc-event-selected .fc-event-resizer,.fc-event:hover .fc-event-resizer{display:block}.fc-event-selected .fc-event-resizer{background:var(--fc-page-bg-color);border-color:inherit;border-radius:calc(var(--fc-event-resizer-dot-total-width)/2);border-style:solid;border-width:var(--fc-event-resizer-dot-border-width);height:var(--fc-event-resizer-dot-total-width);width:var(--fc-event-resizer-dot-total-width)}.fc-event-selected .fc-event-resizer:before{bottom:-20px;content:"";left:-20px;position:absolute;right:-20px;top:-20px}.fc-event-selected,.fc-event:focus{box-shadow:0 2px 5px rgba(0,0,0,.2)}.fc-event-selected:before,.fc-event:focus:before{bottom:0;content:"";left:0;position:absolute;right:0;top:0;z-index:3}.fc-event-selected:after,.fc-event:focus:after{background:var(--fc-event-selected-overlay-color);bottom:-1px;content:"";left:-1px;position:absolute;right:-1px;top:-1px;z-index:1}.fc-h-event{background-color:var(--fc-event-bg-color);border:1px solid var(--fc-event-border-color);display:block}.fc-h-event .fc-event-main{color:var(--fc-event-text-color)}.fc-h-event .fc-event-main-frame{display:flex}.fc-h-event .fc-event-time{max-width:100%;overflow:hidden}.fc-h-event .fc-event-title-container{flex-grow:1;flex-shrink:1;min-width:0}.fc-h-event .fc-event-title{display:inline-block;left:0;max-width:100%;overflow:hidden;right:0;vertical-align:top}.fc-h-event.fc-event-selected:before{bottom:-10px;top:-10px}.fc-direction-ltr .fc-daygrid-block-event:not(.fc-event-start),.fc-direction-rtl .fc-daygrid-block-event:not(.fc-event-end){border-bottom-left-radius:0;border-left-width:0;border-top-left-radius:0}.fc-direction-ltr .fc-daygrid-block-event:not(.fc-event-end),.fc-direction-rtl .fc-daygrid-block-event:not(.fc-event-start){border-bottom-right-radius:0;border-right-width:0;border-top-right-radius:0}.fc-h-event:not(.fc-event-selected) .fc-event-resizer{bottom:0;top:0;width:var(--fc-event-resizer-thickness)}.fc-direction-ltr .fc-h-event:not(.fc-event-selected) .fc-event-resizer-start,.fc-direction-rtl .fc-h-event:not(.fc-event-selected) .fc-event-resizer-end{cursor:w-resize;left:calc(var(--fc-event-resizer-thickness)*-.5)}.fc-direction-ltr .fc-h-event:not(.fc-event-selected) .fc-event-resizer-end,.fc-direction-rtl .fc-h-event:not(.fc-event-selected) .fc-event-resizer-start{cursor:e-resize;right:calc(var(--fc-event-resizer-thickness)*-.5)}.fc-h-event.fc-event-selected .fc-event-resizer{margin-top:calc(var(--fc-event-resizer-dot-total-width)*-.5);top:50%}.fc-direction-ltr .fc-h-event.fc-event-selected .fc-event-resizer-start,.fc-direction-rtl .fc-h-event.fc-event-selected .fc-event-resizer-end{left:calc(var(--fc-event-resizer-dot-total-width)*-.5)}.fc-direction-ltr .fc-h-event.fc-event-selected .fc-event-resizer-end,.fc-direction-rtl .fc-h-event.fc-event-selected .fc-event-resizer-start{right:calc(var(--fc-event-resizer-dot-total-width)*-.5)}.fc .fc-popover{box-shadow:0 2px 6px rgba(0,0,0,.15);position:absolute;z-index:9999}.fc .fc-popover-header{align-items:center;display:flex;flex-direction:row;justify-content:space-between;padding:3px 4px}.fc .fc-popover-title{margin:0 2px}.fc .fc-popover-close{cursor:pointer;font-size:1.1em;opacity:.65}.fc-theme-standard .fc-popover{background:var(--fc-page-bg-color);border:1px solid var(--fc-border-color)}.fc-theme-standard .fc-popover-header{background:var(--fc-neutral-bg-color)}',
        );
      class L3 {
        constructor(t) {
          (this.drainedOption = t), (this.isRunning = !1), (this.isDirty = !1), (this.pauseDepths = {}), (this.timeoutId = 0);
        }
        request(t) {
          (this.isDirty = !0),
            this.isPaused() ||
              (this.clearTimeout(), null == t ? this.tryDrain() : (this.timeoutId = setTimeout(this.tryDrain.bind(this), t)));
        }
        pause(t = '') {
          let { pauseDepths: e } = this;
          (e[t] = (e[t] || 0) + 1), this.clearTimeout();
        }
        resume(t = '', e) {
          let { pauseDepths: c } = this;
          t in c && (e ? delete c[t] : ((c[t] -= 1), c[t] <= 0 && delete c[t]), this.tryDrain());
        }
        isPaused() {
          return Object.keys(this.pauseDepths).length;
        }
        tryDrain() {
          if (!this.isRunning && !this.isPaused()) {
            for (this.isRunning = !0; this.isDirty; ) (this.isDirty = !1), this.drained();
            this.isRunning = !1;
          }
        }
        clear() {
          this.clearTimeout(), (this.isDirty = !1), (this.pauseDepths = {});
        }
        clearTimeout() {
          this.timeoutId && (clearTimeout(this.timeoutId), (this.timeoutId = 0));
        }
        drained() {
          this.drainedOption && this.drainedOption();
        }
      }
      function D3(n) {
        n.parentNode && n.parentNode.removeChild(n);
      }
      function t1(n, t) {
        if (n.closest) return n.closest(t);
        if (!document.documentElement.contains(n)) return null;
        do {
          if (un(n, t)) return n;
          n = n.parentElement || n.parentNode;
        } while (null !== n && 1 === n.nodeType);
        return null;
      }
      function un(n, t) {
        return (n.matches || n.matchesSelector || n.msMatchesSelector).call(n, t);
      }
      const yo = /(top|left|right|bottom|width|height)$/i;
      function l2(n, t) {
        for (let e in t) gn(n, e, t[e]);
      }
      function gn(n, t, e) {
        n.style[t] = null == e ? '' : 'number' == typeof e && yo.test(t) ? `${e}px` : e;
      }
      function hn(n) {
        var t, e;
        return null !== (e = null === (t = n.composedPath) || void 0 === t ? void 0 : t.call(n)[0]) && void 0 !== e ? e : n.target;
      }
      let mn = 0;
      function D2() {
        return (mn += 1), 'fc-dom-' + mn;
      }
      function H2(n) {
        n.preventDefault();
      }
      function pn(n, t, e, c) {
        let o = (function xo(n, t) {
          return e => {
            let c = t1(e.target, n);
            c && t.call(c, e, c);
          };
        })(e, c);
        return (
          n.addEventListener(t, o),
          () => {
            n.removeEventListener(t, o);
          }
        );
      }
      const Cn = ['webkitTransitionEnd', 'otransitionend', 'oTransitionEnd', 'msTransitionEnd', 'transitionend'];
      function vn(n) {
        return Object.assign({ onClick: n }, Mn(n));
      }
      function Mn(n) {
        return {
          tabIndex: 0,
          onKeyDown(t) {
            ('Enter' === t.key || ' ' === t.key) && (n(t), t.preventDefault());
          },
        };
      }
      let _n = 0;
      function N1() {
        return (_n += 1), String(_n);
      }
      function H3() {
        document.body.classList.add('fc-not-allowed');
      }
      function N3() {
        document.body.classList.remove('fc-not-allowed');
      }
      function No(n, t, e) {
        return e.func
          ? e.func(n, t)
          : (function Ro(n, t) {
              return n || t
                ? null == t
                  ? -1
                  : null == n
                    ? 1
                    : 'string' == typeof n || 'string' == typeof t
                      ? String(n).localeCompare(String(t))
                      : n - t
                : 0;
            })(n[e.field], t[e.field]) * (e.order || 1);
      }
      function W1(n, t) {
        let e = String(n);
        return '000'.substr(0, t - e.length) + e;
      }
      function d2(n, t, e) {
        return 'function' == typeof n ? n(...t) : 'string' == typeof n ? t.reduce((c, o, a) => c.replace('$' + a, o || ''), n) : e;
      }
      function To(n, t) {
        return n - t;
      }
      function N2(n) {
        return n % 1 == 0;
      }
      function Fo(n) {
        let t = n.querySelector('.fc-scrollgrid-shrink-frame'),
          e = n.querySelector('.fc-scrollgrid-shrink-cushion');
        if (!t) throw new Error('needs fc-scrollgrid-shrink-frame className');
        if (!e) throw new Error('needs fc-scrollgrid-shrink-cushion className');
        return n.getBoundingClientRect().width - t.getBoundingClientRect().width + e.getBoundingClientRect().width;
      }
      const bn = ['years', 'months', 'days', 'milliseconds'],
        Vo = /^(-?)(?:(\d+)\.)?(\d+):(\d\d)(?::(\d\d)(?:\.(\d\d\d))?)?/;
      function L(n, t) {
        return 'string' == typeof n
          ? (function Io(n) {
              let t = Vo.exec(n);
              if (t) {
                let e = t[1] ? -1 : 1;
                return {
                  years: 0,
                  months: 0,
                  days: e * (t[2] ? parseInt(t[2], 10) : 0),
                  milliseconds:
                    e *
                    (60 * (t[3] ? parseInt(t[3], 10) : 0) * 60 * 1e3 +
                      60 * (t[4] ? parseInt(t[4], 10) : 0) * 1e3 +
                      1e3 * (t[5] ? parseInt(t[5], 10) : 0) +
                      (t[6] ? parseInt(t[6], 10) : 0)),
                };
              }
              return null;
            })(n)
          : 'object' == typeof n && n
            ? On(n)
            : 'number' == typeof n
              ? On({ [t || 'milliseconds']: n })
              : null;
      }
      function On(n) {
        let t = {
            years: n.years || n.year || 0,
            months: n.months || n.month || 0,
            days: n.days || n.day || 0,
            milliseconds:
              60 * (n.hours || n.hour || 0) * 60 * 1e3 +
              60 * (n.minutes || n.minute || 0) * 1e3 +
              1e3 * (n.seconds || n.second || 0) +
              (n.milliseconds || n.millisecond || n.ms || 0),
          },
          e = n.weeks || n.week;
        return e && ((t.days += 7 * e), (t.specifiedWeeks = !0)), t;
      }
      function R3(n, t) {
        return {
          years: n.years + t.years,
          months: n.months + t.months,
          days: n.days + t.days,
          milliseconds: n.milliseconds + t.milliseconds,
        };
      }
      function q1(n) {
        return r1(n) / 864e5;
      }
      function r1(n) {
        return 31536e6 * n.years + 2592e6 * n.months + 864e5 * n.days + n.milliseconds;
      }
      function T3(n, t) {
        let e = null;
        for (let c = 0; c < bn.length; c += 1) {
          let o = bn[c];
          if (t[o]) {
            let a = n[o] / t[o];
            if (!N2(a) || (null !== e && e !== a)) return null;
            e = a;
          } else if (n[o]) return null;
        }
        return e;
      }
      function F3(n) {
        let t = n.milliseconds;
        if (t) {
          if (t % 1e3 != 0) return { unit: 'millisecond', value: t };
          if (t % 6e4 != 0) return { unit: 'second', value: t / 1e3 };
          if (t % 36e5 != 0) return { unit: 'minute', value: t / 6e4 };
          if (t) return { unit: 'hour', value: t / 36e5 };
        }
        return n.days
          ? n.specifiedWeeks && n.days % 7 == 0
            ? { unit: 'week', value: n.days / 7 }
            : { unit: 'day', value: n.days }
          : n.months
            ? { unit: 'month', value: n.months }
            : n.years
              ? { unit: 'year', value: n.years }
              : { unit: 'millisecond', value: 0 };
      }
      function u1(n, t, e) {
        if (n === t) return !0;
        let o,
          c = n.length;
        if (c !== t.length) return !1;
        for (o = 0; o < c; o += 1) if (!(e ? e(n[o], t[o]) : n[o] === t[o])) return !1;
        return !0;
      }
      const Pn = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
      function zn(n, t) {
        let e = k1(n);
        return (e[2] += 7 * t), a1(e);
      }
      function e1(n, t) {
        let e = k1(n);
        return (e[2] += t), a1(e);
      }
      function x1(n, t) {
        let e = k1(n);
        return (e[6] += t), a1(e);
      }
      function w1(n, t) {
        return (t.valueOf() - n.valueOf()) / 864e5;
      }
      function R2(n, t) {
        return E1(n) === E1(t) ? Math.round(w1(n, t)) : null;
      }
      function V(n) {
        return a1([n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()]);
      }
      function V3(n, t, e, c) {
        let o = a1([t, 0, 1 + n9(t, e, c)]),
          a = V(n),
          i = Math.round(w1(o, a));
        return Math.floor(i / 7) + 1;
      }
      function n9(n, t, e) {
        let c = 7 + t - e;
        return (-(7 + a1([n, 0, c]).getUTCDay() - t) % 7) + c - 1;
      }
      function yn(n) {
        return [n.getFullYear(), n.getMonth(), n.getDate(), n.getHours(), n.getMinutes(), n.getSeconds(), n.getMilliseconds()];
      }
      function xn(n) {
        return new Date(n[0], n[1] || 0, null == n[2] ? 1 : n[2], n[3] || 0, n[4] || 0, n[5] || 0);
      }
      function k1(n) {
        return [
          n.getUTCFullYear(),
          n.getUTCMonth(),
          n.getUTCDate(),
          n.getUTCHours(),
          n.getUTCMinutes(),
          n.getUTCSeconds(),
          n.getUTCMilliseconds(),
        ];
      }
      function a1(n) {
        return 1 === n.length && (n = n.concat([0])), new Date(Date.UTC(...n));
      }
      function wn(n) {
        return !isNaN(n.valueOf());
      }
      function E1(n) {
        return 1e3 * n.getUTCHours() * 60 * 60 + 1e3 * n.getUTCMinutes() * 60 + 1e3 * n.getUTCSeconds() + n.getUTCMilliseconds();
      }
      function kn(n, t, e = !1) {
        let c = n.toISOString();
        return (
          (c = c.replace('.000', '')),
          e && (c = c.replace('T00:00:00Z', '')),
          c.length > 10 && (null == t ? (c = c.replace('Z', '')) : 0 !== t && (c = c.replace('Z', B3(t, !0)))),
          c
        );
      }
      function I3(n) {
        return n.toISOString().replace(/T.*$/, '');
      }
      function o9(n) {
        return W1(n.getUTCHours(), 2) + ':' + W1(n.getUTCMinutes(), 2) + ':' + W1(n.getUTCSeconds(), 2);
      }
      function B3(n, t = !1) {
        let e = n < 0 ? '-' : '+',
          c = Math.abs(n),
          o = Math.floor(c / 60),
          a = Math.round(c % 60);
        return t ? `${e + W1(o, 2)}:${W1(a, 2)}` : `GMT${e}${o}${a ? `:${W1(a, 2)}` : ''}`;
      }
      function x(n, t, e) {
        let c, o;
        return function (...a) {
          if (c) {
            if (!u1(c, a)) {
              e && e(o);
              let i = n.apply(this, a);
              (!t || !t(i, o)) && (o = i);
            }
          } else o = n.apply(this, a);
          return (c = a), o;
        };
      }
      function T2(n, t, e) {
        let c, o;
        return a => {
          if (c) {
            if (!g1(c, a)) {
              e && e(o);
              let i = n.call(this, a);
              (!t || !t(i, o)) && (o = i);
            }
          } else o = n.call(this, a);
          return (c = a), o;
        };
      }
      const En = { week: 3, separator: 0, omitZeroMinute: 0, meridiem: 0, omitCommas: 0 },
        F2 = { timeZoneName: 7, era: 6, year: 5, month: 4, day: 2, weekday: 2, hour: 1, minute: 1, second: 1 },
        V2 = /\s*([ap])\.?m\.?/i,
        a9 = /,/g,
        r9 = /\s+/g,
        i9 = /\u200e/g,
        s9 = /UTC|GMT/;
      class l9 {
        constructor(t) {
          let e = {},
            c = {},
            o = 0;
          for (let a in t) a in En ? ((c[a] = t[a]), (o = Math.max(En[a], o))) : ((e[a] = t[a]), a in F2 && (o = Math.max(F2[a], o)));
          (this.standardDateProps = e), (this.extendedSettings = c), (this.severity = o), (this.buildFormattingFunc = x(Sn));
        }
        format(t, e) {
          return this.buildFormattingFunc(this.standardDateProps, this.extendedSettings, e)(t);
        }
        formatRange(t, e, c, o) {
          let { standardDateProps: a, extendedSettings: i } = this,
            s = (function m9(n, t, e) {
              return e.getMarkerYear(n) !== e.getMarkerYear(t)
                ? 5
                : e.getMarkerMonth(n) !== e.getMarkerMonth(t)
                  ? 4
                  : e.getMarkerDay(n) !== e.getMarkerDay(t)
                    ? 2
                    : E1(n) !== E1(t)
                      ? 1
                      : 0;
            })(t.marker, e.marker, c.calendarSystem);
          if (!s) return this.format(t, c);
          let l = s;
          l > 1 &&
            ('numeric' === a.year || '2-digit' === a.year) &&
            ('numeric' === a.month || '2-digit' === a.month) &&
            ('numeric' === a.day || '2-digit' === a.day) &&
            (l = 1);
          let f = this.format(t, c),
            d = this.format(e, c);
          if (f === d) return f;
          let h = (function p9(n, t) {
              let e = {};
              for (let c in n) (!(c in F2) || F2[c] <= t) && (e[c] = n[c]);
              return e;
            })(a, l),
            g = Sn(h, i, c),
            u = g(t),
            C = g(e),
            M = (function C9(n, t, e, c) {
              let o = 0;
              for (; o < n.length; ) {
                let a = n.indexOf(t, o);
                if (-1 === a) break;
                let i = n.substr(0, a);
                o = a + t.length;
                let s = n.substr(o),
                  l = 0;
                for (; l < e.length; ) {
                  let f = e.indexOf(c, l);
                  if (-1 === f) break;
                  let d = e.substr(0, f);
                  l = f + c.length;
                  let h = e.substr(l);
                  if (i === d && s === h) return { before: i, after: s };
                }
              }
              return null;
            })(f, u, d, C),
            v = i.separator || o || c.defaultSeparator || '';
          return M ? M.before + u + v + C + M.after : f + v + d;
        }
        getLargestUnit() {
          switch (this.severity) {
            case 7:
            case 6:
            case 5:
              return 'year';
            case 4:
              return 'month';
            case 3:
              return 'week';
            case 2:
              return 'day';
            default:
              return 'time';
          }
        }
      }
      function Sn(n, t, e) {
        let c = Object.keys(n).length;
        return 1 === c && 'short' === n.timeZoneName
          ? o => B3(o.timeZoneOffset)
          : 0 === c && t.week
            ? o =>
                (function h9(n, t, e, c, o) {
                  let a = [];
                  return (
                    'long' === o ? a.push(e) : ('short' === o || 'narrow' === o) && a.push(t),
                    ('long' === o || 'short' === o) && a.push(' '),
                    a.push(c.simpleNumberFormat.format(n)),
                    'rtl' === c.options.direction && a.reverse(),
                    a.join('')
                  );
                })(e.computeWeekNumber(o.marker), e.weekText, e.weekTextLong, e.locale, t.week)
            : (function d9(n, t, e) {
                (n = Object.assign({}, n)),
                  (t = Object.assign({}, t)),
                  (function f9(n, t) {
                    n.timeZoneName && (n.hour || (n.hour = '2-digit'), n.minute || (n.minute = '2-digit')),
                      'long' === n.timeZoneName && (n.timeZoneName = 'short'),
                      t.omitZeroMinute && (n.second || n.millisecond) && delete t.omitZeroMinute;
                  })(n, t),
                  (n.timeZone = 'UTC');
                let o,
                  c = new Intl.DateTimeFormat(e.locale.codes, n);
                if (t.omitZeroMinute) {
                  let a = Object.assign({}, n);
                  delete a.minute, (o = new Intl.DateTimeFormat(e.locale.codes, a));
                }
                return a => {
                  let s,
                    { marker: i } = a;
                  return (
                    (s = o && !i.getUTCMinutes() ? o : c),
                    (function u9(n, t, e, c, o) {
                      return (
                        (n = n.replace(i9, '')),
                        'short' === e.timeZoneName &&
                          (n = (function g9(n, t) {
                            let e = !1;
                            return (n = n.replace(s9, () => ((e = !0), t))), e || (n += ` ${t}`), n;
                          })(n, 'UTC' === o.timeZone || null == t.timeZoneOffset ? 'UTC' : B3(t.timeZoneOffset))),
                        c.omitCommas && (n = n.replace(a9, '').trim()),
                        c.omitZeroMinute && (n = n.replace(':00', '')),
                        !1 === c.meridiem
                          ? (n = n.replace(V2, '').trim())
                          : 'narrow' === c.meridiem
                            ? (n = n.replace(V2, (a, i) => i.toLocaleLowerCase()))
                            : 'short' === c.meridiem
                              ? (n = n.replace(V2, (a, i) => `${i.toLocaleLowerCase()}m`))
                              : 'lowercase' === c.meridiem && (n = n.replace(V2, a => a.toLocaleLowerCase())),
                        (n = (n = n.replace(r9, ' ')).trim())
                      );
                    })(s.format(i), a, n, t, e)
                  );
                };
              })(n, t, e);
      }
      function An(n, t) {
        let e = t.markerToArray(n.marker);
        return {
          marker: n.marker,
          timeZoneOffset: n.timeZoneOffset,
          array: e,
          year: e[0],
          month: e[1],
          day: e[2],
          hour: e[3],
          minute: e[4],
          second: e[5],
          millisecond: e[6],
        };
      }
      function I2(n, t, e, c) {
        let o = An(n, e.calendarSystem);
        return {
          date: o,
          start: o,
          end: t ? An(t, e.calendarSystem) : null,
          timeZone: e.timeZone,
          localeCodes: e.locale.codes,
          defaultSeparator: c || e.defaultSeparator,
        };
      }
      class v9 {
        constructor(t) {
          this.cmdStr = t;
        }
        format(t, e, c) {
          return e.cmdFormatter(this.cmdStr, I2(t, null, e, c));
        }
        formatRange(t, e, c, o) {
          return c.cmdFormatter(this.cmdStr, I2(t, e, c, o));
        }
      }
      class M9 {
        constructor(t) {
          this.func = t;
        }
        format(t, e, c) {
          return this.func(I2(t, null, e, c));
        }
        formatRange(t, e, c, o) {
          return this.func(I2(t, e, c, o));
        }
      }
      function U(n) {
        return 'object' == typeof n && n ? new l9(n) : 'string' == typeof n ? new v9(n) : 'function' == typeof n ? new M9(n) : null;
      }
      const Ln = {
          navLinkDayClick: p,
          navLinkWeekClick: p,
          duration: L,
          bootstrapFontAwesome: p,
          buttonIcons: p,
          customButtons: p,
          defaultAllDayEventDuration: L,
          defaultTimedEventDuration: L,
          nextDayThreshold: L,
          scrollTime: L,
          scrollTimeReset: Boolean,
          slotMinTime: L,
          slotMaxTime: L,
          dayPopoverFormat: U,
          slotDuration: L,
          snapDuration: L,
          headerToolbar: p,
          footerToolbar: p,
          defaultRangeSeparator: String,
          titleRangeSeparator: String,
          forceEventDuration: Boolean,
          dayHeaders: Boolean,
          dayHeaderFormat: U,
          dayHeaderClassNames: p,
          dayHeaderContent: p,
          dayHeaderDidMount: p,
          dayHeaderWillUnmount: p,
          dayCellClassNames: p,
          dayCellContent: p,
          dayCellDidMount: p,
          dayCellWillUnmount: p,
          initialView: String,
          aspectRatio: Number,
          weekends: Boolean,
          weekNumberCalculation: p,
          weekNumbers: Boolean,
          weekNumberClassNames: p,
          weekNumberContent: p,
          weekNumberDidMount: p,
          weekNumberWillUnmount: p,
          editable: Boolean,
          viewClassNames: p,
          viewDidMount: p,
          viewWillUnmount: p,
          nowIndicator: Boolean,
          nowIndicatorClassNames: p,
          nowIndicatorContent: p,
          nowIndicatorDidMount: p,
          nowIndicatorWillUnmount: p,
          showNonCurrentDates: Boolean,
          lazyFetching: Boolean,
          startParam: String,
          endParam: String,
          timeZoneParam: String,
          timeZone: String,
          locales: p,
          locale: p,
          themeSystem: String,
          dragRevertDuration: Number,
          dragScroll: Boolean,
          allDayMaintainDuration: Boolean,
          unselectAuto: Boolean,
          dropAccept: p,
          eventOrder: function Do(n) {
            let c,
              o,
              t = [],
              e = [];
            for (
              'string' == typeof n ? (e = n.split(/\s*,\s*/)) : 'function' == typeof n ? (e = [n]) : Array.isArray(n) && (e = n), c = 0;
              c < e.length;
              c += 1
            )
              (o = e[c]),
                'string' == typeof o
                  ? t.push('-' === o.charAt(0) ? { field: o.substring(1), order: -1 } : { field: o, order: 1 })
                  : 'function' == typeof o && t.push({ func: o });
            return t;
          },
          eventOrderStrict: Boolean,
          handleWindowResize: Boolean,
          windowResizeDelay: Number,
          longPressDelay: Number,
          eventDragMinDistance: Number,
          expandRows: Boolean,
          height: p,
          contentHeight: p,
          direction: String,
          weekNumberFormat: U,
          eventResizableFromStart: Boolean,
          displayEventTime: Boolean,
          displayEventEnd: Boolean,
          weekText: String,
          weekTextLong: String,
          progressiveEventRendering: Boolean,
          businessHours: p,
          initialDate: p,
          now: p,
          eventDataTransform: p,
          stickyHeaderDates: p,
          stickyFooterScrollbar: p,
          viewHeight: p,
          defaultAllDay: Boolean,
          eventSourceFailure: p,
          eventSourceSuccess: p,
          eventDisplay: String,
          eventStartEditable: Boolean,
          eventDurationEditable: Boolean,
          eventOverlap: p,
          eventConstraint: p,
          eventAllow: p,
          eventBackgroundColor: String,
          eventBorderColor: String,
          eventTextColor: String,
          eventColor: String,
          eventClassNames: p,
          eventContent: p,
          eventDidMount: p,
          eventWillUnmount: p,
          selectConstraint: p,
          selectOverlap: p,
          selectAllow: p,
          droppable: Boolean,
          unselectCancel: String,
          slotLabelFormat: p,
          slotLaneClassNames: p,
          slotLaneContent: p,
          slotLaneDidMount: p,
          slotLaneWillUnmount: p,
          slotLabelClassNames: p,
          slotLabelContent: p,
          slotLabelDidMount: p,
          slotLabelWillUnmount: p,
          dayMaxEvents: p,
          dayMaxEventRows: p,
          dayMinWidth: Number,
          slotLabelInterval: L,
          allDayText: String,
          allDayClassNames: p,
          allDayContent: p,
          allDayDidMount: p,
          allDayWillUnmount: p,
          slotMinWidth: Number,
          navLinks: Boolean,
          eventTimeFormat: U,
          rerenderDelay: Number,
          moreLinkText: p,
          moreLinkHint: p,
          selectMinDistance: Number,
          selectable: Boolean,
          selectLongPressDelay: Number,
          eventLongPressDelay: Number,
          selectMirror: Boolean,
          eventMaxStack: Number,
          eventMinHeight: Number,
          eventMinWidth: Number,
          eventShortHeight: Number,
          slotEventOverlap: Boolean,
          plugins: p,
          firstDay: Number,
          dayCount: Number,
          dateAlignment: String,
          dateIncrement: L,
          hiddenDays: p,
          fixedWeekCount: Boolean,
          validRange: p,
          visibleRange: p,
          titleFormat: p,
          eventInteractive: Boolean,
          noEventsText: String,
          viewHint: p,
          navLinkHint: p,
          closeHint: String,
          timeHint: String,
          eventHint: String,
          moreLinkClick: p,
          moreLinkClassNames: p,
          moreLinkContent: p,
          moreLinkDidMount: p,
          moreLinkWillUnmount: p,
          monthStartFormat: U,
          handleCustomRendering: p,
          customRenderingMetaMap: p,
          customRenderingReplaces: Boolean,
        },
        f2 = {
          eventDisplay: 'auto',
          defaultRangeSeparator: ' - ',
          titleRangeSeparator: ' \u2013 ',
          defaultTimedEventDuration: '01:00:00',
          defaultAllDayEventDuration: { day: 1 },
          forceEventDuration: !1,
          nextDayThreshold: '00:00:00',
          dayHeaders: !0,
          initialView: '',
          aspectRatio: 1.35,
          headerToolbar: { start: 'title', center: '', end: 'today prev,next' },
          weekends: !0,
          weekNumbers: !1,
          weekNumberCalculation: 'local',
          editable: !1,
          nowIndicator: !1,
          scrollTime: '06:00:00',
          scrollTimeReset: !0,
          slotMinTime: '00:00:00',
          slotMaxTime: '24:00:00',
          showNonCurrentDates: !0,
          lazyFetching: !0,
          startParam: 'start',
          endParam: 'end',
          timeZoneParam: 'timeZone',
          timeZone: 'local',
          locales: [],
          locale: '',
          themeSystem: 'standard',
          dragRevertDuration: 500,
          dragScroll: !0,
          allDayMaintainDuration: !1,
          unselectAuto: !0,
          dropAccept: '*',
          eventOrder: 'start,-duration,allDay,title',
          dayPopoverFormat: { month: 'long', day: 'numeric', year: 'numeric' },
          handleWindowResize: !0,
          windowResizeDelay: 100,
          longPressDelay: 1e3,
          eventDragMinDistance: 5,
          expandRows: !1,
          navLinks: !1,
          selectable: !1,
          eventMinHeight: 15,
          eventMinWidth: 30,
          eventShortHeight: 30,
          monthStartFormat: { month: 'long', day: 'numeric' },
        },
        Dn = {
          datesSet: p,
          eventsSet: p,
          eventAdd: p,
          eventChange: p,
          eventRemove: p,
          windowResize: p,
          eventClick: p,
          eventMouseEnter: p,
          eventMouseLeave: p,
          select: p,
          unselect: p,
          loading: p,
          _unmount: p,
          _beforeprint: p,
          _afterprint: p,
          _noEventDrop: p,
          _noEventResize: p,
          _resize: p,
          _scrollRequest: p,
        },
        Hn = { buttonText: p, buttonHints: p, views: p, plugins: p, initialEvents: p, events: p, eventSources: p },
        R1 = {
          headerToolbar: T1,
          footerToolbar: T1,
          buttonText: T1,
          buttonHints: T1,
          buttonIcons: T1,
          dateIncrement: T1,
          plugins: B2,
          events: B2,
          eventSources: B2,
          resources: B2,
        };
      function T1(n, t) {
        return 'object' == typeof n && 'object' == typeof t && n && t ? g1(n, t) : n === t;
      }
      function B2(n, t) {
        return Array.isArray(n) && Array.isArray(t) ? u1(n, t) : n === t;
      }
      const _9 = {
        type: String,
        component: p,
        buttonText: String,
        buttonTextKey: String,
        dateProfileGeneratorClass: p,
        usesMinMaxTime: Boolean,
        classNames: p,
        content: p,
        didMount: p,
        willUnmount: p,
      };
      function j3(n) {
        return U3(n, R1);
      }
      function j2(n, t) {
        let e = {},
          c = {};
        for (let o in t) o in n && (e[o] = t[o](n[o]));
        for (let o in n) o in t || (c[o] = n[o]);
        return { refined: e, extra: c };
      }
      function p(n) {
        return n;
      }
      const { hasOwnProperty: U2 } = Object.prototype;
      function U3(n, t) {
        let e = {};
        if (t)
          for (let c in t)
            if (t[c] === T1) {
              let o = [];
              for (let a = n.length - 1; a >= 0; a -= 1) {
                let i = n[a][c];
                if ('object' == typeof i && i) o.unshift(i);
                else if (void 0 !== i) {
                  e[c] = i;
                  break;
                }
              }
              o.length && (e[c] = U3(o));
            }
        for (let c = n.length - 1; c >= 0; c -= 1) {
          let o = n[c];
          for (let a in o) a in e || (e[a] = o[a]);
        }
        return e;
      }
      function F1(n, t) {
        let e = {};
        for (let c in n) t(n[c], c) && (e[c] = n[c]);
        return e;
      }
      function C1(n, t) {
        let e = {};
        for (let c in n) e[c] = t(n[c], c);
        return e;
      }
      function Nn(n) {
        let t = {};
        for (let e of n) t[e] = !0;
        return t;
      }
      function G3(n) {
        let t = [];
        for (let e in n) t.push(n[e]);
        return t;
      }
      function g1(n, t) {
        if (n === t) return !0;
        for (let e in n) if (U2.call(n, e) && !(e in t)) return !1;
        for (let e in t) if (U2.call(t, e) && n[e] !== t[e]) return !1;
        return !0;
      }
      const b9 = /^on[A-Z]/;
      function W3(n, t) {
        let e = [];
        for (let c in n) U2.call(n, c) && (c in t || e.push(c));
        for (let c in t) U2.call(t, c) && n[c] !== t[c] && e.push(c);
        return e;
      }
      function q3(n, t, e = {}) {
        if (n === t) return !0;
        for (let c in t) if (!(c in n) || !P9(n[c], t[c], e[c])) return !1;
        for (let c in n) if (!(c in t)) return !1;
        return !0;
      }
      function P9(n, t, e) {
        return n === t || !0 === e || (!!e && e(n, t));
      }
      let Rn = {};
      !(function y9(n, t) {
        Rn[n] = t;
      })(
        'gregory',
        class w9 {
          getMarkerYear(t) {
            return t.getUTCFullYear();
          }
          getMarkerMonth(t) {
            return t.getUTCMonth();
          }
          getMarkerDay(t) {
            return t.getUTCDate();
          }
          arrayToMarker(t) {
            return a1(t);
          }
          markerToArray(t) {
            return k1(t);
          }
        },
      );
      const k9 = /^\s*(\d{4})(-?(\d{2})(-?(\d{2})([T ](\d{2}):?(\d{2})(:?(\d{2})(\.(\d+))?)?(Z|(([-+])(\d{2})(:?(\d{2}))?))?)?)?)?$/;
      class S9 {
        constructor(t) {
          let e = (this.timeZone = t.timeZone),
            c = 'local' !== e && 'UTC' !== e;
          t.namedTimeZoneImpl && c && (this.namedTimeZoneImpl = new t.namedTimeZoneImpl(e)),
            (this.canComputeOffset = !(c && !this.namedTimeZoneImpl)),
            (this.calendarSystem = (function x9(n) {
              return new Rn[n]();
            })(t.calendarSystem)),
            (this.locale = t.locale),
            (this.weekDow = t.locale.week.dow),
            (this.weekDoy = t.locale.week.doy),
            'ISO' === t.weekNumberCalculation && ((this.weekDow = 1), (this.weekDoy = 4)),
            'number' == typeof t.firstDay && (this.weekDow = t.firstDay),
            'function' == typeof t.weekNumberCalculation && (this.weekNumberFunc = t.weekNumberCalculation),
            (this.weekText = null != t.weekText ? t.weekText : t.locale.options.weekText),
            (this.weekTextLong = (null != t.weekTextLong ? t.weekTextLong : t.locale.options.weekTextLong) || this.weekText),
            (this.cmdFormatter = t.cmdFormatter),
            (this.defaultSeparator = t.defaultSeparator);
        }
        createMarker(t) {
          let e = this.createMarkerMeta(t);
          return null === e ? null : e.marker;
        }
        createNowMarker() {
          return this.canComputeOffset ? this.timestampToMarker(new Date().valueOf()) : a1(yn(new Date()));
        }
        createMarkerMeta(t) {
          if ('string' == typeof t) return this.parse(t);
          let e = null;
          return (
            'number' == typeof t
              ? (e = this.timestampToMarker(t))
              : t instanceof Date
                ? ((t = t.valueOf()), isNaN(t) || (e = this.timestampToMarker(t)))
                : Array.isArray(t) && (e = a1(t)),
            null !== e && wn(e) ? { marker: e, isTimeUnspecified: !1, forcedTzo: null } : null
          );
        }
        parse(t) {
          let e = (function E9(n) {
            let t = k9.exec(n);
            if (t) {
              let e = new Date(
                Date.UTC(
                  Number(t[1]),
                  t[3] ? Number(t[3]) - 1 : 0,
                  Number(t[5] || 1),
                  Number(t[7] || 0),
                  Number(t[8] || 0),
                  Number(t[10] || 0),
                  t[12] ? 1e3 * +`0.${t[12]}` : 0,
                ),
              );
              if (wn(e)) {
                let c = null;
                return (
                  t[13] && (c = ('-' === t[15] ? -1 : 1) * (60 * Number(t[16] || 0) + Number(t[18] || 0))),
                  { marker: e, isTimeUnspecified: !t[6], timeZoneOffset: c }
                );
              }
            }
            return null;
          })(t);
          if (null === e) return null;
          let { marker: c } = e,
            o = null;
          return (
            null !== e.timeZoneOffset &&
              (this.canComputeOffset ? (c = this.timestampToMarker(c.valueOf() - 60 * e.timeZoneOffset * 1e3)) : (o = e.timeZoneOffset)),
            { marker: c, isTimeUnspecified: e.isTimeUnspecified, forcedTzo: o }
          );
        }
        getYear(t) {
          return this.calendarSystem.getMarkerYear(t);
        }
        getMonth(t) {
          return this.calendarSystem.getMarkerMonth(t);
        }
        getDay(t) {
          return this.calendarSystem.getMarkerDay(t);
        }
        add(t, e) {
          let c = this.calendarSystem.markerToArray(t);
          return (c[0] += e.years), (c[1] += e.months), (c[2] += e.days), (c[6] += e.milliseconds), this.calendarSystem.arrayToMarker(c);
        }
        subtract(t, e) {
          let c = this.calendarSystem.markerToArray(t);
          return (c[0] -= e.years), (c[1] -= e.months), (c[2] -= e.days), (c[6] -= e.milliseconds), this.calendarSystem.arrayToMarker(c);
        }
        addYears(t, e) {
          let c = this.calendarSystem.markerToArray(t);
          return (c[0] += e), this.calendarSystem.arrayToMarker(c);
        }
        addMonths(t, e) {
          let c = this.calendarSystem.markerToArray(t);
          return (c[1] += e), this.calendarSystem.arrayToMarker(c);
        }
        diffWholeYears(t, e) {
          let { calendarSystem: c } = this;
          return E1(t) === E1(e) && c.getMarkerDay(t) === c.getMarkerDay(e) && c.getMarkerMonth(t) === c.getMarkerMonth(e)
            ? c.getMarkerYear(e) - c.getMarkerYear(t)
            : null;
        }
        diffWholeMonths(t, e) {
          let { calendarSystem: c } = this;
          return E1(t) === E1(e) && c.getMarkerDay(t) === c.getMarkerDay(e)
            ? c.getMarkerMonth(e) - c.getMarkerMonth(t) + 12 * (c.getMarkerYear(e) - c.getMarkerYear(t))
            : null;
        }
        greatestWholeUnit(t, e) {
          let c = this.diffWholeYears(t, e);
          return null !== c
            ? { unit: 'year', value: c }
            : ((c = this.diffWholeMonths(t, e)),
              null !== c
                ? { unit: 'month', value: c }
                : ((c = (function Xo(n, t) {
                    let e = R2(n, t);
                    return null !== e && e % 7 == 0 ? e / 7 : null;
                  })(t, e)),
                  null !== c
                    ? { unit: 'week', value: c }
                    : ((c = R2(t, e)),
                      null !== c
                        ? { unit: 'day', value: c }
                        : ((c = (function Yo(n, t) {
                            return (t.valueOf() - n.valueOf()) / 36e5;
                          })(t, e)),
                          N2(c)
                            ? { unit: 'hour', value: c }
                            : ((c = (function Zo(n, t) {
                                return (t.valueOf() - n.valueOf()) / 6e4;
                              })(t, e)),
                              N2(c)
                                ? { unit: 'minute', value: c }
                                : ((c = (function $o(n, t) {
                                    return (t.valueOf() - n.valueOf()) / 1e3;
                                  })(t, e)),
                                  N2(c) ? { unit: 'second', value: c } : { unit: 'millisecond', value: e.valueOf() - t.valueOf() }))))));
        }
        countDurationsBetween(t, e, c) {
          let o;
          return c.years && ((o = this.diffWholeYears(t, e)), null !== o)
            ? o /
                (function Go(n) {
                  return q1(n) / 365;
                })(c)
            : c.months && ((o = this.diffWholeMonths(t, e)), null !== o)
              ? o /
                (function Wo(n) {
                  return q1(n) / 30;
                })(c)
              : c.days && ((o = R2(t, e)), null !== o)
                ? o / q1(c)
                : (e.valueOf() - t.valueOf()) / r1(c);
        }
        startOf(t, e) {
          return 'year' === e
            ? this.startOfYear(t)
            : 'month' === e
              ? this.startOfMonth(t)
              : 'week' === e
                ? this.startOfWeek(t)
                : 'day' === e
                  ? V(t)
                  : 'hour' === e
                    ? (function Jo(n) {
                        return a1([n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), n.getUTCHours()]);
                      })(t)
                    : 'minute' === e
                      ? (function Ko(n) {
                          return a1([n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), n.getUTCHours(), n.getUTCMinutes()]);
                        })(t)
                      : 'second' === e
                        ? (function t9(n) {
                            return a1([
                              n.getUTCFullYear(),
                              n.getUTCMonth(),
                              n.getUTCDate(),
                              n.getUTCHours(),
                              n.getUTCMinutes(),
                              n.getUTCSeconds(),
                            ]);
                          })(t)
                        : null;
        }
        startOfYear(t) {
          return this.calendarSystem.arrayToMarker([this.calendarSystem.getMarkerYear(t)]);
        }
        startOfMonth(t) {
          return this.calendarSystem.arrayToMarker([this.calendarSystem.getMarkerYear(t), this.calendarSystem.getMarkerMonth(t)]);
        }
        startOfWeek(t) {
          return this.calendarSystem.arrayToMarker([
            this.calendarSystem.getMarkerYear(t),
            this.calendarSystem.getMarkerMonth(t),
            t.getUTCDate() - ((t.getUTCDay() - this.weekDow + 7) % 7),
          ]);
        }
        computeWeekNumber(t) {
          return this.weekNumberFunc
            ? this.weekNumberFunc(this.toDate(t))
            : (function e9(n, t, e) {
                let c = n.getUTCFullYear(),
                  o = V3(n, c, t, e);
                if (o < 1) return V3(n, c - 1, t, e);
                let a = V3(n, c + 1, t, e);
                return a >= 1 ? Math.min(o, a) : o;
              })(t, this.weekDow, this.weekDoy);
        }
        format(t, e, c = {}) {
          return e.format({ marker: t, timeZoneOffset: null != c.forcedTzo ? c.forcedTzo : this.offsetForMarker(t) }, this);
        }
        formatRange(t, e, c, o = {}) {
          return (
            o.isEndExclusive && (e = x1(e, -1)),
            c.formatRange(
              { marker: t, timeZoneOffset: null != o.forcedStartTzo ? o.forcedStartTzo : this.offsetForMarker(t) },
              { marker: e, timeZoneOffset: null != o.forcedEndTzo ? o.forcedEndTzo : this.offsetForMarker(e) },
              this,
              o.defaultSeparator,
            )
          );
        }
        formatIso(t, e = {}) {
          let c = null;
          return e.omitTimeZoneOffset || (c = null != e.forcedTzo ? e.forcedTzo : this.offsetForMarker(t)), kn(t, c, e.omitTime);
        }
        timestampToMarker(t) {
          return 'local' === this.timeZone
            ? a1(yn(new Date(t)))
            : 'UTC' !== this.timeZone && this.namedTimeZoneImpl
              ? a1(this.namedTimeZoneImpl.timestampToArray(t))
              : new Date(t);
        }
        offsetForMarker(t) {
          return 'local' === this.timeZone
            ? -xn(k1(t)).getTimezoneOffset()
            : 'UTC' === this.timeZone
              ? 0
              : this.namedTimeZoneImpl
                ? this.namedTimeZoneImpl.offsetForArray(k1(t))
                : null;
        }
        toDate(t, e) {
          return 'local' === this.timeZone
            ? xn(k1(t))
            : 'UTC' === this.timeZone
              ? new Date(t.valueOf())
              : this.namedTimeZoneImpl
                ? new Date(t.valueOf() - 1e3 * this.namedTimeZoneImpl.offsetForArray(k1(t)) * 60)
                : new Date(t.valueOf() - (e || 0));
        }
      }
      class u2 {
        constructor(t) {
          this.iconOverrideOption && this.setIconOverride(t[this.iconOverrideOption]);
        }
        setIconOverride(t) {
          let e, c;
          if ('object' == typeof t && t) {
            for (c in ((e = Object.assign({}, this.iconClasses)), t)) e[c] = this.applyIconOverridePrefix(t[c]);
            this.iconClasses = e;
          } else !1 === t && (this.iconClasses = {});
        }
        applyIconOverridePrefix(t) {
          let e = this.iconOverridePrefix;
          return e && 0 !== t.indexOf(e) && (t = e + t), t;
        }
        getClass(t) {
          return this.classes[t] || '';
        }
        getIconClass(t, e) {
          let c;
          return (c = (e && this.rtlIconClasses && this.rtlIconClasses[t]) || this.iconClasses[t]), c ? `${this.baseIconClass} ${c}` : '';
        }
        getCustomButtonIconClass(t) {
          let e;
          return this.iconOverrideCustomButtonOption && ((e = t[this.iconOverrideCustomButtonOption]), e)
            ? `${this.baseIconClass} ${this.applyIconOverridePrefix(e)}`
            : '';
        }
      }
      function G2(n) {
        n();
        let t = z.debounceRendering,
          e = [];
        for (
          z.debounceRendering = function c(o) {
            e.push(o);
          },
            z1(m(A9, {}), document.createElement('div'));
          e.length;

        )
          e.shift()();
        z.debounceRendering = t;
      }
      (u2.prototype.classes = {}),
        (u2.prototype.iconClasses = {}),
        (u2.prototype.baseIconClass = ''),
        (u2.prototype.iconOverridePrefix = '');
      class A9 extends o1 {
        render() {
          return m('div', {});
        }
        componentDidMount() {
          this.setState({});
        }
      }
      function Tn(n) {
        let t = (function De(n, t) {
            var e = {
              __c: (t = '__cC' + ve++),
              __: n,
              Consumer: function (c, o) {
                return c.children(o);
              },
              Provider: function (c) {
                var o, a;
                return (
                  this.getChildContext ||
                    ((o = []),
                    ((a = {})[t] = this),
                    (this.getChildContext = function () {
                      return a;
                    }),
                    (this.shouldComponentUpdate = function (i) {
                      this.props.value !== i.value &&
                        o.some(function (s) {
                          (s.__e = !0), M3(s);
                        });
                    }),
                    (this.sub = function (i) {
                      o.push(i);
                      var s = i.componentWillUnmount;
                      i.componentWillUnmount = function () {
                        o.splice(o.indexOf(i), 1), s && s.call(i);
                      };
                    })),
                  c.children
                );
              },
            };
            return (e.Provider.__ = e.Consumer.contextType = e);
          })(n),
          e = t.Provider;
        return (
          (t.Provider = function () {
            let c = !this.getChildContext,
              o = e.apply(this, arguments);
            if (c) {
              let a = [];
              (this.shouldComponentUpdate = i => {
                this.props.value !== i.value &&
                  a.forEach(s => {
                    (s.context = i.value), s.forceUpdate();
                  });
              }),
                (this.sub = i => {
                  a.push(i);
                  let s = i.componentWillUnmount;
                  i.componentWillUnmount = () => {
                    a.splice(a.indexOf(i), 1), s && s.call(i);
                  };
                });
            }
            return o;
          }),
          t
        );
      }
      class L9 {
        constructor(t, e, c, o) {
          (this.execFunc = t),
            (this.emitter = e),
            (this.scrollTime = c),
            (this.scrollTimeReset = o),
            (this.handleScrollRequest = a => {
              (this.queuedRequest = Object.assign({}, this.queuedRequest || {}, a)), this.drain();
            }),
            e.on('_scrollRequest', this.handleScrollRequest),
            this.fireInitialScroll();
        }
        detach() {
          this.emitter.off('_scrollRequest', this.handleScrollRequest);
        }
        update(t) {
          t && this.scrollTimeReset ? this.fireInitialScroll() : this.drain();
        }
        fireInitialScroll() {
          this.handleScrollRequest({ time: this.scrollTime });
        }
        drain() {
          this.queuedRequest && this.execFunc(this.queuedRequest) && (this.queuedRequest = null);
        }
      }
      const v1 = Tn({});
      function D9(n, t, e, c, o, a, i, s, l, f, d, h, g) {
        return {
          dateEnv: o,
          options: e,
          pluginHooks: i,
          emitter: f,
          dispatch: s,
          getCurrentData: l,
          calendarApi: d,
          viewSpec: n,
          viewApi: t,
          dateProfileGenerator: c,
          theme: a,
          isRtl: 'rtl' === e.direction,
          addResizeHandler(u) {
            f.on('_resize', u);
          },
          removeResizeHandler(u) {
            f.off('_resize', u);
          },
          createScrollResponder: u => new L9(u, f, L(e.scrollTime), e.scrollTimeReset),
          registerInteractiveComponent: h,
          unregisterInteractiveComponent: g,
        };
      }
      let W2 = (() => {
        class n extends o1 {
          shouldComponentUpdate(e, c) {
            return (
              this.debug && console.log(W3(e, this.props), W3(c, this.state)),
              !q3(this.props, e, this.propEquality) || !q3(this.state, c, this.stateEquality)
            );
          }
          safeSetState(e) {
            q3(this.state, Object.assign(Object.assign({}, this.state), e), this.stateEquality) || this.setState(e);
          }
        }
        return (n.addPropsEquality = H9), (n.addStateEquality = N9), (n.contextType = v1), n;
      })();
      (W2.prototype.propEquality = {}), (W2.prototype.stateEquality = {});
      let T = (() => {
        class n extends W2 {}
        return (n.contextType = v1), n;
      })();
      function H9(n) {
        let t = Object.create(this.prototype.propEquality);
        Object.assign(t, n), (this.prototype.propEquality = t);
      }
      function N9(n) {
        let t = Object.create(this.prototype.stateEquality);
        Object.assign(t, n), (this.prototype.stateEquality = t);
      }
      function M1(n, t) {
        'function' == typeof n ? n(t) : n && (n.current = t);
      }
      class Y3 extends T {
        constructor() {
          super(...arguments),
            (this.id = N1()),
            (this.queuedDomNodes = []),
            (this.currentDomNodes = []),
            (this.handleEl = t => {
              const { options: e } = this.context,
                { generatorName: c } = this.props;
              (!e.customRenderingReplaces || !Z3(c, e)) && this.updateElRef(t);
            }),
            (this.updateElRef = t => {
              this.props.elRef && M1(this.props.elRef, t);
            });
        }
        render() {
          const { props: t, context: e } = this,
            { options: c } = e,
            { customGenerator: o, defaultGenerator: a, renderProps: i } = t,
            s = Fn(t, [], this.handleEl);
          let f,
            h,
            l = !1,
            d = [];
          if (null != o) {
            const g = 'function' == typeof o ? o(i, m) : o;
            if (!0 === g) l = !0;
            else {
              const u = g && 'object' == typeof g;
              u && 'html' in g
                ? (s.dangerouslySetInnerHTML = { __html: g.html })
                : u && 'domNodes' in g
                  ? (d = Array.prototype.slice.call(g.domNodes))
                  : (u ? me(g) : 'function' != typeof g)
                    ? (f = g)
                    : (h = g);
            }
          } else l = !Z3(t.generatorName, c);
          return l && a && (f = a(i)), (this.queuedDomNodes = d), (this.currentGeneratorMeta = h), m(t.elTag, s, f);
        }
        componentDidMount() {
          this.applyQueueudDomNodes(), this.triggerCustomRendering(!0);
        }
        componentDidUpdate() {
          this.applyQueueudDomNodes(), this.triggerCustomRendering(!0);
        }
        componentWillUnmount() {
          this.triggerCustomRendering(!1);
        }
        triggerCustomRendering(t) {
          var e;
          const { props: c, context: o } = this,
            { handleCustomRendering: a, customRenderingMetaMap: i } = o.options;
          if (a) {
            const s = null !== (e = this.currentGeneratorMeta) && void 0 !== e ? e : i?.[c.generatorName];
            s &&
              a(
                Object.assign(
                  Object.assign(
                    { id: this.id, isActive: t, containerEl: this.base, reportNewContainerEl: this.updateElRef, generatorMeta: s },
                    c,
                  ),
                  { elClasses: (c.elClasses || []).filter(R9) },
                ),
              );
          }
        }
        applyQueueudDomNodes() {
          const { queuedDomNodes: t, currentDomNodes: e } = this,
            c = this.base;
          if (!u1(t, e)) {
            e.forEach(D3);
            for (let o of t) c.appendChild(o);
            this.currentDomNodes = t;
          }
        }
      }
      function Z3(n, t) {
        var e;
        return !!(t.handleCustomRendering && n && null !== (e = t.customRenderingMetaMap) && void 0 !== e && e[n]);
      }
      function Fn(n, t, e) {
        const c = Object.assign(Object.assign({}, n.elAttrs), { ref: e });
        return (
          (n.elClasses || t) &&
            (c.className = (n.elClasses || [])
              .concat(t || [])
              .concat(c.className || [])
              .filter(Boolean)
              .join(' ')),
          n.elStyle && (c.style = n.elStyle),
          c
        );
      }
      function R9(n) {
        return !!n;
      }
      Y3.addPropsEquality({
        elClasses: u1,
        elStyle: g1,
        elAttrs: function O9(n, t) {
          const e = W3(n, t);
          for (let c of e) if (!b9.test(c)) return !1;
          return !0;
        },
        renderProps: g1,
      });
      const Vn = Tn(0);
      let l1 = (() => {
        class n extends o1 {
          constructor() {
            super(...arguments),
              (this.InnerContent = T9.bind(void 0, this)),
              (this.handleEl = e => {
                (this.el = e), this.props.elRef && (M1(this.props.elRef, e), e && this.didMountMisfire && this.componentDidMount());
              });
          }
          render() {
            const { props: e } = this,
              c = (function F9(n, t) {
                const e = 'function' == typeof n ? n(t) : n || [];
                return 'string' == typeof e ? [e] : e;
              })(e.classNameGenerator, e.renderProps);
            if (e.children) {
              const o = Fn(e, c, this.handleEl),
                a = e.children(this.InnerContent, e.renderProps, o);
              return e.elTag ? m(e.elTag, o, a) : a;
            }
            return m(
              Y3,
              Object.assign(Object.assign({}, e), {
                elRef: this.handleEl,
                elTag: e.elTag || 'div',
                elClasses: (e.elClasses || []).concat(c),
                renderId: this.context,
              }),
            );
          }
          componentDidMount() {
            var e, c;
            this.el
              ? null === (c = (e = this.props).didMount) ||
                void 0 === c ||
                c.call(e, Object.assign(Object.assign({}, this.props.renderProps), { el: this.el }))
              : (this.didMountMisfire = !0);
          }
          componentWillUnmount() {
            var e, c;
            null === (c = (e = this.props).willUnmount) ||
              void 0 === c ||
              c.call(e, Object.assign(Object.assign({}, this.props.renderProps), { el: this.el }));
          }
        }
        return (n.contextType = Vn), n;
      })();
      function T9(n, t) {
        const e = n.props;
        return m(
          Y3,
          Object.assign(
            {
              renderProps: e.renderProps,
              generatorName: e.generatorName,
              customGenerator: e.customGenerator,
              defaultGenerator: e.defaultGenerator,
              renderId: n.context,
            },
            t,
          ),
        );
      }
      class q2 extends T {
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            o = { view: e.viewApi };
          return m(
            l1,
            Object.assign({}, t, {
              elTag: t.elTag || 'div',
              elClasses: [...In(t.viewSpec), ...(t.elClasses || [])],
              renderProps: o,
              classNameGenerator: c.viewClassNames,
              generatorName: void 0,
              didMount: c.viewDidMount,
              willUnmount: c.viewWillUnmount,
            }),
            () => t.children,
          );
        }
      }
      function In(n) {
        return [`fc-${n.type}-view`, 'fc-view'];
      }
      function Bn(n, t) {
        let o,
          a,
          e = [],
          { start: c } = t;
        for (n.sort(I9), o = 0; o < n.length; o += 1)
          (a = n[o]), a.start > c && e.push({ start: c, end: a.start }), a.end > c && (c = a.end);
        return c < t.end && e.push({ start: c, end: t.end }), e;
      }
      function I9(n, t) {
        return n.start.valueOf() - t.start.valueOf();
      }
      function V1(n, t) {
        let { start: e, end: c } = n,
          o = null;
        return (
          null !== t.start && (e = null === e ? t.start : new Date(Math.max(e.valueOf(), t.start.valueOf()))),
          null != t.end && (c = null === c ? t.end : new Date(Math.min(c.valueOf(), t.end.valueOf()))),
          (null === e || null === c || e < c) && (o = { start: e, end: c }),
          o
        );
      }
      function $3(n, t) {
        return (null === n.end || null === t.start || n.end > t.start) && (null === n.start || null === t.end || n.start < t.end);
      }
      function Y2(n, t) {
        return (null === n.start || (null !== t.start && t.start >= n.start)) && (null === n.end || (null !== t.end && t.end <= n.end));
      }
      function _1(n, t) {
        return (null === n.start || t >= n.start) && (null === n.end || t < n.end);
      }
      function jn(n) {
        let t = Math.floor(w1(n.start, n.end)) || 1,
          e = V(n.start);
        return { start: e, end: e1(e, t) };
      }
      function Q3(n, t = L(0)) {
        let e = null,
          c = null;
        if (n.end) {
          c = V(n.end);
          let o = n.end.valueOf() - c.valueOf();
          o && o >= r1(t) && (c = e1(c, 1));
        }
        return n.start && ((e = V(n.start)), c && c <= e && (c = e1(e, 1))), { start: e, end: c };
      }
      function Y1(n, t, e, c) {
        return 'year' === c
          ? L(e.diffWholeYears(n, t), 'year')
          : 'month' === c
            ? L(e.diffWholeMonths(n, t), 'month')
            : (function Qo(n, t) {
                let e = V(n),
                  c = V(t);
                return {
                  years: 0,
                  months: 0,
                  days: Math.round(w1(e, c)),
                  milliseconds: t.valueOf() - c.valueOf() - (n.valueOf() - e.valueOf()),
                };
              })(n, t);
      }
      function g2(n, t) {
        return 'function' == typeof n && (n = n()), null == n ? t.createNowMarker() : t.createMarker(n);
      }
      class Un {
        constructor(t) {
          (this.props = t), (this.nowDate = g2(t.nowInput, t.dateEnv)), this.initHiddenDays();
        }
        buildPrev(t, e, c) {
          let { dateEnv: o } = this.props,
            a = o.subtract(o.startOf(e, t.currentRangeUnit), t.dateIncrement);
          return this.build(a, -1, c);
        }
        buildNext(t, e, c) {
          let { dateEnv: o } = this.props,
            a = o.add(o.startOf(e, t.currentRangeUnit), t.dateIncrement);
          return this.build(a, 1, c);
        }
        build(t, e, c = !0) {
          let a,
            i,
            s,
            l,
            f,
            d,
            { props: o } = this;
          return (
            (a = this.buildValidRange()),
            (a = this.trimHiddenDays(a)),
            c &&
              (t = (function j9(n, t) {
                return null != t.start && n < t.start ? t.start : null != t.end && n >= t.end ? new Date(t.end.valueOf() - 1) : n;
              })(t, a)),
            (i = this.buildCurrentRangeInfo(t, e)),
            (s = /^(year|month|week|day)$/.test(i.unit)),
            (l = this.buildRenderRange(this.trimHiddenDays(i.range), i.unit, s)),
            (l = this.trimHiddenDays(l)),
            (f = l),
            o.showNonCurrentDates || (f = V1(f, i.range)),
            (f = this.adjustActiveRange(f)),
            (f = V1(f, a)),
            (d = $3(i.range, a)),
            _1(l, t) || (t = l.start),
            {
              currentDate: t,
              validRange: a,
              currentRange: i.range,
              currentRangeUnit: i.unit,
              isRangeAllDay: s,
              activeRange: f,
              renderRange: l,
              slotMinTime: o.slotMinTime,
              slotMaxTime: o.slotMaxTime,
              isValid: d,
              dateIncrement: this.buildDateIncrement(i.duration),
            }
          );
        }
        buildValidRange() {
          let t = this.props.validRangeInput,
            e = 'function' == typeof t ? t.call(this.props.calendarApi, this.nowDate) : t;
          return this.refineRange(e) || { start: null, end: null };
        }
        buildCurrentRangeInfo(t, e) {
          let s,
            { props: c } = this,
            o = null,
            a = null,
            i = null;
          return (
            c.duration
              ? ((o = c.duration), (a = c.durationUnit), (i = this.buildRangeFromDuration(t, e, o, a)))
              : (s = this.props.dayCount)
                ? ((a = 'day'), (i = this.buildRangeFromDayCount(t, e, s)))
                : (i = this.buildCustomVisibleRange(t))
                  ? (a = c.dateEnv.greatestWholeUnit(i.start, i.end).unit)
                  : ((o = this.getFallbackDuration()), (a = F3(o).unit), (i = this.buildRangeFromDuration(t, e, o, a))),
            { duration: o, unit: a, range: i }
          );
        }
        getFallbackDuration() {
          return L({ day: 1 });
        }
        adjustActiveRange(t) {
          let { dateEnv: e, usesMinMaxTime: c, slotMinTime: o, slotMaxTime: a } = this.props,
            { start: i, end: s } = t;
          return (
            c && (q1(o) < 0 && ((i = V(i)), (i = e.add(i, o))), q1(a) > 1 && ((s = V(s)), (s = e1(s, -1)), (s = e.add(s, a)))),
            { start: i, end: s }
          );
        }
        buildRangeFromDuration(t, e, c, o) {
          let s,
            l,
            f,
            { dateEnv: a, dateAlignment: i } = this.props;
          if (!i) {
            let { dateIncrement: h } = this.props;
            i = h && r1(h) < r1(c) ? F3(h).unit : o;
          }
          function d() {
            (s = a.startOf(t, i)), (l = a.add(s, c)), (f = { start: s, end: l });
          }
          return (
            q1(c) <= 1 && this.isHiddenDay(s) && ((s = this.skipHiddenDays(s, e)), (s = V(s))),
            d(),
            this.trimHiddenDays(f) || ((t = this.skipHiddenDays(t, e)), d()),
            f
          );
        }
        buildRangeFromDayCount(t, e, c) {
          let l,
            { dateEnv: o, dateAlignment: a } = this.props,
            i = 0,
            s = t;
          a && (s = o.startOf(s, a)), (s = V(s)), (s = this.skipHiddenDays(s, e)), (l = s);
          do {
            (l = e1(l, 1)), this.isHiddenDay(l) || (i += 1);
          } while (i < c);
          return { start: s, end: l };
        }
        buildCustomVisibleRange(t) {
          let { props: e } = this,
            c = e.visibleRangeInput,
            o = 'function' == typeof c ? c.call(e.calendarApi, e.dateEnv.toDate(t)) : c,
            a = this.refineRange(o);
          return !a || (null != a.start && null != a.end) ? a : null;
        }
        buildRenderRange(t, e, c) {
          return t;
        }
        buildDateIncrement(t) {
          let c,
            { dateIncrement: e } = this.props;
          return e || ((c = this.props.dateAlignment) ? L(1, c) : t || L({ days: 1 }));
        }
        refineRange(t) {
          if (t) {
            let e = (function V9(n, t) {
              let e = null,
                c = null;
              return (
                n.start && (e = t.createMarker(n.start)),
                n.end && (c = t.createMarker(n.end)),
                (!e && !c) || (e && c && c < e) ? null : { start: e, end: c }
              );
            })(t, this.props.dateEnv);
            return e && (e = Q3(e)), e;
          }
          return null;
        }
        initHiddenDays() {
          let o,
            t = this.props.hiddenDays || [],
            e = [],
            c = 0;
          for (!1 === this.props.weekends && t.push(0, 6), o = 0; o < 7; o += 1) (e[o] = -1 !== t.indexOf(o)) || (c += 1);
          if (!c) throw new Error('invalid hiddenDays');
          this.isHiddenDayHash = e;
        }
        trimHiddenDays(t) {
          let { start: e, end: c } = t;
          return (
            e && (e = this.skipHiddenDays(e)),
            c && (c = this.skipHiddenDays(c, -1, !0)),
            null == e || null == c || e < c ? { start: e, end: c } : null
          );
        }
        isHiddenDay(t) {
          return t instanceof Date && (t = t.getUTCDay()), this.isHiddenDayHash[t];
        }
        skipHiddenDays(t, e = 1, c = !1) {
          for (; this.isHiddenDayHash[(t.getUTCDay() + (c ? e : 0) + 7) % 7]; ) t = e1(t, e);
          return t;
        }
      }
      function X3(n, t, e, c) {
        return { instanceId: N1(), defId: n, range: t, forcedStartTzo: e ?? null, forcedEndTzo: c ?? null };
      }
      function I1(n, t, e) {
        let { dateEnv: c, pluginHooks: o, options: a } = e,
          { defs: i, instances: s } = n;
        s = F1(s, l => !i[l.defId].recurringDef);
        for (let l in i) {
          let f = i[l];
          if (f.recurringDef) {
            let { duration: d } = f.recurringDef;
            d || (d = f.allDay ? a.defaultAllDayEventDuration : a.defaultTimedEventDuration);
            let h = q9(f, d, t, c, o.recurringTypes);
            for (let g of h) {
              let u = X3(l, { start: g, end: c.add(g, d) });
              s[u.instanceId] = u;
            }
          }
        }
        return { defs: i, instances: s };
      }
      function q9(n, t, e, c, o) {
        let i = o[n.recurringDef.typeId].expand(n.recurringDef.typeData, { start: c.subtract(e.start, t), end: e.end }, c);
        return n.allDay && (i = i.map(V)), i;
      }
      const Z2 = { id: String, groupId: String, title: String, url: String, interactive: Boolean },
        Gn = { start: p, end: p, date: p, allDay: Boolean },
        Y9 = Object.assign(Object.assign(Object.assign({}, Z2), Gn), { extendedProps: p });
      function Wn(n, t, e, c, o = J3(e), a, i) {
        let { refined: s, extra: l } = qn(n, e, o),
          f = (function $9(n, t) {
            let e = null;
            return n && (e = n.defaultAllDay), null == e && (e = t.options.defaultAllDay), e;
          })(t, e),
          d = (function W9(n, t, e, c) {
            for (let o = 0; o < c.length; o += 1) {
              let a = c[o].parse(n, e);
              if (a) {
                let { allDay: i } = n;
                return (
                  null == i && ((i = t), null == i && ((i = a.allDayGuess), null == i && (i = !1))),
                  { allDay: i, duration: a.duration, typeData: a.typeData, typeId: o }
                );
              }
            }
            return null;
          })(s, f, e.dateEnv, e.pluginHooks.recurringTypes);
        if (d) {
          let g = K3(s, l, t ? t.sourceId : '', d.allDay, !!d.duration, e, a);
          return (g.recurringDef = { typeId: d.typeId, typeData: d.typeData, duration: d.duration }), { def: g, instance: null };
        }
        let h = (function Z9(n, t, e, c) {
          let a,
            l,
            { allDay: o } = n,
            i = null,
            s = !1,
            f = null;
          if (((a = e.dateEnv.createMarkerMeta(null != n.start ? n.start : n.date)), a)) i = a.marker;
          else if (!c) return null;
          return (
            null != n.end && (l = e.dateEnv.createMarkerMeta(n.end)),
            null == o && (o = null != t ? t : (!a || a.isTimeUnspecified) && (!l || l.isTimeUnspecified)),
            o && i && (i = V(i)),
            l && ((f = l.marker), o && (f = V(f)), i && f <= i && (f = null)),
            f
              ? (s = !0)
              : c ||
                ((s = e.options.forceEventDuration || !1),
                (f = e.dateEnv.add(i, o ? e.options.defaultAllDayEventDuration : e.options.defaultTimedEventDuration))),
            {
              allDay: o,
              hasEnd: s,
              range: { start: i, end: f },
              forcedStartTzo: a ? a.forcedTzo : null,
              forcedEndTzo: l ? l.forcedTzo : null,
            }
          );
        })(s, f, e, c);
        if (h) {
          let g = K3(s, l, t ? t.sourceId : '', h.allDay, h.hasEnd, e, a),
            u = X3(g.defId, h.range, h.forcedStartTzo, h.forcedEndTzo);
          return i && g.publicId && i[g.publicId] && (u.instanceId = i[g.publicId]), { def: g, instance: u };
        }
        return null;
      }
      function qn(n, t, e = J3(t)) {
        return j2(n, e);
      }
      function J3(n) {
        return Object.assign(Object.assign(Object.assign({}, Q2), Y9), n.pluginHooks.eventRefiners);
      }
      function K3(n, t, e, c, o, a, i) {
        let s = {
          title: n.title || '',
          groupId: n.groupId || '',
          publicId: n.id || '',
          url: n.url || '',
          recurringDef: null,
          defId: (i && n.id ? i[n.id] : '') || N1(),
          sourceId: e,
          allDay: c,
          hasEnd: o,
          interactive: n.interactive,
          ui: X2(n, a),
          extendedProps: Object.assign(Object.assign({}, n.extendedProps || {}), t),
        };
        for (let l of a.pluginHooks.eventDefMemberAdders) Object.assign(s, l(n));
        return Object.freeze(s.ui.classNames), Object.freeze(s.extendedProps), s;
      }
      function h2(n, t, e, c, o, a) {
        let i = { defs: {}, instances: {} },
          s = J3(e);
        for (let l of n) {
          let f = Wn(l, t, e, c, s, o, a);
          f && t4(f, i);
        }
        return i;
      }
      function t4(n, t = { defs: {}, instances: {} }) {
        return (t.defs[n.def.defId] = n.def), n.instance && (t.instances[n.instance.instanceId] = n.instance), t;
      }
      function e4(n, t) {
        let e = n.instances[t];
        if (e) {
          let c = n.defs[e.defId],
            o = $2(n, a =>
              (function Q9(n, t) {
                return !(!n.groupId || n.groupId !== t.groupId);
              })(c, a),
            );
          return (o.defs[c.defId] = c), (o.instances[e.instanceId] = e), o;
        }
        return { defs: {}, instances: {} };
      }
      function n4(n, t) {
        return {
          defs: Object.assign(Object.assign({}, n.defs), t.defs),
          instances: Object.assign(Object.assign({}, n.instances), t.instances),
        };
      }
      function $2(n, t) {
        let e = F1(n.defs, t),
          c = F1(n.instances, o => e[o.defId]);
        return { defs: e, instances: c };
      }
      function Yn(n) {
        return Array.isArray(n) ? n : 'string' == typeof n ? n.split(/\s+/) : [];
      }
      const Q2 = {
          display: String,
          editable: Boolean,
          startEditable: Boolean,
          durationEditable: Boolean,
          constraint: p,
          overlap: p,
          allow: p,
          className: Yn,
          classNames: Yn,
          color: String,
          backgroundColor: String,
          borderColor: String,
          textColor: String,
        },
        K9 = {
          display: null,
          startEditable: null,
          durationEditable: null,
          constraints: [],
          overlap: null,
          allows: [],
          backgroundColor: '',
          borderColor: '',
          textColor: '',
          classNames: [],
        };
      function X2(n, t) {
        let e = (function J9(n, t) {
          return Array.isArray(n) ? h2(n, null, t, !0) : 'object' == typeof n && n ? h2([n], null, t, !0) : null != n ? String(n) : null;
        })(n.constraint, t);
        return {
          display: n.display || null,
          startEditable: null != n.startEditable ? n.startEditable : n.editable,
          durationEditable: null != n.durationEditable ? n.durationEditable : n.editable,
          constraints: null != e ? [e] : [],
          overlap: null != n.overlap ? n.overlap : null,
          allows: null != n.allow ? [n.allow] : [],
          backgroundColor: n.backgroundColor || n.color || '',
          borderColor: n.borderColor || n.color || '',
          textColor: n.textColor || '',
          classNames: (n.className || []).concat(n.classNames || []),
        };
      }
      function Zn(n) {
        return n.reduce(ta, K9);
      }
      function ta(n, t) {
        return {
          display: null != t.display ? t.display : n.display,
          startEditable: null != t.startEditable ? t.startEditable : n.startEditable,
          durationEditable: null != t.durationEditable ? t.durationEditable : n.durationEditable,
          constraints: n.constraints.concat(t.constraints),
          overlap: 'boolean' == typeof t.overlap ? t.overlap : n.overlap,
          allows: n.allows.concat(t.allows),
          backgroundColor: t.backgroundColor || n.backgroundColor,
          borderColor: t.borderColor || n.borderColor,
          textColor: t.textColor || n.textColor,
          classNames: n.classNames.concat(t.classNames),
        };
      }
      const ea = {
        id: String,
        defaultAllDay: Boolean,
        url: String,
        format: String,
        events: p,
        eventDataTransform: p,
        success: p,
        failure: p,
      };
      function $n(n, t, e = Qn(t)) {
        let c;
        if (
          ('string' == typeof n
            ? (c = { url: n })
            : 'function' == typeof n || Array.isArray(n)
              ? (c = { events: n })
              : 'object' == typeof n && n && (c = n),
          c)
        ) {
          let { refined: o, extra: a } = j2(c, e),
            i = (function na(n, t) {
              let e = t.pluginHooks.eventSourceDefs;
              for (let c = e.length - 1; c >= 0; c -= 1) {
                let a = e[c].parseMeta(n);
                if (a) return { sourceDefId: c, meta: a };
              }
              return null;
            })(o, t);
          if (i)
            return {
              _raw: n,
              isFetching: !1,
              latestFetchId: '',
              fetchRange: null,
              defaultAllDay: o.defaultAllDay,
              eventDataTransform: o.eventDataTransform,
              success: o.success,
              failure: o.failure,
              publicId: o.id || '',
              sourceId: N1(),
              sourceDefId: i.sourceDefId,
              meta: i.meta,
              ui: X2(o, t),
              extendedProps: a,
            };
        }
        return null;
      }
      function Qn(n) {
        return Object.assign(Object.assign(Object.assign({}, Q2), ea), n.pluginHooks.eventSourceRefiners);
      }
      function Xn(n, t, e) {
        let c = e.options.eventDataTransform,
          o = t ? t.eventDataTransform : null;
        return o && (n = Jn(n, o)), c && (n = Jn(n, c)), n;
      }
      function Jn(n, t) {
        let e;
        if (t) {
          e = [];
          for (let c of n) {
            let o = t(c);
            o ? e.push(o) : null == o && e.push(c);
          }
        } else e = n;
        return e;
      }
      function Kn(n, t, e) {
        let { defs: c } = n,
          o = C1(n.instances, a =>
            c[a.defId].allDay
              ? a
              : Object.assign(Object.assign({}, a), {
                  range: {
                    start: e.createMarker(t.toDate(a.range.start, a.forcedStartTzo)),
                    end: e.createMarker(t.toDate(a.range.end, a.forcedEndTzo)),
                  },
                  forcedStartTzo: e.canComputeOffset ? null : a.forcedStartTzo,
                  forcedEndTzo: e.canComputeOffset ? null : a.forcedEndTzo,
                }),
          );
        return { defs: c, instances: o };
      }
      function t6(n, t) {
        return $2(n, e => e.sourceId !== t);
      }
      class J2 {
        constructor() {
          (this.handlers = {}), (this.thisContext = null);
        }
        setThisContext(t) {
          this.thisContext = t;
        }
        setOptions(t) {
          this.options = t;
        }
        on(t, e) {
          !(function la(n, t, e) {
            (n[t] || (n[t] = [])).push(e);
          })(this.handlers, t, e);
        }
        off(t, e) {
          !(function da(n, t, e) {
            e ? n[t] && (n[t] = n[t].filter(c => c !== e)) : delete n[t];
          })(this.handlers, t, e);
        }
        trigger(t, ...e) {
          let a = [].concat((this.options && this.options[t]) || [], this.handlers[t] || []);
          for (let i of a) i.apply(this.thisContext, e);
        }
        hasHandlers(t) {
          return !!((this.handlers[t] && this.handlers[t].length) || (this.options && this.options[t]));
        }
      }
      const fa = {
        startTime: '09:00',
        endTime: '17:00',
        daysOfWeek: [1, 2, 3, 4, 5],
        display: 'inverse-background',
        classNames: 'fc-non-business',
        groupId: '_businessHours',
      };
      function e6(n, t, e) {
        e.emitter.trigger(
          'select',
          Object.assign(Object.assign({}, c4(n, e)), { jsEvent: t ? t.origEvent : null, view: e.viewApi || e.calendarApi.view }),
        );
      }
      function c4(n, t) {
        let e = {};
        for (let c of t.pluginHooks.dateSpanTransforms) Object.assign(e, c(n, t));
        return (
          Object.assign(
            e,
            (function ka(n, t) {
              return Object.assign(Object.assign({}, u6(n.range, t, n.allDay)), { allDay: n.allDay });
            })(n, t.dateEnv),
          ),
          e
        );
      }
      function n6(n, t, e) {
        let { dateEnv: c, options: o } = e,
          a = t;
        return n ? ((a = V(a)), (a = c.add(a, o.defaultAllDayEventDuration))) : (a = c.add(a, o.defaultTimedEventDuration)), a;
      }
      function o4(n, t, e, c) {
        let o = K2(n.defs, t),
          a = { defs: {}, instances: {} };
        for (let i in n.defs) a.defs[i] = ma(n.defs[i], o[i], e, c);
        for (let i in n.instances) {
          let s = n.instances[i];
          a.instances[i] = pa(s, a.defs[s.defId], o[s.defId], e, c);
        }
        return a;
      }
      function ma(n, t, e, c) {
        let o = e.standardProps || {};
        null == o.hasEnd && t.durationEditable && (e.startDelta || e.endDelta) && (o.hasEnd = !0);
        let a = Object.assign(Object.assign(Object.assign({}, n), o), { ui: Object.assign(Object.assign({}, n.ui), o.ui) });
        e.extendedProps && (a.extendedProps = Object.assign(Object.assign({}, a.extendedProps), e.extendedProps));
        for (let i of c.pluginHooks.eventDefMutationAppliers) i(a, e, c);
        return !a.hasEnd && c.options.forceEventDuration && (a.hasEnd = !0), a;
      }
      function pa(n, t, e, c, o) {
        let { dateEnv: a } = o,
          i = c.standardProps && !0 === c.standardProps.allDay,
          s = c.standardProps && !1 === c.standardProps.hasEnd,
          l = Object.assign({}, n);
        return (
          i && (l.range = jn(l.range)),
          c.datesDelta &&
            e.startEditable &&
            (l.range = { start: a.add(l.range.start, c.datesDelta), end: a.add(l.range.end, c.datesDelta) }),
          c.startDelta && e.durationEditable && (l.range = { start: a.add(l.range.start, c.startDelta), end: l.range.end }),
          c.endDelta && e.durationEditable && (l.range = { start: l.range.start, end: a.add(l.range.end, c.endDelta) }),
          s && (l.range = { start: l.range.start, end: n6(t.allDay, l.range.start, o) }),
          t.allDay && (l.range = { start: V(l.range.start), end: V(l.range.end) }),
          l.range.end < l.range.start && (l.range.end = n6(t.allDay, l.range.start, o)),
          l
        );
      }
      class Z1 {
        constructor(t, e) {
          (this.context = t), (this.internalEventSource = e);
        }
        remove() {
          this.context.dispatch({ type: 'REMOVE_EVENT_SOURCE', sourceId: this.internalEventSource.sourceId });
        }
        refetch() {
          this.context.dispatch({ type: 'FETCH_EVENT_SOURCES', sourceIds: [this.internalEventSource.sourceId], isRefetch: !0 });
        }
        get id() {
          return this.internalEventSource.publicId;
        }
        get url() {
          return this.internalEventSource.meta.url;
        }
        get format() {
          return this.internalEventSource.meta.format;
        }
      }
      class B {
        constructor(t, e, c) {
          (this._context = t), (this._def = e), (this._instance = c || null);
        }
        setProp(t, e) {
          if (t in Gn) console.warn("Could not set date-related prop 'name'. Use one of the date-related methods instead.");
          else if ('id' === t) (e = Z2[t](e)), this.mutate({ standardProps: { publicId: e } });
          else if (t in Z2) (e = Z2[t](e)), this.mutate({ standardProps: { [t]: e } });
          else if (t in Q2) {
            let c = Q2[t](e);
            (c =
              'color' === t
                ? { backgroundColor: e, borderColor: e }
                : 'editable' === t
                  ? { startEditable: e, durationEditable: e }
                  : { [t]: e }),
              this.mutate({ standardProps: { ui: c } });
          } else console.warn(`Could not set prop '${t}'. Use setExtendedProp instead.`);
        }
        setExtendedProp(t, e) {
          this.mutate({ extendedProps: { [t]: e } });
        }
        setStart(t, e = {}) {
          let { dateEnv: c } = this._context,
            o = c.createMarker(t);
          if (o && this._instance) {
            let i = Y1(this._instance.range.start, o, c, e.granularity);
            this.mutate(e.maintainDuration ? { datesDelta: i } : { startDelta: i });
          }
        }
        setEnd(t, e = {}) {
          let o,
            { dateEnv: c } = this._context;
          if ((null == t || ((o = c.createMarker(t)), o)) && this._instance)
            if (o) {
              let a = Y1(this._instance.range.end, o, c, e.granularity);
              this.mutate({ endDelta: a });
            } else this.mutate({ standardProps: { hasEnd: !1 } });
        }
        setDates(t, e, c = {}) {
          let s,
            { dateEnv: o } = this._context,
            a = { allDay: c.allDay },
            i = o.createMarker(t);
          if (i && (null == e || ((s = o.createMarker(e)), s)) && this._instance) {
            let l = this._instance.range;
            !0 === c.allDay && (l = jn(l));
            let f = Y1(l.start, i, o, c.granularity);
            if (s) {
              let d = Y1(l.end, s, o, c.granularity);
              !(function Bo(n, t) {
                return n.years === t.years && n.months === t.months && n.days === t.days && n.milliseconds === t.milliseconds;
              })(f, d)
                ? this.mutate({ startDelta: f, endDelta: d, standardProps: a })
                : this.mutate({ datesDelta: f, standardProps: a });
            } else (a.hasEnd = !1), this.mutate({ datesDelta: f, standardProps: a });
          }
        }
        moveStart(t) {
          let e = L(t);
          e && this.mutate({ startDelta: e });
        }
        moveEnd(t) {
          let e = L(t);
          e && this.mutate({ endDelta: e });
        }
        moveDates(t) {
          let e = L(t);
          e && this.mutate({ datesDelta: e });
        }
        setAllDay(t, e = {}) {
          let c = { allDay: t },
            { maintainDuration: o } = e;
          null == o && (o = this._context.options.allDayMaintainDuration),
            this._def.allDay !== t && (c.hasEnd = o),
            this.mutate({ standardProps: c });
        }
        formatRange(t) {
          let { dateEnv: e } = this._context,
            c = this._instance,
            o = U(t);
          return this._def.hasEnd
            ? e.formatRange(c.range.start, c.range.end, o, { forcedStartTzo: c.forcedStartTzo, forcedEndTzo: c.forcedEndTzo })
            : e.format(c.range.start, o, { forcedTzo: c.forcedStartTzo });
        }
        mutate(t) {
          let e = this._instance;
          if (e) {
            let c = this._def,
              o = this._context,
              { eventStore: a } = o.getCurrentData(),
              i = e4(a, e.instanceId);
            i = o4(
              i,
              {
                '': {
                  display: '',
                  startEditable: !0,
                  durationEditable: !0,
                  constraints: [],
                  overlap: null,
                  allows: [],
                  backgroundColor: '',
                  borderColor: '',
                  textColor: '',
                  classNames: [],
                },
              },
              t,
              o,
            );
            let l = new B(o, c, e);
            (this._def = i.defs[c.defId]),
              (this._instance = i.instances[e.instanceId]),
              o.dispatch({ type: 'MERGE_EVENTS', eventStore: i }),
              o.emitter.trigger('eventChange', {
                oldEvent: l,
                event: this,
                relatedEvents: B1(i, o, e),
                revert() {
                  o.dispatch({ type: 'RESET_EVENTS', eventStore: a });
                },
              });
          }
        }
        remove() {
          let t = this._context,
            e = c6(this);
          t.dispatch({ type: 'REMOVE_EVENTS', eventStore: e }),
            t.emitter.trigger('eventRemove', {
              event: this,
              relatedEvents: [],
              revert() {
                t.dispatch({ type: 'MERGE_EVENTS', eventStore: e });
              },
            });
        }
        get source() {
          let { sourceId: t } = this._def;
          return t ? new Z1(this._context, this._context.getCurrentData().eventSources[t]) : null;
        }
        get start() {
          return this._instance ? this._context.dateEnv.toDate(this._instance.range.start) : null;
        }
        get end() {
          return this._instance && this._def.hasEnd ? this._context.dateEnv.toDate(this._instance.range.end) : null;
        }
        get startStr() {
          let t = this._instance;
          return t ? this._context.dateEnv.formatIso(t.range.start, { omitTime: this._def.allDay, forcedTzo: t.forcedStartTzo }) : '';
        }
        get endStr() {
          let t = this._instance;
          return t && this._def.hasEnd
            ? this._context.dateEnv.formatIso(t.range.end, { omitTime: this._def.allDay, forcedTzo: t.forcedEndTzo })
            : '';
        }
        get id() {
          return this._def.publicId;
        }
        get groupId() {
          return this._def.groupId;
        }
        get allDay() {
          return this._def.allDay;
        }
        get title() {
          return this._def.title;
        }
        get url() {
          return this._def.url;
        }
        get display() {
          return this._def.ui.display || 'auto';
        }
        get startEditable() {
          return this._def.ui.startEditable;
        }
        get durationEditable() {
          return this._def.ui.durationEditable;
        }
        get constraint() {
          return this._def.ui.constraints[0] || null;
        }
        get overlap() {
          return this._def.ui.overlap;
        }
        get allow() {
          return this._def.ui.allows[0] || null;
        }
        get backgroundColor() {
          return this._def.ui.backgroundColor;
        }
        get borderColor() {
          return this._def.ui.borderColor;
        }
        get textColor() {
          return this._def.ui.textColor;
        }
        get classNames() {
          return this._def.ui.classNames;
        }
        get extendedProps() {
          return this._def.extendedProps;
        }
        toPlainObject(t = {}) {
          let e = this._def,
            { ui: c } = e,
            { startStr: o, endStr: a } = this,
            i = { allDay: e.allDay };
          return (
            e.title && (i.title = e.title),
            o && (i.start = o),
            a && (i.end = a),
            e.publicId && (i.id = e.publicId),
            e.groupId && (i.groupId = e.groupId),
            e.url && (i.url = e.url),
            c.display && 'auto' !== c.display && (i.display = c.display),
            t.collapseColor && c.backgroundColor && c.backgroundColor === c.borderColor
              ? (i.color = c.backgroundColor)
              : (c.backgroundColor && (i.backgroundColor = c.backgroundColor), c.borderColor && (i.borderColor = c.borderColor)),
            c.textColor && (i.textColor = c.textColor),
            c.classNames.length && (i.classNames = c.classNames),
            Object.keys(e.extendedProps).length &&
              (t.collapseExtendedProps ? Object.assign(i, e.extendedProps) : (i.extendedProps = e.extendedProps)),
            i
          );
        }
        toJSON() {
          return this.toPlainObject();
        }
      }
      function c6(n) {
        let t = n._def,
          e = n._instance;
        return { defs: { [t.defId]: t }, instances: e ? { [e.instanceId]: e } : {} };
      }
      function B1(n, t, e) {
        let { defs: c, instances: o } = n,
          a = [],
          i = e ? e.instanceId : '';
        for (let s in o) {
          let l = o[s];
          l.instanceId !== i && a.push(new B(t, c[l.defId], l));
        }
        return a;
      }
      function o6(n, t, e, c) {
        let o = {},
          a = {},
          i = {},
          s = [],
          l = [],
          f = K2(n.defs, t);
        for (let d in n.defs) {
          let h = n.defs[d];
          'inverse-background' === f[h.defId].display &&
            (h.groupId ? ((o[h.groupId] = []), i[h.groupId] || (i[h.groupId] = h)) : (a[d] = []));
        }
        for (let d in n.instances) {
          let h = n.instances[d],
            g = n.defs[h.defId],
            u = f[g.defId],
            C = h.range,
            M = !g.allDay && c ? Q3(C, c) : C,
            v = V1(M, e);
          v &&
            ('inverse-background' === u.display
              ? g.groupId
                ? o[g.groupId].push(v)
                : a[h.defId].push(v)
              : 'none' !== u.display &&
                ('background' === u.display ? s : l).push({
                  def: g,
                  ui: u,
                  instance: h,
                  range: v,
                  isStart: M.start && M.start.valueOf() === v.start.valueOf(),
                  isEnd: M.end && M.end.valueOf() === v.end.valueOf(),
                }));
        }
        for (let d in o) {
          let g = Bn(o[d], e);
          for (let u of g) {
            let C = i[d];
            s.push({ def: C, ui: f[C.defId], instance: null, range: u, isStart: !1, isEnd: !1 });
          }
        }
        for (let d in a) {
          let g = Bn(a[d], e);
          for (let u of g) s.push({ def: n.defs[d], ui: f[d], instance: null, range: u, isStart: !1, isEnd: !1 });
        }
        return { bg: s, fg: l };
      }
      function a6(n, t) {
        n.fcSeg = t;
      }
      function $1(n) {
        return n.fcSeg || n.parentNode.fcSeg || null;
      }
      function K2(n, t) {
        return C1(n, e => r6(e, t));
      }
      function r6(n, t) {
        let e = [];
        return t[''] && e.push(t['']), t[n.defId] && e.push(t[n.defId]), e.push(n.ui), Zn(e);
      }
      function i6(n, t) {
        let e = n.map(va);
        return (
          e.sort((c, o) =>
            (function Ho(n, t, e) {
              let c, o;
              for (c = 0; c < e.length; c += 1) if (((o = No(n, t, e[c])), o)) return o;
              return 0;
            })(c, o, t),
          ),
          e.map(c => c._seg)
        );
      }
      function va(n) {
        let { eventRange: t } = n,
          e = t.def,
          c = t.instance ? t.instance.range : t.range,
          o = c.start ? c.start.valueOf() : 0,
          a = c.end ? c.end.valueOf() : 0;
        return Object.assign(Object.assign(Object.assign({}, e.extendedProps), e), {
          id: e.publicId,
          start: o,
          end: a,
          duration: a - o,
          allDay: Number(e.allDay),
          _seg: n,
        });
      }
      function Ma(n, t) {
        let { pluginHooks: e } = t,
          c = e.isDraggableTransformers,
          { def: o, ui: a } = n.eventRange,
          i = a.startEditable;
        for (let s of c) i = s(i, o, a, t);
        return i;
      }
      function _a(n, t) {
        return n.isStart && n.eventRange.ui.durationEditable && t.options.eventResizableFromStart;
      }
      function s6(n, t, e, c, o, a, i) {
        let { dateEnv: s, options: l } = e,
          { displayEventTime: f, displayEventEnd: d } = l,
          h = n.eventRange.def,
          g = n.eventRange.instance;
        null == f && (f = !1 !== c), null == d && (d = !1 !== o);
        let u = g.range.start,
          C = g.range.end,
          M = a || n.start || n.eventRange.range.start,
          v = i || n.end || n.eventRange.range.end,
          _ = V(u).valueOf() === V(M).valueOf(),
          P = V(x1(C, -1)).valueOf() === V(x1(v, -1)).valueOf();
        return f && !h.allDay && (_ || P)
          ? ((M = _ ? u : M),
            (v = P ? C : v),
            d && h.hasEnd
              ? s.formatRange(M, v, t, { forcedStartTzo: a ? null : g.forcedStartTzo, forcedEndTzo: i ? null : g.forcedEndTzo })
              : s.format(M, t, { forcedTzo: a ? null : g.forcedStartTzo }))
          : '';
      }
      function S1(n, t, e) {
        let c = n.eventRange.range;
        return { isPast: c.end <= (e || t.start), isFuture: c.start >= (e || t.end), isToday: t && _1(t, c.start) };
      }
      function Oa(n) {
        let t = ['fc-event'];
        return (
          n.isMirror && t.push('fc-event-mirror'),
          n.isDraggable && t.push('fc-event-draggable'),
          (n.isStartResizable || n.isEndResizable) && t.push('fc-event-resizable'),
          n.isDragging && t.push('fc-event-dragging'),
          n.isResizing && t.push('fc-event-resizing'),
          n.isSelected && t.push('fc-event-selected'),
          n.isStart && t.push('fc-event-start'),
          n.isEnd && t.push('fc-event-end'),
          n.isPast && t.push('fc-event-past'),
          n.isToday && t.push('fc-event-today'),
          n.isFuture && t.push('fc-event-future'),
          t
        );
      }
      function l6(n) {
        return n.instance ? n.instance.instanceId : `${n.def.defId}:${n.range.start.toISOString()}`;
      }
      function d6(n, t) {
        let { def: e, instance: c } = n.eventRange,
          { url: o } = e;
        if (o) return { href: o };
        let { emitter: a, options: i } = t,
          { eventInteractive: s } = i;
        return (
          null == s && ((s = e.interactive), null == s && (s = !!a.hasHandlers('eventClick'))),
          s
            ? Mn(l => {
                a.trigger('eventClick', { el: l.target, event: new B(t, e, c), jsEvent: l, view: t.viewApi });
              })
            : {}
        );
      }
      const Pa = { start: p, end: p, allDay: Boolean };
      function f6(n, t, e) {
        return Object.assign(Object.assign({}, u6(n, t, e)), { timeZone: t.timeZone });
      }
      function u6(n, t, e) {
        return {
          start: t.toDate(n.start),
          end: t.toDate(n.end),
          startStr: t.formatIso(n.start, { omitTime: e }),
          endStr: t.formatIso(n.end, { omitTime: e }),
        };
      }
      class g6 extends Error {
        constructor(t, e) {
          super(t), (this.response = e);
        }
      }
      let a4;
      function h6() {
        return (
          null == a4 &&
            (a4 = (function La() {
              if (typeof document > 'u') return !0;
              let n = document.createElement('div');
              (n.style.position = 'absolute'),
                (n.style.top = '0px'),
                (n.style.left = '0px'),
                (n.innerHTML = '<table><tr><td><div></div></td></tr></table>'),
                (n.querySelector('table').style.height = '100px'),
                (n.querySelector('div').style.height = '100%'),
                document.body.appendChild(n);
              let e = n.querySelector('div').offsetHeight > 0;
              return document.body.removeChild(n), e;
            })()),
          a4
        );
      }
      class Da extends T {
        constructor() {
          super(...arguments),
            (this.state = { forPrint: !1 }),
            (this.handleBeforePrint = () => {
              G2(() => {
                this.setState({ forPrint: !0 });
              });
            }),
            (this.handleAfterPrint = () => {
              G2(() => {
                this.setState({ forPrint: !1 });
              });
            });
        }
        render() {
          let { props: t } = this,
            { options: e } = t,
            { forPrint: c } = this.state,
            o = c || 'auto' === e.height || 'auto' === e.contentHeight,
            a = o || null == e.height ? '' : e.height,
            i = ['fc', c ? 'fc-media-print' : 'fc-media-screen', `fc-direction-${e.direction}`, t.theme.getClass('root')];
          return h6() || i.push('fc-liquid-hack'), t.children(i, a, o, c);
        }
        componentDidMount() {
          let { emitter: t } = this.props;
          t.on('_beforeprint', this.handleBeforePrint), t.on('_afterprint', this.handleAfterPrint);
        }
        componentWillUnmount() {
          let { emitter: t } = this.props;
          t.off('_beforeprint', this.handleBeforePrint), t.off('_afterprint', this.handleAfterPrint);
        }
      }
      class Q1 {
        constructor(t) {
          (this.component = t.component), (this.isHitComboAllowed = t.isHitComboAllowed || null);
        }
        destroy() {}
      }
      function r4(n) {
        return { [n.component.uid]: n };
      }
      const i4 = {};
      class Na {
        getCurrentData() {
          return this.currentDataManager.getCurrentData();
        }
        dispatch(t) {
          this.currentDataManager.dispatch(t);
        }
        get view() {
          return this.getCurrentData().viewApi;
        }
        batchRendering(t) {
          t();
        }
        updateSize() {
          this.trigger('_resize', !0);
        }
        setOption(t, e) {
          this.dispatch({ type: 'SET_OPTION', optionName: t, rawOptionValue: e });
        }
        getOption(t) {
          return this.currentDataManager.currentCalendarOptionsInput[t];
        }
        getAvailableLocaleCodes() {
          return Object.keys(this.getCurrentData().availableRawLocales);
        }
        on(t, e) {
          let { currentDataManager: c } = this;
          c.currentCalendarOptionsRefiners[t] ? c.emitter.on(t, e) : console.warn(`Unknown listener name '${t}'`);
        }
        off(t, e) {
          this.currentDataManager.emitter.off(t, e);
        }
        trigger(t, ...e) {
          this.currentDataManager.emitter.trigger(t, ...e);
        }
        changeView(t, e) {
          this.batchRendering(() => {
            if ((this.unselect(), e))
              if (e.start && e.end)
                this.dispatch({ type: 'CHANGE_VIEW_TYPE', viewType: t }),
                  this.dispatch({ type: 'SET_OPTION', optionName: 'visibleRange', rawOptionValue: e });
              else {
                let { dateEnv: c } = this.getCurrentData();
                this.dispatch({ type: 'CHANGE_VIEW_TYPE', viewType: t, dateMarker: c.createMarker(e) });
              }
            else this.dispatch({ type: 'CHANGE_VIEW_TYPE', viewType: t });
          });
        }
        zoomTo(t, e) {
          let o;
          (o = this.getCurrentData().viewSpecs[(e = e || 'day')] || this.getUnitViewSpec(e)),
            this.unselect(),
            this.dispatch(o ? { type: 'CHANGE_VIEW_TYPE', viewType: o.type, dateMarker: t } : { type: 'CHANGE_DATE', dateMarker: t });
        }
        getUnitViewSpec(t) {
          let a,
            i,
            { viewSpecs: e, toolbarConfig: c } = this.getCurrentData(),
            o = [].concat(c.header ? c.header.viewsWithButtons : [], c.footer ? c.footer.viewsWithButtons : []);
          for (let s in e) o.push(s);
          for (a = 0; a < o.length; a += 1) if (((i = e[o[a]]), i && i.singleUnit === t)) return i;
          return null;
        }
        prev() {
          this.unselect(), this.dispatch({ type: 'PREV' });
        }
        next() {
          this.unselect(), this.dispatch({ type: 'NEXT' });
        }
        prevYear() {
          let t = this.getCurrentData();
          this.unselect(), this.dispatch({ type: 'CHANGE_DATE', dateMarker: t.dateEnv.addYears(t.currentDate, -1) });
        }
        nextYear() {
          let t = this.getCurrentData();
          this.unselect(), this.dispatch({ type: 'CHANGE_DATE', dateMarker: t.dateEnv.addYears(t.currentDate, 1) });
        }
        today() {
          let t = this.getCurrentData();
          this.unselect(), this.dispatch({ type: 'CHANGE_DATE', dateMarker: g2(t.calendarOptions.now, t.dateEnv) });
        }
        gotoDate(t) {
          let e = this.getCurrentData();
          this.unselect(), this.dispatch({ type: 'CHANGE_DATE', dateMarker: e.dateEnv.createMarker(t) });
        }
        incrementDate(t) {
          let e = this.getCurrentData(),
            c = L(t);
          c && (this.unselect(), this.dispatch({ type: 'CHANGE_DATE', dateMarker: e.dateEnv.add(e.currentDate, c) }));
        }
        getDate() {
          let t = this.getCurrentData();
          return t.dateEnv.toDate(t.currentDate);
        }
        formatDate(t, e) {
          let { dateEnv: c } = this.getCurrentData();
          return c.format(c.createMarker(t), U(e));
        }
        formatRange(t, e, c) {
          let { dateEnv: o } = this.getCurrentData();
          return o.formatRange(o.createMarker(t), o.createMarker(e), U(c), c);
        }
        formatIso(t, e) {
          let { dateEnv: c } = this.getCurrentData();
          return c.formatIso(c.createMarker(t), { omitTime: e });
        }
        select(t, e) {
          let c;
          c = null == e ? (null != t.start ? t : { start: t, end: null }) : { start: t, end: e };
          let o = this.getCurrentData(),
            a = (function za(n, t, e) {
              let c = (function ya(n, t) {
                  let { refined: e, extra: c } = j2(n, Pa),
                    o = e.start ? t.createMarkerMeta(e.start) : null,
                    a = e.end ? t.createMarkerMeta(e.end) : null,
                    { allDay: i } = e;
                  return (
                    null == i && (i = o && o.isTimeUnspecified && (!a || a.isTimeUnspecified)),
                    Object.assign({ range: { start: o ? o.marker : null, end: a ? a.marker : null }, allDay: i }, c)
                  );
                })(n, t),
                { range: o } = c;
              if (!o.start) return null;
              if (!o.end) {
                if (null == e) return null;
                o.end = t.add(o.start, e);
              }
              return c;
            })(c, o.dateEnv, L({ days: 1 }));
          a && (this.dispatch({ type: 'SELECT_DATES', selection: a }), e6(a, null, o));
        }
        unselect(t) {
          let e = this.getCurrentData();
          e.dateSelection &&
            (this.dispatch({ type: 'UNSELECT_DATES' }),
            (function ha(n, t) {
              t.emitter.trigger('unselect', { jsEvent: n ? n.origEvent : null, view: t.viewApi || t.calendarApi.view });
            })(t, e));
        }
        addEvent(t, e) {
          if (t instanceof B) {
            let i = t._def,
              s = t._instance;
            return (
              this.getCurrentData().eventStore.defs[i.defId] ||
                (this.dispatch({ type: 'ADD_EVENTS', eventStore: t4({ def: i, instance: s }) }), this.triggerEventAdd(t)),
              t
            );
          }
          let o,
            c = this.getCurrentData();
          if (e instanceof Z1) o = e.internalEventSource;
          else if ('boolean' == typeof e) e && ([o] = G3(c.eventSources));
          else if (null != e) {
            let i = this.getEventSourceById(e);
            if (!i) return console.warn(`Could not find an event source with ID "${e}"`), null;
            o = i.internalEventSource;
          }
          let a = Wn(t, o, c, !1);
          if (a) {
            let i = new B(c, a.def, a.def.recurringDef ? null : a.instance);
            return this.dispatch({ type: 'ADD_EVENTS', eventStore: t4(a) }), this.triggerEventAdd(i), i;
          }
          return null;
        }
        triggerEventAdd(t) {
          let { emitter: e } = this.getCurrentData();
          e.trigger('eventAdd', {
            event: t,
            relatedEvents: [],
            revert: () => {
              this.dispatch({ type: 'REMOVE_EVENTS', eventStore: c6(t) });
            },
          });
        }
        getEventById(t) {
          let e = this.getCurrentData(),
            { defs: c, instances: o } = e.eventStore;
          t = String(t);
          for (let a in c) {
            let i = c[a];
            if (i.publicId === t) {
              if (i.recurringDef) return new B(e, i, null);
              for (let s in o) {
                let l = o[s];
                if (l.defId === i.defId) return new B(e, i, l);
              }
            }
          }
          return null;
        }
        getEvents() {
          let t = this.getCurrentData();
          return B1(t.eventStore, t);
        }
        removeAllEvents() {
          this.dispatch({ type: 'REMOVE_ALL_EVENTS' });
        }
        getEventSources() {
          let t = this.getCurrentData(),
            e = t.eventSources,
            c = [];
          for (let o in e) c.push(new Z1(t, e[o]));
          return c;
        }
        getEventSourceById(t) {
          let e = this.getCurrentData(),
            c = e.eventSources;
          t = String(t);
          for (let o in c) if (c[o].publicId === t) return new Z1(e, c[o]);
          return null;
        }
        addEventSource(t) {
          let e = this.getCurrentData();
          if (t instanceof Z1)
            return (
              e.eventSources[t.internalEventSource.sourceId] ||
                this.dispatch({ type: 'ADD_EVENT_SOURCES', sources: [t.internalEventSource] }),
              t
            );
          let c = $n(t, e);
          return c ? (this.dispatch({ type: 'ADD_EVENT_SOURCES', sources: [c] }), new Z1(e, c)) : null;
        }
        removeAllEventSources() {
          this.dispatch({ type: 'REMOVE_ALL_EVENT_SOURCES' });
        }
        refetchEvents() {
          this.dispatch({ type: 'FETCH_EVENT_SOURCES', isRefetch: !0 });
        }
        scrollToTime(t) {
          let e = L(t);
          e && this.trigger('_scrollRequest', { time: e });
        }
      }
      function Ra(n, t) {
        return n.left >= t.left && n.left < t.right && n.top >= t.top && n.top < t.bottom;
      }
      function m6(n, t) {
        let e = {
          left: Math.max(n.left, t.left),
          right: Math.min(n.right, t.right),
          top: Math.max(n.top, t.top),
          bottom: Math.min(n.bottom, t.bottom),
        };
        return e.left < e.right && e.top < e.bottom && e;
      }
      const s4 = { defs: {}, instances: {} };
      class Ia {
        constructor() {
          (this.getKeysForEventDefs = x(this._getKeysForEventDefs)),
            (this.splitDateSelection = x(this._splitDateSpan)),
            (this.splitEventStore = x(this._splitEventStore)),
            (this.splitIndividualUi = x(this._splitIndividualUi)),
            (this.splitEventDrag = x(this._splitInteraction)),
            (this.splitEventResize = x(this._splitInteraction)),
            (this.eventUiBuilders = {});
        }
        splitProps(t) {
          let e = this.getKeyInfo(t),
            c = this.getKeysForEventDefs(t.eventStore),
            o = this.splitDateSelection(t.dateSelection),
            a = this.splitIndividualUi(t.eventUiBases, c),
            i = this.splitEventStore(t.eventStore, c),
            s = this.splitEventDrag(t.eventDrag),
            l = this.splitEventResize(t.eventResize),
            f = {};
          this.eventUiBuilders = C1(e, (d, h) => this.eventUiBuilders[h] || x(Ba));
          for (let d in e) {
            let h = e[d],
              g = i[d] || s4;
            f[d] = {
              businessHours: h.businessHours || t.businessHours,
              dateSelection: o[d] || null,
              eventStore: g,
              eventUiBases: (0, this.eventUiBuilders[d])(t.eventUiBases[''], h.ui, a[d]),
              eventSelection: g.instances[t.eventSelection] ? t.eventSelection : '',
              eventDrag: s[d] || null,
              eventResize: l[d] || null,
            };
          }
          return f;
        }
        _splitDateSpan(t) {
          let e = {};
          if (t) {
            let c = this.getKeysForDateSpan(t);
            for (let o of c) e[o] = t;
          }
          return e;
        }
        _getKeysForEventDefs(t) {
          return C1(t.defs, e => this.getKeysForEventDef(e));
        }
        _splitEventStore(t, e) {
          let { defs: c, instances: o } = t,
            a = {};
          for (let i in c) for (let s of e[i]) a[s] || (a[s] = { defs: {}, instances: {} }), (a[s].defs[i] = c[i]);
          for (let i in o) {
            let s = o[i];
            for (let l of e[s.defId]) a[l] && (a[l].instances[i] = s);
          }
          return a;
        }
        _splitIndividualUi(t, e) {
          let c = {};
          for (let o in t) if (o) for (let a of e[o]) c[a] || (c[a] = {}), (c[a][o] = t[o]);
          return c;
        }
        _splitInteraction(t) {
          let e = {};
          if (t) {
            let c = this._splitEventStore(t.affectedEvents, this._getKeysForEventDefs(t.affectedEvents)),
              o = this._getKeysForEventDefs(t.mutatedEvents),
              a = this._splitEventStore(t.mutatedEvents, o),
              i = s => {
                e[s] || (e[s] = { affectedEvents: c[s] || s4, mutatedEvents: a[s] || s4, isEvent: t.isEvent });
              };
            for (let s in c) i(s);
            for (let s in a) i(s);
          }
          return e;
        }
      }
      function Ba(n, t, e) {
        let c = [];
        n && c.push(n), t && c.push(t);
        let o = { '': Zn(c) };
        return e && Object.assign(o, e), o;
      }
      function p6(n, t, e, c) {
        return {
          dow: n.getUTCDay(),
          isDisabled: !(!c || _1(c.activeRange, n)),
          isOther: !(!c || _1(c.currentRange, n)),
          isToday: !(!t || !_1(t, n)),
          isPast: !!(e ? n < e : t && n < t.start),
          isFuture: !!(e ? n > e : t && n >= t.end),
        };
      }
      function l4(n, t) {
        let e = ['fc-day', `fc-day-${Pn[n.dow]}`];
        return (
          n.isDisabled
            ? e.push('fc-day-disabled')
            : (n.isToday && (e.push('fc-day-today'), e.push(t.getClass('today'))),
              n.isPast && e.push('fc-day-past'),
              n.isFuture && e.push('fc-day-future'),
              n.isOther && e.push('fc-day-other')),
          e
        );
      }
      const ja = U({ year: 'numeric', month: 'long', day: 'numeric' }),
        Ua = U({ week: 'long' });
      function t3(n, t, e = 'day', c = !0) {
        const { dateEnv: o, options: a, calendarApi: i } = n;
        let s = o.format(t, 'week' === e ? Ua : ja);
        if (a.navLinks) {
          let l = o.toDate(t);
          const f = d => {
            let h = 'day' === e ? a.navLinkDayClick : 'week' === e ? a.navLinkWeekClick : null;
            'function' == typeof h ? h.call(i, o.toDate(t), d) : ('string' == typeof h && (e = h), i.zoomTo(t, e));
          };
          return Object.assign({ title: d2(a.navLinkHint, [s, l], s), 'data-navlink': '' }, c ? vn(f) : { onClick: f });
        }
        return { 'aria-label': s };
      }
      let f4,
        d4 = null;
      function C6(n) {
        return { x: n.offsetHeight - n.clientHeight, y: n.offsetWidth - n.clientWidth };
      }
      function $a(n, t = !1, e) {
        let c = e ? n.getBoundingClientRect() : u4(n),
          o = (function Za(n, t = !1) {
            let e = window.getComputedStyle(n),
              c = parseInt(e.borderLeftWidth, 10) || 0,
              o = parseInt(e.borderRightWidth, 10) || 0,
              a = parseInt(e.borderTopWidth, 10) || 0,
              i = parseInt(e.borderBottomWidth, 10) || 0,
              s = C6(n),
              l = s.y - c - o,
              d = {
                borderLeft: c,
                borderRight: o,
                borderTop: a,
                borderBottom: i,
                scrollbarBottom: s.x - a - i,
                scrollbarLeft: 0,
                scrollbarRight: 0,
              };
            return (
              (function Ga() {
                return (
                  null === d4 &&
                    (d4 = (function Wa() {
                      let n = document.createElement('div');
                      l2(n, { position: 'absolute', top: -1e3, left: 0, border: 0, padding: 0, overflow: 'scroll', direction: 'rtl' }),
                        (n.innerHTML = '<div></div>'),
                        document.body.appendChild(n);
                      let e = n.firstChild.getBoundingClientRect().left > n.getBoundingClientRect().left;
                      return D3(n), e;
                    })()),
                  d4
                );
              })() && 'rtl' === e.direction
                ? (d.scrollbarLeft = l)
                : (d.scrollbarRight = l),
              t &&
                ((d.paddingLeft = parseInt(e.paddingLeft, 10) || 0),
                (d.paddingRight = parseInt(e.paddingRight, 10) || 0),
                (d.paddingTop = parseInt(e.paddingTop, 10) || 0),
                (d.paddingBottom = parseInt(e.paddingBottom, 10) || 0)),
              d
            );
          })(n, t),
          a = {
            left: c.left + o.borderLeft + o.scrollbarLeft,
            right: c.right - o.borderRight - o.scrollbarRight,
            top: c.top + o.borderTop,
            bottom: c.bottom - o.borderBottom - o.scrollbarBottom,
          };
        return t && ((a.left += o.paddingLeft), (a.right -= o.paddingRight), (a.top += o.paddingTop), (a.bottom -= o.paddingBottom)), a;
      }
      function u4(n) {
        let t = n.getBoundingClientRect();
        return {
          left: t.left + window.scrollX,
          top: t.top + window.scrollY,
          right: t.right + window.scrollX,
          bottom: t.bottom + window.scrollY,
        };
      }
      function v6(n) {
        let t = [];
        for (; n instanceof HTMLElement; ) {
          let e = window.getComputedStyle(n);
          if ('fixed' === e.position) break;
          /(auto|scroll)/.test(e.overflow + e.overflowY + e.overflowX) && t.push(n), (n = n.parentNode);
        }
        return t;
      }
      class X1 {
        constructor(t, e, c, o) {
          this.els = e;
          let a = (this.originClientRect = t.getBoundingClientRect());
          c && this.buildElHorizontals(a.left), o && this.buildElVerticals(a.top);
        }
        buildElHorizontals(t) {
          let e = [],
            c = [];
          for (let o of this.els) {
            let a = o.getBoundingClientRect();
            e.push(a.left - t), c.push(a.right - t);
          }
          (this.lefts = e), (this.rights = c);
        }
        buildElVerticals(t) {
          let e = [],
            c = [];
          for (let o of this.els) {
            let a = o.getBoundingClientRect();
            e.push(a.top - t), c.push(a.bottom - t);
          }
          (this.tops = e), (this.bottoms = c);
        }
        leftToIndex(t) {
          let a,
            { lefts: e, rights: c } = this,
            o = e.length;
          for (a = 0; a < o; a += 1) if (t >= e[a] && t < c[a]) return a;
        }
        topToIndex(t) {
          let a,
            { tops: e, bottoms: c } = this,
            o = e.length;
          for (a = 0; a < o; a += 1) if (t >= e[a] && t < c[a]) return a;
        }
        getWidth(t) {
          return this.rights[t] - this.lefts[t];
        }
        getHeight(t) {
          return this.bottoms[t] - this.tops[t];
        }
        similarTo(t) {
          return (
            e3(this.tops || [], t.tops || []) &&
            e3(this.bottoms || [], t.bottoms || []) &&
            e3(this.lefts || [], t.lefts || []) &&
            e3(this.rights || [], t.rights || [])
          );
        }
      }
      function e3(n, t) {
        const e = n.length;
        if (e !== t.length) return !1;
        for (let c = 0; c < e; c++) if (Math.round(n[c]) !== Math.round(t[c])) return !1;
        return !0;
      }
      class g4 {
        getMaxScrollTop() {
          return this.getScrollHeight() - this.getClientHeight();
        }
        getMaxScrollLeft() {
          return this.getScrollWidth() - this.getClientWidth();
        }
        canScrollVertically() {
          return this.getMaxScrollTop() > 0;
        }
        canScrollHorizontally() {
          return this.getMaxScrollLeft() > 0;
        }
        canScrollUp() {
          return this.getScrollTop() > 0;
        }
        canScrollDown() {
          return this.getScrollTop() < this.getMaxScrollTop();
        }
        canScrollLeft() {
          return this.getScrollLeft() > 0;
        }
        canScrollRight() {
          return this.getScrollLeft() < this.getMaxScrollLeft();
        }
      }
      class Xa extends g4 {
        constructor(t) {
          super(), (this.el = t);
        }
        getScrollTop() {
          return this.el.scrollTop;
        }
        getScrollLeft() {
          return this.el.scrollLeft;
        }
        setScrollTop(t) {
          this.el.scrollTop = t;
        }
        setScrollLeft(t) {
          this.el.scrollLeft = t;
        }
        getScrollWidth() {
          return this.el.scrollWidth;
        }
        getScrollHeight() {
          return this.el.scrollHeight;
        }
        getClientHeight() {
          return this.el.clientHeight;
        }
        getClientWidth() {
          return this.el.clientWidth;
        }
      }
      class Ja extends g4 {
        getScrollTop() {
          return window.scrollY;
        }
        getScrollLeft() {
          return window.scrollX;
        }
        setScrollTop(t) {
          window.scroll(window.scrollX, t);
        }
        setScrollLeft(t) {
          window.scroll(t, window.scrollY);
        }
        getScrollWidth() {
          return document.documentElement.scrollWidth;
        }
        getScrollHeight() {
          return document.documentElement.scrollHeight;
        }
        getClientHeight() {
          return document.documentElement.clientHeight;
        }
        getClientWidth() {
          return document.documentElement.clientWidth;
        }
      }
      class h1 extends T {
        constructor() {
          super(...arguments), (this.uid = N1());
        }
        prepareHits() {}
        queryHit(t, e, c, o) {
          return null;
        }
        isValidSegDownEl(t) {
          return !this.props.eventDrag && !this.props.eventResize && !t1(t, '.fc-event-mirror');
        }
        isValidDateDownEl(t) {
          return !(t1(t, '.fc-event:not(.fc-bg-event)') || t1(t, '.fc-more-link') || t1(t, 'a[data-navlink]') || t1(t, '.fc-popover'));
        }
      }
      class M6 {
        constructor(t = e => e.thickness || 1) {
          (this.getEntryThickness = t),
            (this.strictOrder = !1),
            (this.allowReslicing = !1),
            (this.maxCoord = -1),
            (this.maxStackCnt = -1),
            (this.levelCoords = []),
            (this.entriesByLevel = []),
            (this.stackCnts = {});
        }
        addSegs(t) {
          let e = [];
          for (let c of t) this.insertEntry(c, e);
          return e;
        }
        insertEntry(t, e) {
          let c = this.findInsertion(t);
          this.isInsertionValid(c, t) ? this.insertEntryAt(t, c) : this.handleInvalidInsertion(c, t, e);
        }
        isInsertionValid(t, e) {
          return (
            (-1 === this.maxCoord || t.levelCoord + this.getEntryThickness(e) <= this.maxCoord) &&
            (-1 === this.maxStackCnt || t.stackCnt < this.maxStackCnt)
          );
        }
        handleInvalidInsertion(t, e, c) {
          if (this.allowReslicing && t.touchingEntry) {
            const o = Object.assign(Object.assign({}, e), { span: m4(e.span, t.touchingEntry.span) });
            c.push(o), this.splitEntry(e, t.touchingEntry, c);
          } else c.push(e);
        }
        splitEntry(t, e, c) {
          let o = t.span,
            a = e.span;
          o.start < a.start && this.insertEntry({ index: t.index, thickness: t.thickness, span: { start: o.start, end: a.start } }, c),
            o.end > a.end && this.insertEntry({ index: t.index, thickness: t.thickness, span: { start: a.end, end: o.end } }, c);
        }
        insertEntryAt(t, e) {
          let { entriesByLevel: c, levelCoords: o } = this;
          -1 === e.lateral ? (p4(o, e.level, e.levelCoord), p4(c, e.level, [t])) : p4(c[e.level], e.lateral, t),
            (this.stackCnts[j1(t)] = e.stackCnt);
        }
        findInsertion(t) {
          let { levelCoords: e, entriesByLevel: c, strictOrder: o, stackCnts: a } = this,
            i = e.length,
            s = 0,
            l = -1,
            f = -1,
            d = null,
            h = 0;
          for (let C = 0; C < i; C += 1) {
            const M = e[C];
            if (!o && M >= s + this.getEntryThickness(t)) break;
            let _,
              v = c[C],
              P = C4(v, t.span.start, h4),
              S = P[0] + P[1];
            for (; (_ = v[S]) && _.span.start < t.span.end; ) {
              let k = M + this.getEntryThickness(_);
              k > s && ((s = k), (d = _), (l = C), (f = S)), k === s && (h = Math.max(h, a[j1(_)] + 1)), (S += 1);
            }
          }
          let g = 0;
          if (d) for (g = l + 1; g < i && e[g] < s; ) g += 1;
          let u = -1;
          return (
            g < i && e[g] === s && (u = C4(c[g], t.span.end, h4)[0]),
            { touchingLevel: l, touchingLateral: f, touchingEntry: d, stackCnt: h, levelCoord: s, level: g, lateral: u }
          );
        }
        toRects() {
          let { entriesByLevel: t, levelCoords: e } = this,
            c = t.length,
            o = [];
          for (let a = 0; a < c; a += 1) {
            let i = t[a],
              s = e[a];
            for (let l of i) o.push(Object.assign(Object.assign({}, l), { thickness: this.getEntryThickness(l), levelCoord: s }));
          }
          return o;
        }
      }
      function h4(n) {
        return n.span.end;
      }
      function j1(n) {
        return n.index + ':' + n.span.start;
      }
      function tr(n, t) {
        return { start: Math.min(n.start, t.start), end: Math.max(n.end, t.end) };
      }
      function m4(n, t) {
        let e = Math.max(n.start, t.start),
          c = Math.min(n.end, t.end);
        return e < c ? { start: e, end: c } : null;
      }
      function p4(n, t, e) {
        n.splice(t, 0, e);
      }
      function C4(n, t, e) {
        let c = 0,
          o = n.length;
        if (!o || t < e(n[c])) return [0, 0];
        if (t > e(n[o - 1])) return [o, 0];
        for (; c < o; ) {
          let a = Math.floor(c + (o - c) / 2),
            i = e(n[a]);
          if (t < i) o = a;
          else {
            if (!(t > i)) return [a, 1];
            c = a + 1;
          }
        }
        return [c, 0];
      }
      class _6 {
        constructor(t, e) {
          this.emitter = new J2();
        }
        destroy() {}
        setMirrorIsVisible(t) {}
        setMirrorNeedsRevert(t) {}
        setAutoScrollEnabled(t) {}
      }
      const v4 = {};
      Boolean;
      const b6 = 'fc-col-header-cell';
      function O6(n) {
        return n.text;
      }
      class cr extends T {
        render() {
          let { dateEnv: t, options: e, theme: c, viewApi: o } = this.context,
            { props: a } = this,
            { date: i, dateProfile: s } = a,
            l = p6(i, a.todayRange, null, s),
            f = [b6].concat(l4(l, c)),
            d = t.format(i, a.dayHeaderFormat),
            h = !l.isDisabled && a.colCnt > 1 ? t3(this.context, i) : {},
            g = Object.assign(Object.assign(Object.assign({ date: t.toDate(i), view: o }, a.extraRenderProps), { text: d }), l);
          return m(
            l1,
            {
              elTag: 'th',
              elClasses: f,
              elAttrs: Object.assign(
                { role: 'columnheader', colSpan: a.colSpan, 'data-date': l.isDisabled ? void 0 : I3(i) },
                a.extraDataAttrs,
              ),
              renderProps: g,
              generatorName: 'dayHeaderContent',
              customGenerator: e.dayHeaderContent,
              defaultGenerator: O6,
              classNameGenerator: e.dayHeaderClassNames,
              didMount: e.dayHeaderDidMount,
              willUnmount: e.dayHeaderWillUnmount,
            },
            u =>
              m(
                'div',
                { className: 'fc-scrollgrid-sync-inner' },
                !l.isDisabled && m(u, { elTag: 'a', elAttrs: h, elClasses: ['fc-col-header-cell-cushion', a.isSticky && 'fc-sticky'] }),
              ),
          );
        }
      }
      const or = U({ weekday: 'long' });
      class ar extends T {
        render() {
          let { props: t } = this,
            { dateEnv: e, theme: c, viewApi: o, options: a } = this.context,
            i = e1(new Date(2592e5), t.dow),
            s = { dow: t.dow, isDisabled: !1, isFuture: !1, isPast: !1, isToday: !1, isOther: !1 },
            l = e.format(i, t.dayHeaderFormat),
            f = Object.assign(Object.assign(Object.assign(Object.assign({ date: i }, s), { view: o }), t.extraRenderProps), { text: l });
          return m(
            l1,
            {
              elTag: 'th',
              elClasses: [b6, ...l4(s, c), ...(t.extraClassNames || [])],
              elAttrs: Object.assign({ role: 'columnheader', colSpan: t.colSpan }, t.extraDataAttrs),
              renderProps: f,
              generatorName: 'dayHeaderContent',
              customGenerator: a.dayHeaderContent,
              defaultGenerator: O6,
              classNameGenerator: a.dayHeaderClassNames,
              didMount: a.dayHeaderDidMount,
              willUnmount: a.dayHeaderWillUnmount,
            },
            d =>
              m(
                'div',
                { className: 'fc-scrollgrid-sync-inner' },
                m(d, {
                  elTag: 'a',
                  elClasses: ['fc-col-header-cell-cushion', t.isSticky && 'fc-sticky'],
                  elAttrs: { 'aria-label': e.format(i, or) },
                }),
              ),
          );
        }
      }
      let n3 = (() => {
        class n extends o1 {
          constructor(e, c) {
            super(e, c),
              (this.initialNowDate = g2(c.options.now, c.dateEnv)),
              (this.initialNowQueriedMs = new Date().valueOf()),
              (this.state = this.computeTiming().currentState);
          }
          render() {
            let { props: e, state: c } = this;
            return e.children(c.nowDate, c.todayRange);
          }
          componentDidMount() {
            this.setTimeout();
          }
          componentDidUpdate(e) {
            e.unit !== this.props.unit && (this.clearTimeout(), this.setTimeout());
          }
          componentWillUnmount() {
            this.clearTimeout();
          }
          computeTiming() {
            let { props: e, context: c } = this,
              o = x1(this.initialNowDate, new Date().valueOf() - this.initialNowQueriedMs),
              a = c.dateEnv.startOf(o, e.unit),
              i = c.dateEnv.add(a, L(1, e.unit)),
              s = i.valueOf() - o.valueOf();
            return (
              (s = Math.min(864e5, s)),
              { currentState: { nowDate: a, todayRange: P6(a) }, nextState: { nowDate: i, todayRange: P6(i) }, waitMs: s }
            );
          }
          setTimeout() {
            let { nextState: e, waitMs: c } = this.computeTiming();
            this.timeoutId = setTimeout(() => {
              this.setState(e, () => {
                this.setTimeout();
              });
            }, c);
          }
          clearTimeout() {
            this.timeoutId && clearTimeout(this.timeoutId);
          }
        }
        return (n.contextType = v1), n;
      })();
      function P6(n) {
        let t = V(n);
        return { start: t, end: e1(t, 1) };
      }
      class z6 extends T {
        constructor() {
          super(...arguments), (this.createDayHeaderFormatter = x(rr));
        }
        render() {
          let { context: t } = this,
            { dates: e, dateProfile: c, datesRepDistinctDays: o, renderIntro: a } = this.props,
            i = this.createDayHeaderFormatter(t.options.dayHeaderFormat, o, e.length);
          return m(n3, { unit: 'day' }, (s, l) =>
            m(
              'tr',
              { role: 'row' },
              a && a('day'),
              e.map(f =>
                o
                  ? m(cr, { key: f.toISOString(), date: f, dateProfile: c, todayRange: l, colCnt: e.length, dayHeaderFormat: i })
                  : m(ar, { key: f.getUTCDay(), dow: f.getUTCDay(), dayHeaderFormat: i }),
              ),
            ),
          );
        }
      }
      function rr(n, t, e) {
        return (
          n ||
          (function nr(n, t) {
            return U(
              !n || t > 10
                ? { weekday: 'short' }
                : t > 1
                  ? { weekday: 'short', month: 'numeric', day: 'numeric', omitCommas: !0 }
                  : { weekday: 'long' },
            );
          })(t, e)
        );
      }
      class y6 {
        constructor(t, e) {
          let c = t.start,
            { end: o } = t,
            a = [],
            i = [],
            s = -1;
          for (; c < o; ) e.isHiddenDay(c) ? a.push(s + 0.5) : ((s += 1), a.push(s), i.push(c)), (c = e1(c, 1));
          (this.dates = i), (this.indices = a), (this.cnt = i.length);
        }
        sliceRange(t) {
          let e = this.getDateDayIndex(t.start),
            c = this.getDateDayIndex(e1(t.end, -1)),
            o = Math.max(0, e),
            a = Math.min(this.cnt - 1, c);
          return (o = Math.ceil(o)), (a = Math.floor(a)), o <= a ? { firstIndex: o, lastIndex: a, isStart: e === o, isEnd: c === a } : null;
        }
        getDateDayIndex(t) {
          let { indices: e } = this,
            c = Math.floor(w1(this.dates[0], t));
          return c < 0 ? e[0] - 1 : c >= e.length ? e[e.length - 1] + 1 : e[c];
        }
      }
      class x6 {
        constructor(t, e) {
          let o,
            a,
            i,
            { dates: c } = t;
          if (e) {
            for (a = c[0].getUTCDay(), o = 1; o < c.length && c[o].getUTCDay() !== a; o += 1);
            i = Math.ceil(c.length / o);
          } else (i = 1), (o = c.length);
          (this.rowCnt = i),
            (this.colCnt = o),
            (this.daySeries = t),
            (this.cells = this.buildCells()),
            (this.headerDates = this.buildHeaderDates());
        }
        buildCells() {
          let t = [];
          for (let e = 0; e < this.rowCnt; e += 1) {
            let c = [];
            for (let o = 0; o < this.colCnt; o += 1) c.push(this.buildCell(e, o));
            t.push(c);
          }
          return t;
        }
        buildCell(t, e) {
          let c = this.daySeries.dates[t * this.colCnt + e];
          return { key: c.toISOString(), date: c };
        }
        buildHeaderDates() {
          let t = [];
          for (let e = 0; e < this.colCnt; e += 1) t.push(this.cells[0][e].date);
          return t;
        }
        sliceRange(t) {
          let { colCnt: e } = this,
            c = this.daySeries.sliceRange(t),
            o = [];
          if (c) {
            let { firstIndex: a, lastIndex: i } = c,
              s = a;
            for (; s <= i; ) {
              let l = Math.floor(s / e),
                f = Math.min((l + 1) * e, i + 1);
              o.push({ row: l, firstCol: s % e, lastCol: (f - 1) % e, isStart: c.isStart && s === a, isEnd: c.isEnd && f - 1 === i }),
                (s = f);
            }
          }
          return o;
        }
      }
      class w6 {
        constructor() {
          (this.sliceBusinessHours = x(this._sliceBusinessHours)),
            (this.sliceDateSelection = x(this._sliceDateSpan)),
            (this.sliceEventStore = x(this._sliceEventStore)),
            (this.sliceEventDrag = x(this._sliceInteraction)),
            (this.sliceEventResize = x(this._sliceInteraction)),
            (this.forceDayIfListItem = !1);
        }
        sliceProps(t, e, c, o, ...a) {
          let { eventUiBases: i } = t,
            s = this.sliceEventStore(t.eventStore, i, e, c, ...a);
          return {
            dateSelectionSegs: this.sliceDateSelection(t.dateSelection, e, c, i, o, ...a),
            businessHourSegs: this.sliceBusinessHours(t.businessHours, e, c, o, ...a),
            fgEventSegs: s.fg,
            bgEventSegs: s.bg,
            eventDrag: this.sliceEventDrag(t.eventDrag, i, e, c, ...a),
            eventResize: this.sliceEventResize(t.eventResize, i, e, c, ...a),
            eventSelection: t.eventSelection,
          };
        }
        sliceNowDate(t, e, c, o, ...a) {
          return this._sliceDateSpan({ range: { start: t, end: x1(t, 1) }, allDay: !1 }, e, c, {}, o, ...a);
        }
        _sliceBusinessHours(t, e, c, o, ...a) {
          return t ? this._sliceEventStore(I1(t, c3(e, !!c), o), {}, e, c, ...a).bg : [];
        }
        _sliceEventStore(t, e, c, o, ...a) {
          if (t) {
            let i = o6(t, e, c3(c, !!o), o);
            return { bg: this.sliceEventRanges(i.bg, a), fg: this.sliceEventRanges(i.fg, a) };
          }
          return { bg: [], fg: [] };
        }
        _sliceInteraction(t, e, c, o, ...a) {
          if (!t) return null;
          let i = o6(t.mutatedEvents, e, c3(c, !!o), o);
          return { segs: this.sliceEventRanges(i.fg, a), affectedInstances: t.affectedEvents.instances, isEvent: t.isEvent };
        }
        _sliceDateSpan(t, e, c, o, a, ...i) {
          if (!t) return [];
          let s = c3(e, !!c),
            l = V1(t.range, s);
          if (l) {
            let f = (function Ea(n, t, e) {
                let c = qn({ editable: !1 }, e),
                  o = K3(c.refined, c.extra, '', n.allDay, !0, e);
                return { def: o, ui: r6(o, t), instance: X3(o.defId, n.range), range: n.range, isStart: !0, isEnd: !0 };
              })((t = Object.assign(Object.assign({}, t), { range: l })), o, a),
              d = this.sliceRange(t.range, ...i);
            for (let h of d) h.eventRange = f;
            return d;
          }
          return [];
        }
        sliceEventRanges(t, e) {
          let c = [];
          for (let o of t) c.push(...this.sliceEventRange(o, e));
          return c;
        }
        sliceEventRange(t, e) {
          let c = t.range;
          this.forceDayIfListItem && 'list-item' === t.ui.display && (c = { start: c.start, end: e1(c.start, 1) });
          let o = this.sliceRange(c, ...e);
          for (let a of o) (a.eventRange = t), (a.isStart = t.isStart && a.isStart), (a.isEnd = t.isEnd && a.isEnd);
          return o;
        }
      }
      function c3(n, t) {
        let e = n.activeRange;
        return t ? e : { start: x1(e.start, n.slotMinTime.milliseconds), end: x1(e.end, n.slotMaxTime.milliseconds - 864e5) };
      }
      function k6(n, t, e) {
        let { instances: c } = n.mutatedEvents;
        for (let o in c) if (!Y2(t.validRange, c[o].range)) return !1;
        return E6({ eventDrag: n }, e);
      }
      function E6(n, t) {
        let e = t.getCurrentData(),
          c = Object.assign(
            {
              businessHours: e.businessHours,
              dateSelection: '',
              eventStore: e.eventStore,
              eventUiBases: e.eventUiBases,
              eventSelection: '',
              eventDrag: null,
              eventResize: null,
            },
            n,
          );
        return (t.pluginHooks.isPropsValid || sr)(c, t);
      }
      function sr(n, t, e = {}, c) {
        return !(
          (n.eventDrag &&
            !(function lr(n, t, e, c) {
              let o = t.getCurrentData(),
                a = n.eventDrag,
                i = a.mutatedEvents,
                s = i.defs,
                l = i.instances,
                f = K2(s, a.isEvent ? n.eventUiBases : { '': o.selectionConfig });
              c && (f = C1(f, c));
              let d = (function ia(n, t) {
                  return { defs: n.defs, instances: F1(n.instances, e => !t[e.instanceId]) };
                })(n.eventStore, a.affectedEvents.instances),
                h = d.defs,
                g = d.instances,
                u = K2(h, n.eventUiBases);
              for (let C in l) {
                let M = l[C],
                  v = M.range,
                  _ = f[M.defId],
                  P = s[M.defId];
                if (!S6(_.constraints, v, d, n.businessHours, t)) return !1;
                let { eventOverlap: S } = t.options,
                  k = 'function' == typeof S ? S : null;
                for (let R in g) {
                  let j = g[R];
                  if (
                    $3(v, j.range) &&
                    ((!1 === u[j.defId].overlap && a.isEvent) || !1 === _.overlap || (k && !k(new B(t, h[j.defId], j), new B(t, P, M))))
                  )
                    return !1;
                }
                let G = o.eventStore;
                for (let R of _.allows) {
                  let P2,
                    j = Object.assign(Object.assign({}, e), { range: M.range, allDay: P.allDay }),
                    H = G.defs[P.defId];
                  if (((P2 = H ? new B(t, H, G.instances[C]) : new B(t, P)), !R(c4(j, t), P2))) return !1;
                }
              }
              return !0;
            })(n, t, e, c)) ||
          (n.dateSelection &&
            !(function dr(n, t, e, c) {
              let o = n.eventStore,
                a = o.defs,
                i = o.instances,
                s = n.dateSelection,
                l = s.range,
                { selectionConfig: f } = t.getCurrentData();
              if ((c && (f = c(f)), !S6(f.constraints, l, o, n.businessHours, t))) return !1;
              let { selectOverlap: d } = t.options,
                h = 'function' == typeof d ? d : null;
              for (let g in i) {
                let u = i[g];
                if ($3(l, u.range) && (!1 === f.overlap || (h && !h(new B(t, a[u.defId], u), null)))) return !1;
              }
              for (let g of f.allows) if (!g(c4(Object.assign(Object.assign({}, e), s), t), null)) return !1;
              return !0;
            })(n, t, e, c))
        );
      }
      function S6(n, t, e, c, o) {
        for (let a of n) if (!ur(fr(a, t, e, c, o), t)) return !1;
        return !0;
      }
      function fr(n, t, e, c, o) {
        return 'businessHours' === n
          ? M4(I1(c, t, o))
          : 'string' == typeof n
            ? M4($2(e, a => a.groupId === n))
            : 'object' == typeof n && n
              ? M4(I1(n, t, o))
              : [];
      }
      function M4(n) {
        let { instances: t } = n,
          e = [];
        for (let c in t) e.push(t[c].range);
        return e;
      }
      function ur(n, t) {
        for (let e of n) if (Y2(e, t)) return !0;
        return !1;
      }
      const o3 = /^(visible|hidden)$/;
      class gr extends T {
        constructor() {
          super(...arguments),
            (this.handleEl = t => {
              (this.el = t), M1(this.props.elRef, t);
            });
        }
        render() {
          let { props: t } = this,
            { liquid: e, liquidIsAbsolute: c } = t,
            o = e && c,
            a = ['fc-scroller'];
          return (
            e && a.push(c ? 'fc-scroller-liquid-absolute' : 'fc-scroller-liquid'),
            m(
              'div',
              {
                ref: this.handleEl,
                className: a.join(' '),
                style: {
                  overflowX: t.overflowX,
                  overflowY: t.overflowY,
                  left: (o && -(t.overcomeLeft || 0)) || '',
                  right: (o && -(t.overcomeRight || 0)) || '',
                  bottom: (o && -(t.overcomeBottom || 0)) || '',
                  marginLeft: (!o && -(t.overcomeLeft || 0)) || '',
                  marginRight: (!o && -(t.overcomeRight || 0)) || '',
                  marginBottom: (!o && -(t.overcomeBottom || 0)) || '',
                  maxHeight: t.maxHeight || '',
                },
              },
              t.children,
            )
          );
        }
        needsXScrolling() {
          if (o3.test(this.props.overflowX)) return !1;
          let { el: t } = this,
            e = this.el.getBoundingClientRect().width - this.getYScrollbarWidth(),
            { children: c } = t;
          for (let o = 0; o < c.length; o += 1) if (c[o].getBoundingClientRect().width > e) return !0;
          return !1;
        }
        needsYScrolling() {
          if (o3.test(this.props.overflowY)) return !1;
          let { el: t } = this,
            e = this.el.getBoundingClientRect().height - this.getXScrollbarWidth(),
            { children: c } = t;
          for (let o = 0; o < c.length; o += 1) if (c[o].getBoundingClientRect().height > e) return !0;
          return !1;
        }
        getXScrollbarWidth() {
          return o3.test(this.props.overflowX) ? 0 : this.el.offsetHeight - this.el.clientHeight;
        }
        getYScrollbarWidth() {
          return o3.test(this.props.overflowY) ? 0 : this.el.offsetWidth - this.el.clientWidth;
        }
      }
      class b1 {
        constructor(t) {
          (this.masterCallback = t),
            (this.currentMap = {}),
            (this.depths = {}),
            (this.callbackMap = {}),
            (this.handleValue = (e, c) => {
              let { depths: o, currentMap: a } = this,
                i = !1,
                s = !1;
              null !== e
                ? ((i = c in a), (a[c] = e), (o[c] = (o[c] || 0) + 1), (s = !0))
                : ((o[c] -= 1), o[c] || (delete a[c], delete this.callbackMap[c], (i = !0))),
                this.masterCallback && (i && this.masterCallback(null, String(c)), s && this.masterCallback(e, String(c)));
            });
        }
        createRef(t) {
          let e = this.callbackMap[t];
          return (
            e ||
              (e = this.callbackMap[t] =
                c => {
                  this.handleValue(c, String(t));
                }),
            e
          );
        }
        collect(t, e, c) {
          return (function z9(n, t = 0, e, c = 1) {
            let o = [];
            null == e && (e = Object.keys(n).length);
            for (let a = t; a < e; a += c) {
              let i = n[a];
              void 0 !== i && o.push(i);
            }
            return o;
          })(this.currentMap, t, e, c);
        }
        getAll() {
          return G3(this.currentMap);
        }
      }
      function A6(n, t) {
        return n.liquid && t.liquid;
      }
      function Cr(n, t) {
        return u1(n, t, g1);
      }
      function vr(n, t) {
        let e = [];
        for (let c of n) {
          let o = c.span || 1;
          for (let a = 0; a < o; a += 1)
            e.push(m('col', { style: { width: 'shrink' === c.width ? Mr(t) : c.width || '', minWidth: c.minWidth || '' } }));
        }
        return m('colgroup', {}, ...e);
      }
      function Mr(n) {
        return n ?? 4;
      }
      function Or(n, t) {
        let e = ['fc-scrollgrid-section', `fc-scrollgrid-section-${n.type}`, n.className];
        return (
          t && n.liquid && null == n.maxHeight && e.push('fc-scrollgrid-section-liquid'),
          n.isSticky && e.push('fc-scrollgrid-section-sticky'),
          e
        );
      }
      function _4(n) {
        return m('div', { className: 'fc-scrollgrid-sticky-shim', style: { width: n.clientWidth, minWidth: n.tableMinWidth } });
      }
      function a3(n) {
        let { stickyHeaderDates: t } = n;
        return (null == t || 'auto' === t) && (t = 'auto' === n.height || 'auto' === n.viewHeight), t;
      }
      function L6(n) {
        let { stickyFooterScrollbar: t } = n;
        return (null == t || 'auto' === t) && (t = 'auto' === n.height || 'auto' === n.viewHeight), t;
      }
      class b4 extends T {
        constructor() {
          super(...arguments),
            (this.processCols = x(t => t, Cr)),
            (this.renderMicroColGroup = x(vr)),
            (this.scrollerRefs = new b1()),
            (this.scrollerElRefs = new b1(this._handleScrollerEl.bind(this))),
            (this.state = { shrinkWidth: null, forceYScrollbars: !1, scrollerClientWidths: {}, scrollerClientHeights: {} }),
            (this.handleSizing = () => {
              this.safeSetState(Object.assign({ shrinkWidth: this.computeShrinkWidth() }, this.computeScrollerDims()));
            });
        }
        render() {
          let { props: t, state: e, context: c } = this,
            o = t.sections || [],
            a = this.processCols(t.cols),
            i = this.renderMicroColGroup(a, e.shrinkWidth),
            s = (function br(n, t) {
              let e = ['fc-scrollgrid', t.theme.getClass('table')];
              return n && e.push('fc-scrollgrid-liquid'), e;
            })(t.liquid, c);
          t.collapsibleWidth && s.push('fc-scrollgrid-collapsible');
          let d,
            l = o.length,
            f = 0,
            h = [],
            g = [],
            u = [];
          for (; f < l && 'header' === (d = o[f]).type; ) h.push(this.renderSection(d, i, !0)), (f += 1);
          for (; f < l && 'body' === (d = o[f]).type; ) g.push(this.renderSection(d, i, !1)), (f += 1);
          for (; f < l && 'footer' === (d = o[f]).type; ) u.push(this.renderSection(d, i, !0)), (f += 1);
          let C = !h6();
          const M = { role: 'rowgroup' };
          return m(
            'table',
            { role: 'grid', className: s.join(' '), style: { height: t.height } },
            !(C || !h.length) && m('thead', M, ...h),
            !(C || !g.length) && m('tbody', M, ...g),
            !(C || !u.length) && m('tfoot', M, ...u),
            C && m('tbody', M, ...h, ...g, ...u),
          );
        }
        renderSection(t, e, c) {
          return 'outerContent' in t
            ? m(F, { key: t.key }, t.outerContent)
            : m(
                'tr',
                { key: t.key, role: 'presentation', className: Or(t, this.props.liquid).join(' ') },
                this.renderChunkTd(t, e, t.chunk, c),
              );
        }
        renderChunkTd(t, e, c, o) {
          if ('outerContent' in c) return c.outerContent;
          let { props: a } = this,
            { forceYScrollbars: i, scrollerClientWidths: s, scrollerClientHeights: l } = this.state,
            f = (function mr(n, t) {
              return null != t.maxHeight || A6(n, t);
            })(a, t),
            d = A6(a, t),
            h = a.liquid ? (i ? 'scroll' : f ? 'auto' : 'hidden') : 'visible',
            g = t.key,
            u = (function pr(n, t, e, c) {
              let { expandRows: o } = e;
              return 'function' == typeof t.content
                ? t.content(e)
                : m(
                    'table',
                    {
                      role: 'presentation',
                      className: [t.tableClassName, n.syncRowHeights ? 'fc-scrollgrid-sync-table' : ''].join(' '),
                      style: { minWidth: e.tableMinWidth, width: e.clientWidth, height: o ? e.clientHeight : '' },
                    },
                    e.tableColGroupNode,
                    m(c ? 'thead' : 'tbody', { role: 'presentation' }, 'function' == typeof t.rowContent ? t.rowContent(e) : t.rowContent),
                  );
            })(
              t,
              c,
              {
                tableColGroupNode: e,
                tableMinWidth: '',
                clientWidth: a.collapsibleWidth || void 0 === s[g] ? null : s[g],
                clientHeight: void 0 !== l[g] ? l[g] : null,
                expandRows: t.expandRows,
                syncRowHeights: !1,
                rowSyncHeights: [],
                reportRowHeightChange: () => {},
              },
              o,
            );
          return m(
            o ? 'th' : 'td',
            { ref: c.elRef, role: 'presentation' },
            m(
              'div',
              { className: 'fc-scroller-harness' + (d ? ' fc-scroller-harness-liquid' : '') },
              m(
                gr,
                {
                  ref: this.scrollerRefs.createRef(g),
                  elRef: this.scrollerElRefs.createRef(g),
                  overflowY: h,
                  overflowX: a.liquid ? 'hidden' : 'visible',
                  maxHeight: t.maxHeight,
                  liquid: d,
                  liquidIsAbsolute: !0,
                },
                u,
              ),
            ),
          );
        }
        _handleScrollerEl(t, e) {
          let c = (function Pr(n, t) {
            for (let e of n) if (e.key === t) return e;
            return null;
          })(this.props.sections, e);
          c && M1(c.chunk.scrollerElRef, t);
        }
        componentDidMount() {
          this.handleSizing(), this.context.addResizeHandler(this.handleSizing);
        }
        componentDidUpdate() {
          this.handleSizing();
        }
        componentWillUnmount() {
          this.context.removeResizeHandler(this.handleSizing);
        }
        computeShrinkWidth() {
          return (function _r(n) {
            for (let t of n) if ('shrink' === t.width) return !0;
            return !1;
          })(this.props.cols)
            ? (function hr(n) {
                let t = (function zo(n, t) {
                    let e = n instanceof HTMLElement ? [n] : n,
                      c = [];
                    for (let o = 0; o < e.length; o += 1) {
                      let a = e[o].querySelectorAll(t);
                      for (let i = 0; i < a.length; i += 1) c.push(a[i]);
                    }
                    return c;
                  })(n, '.fc-scrollgrid-shrink'),
                  e = 0;
                for (let c of t) e = Math.max(e, Fo(c));
                return Math.ceil(e);
              })(this.scrollerElRefs.getAll())
            : 0;
        }
        computeScrollerDims() {
          let t = (function qa() {
              return (
                f4 ||
                  (f4 = (function Ya() {
                    let n = document.createElement('div');
                    (n.style.overflow = 'scroll'),
                      (n.style.position = 'absolute'),
                      (n.style.top = '-9999px'),
                      (n.style.left = '-9999px'),
                      document.body.appendChild(n);
                    let t = C6(n);
                    return document.body.removeChild(n), t;
                  })()),
                f4
              );
            })(),
            { scrollerRefs: e, scrollerElRefs: c } = this,
            o = !1,
            a = {},
            i = {};
          for (let s in e.currentMap) {
            let l = e.currentMap[s];
            if (l && l.needsYScrolling()) {
              o = !0;
              break;
            }
          }
          for (let s of this.props.sections) {
            let l = s.key,
              f = c.currentMap[l];
            if (f) {
              let d = f.parentNode;
              (a[l] = Math.floor(d.getBoundingClientRect().width - (o ? t.y : 0))), (i[l] = Math.floor(d.getBoundingClientRect().height));
            }
          }
          return { forceYScrollbars: o, scrollerClientWidths: a, scrollerClientHeights: i };
        }
      }
      b4.addStateEquality({ scrollerClientWidths: g1, scrollerClientHeights: g1 });
      class O4 extends T {
        constructor() {
          super(...arguments),
            (this.handleEl = t => {
              (this.el = t), t && a6(t, this.props.seg);
            });
        }
        render() {
          const { props: t, context: e } = this,
            { options: c } = e,
            { seg: o } = t,
            { eventRange: a } = o,
            { ui: i } = a,
            s = {
              event: new B(e, a.def, a.instance),
              view: e.viewApi,
              timeText: t.timeText,
              textColor: i.textColor,
              backgroundColor: i.backgroundColor,
              borderColor: i.borderColor,
              isDraggable: !t.disableDragging && Ma(o, e),
              isStartResizable: !t.disableResizing && _a(o, e),
              isEndResizable: !t.disableResizing && ((n = o), n.isEnd && n.eventRange.ui.durationEditable),
              isMirror: !!(t.isDragging || t.isResizing || t.isDateSelecting),
              isStart: !!o.isStart,
              isEnd: !!o.isEnd,
              isPast: !!t.isPast,
              isFuture: !!t.isFuture,
              isToday: !!t.isToday,
              isSelected: !!t.isSelected,
              isDragging: !!t.isDragging,
              isResizing: !!t.isResizing,
            };
          var n;
          return m(
            l1,
            Object.assign({}, t, {
              elRef: this.handleEl,
              elClasses: [...Oa(s), ...o.eventRange.ui.classNames, ...(t.elClasses || [])],
              renderProps: s,
              generatorName: 'eventContent',
              customGenerator: c.eventContent,
              defaultGenerator: t.defaultGenerator,
              classNameGenerator: c.eventClassNames,
              didMount: c.eventDidMount,
              willUnmount: c.eventWillUnmount,
            }),
          );
        }
        componentDidUpdate(t) {
          this.el && this.props.seg !== t.seg && a6(this.el, this.props.seg);
        }
      }
      class D6 extends T {
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            { seg: o } = t,
            { ui: a } = o.eventRange,
            s = s6(o, c.eventTimeFormat || t.defaultTimeFormat, e, t.defaultDisplayEventTime, t.defaultDisplayEventEnd);
          return m(
            O4,
            Object.assign({}, t, {
              elTag: 'a',
              elStyle: { borderColor: a.borderColor, backgroundColor: a.backgroundColor },
              elAttrs: d6(o, e),
              defaultGenerator: zr,
              timeText: s,
            }),
            (l, f) =>
              m(
                F,
                null,
                m(l, { elTag: 'div', elClasses: ['fc-event-main'], elStyle: { color: f.textColor } }),
                !!f.isStartResizable && m('div', { className: 'fc-event-resizer fc-event-resizer-start' }),
                !!f.isEndResizable && m('div', { className: 'fc-event-resizer fc-event-resizer-end' }),
              ),
          );
        }
      }
      function zr(n) {
        return m(
          'div',
          { className: 'fc-event-main-frame' },
          n.timeText && m('div', { className: 'fc-event-time' }, n.timeText),
          m(
            'div',
            { className: 'fc-event-title-container' },
            m('div', { className: 'fc-event-title fc-sticky' }, n.event.title || m(F, null, '\xa0')),
          ),
        );
      }
      const P4 = n =>
          m(v1.Consumer, null, t => {
            let { options: e } = t,
              c = { isAxis: n.isAxis, date: t.dateEnv.toDate(n.date), view: t.viewApi };
            return m(
              l1,
              Object.assign({}, n, {
                elTag: n.elTag || 'div',
                renderProps: c,
                generatorName: 'nowIndicatorContent',
                customGenerator: e.nowIndicatorContent,
                classNameGenerator: e.nowIndicatorClassNames,
                didMount: e.nowIndicatorDidMount,
                willUnmount: e.nowIndicatorWillUnmount,
              }),
            );
          }),
        yr = U({ day: 'numeric' });
      class z4 extends T {
        constructor() {
          super(...arguments), (this.refineRenderProps = T2(xr));
        }
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            o = this.refineRenderProps({
              date: t.date,
              dateProfile: t.dateProfile,
              todayRange: t.todayRange,
              isMonthStart: t.isMonthStart || !1,
              showDayNumber: t.showDayNumber,
              extraRenderProps: t.extraRenderProps,
              viewApi: e.viewApi,
              dateEnv: e.dateEnv,
              monthStartFormat: c.monthStartFormat,
            });
          return m(
            l1,
            Object.assign({}, t, {
              elClasses: [...l4(o, e.theme), ...(t.elClasses || [])],
              elAttrs: Object.assign(Object.assign({}, t.elAttrs), o.isDisabled ? {} : { 'data-date': I3(t.date) }),
              renderProps: o,
              generatorName: 'dayCellContent',
              customGenerator: c.dayCellContent,
              defaultGenerator: t.defaultGenerator,
              classNameGenerator: o.isDisabled ? void 0 : c.dayCellClassNames,
              didMount: c.dayCellDidMount,
              willUnmount: c.dayCellWillUnmount,
            }),
          );
        }
      }
      function y4(n) {
        return !(!n.dayCellContent && !Z3('dayCellContent', n));
      }
      function xr(n) {
        let { date: t, dateEnv: e, dateProfile: c, isMonthStart: o } = n,
          a = p6(t, n.todayRange, null, c),
          i = n.showDayNumber ? e.format(t, o ? n.monthStartFormat : yr) : '';
        return Object.assign(
          Object.assign(Object.assign({ date: e.toDate(t), view: n.viewApi }, a), { isMonthStart: o, dayNumberText: i }),
          n.extraRenderProps,
        );
      }
      class H6 extends T {
        render() {
          let { props: t } = this,
            { seg: e } = t;
          return m(O4, {
            elTag: 'div',
            elClasses: ['fc-bg-event'],
            elStyle: { backgroundColor: e.eventRange.ui.backgroundColor },
            defaultGenerator: wr,
            seg: e,
            timeText: '',
            isDragging: !1,
            isResizing: !1,
            isDateSelecting: !1,
            isSelected: !1,
            isPast: t.isPast,
            isFuture: t.isFuture,
            isToday: t.isToday,
            disableDragging: !0,
            disableResizing: !0,
          });
        }
      }
      function wr(n) {
        let { title: t } = n.event;
        return t && m('div', { className: 'fc-event-title' }, n.event.title);
      }
      function N6(n) {
        return m('div', { className: `fc-${n}` });
      }
      const R6 = n =>
        m(v1.Consumer, null, t => {
          let { dateEnv: e, options: c } = t,
            { date: o } = n,
            a = c.weekNumberFormat || n.defaultFormat,
            i = e.computeWeekNumber(o),
            s = e.format(o, a);
          return m(
            l1,
            Object.assign({}, n, {
              renderProps: { num: i, text: s, date: o },
              generatorName: 'weekNumberContent',
              customGenerator: c.weekNumberContent,
              defaultGenerator: kr,
              classNameGenerator: c.weekNumberClassNames,
              didMount: c.weekNumberDidMount,
              willUnmount: c.weekNumberWillUnmount,
            }),
          );
        });
      function kr(n) {
        return n.text;
      }
      class Er extends T {
        constructor() {
          super(...arguments),
            (this.state = { titleId: D2() }),
            (this.handleRootEl = t => {
              (this.rootEl = t), this.props.elRef && M1(this.props.elRef, t);
            }),
            (this.handleDocumentMouseDown = t => {
              const e = hn(t);
              this.rootEl.contains(e) || this.handleCloseClick();
            }),
            (this.handleDocumentKeyDown = t => {
              'Escape' === t.key && this.handleCloseClick();
            }),
            (this.handleCloseClick = () => {
              let { onClose: t } = this.props;
              t && t();
            });
        }
        render() {
          let { theme: t, options: e } = this.context,
            { props: c, state: o } = this,
            a = ['fc-popover', t.getClass('popover')].concat(c.extraClassNames || []);
          return (function Ke(n, t) {
            var e = m(Xc, { __v: n, i: t });
            return (e.containerInfo = t), e;
          })(
            m(
              'div',
              Object.assign({}, c.extraAttrs, { id: c.id, className: a.join(' '), 'aria-labelledby': o.titleId, ref: this.handleRootEl }),
              m(
                'div',
                { className: 'fc-popover-header ' + t.getClass('popoverHeader') },
                m('span', { className: 'fc-popover-title', id: o.titleId }, c.title),
                m('span', { className: 'fc-popover-close ' + t.getIconClass('close'), title: e.closeHint, onClick: this.handleCloseClick }),
              ),
              m('div', { className: 'fc-popover-body ' + t.getClass('popoverContent') }, c.children),
            ),
            c.parentEl,
          );
        }
        componentDidMount() {
          document.addEventListener('mousedown', this.handleDocumentMouseDown),
            document.addEventListener('keydown', this.handleDocumentKeyDown),
            this.updateSize();
        }
        componentWillUnmount() {
          document.removeEventListener('mousedown', this.handleDocumentMouseDown),
            document.removeEventListener('keydown', this.handleDocumentKeyDown);
        }
        updateSize() {
          let { isRtl: t } = this.context,
            { alignmentEl: e, alignGridTop: c } = this.props,
            { rootEl: o } = this,
            a = (function Qa(n) {
              let t = v6(n),
                e = n.getBoundingClientRect();
              for (let c of t) {
                let o = m6(e, c.getBoundingClientRect());
                if (!o) return null;
                e = o;
              }
              return e;
            })(e);
          if (a) {
            let i = o.getBoundingClientRect(),
              s = c ? t1(e, '.fc-scrollgrid').getBoundingClientRect().top : a.top,
              l = t ? a.right - i.width : a.left;
            (s = Math.max(s, 10)), (l = Math.min(l, document.documentElement.clientWidth - 10 - i.width)), (l = Math.max(l, 10));
            let f = o.offsetParent.getBoundingClientRect();
            l2(o, { top: s - f.top, left: l - f.left });
          }
        }
      }
      class Sr extends h1 {
        constructor() {
          super(...arguments),
            (this.handleRootEl = t => {
              (this.rootEl = t),
                t
                  ? this.context.registerInteractiveComponent(this, { el: t, useEventCenter: !1 })
                  : this.context.unregisterInteractiveComponent(this);
            });
        }
        render() {
          let { options: t, dateEnv: e } = this.context,
            { props: c } = this,
            { startDate: o, todayRange: a, dateProfile: i } = c,
            s = e.format(o, t.dayPopoverFormat);
          return m(z4, { elRef: this.handleRootEl, date: o, dateProfile: i, todayRange: a }, (l, f, d) =>
            m(
              Er,
              {
                elRef: d.ref,
                id: c.id,
                title: s,
                extraClassNames: ['fc-more-popover'].concat(d.className || []),
                extraAttrs: d,
                parentEl: c.parentEl,
                alignmentEl: c.alignmentEl,
                alignGridTop: c.alignGridTop,
                onClose: c.onClose,
              },
              y4(t) && m(l, { elTag: 'div', elClasses: ['fc-more-popover-misc'] }),
              c.children,
            ),
          );
        }
        queryHit(t, e, c, o) {
          let { rootEl: a, props: i } = this;
          return t >= 0 && t < c && e >= 0 && e < o
            ? {
                dateProfile: i.dateProfile,
                dateSpan: Object.assign({ allDay: !i.forceTimed, range: { start: i.startDate, end: i.endDate } }, i.extraDateSpan),
                dayEl: a,
                rect: { left: 0, top: 0, right: c, bottom: o },
                layer: 1,
              }
            : null;
        }
      }
      class T6 extends T {
        constructor() {
          super(...arguments),
            (this.state = { isPopoverOpen: !1, popoverId: D2() }),
            (this.handleLinkEl = t => {
              (this.linkEl = t), this.props.elRef && M1(this.props.elRef, t);
            }),
            (this.handleClick = t => {
              let { props: e, context: c } = this,
                { moreLinkClick: o } = c.options,
                a = F6(e).start;
              function i(s) {
                let { def: l, instance: f, range: d } = s.eventRange;
                return {
                  event: new B(c, l, f),
                  start: c.dateEnv.toDate(d.start),
                  end: c.dateEnv.toDate(d.end),
                  isStart: s.isStart,
                  isEnd: s.isEnd,
                };
              }
              'function' == typeof o &&
                (o = o({
                  date: a,
                  allDay: !!e.allDayDate,
                  allSegs: e.allSegs.map(i),
                  hiddenSegs: e.hiddenSegs.map(i),
                  jsEvent: t,
                  view: c.viewApi,
                })),
                o && 'popover' !== o ? 'string' == typeof o && c.calendarApi.zoomTo(a, o) : this.setState({ isPopoverOpen: !0 });
            }),
            (this.handlePopoverClose = () => {
              this.setState({ isPopoverOpen: !1 });
            });
        }
        render() {
          let { props: t, state: e } = this;
          return m(v1.Consumer, null, c => {
            let { viewApi: o, options: a, calendarApi: i } = c,
              { moreLinkText: s } = a,
              { moreCnt: l } = t,
              f = F6(t),
              d = 'function' == typeof s ? s.call(i, l) : `+${l} ${s}`,
              h = d2(a.moreLinkHint, [l], d),
              g = { num: l, shortText: `+${l}`, text: d, view: o };
            return m(
              F,
              null,
              !!t.moreCnt &&
                m(
                  l1,
                  {
                    elTag: t.elTag || 'a',
                    elRef: this.handleLinkEl,
                    elClasses: [...(t.elClasses || []), 'fc-more-link'],
                    elStyle: t.elStyle,
                    elAttrs: Object.assign(Object.assign(Object.assign({}, t.elAttrs), vn(this.handleClick)), {
                      title: h,
                      'aria-expanded': e.isPopoverOpen,
                      'aria-controls': e.isPopoverOpen ? e.popoverId : '',
                    }),
                    renderProps: g,
                    generatorName: 'moreLinkContent',
                    customGenerator: a.moreLinkContent,
                    defaultGenerator: t.defaultGenerator || Ar,
                    classNameGenerator: a.moreLinkClassNames,
                    didMount: a.moreLinkDidMount,
                    willUnmount: a.moreLinkWillUnmount,
                  },
                  t.children,
                ),
              e.isPopoverOpen &&
                m(
                  Sr,
                  {
                    id: e.popoverId,
                    startDate: f.start,
                    endDate: f.end,
                    dateProfile: t.dateProfile,
                    todayRange: t.todayRange,
                    extraDateSpan: t.extraDateSpan,
                    parentEl: this.parentEl,
                    alignmentEl: t.alignmentElRef ? t.alignmentElRef.current : this.linkEl,
                    alignGridTop: t.alignGridTop,
                    forceTimed: t.forceTimed,
                    onClose: this.handlePopoverClose,
                  },
                  t.popoverContent(),
                ),
            );
          });
        }
        componentDidMount() {
          this.updateParentEl();
        }
        componentDidUpdate() {
          this.updateParentEl();
        }
        updateParentEl() {
          this.linkEl && (this.parentEl = t1(this.linkEl, '.fc-view-harness'));
        }
      }
      function Ar(n) {
        return n.text;
      }
      function F6(n) {
        if (n.allDayDate) return { start: n.allDayDate, end: e1(n.allDayDate, 1) };
        let { hiddenSegs: t } = n;
        return { start: V6(t), end: Dr(t) };
      }
      function V6(n) {
        return n.reduce(Lr).eventRange.range.start;
      }
      function Lr(n, t) {
        return n.eventRange.range.start < t.eventRange.range.start ? n : t;
      }
      function Dr(n) {
        return n.reduce(Hr).eventRange.range.end;
      }
      function Hr(n, t) {
        return n.eventRange.range.end > t.eventRange.range.end ? n : t;
      }
      class Nr {
        constructor() {
          this.handlers = [];
        }
        set(t) {
          this.currentValue = t;
          for (let e of this.handlers) e(t);
        }
        subscribe(t) {
          this.handlers.push(t), void 0 !== this.currentValue && t(this.currentValue);
        }
      }
      class Rr extends Nr {
        constructor() {
          super(...arguments), (this.map = new Map());
        }
        handle(t) {
          const { map: e } = this;
          let c = !1;
          t.isActive ? (e.set(t.id, t), (c = !0)) : e.has(t.id) && (e.delete(t.id), (c = !0)), c && this.set(e);
        }
      }
      const Tr = [],
        I6 = {
          code: 'en',
          week: { dow: 0, doy: 4 },
          direction: 'ltr',
          buttonText: {
            prev: 'prev',
            next: 'next',
            prevYear: 'prev year',
            nextYear: 'next year',
            year: 'year',
            today: 'today',
            month: 'month',
            week: 'week',
            day: 'day',
            list: 'list',
          },
          weekText: 'W',
          weekTextLong: 'Week',
          closeHint: 'Close',
          timeHint: 'Time',
          eventHint: 'Event',
          allDayText: 'all-day',
          moreLinkText: 'more',
          noEventsText: 'No events to display',
        },
        B6 = Object.assign(Object.assign({}, I6), {
          buttonHints: { prev: 'Previous $0', next: 'Next $0', today: (n, t) => ('day' === t ? 'Today' : `This ${n}`) },
          viewHint: '$0 view',
          navLinkHint: 'Go to $0',
          moreLinkHint: n => `Show ${n} more event${1 === n ? '' : 's'}`,
        });
      function j6(n) {
        let t = n.length > 0 ? n[0].code : 'en',
          e = Tr.concat(n),
          c = { en: B6 };
        for (let o of e) c[o.code] = o;
        return { map: c, defaultCode: t };
      }
      function w4(n, t) {
        return 'object' != typeof n || Array.isArray(n)
          ? (function Fr(n, t) {
              let e = [].concat(n || []),
                c =
                  (function Vr(n, t) {
                    for (let e = 0; e < n.length; e += 1) {
                      let c = n[e].toLocaleLowerCase().split('-');
                      for (let o = c.length; o > 0; o -= 1) {
                        let a = c.slice(0, o).join('-');
                        if (t[a]) return t[a];
                      }
                    }
                    return null;
                  })(e, t) || B6;
              return U6(n, e, c);
            })(n, t)
          : U6(n.code, [n.code], n);
      }
      function U6(n, t, e) {
        let c = U3([I6, e], ['buttonText']);
        delete c.code;
        let { week: o } = c;
        return delete c.week, { codeArg: n, codes: t, week: o, simpleNumberFormat: new Intl.NumberFormat(n), options: c };
      }
      function O1(n) {
        return {
          id: N1(),
          name: n.name,
          premiumReleaseDate: n.premiumReleaseDate ? new Date(n.premiumReleaseDate) : void 0,
          deps: n.deps || [],
          reducers: n.reducers || [],
          isLoadingFuncs: n.isLoadingFuncs || [],
          contextInit: [].concat(n.contextInit || []),
          eventRefiners: n.eventRefiners || {},
          eventDefMemberAdders: n.eventDefMemberAdders || [],
          eventSourceRefiners: n.eventSourceRefiners || {},
          isDraggableTransformers: n.isDraggableTransformers || [],
          eventDragMutationMassagers: n.eventDragMutationMassagers || [],
          eventDefMutationAppliers: n.eventDefMutationAppliers || [],
          dateSelectionTransformers: n.dateSelectionTransformers || [],
          datePointTransforms: n.datePointTransforms || [],
          dateSpanTransforms: n.dateSpanTransforms || [],
          views: n.views || {},
          viewPropsTransformers: n.viewPropsTransformers || [],
          isPropsValid: n.isPropsValid || null,
          externalDefTransforms: n.externalDefTransforms || [],
          viewContainerAppends: n.viewContainerAppends || [],
          eventDropTransformers: n.eventDropTransformers || [],
          componentInteractions: n.componentInteractions || [],
          calendarInteractions: n.calendarInteractions || [],
          themeClasses: n.themeClasses || {},
          eventSourceDefs: n.eventSourceDefs || [],
          cmdFormatter: n.cmdFormatter,
          recurringTypes: n.recurringTypes || [],
          namedTimeZonedImpl: n.namedTimeZonedImpl,
          initialView: n.initialView || '',
          elementDraggingImpl: n.elementDraggingImpl,
          optionChangeHandlers: n.optionChangeHandlers || {},
          scrollGridImpl: n.scrollGridImpl || null,
          listenerRefiners: n.listenerRefiners || {},
          optionRefiners: n.optionRefiners || {},
          propSetHandlers: n.propSetHandlers || {},
        };
      }
      function jr(n, t) {
        return {
          premiumReleaseDate: Ur(n.premiumReleaseDate, t.premiumReleaseDate),
          reducers: n.reducers.concat(t.reducers),
          isLoadingFuncs: n.isLoadingFuncs.concat(t.isLoadingFuncs),
          contextInit: n.contextInit.concat(t.contextInit),
          eventRefiners: Object.assign(Object.assign({}, n.eventRefiners), t.eventRefiners),
          eventDefMemberAdders: n.eventDefMemberAdders.concat(t.eventDefMemberAdders),
          eventSourceRefiners: Object.assign(Object.assign({}, n.eventSourceRefiners), t.eventSourceRefiners),
          isDraggableTransformers: n.isDraggableTransformers.concat(t.isDraggableTransformers),
          eventDragMutationMassagers: n.eventDragMutationMassagers.concat(t.eventDragMutationMassagers),
          eventDefMutationAppliers: n.eventDefMutationAppliers.concat(t.eventDefMutationAppliers),
          dateSelectionTransformers: n.dateSelectionTransformers.concat(t.dateSelectionTransformers),
          datePointTransforms: n.datePointTransforms.concat(t.datePointTransforms),
          dateSpanTransforms: n.dateSpanTransforms.concat(t.dateSpanTransforms),
          views: Object.assign(Object.assign({}, n.views), t.views),
          viewPropsTransformers: n.viewPropsTransformers.concat(t.viewPropsTransformers),
          isPropsValid: t.isPropsValid || n.isPropsValid,
          externalDefTransforms: n.externalDefTransforms.concat(t.externalDefTransforms),
          viewContainerAppends: n.viewContainerAppends.concat(t.viewContainerAppends),
          eventDropTransformers: n.eventDropTransformers.concat(t.eventDropTransformers),
          calendarInteractions: n.calendarInteractions.concat(t.calendarInteractions),
          componentInteractions: n.componentInteractions.concat(t.componentInteractions),
          themeClasses: Object.assign(Object.assign({}, n.themeClasses), t.themeClasses),
          eventSourceDefs: n.eventSourceDefs.concat(t.eventSourceDefs),
          cmdFormatter: t.cmdFormatter || n.cmdFormatter,
          recurringTypes: n.recurringTypes.concat(t.recurringTypes),
          namedTimeZonedImpl: t.namedTimeZonedImpl || n.namedTimeZonedImpl,
          initialView: n.initialView || t.initialView,
          elementDraggingImpl: n.elementDraggingImpl || t.elementDraggingImpl,
          optionChangeHandlers: Object.assign(Object.assign({}, n.optionChangeHandlers), t.optionChangeHandlers),
          scrollGridImpl: t.scrollGridImpl || n.scrollGridImpl,
          listenerRefiners: Object.assign(Object.assign({}, n.listenerRefiners), t.listenerRefiners),
          optionRefiners: Object.assign(Object.assign({}, n.optionRefiners), t.optionRefiners),
          propSetHandlers: Object.assign(Object.assign({}, n.propSetHandlers), t.propSetHandlers),
        };
      }
      function Ur(n, t) {
        return void 0 === n ? t : void 0 === t ? n : new Date(Math.max(n.valueOf(), t.valueOf()));
      }
      class A1 extends u2 {}
      function k4(n, t, e, c) {
        if (t[n]) return t[n];
        let o = (function Wr(n, t, e, c) {
          let o = e[n],
            a = c[n],
            i = d => (o && null !== o[d] ? o[d] : a && null !== a[d] ? a[d] : null),
            s = i('component'),
            l = i('superType'),
            f = null;
          if (l) {
            if (l === n) throw new Error("Can't have a custom view type that references itself");
            f = k4(l, t, e, c);
          }
          return (
            !s && f && (s = f.component),
            s
              ? {
                  type: n,
                  component: s,
                  defaults: Object.assign(Object.assign({}, f ? f.defaults : {}), o ? o.rawOptions : {}),
                  overrides: Object.assign(Object.assign({}, f ? f.overrides : {}), a ? a.rawOptions : {}),
                }
              : null
          );
        })(n, t, e, c);
        return o && (t[n] = o), o;
      }
      function G6(n) {
        return C1(n, qr);
      }
      function qr(n) {
        let t = 'function' == typeof n ? { component: n } : n,
          { component: e } = t;
        return (
          t.content ? (e = W6(t)) : e && !(e.prototype instanceof T) && (e = W6(Object.assign(Object.assign({}, t), { content: e }))),
          { superType: t.type, component: e, rawOptions: t }
        );
      }
      function W6(n) {
        return t =>
          m(v1.Consumer, null, e =>
            m(l1, {
              elTag: 'div',
              elClasses: In(e.viewSpec),
              renderProps: Object.assign(Object.assign({}, t), { nextDayThreshold: e.options.nextDayThreshold }),
              generatorName: void 0,
              customGenerator: n.content,
              classNameGenerator: n.classNames,
              didMount: n.didMount,
              willUnmount: n.willUnmount,
            }),
          );
      }
      function Yr(n, t, e, c) {
        let o = G6(n),
          a = G6(t.views),
          i = (function Gr(n, t) {
            let c,
              e = {};
            for (c in n) k4(c, e, n, t);
            for (c in t) k4(c, e, n, t);
            return e;
          })(o, a);
        return C1(i, s =>
          (function Zr(n, t, e, c, o) {
            let a = n.overrides.duration || n.defaults.duration || c.duration || e.duration,
              i = null,
              s = '',
              l = '',
              f = {};
            if (
              a &&
              ((i = (function $r(n) {
                let t = JSON.stringify(n),
                  e = q6[t];
                return void 0 === e && ((e = L(n)), (q6[t] = e)), e;
              })(a)),
              i)
            ) {
              let g = F3(i);
              (s = g.unit), 1 === g.value && ((l = s), (f = t[s] ? t[s].rawOptions : {}));
            }
            let d = g => {
                let u = g.buttonText || {},
                  C = n.defaults.buttonTextKey;
                return null != C && null != u[C] ? u[C] : null != u[n.type] ? u[n.type] : null != u[l] ? u[l] : null;
              },
              h = g => {
                let u = g.buttonHints || {},
                  C = n.defaults.buttonTextKey;
                return null != C && null != u[C] ? u[C] : null != u[n.type] ? u[n.type] : null != u[l] ? u[l] : null;
              };
            return {
              type: n.type,
              component: n.component,
              duration: i,
              durationUnit: s,
              singleUnit: l,
              optionDefaults: n.defaults,
              optionOverrides: Object.assign(Object.assign({}, f), n.overrides),
              buttonTextOverride: d(c) || d(e) || n.overrides.buttonText,
              buttonTextDefault: d(o) || n.defaults.buttonText || d(f2) || n.type,
              buttonTitleOverride: h(c) || h(e) || n.overrides.buttonHint,
              buttonTitleDefault: h(o) || n.defaults.buttonHint || h(f2),
            };
          })(s, a, t, e, c),
        );
      }
      (A1.prototype.classes = {
        root: 'fc-theme-standard',
        tableCellShaded: 'fc-cell-shaded',
        buttonGroup: 'fc-button-group',
        button: 'fc-button fc-button-primary',
        buttonActive: 'fc-button-active',
      }),
        (A1.prototype.baseIconClass = 'fc-icon'),
        (A1.prototype.iconClasses = {
          close: 'fc-icon-x',
          prev: 'fc-icon-chevron-left',
          next: 'fc-icon-chevron-right',
          prevYear: 'fc-icon-chevrons-left',
          nextYear: 'fc-icon-chevrons-right',
        }),
        (A1.prototype.rtlIconClasses = {
          prev: 'fc-icon-chevron-right',
          next: 'fc-icon-chevron-left',
          prevYear: 'fc-icon-chevrons-right',
          nextYear: 'fc-icon-chevrons-left',
        }),
        (A1.prototype.iconOverrideOption = 'buttonIcons'),
        (A1.prototype.iconOverrideCustomButtonOption = 'icon'),
        (A1.prototype.iconOverridePrefix = 'fc-icon-');
      let q6 = {};
      function Y6(n) {
        for (let t in n) if (n[t].isFetching) return !0;
        return !1;
      }
      function Z6(n, t, e, c) {
        let o = {};
        for (let a of t) o[a.sourceId] = a;
        return e && (o = $6(o, e, c)), Object.assign(Object.assign({}, n), o);
      }
      function $6(n, t, e) {
        return E4(
          n,
          F1(n, c =>
            (function ci(n, t, e) {
              return X6(n, e)
                ? !e.options.lazyFetching || !n.fetchRange || n.isFetching || t.start < n.fetchRange.start || t.end > n.fetchRange.end
                : !n.latestFetchId;
            })(c, t, e),
          ),
          t,
          !1,
          e,
        );
      }
      function E4(n, t, e, c, o) {
        let a = {};
        for (let i in n) {
          let s = n[i];
          a[i] = t[i] ? oi(s, e, c, o) : s;
        }
        return a;
      }
      function oi(n, t, e, c) {
        let { options: o, calendarApi: a } = c,
          i = c.pluginHooks.eventSourceDefs[n.sourceDefId],
          s = N1();
        return (
          i.fetch(
            { eventSource: n, range: t, isRefetch: e, context: c },
            l => {
              let { rawEvents: f } = l;
              o.eventSourceSuccess && (f = o.eventSourceSuccess.call(a, f, l.response) || f),
                n.success && (f = n.success.call(a, f, l.response) || f),
                c.dispatch({ type: 'RECEIVE_EVENTS', sourceId: n.sourceId, fetchId: s, fetchRange: t, rawEvents: f });
            },
            l => {
              let f = !1;
              o.eventSourceFailure && (o.eventSourceFailure.call(a, l), (f = !0)),
                n.failure && (n.failure(l), (f = !0)),
                f || console.warn(l.message, l),
                c.dispatch({ type: 'RECEIVE_EVENT_ERROR', sourceId: n.sourceId, fetchId: s, fetchRange: t, error: l });
            },
          ),
          Object.assign(Object.assign({}, n), { isFetching: !0, latestFetchId: s })
        );
      }
      function Q6(n, t) {
        return F1(n, e => X6(e, t));
      }
      function X6(n, t) {
        return !t.pluginHooks.eventSourceDefs[n.sourceDefId].ignoreRange;
      }
      function ii(n, t) {
        switch (t.type) {
          case 'UNSELECT_DATES':
            return null;
          case 'SELECT_DATES':
            return t.selection;
          default:
            return n;
        }
      }
      function si(n, t) {
        switch (t.type) {
          case 'UNSELECT_EVENT':
            return '';
          case 'SELECT_EVENT':
            return t.eventInstanceId;
          default:
            return n;
        }
      }
      function li(n, t) {
        let e;
        switch (t.type) {
          case 'UNSET_EVENT_DRAG':
            return null;
          case 'SET_EVENT_DRAG':
            return (e = t.state), { affectedEvents: e.affectedEvents, mutatedEvents: e.mutatedEvents, isEvent: e.isEvent };
          default:
            return n;
        }
      }
      function di(n, t) {
        let e;
        switch (t.type) {
          case 'UNSET_EVENT_RESIZE':
            return null;
          case 'SET_EVENT_RESIZE':
            return (e = t.state), { affectedEvents: e.affectedEvents, mutatedEvents: e.mutatedEvents, isEvent: e.isEvent };
          default:
            return n;
        }
      }
      function fi(n, t, e, c, o) {
        return {
          header: n.headerToolbar ? J6(n.headerToolbar, n, t, e, c, o) : null,
          footer: n.footerToolbar ? J6(n.footerToolbar, n, t, e, c, o) : null,
        };
      }
      function J6(n, t, e, c, o, a) {
        let i = {},
          s = [],
          l = !1;
        for (let f in n) {
          let h = ui(n[f], t, e, c, o, a);
          (i[f] = h.widgets), s.push(...h.viewsWithButtons), (l = l || h.hasTitle);
        }
        return { sectionWidgets: i, viewsWithButtons: s, hasTitle: l };
      }
      function ui(n, t, e, c, o, a) {
        let i = 'rtl' === t.direction,
          s = t.customButtons || {},
          l = e.buttonText || {},
          f = t.buttonText || {},
          d = e.buttonHints || {},
          h = t.buttonHints || {},
          g = n ? n.split(' ') : [],
          u = [],
          C = !1;
        return {
          widgets: g.map(v =>
            v.split(',').map(_ => {
              if ('title' === _) return (C = !0), { buttonName: _ };
              let P, S, k, G, R, j;
              if ((P = s[_]))
                (k = H => {
                  P.click && P.click.call(H.target, H, H.target);
                }),
                  (G = c.getCustomButtonIconClass(P)) || (G = c.getIconClass(_, i)) || (R = P.text),
                  (j = P.hint || P.text);
              else if ((S = o[_])) {
                u.push(_),
                  (k = () => {
                    a.changeView(_);
                  }),
                  (R = S.buttonTextOverride) || (G = c.getIconClass(_, i)) || (R = S.buttonTextDefault);
                let H = S.buttonTextOverride || S.buttonTextDefault;
                j = d2(S.buttonTitleOverride || S.buttonTitleDefault || t.viewHint, [H, _], H);
              } else if (a[_])
                if (
                  ((k = () => {
                    a[_]();
                  }),
                  (R = l[_]) || (G = c.getIconClass(_, i)) || (R = f[_]),
                  'prevYear' === _ || 'nextYear' === _)
                ) {
                  let H = 'prevYear' === _ ? 'prev' : 'next';
                  j = d2(d[H] || h[H], [f.year || 'year', 'year'], f[_]);
                } else j = H => d2(d[_] || h[_], [f[H] || H, H], f[_]);
              return { buttonName: _, buttonClick: k, buttonIcon: G, buttonText: R, buttonHint: j };
            }),
          ),
          viewsWithButtons: u,
          hasTitle: C,
        };
      }
      class gi {
        constructor(t, e, c) {
          (this.type = t), (this.getCurrentData = e), (this.dateEnv = c);
        }
        get calendar() {
          return this.getCurrentData().calendarApi;
        }
        get title() {
          return this.getCurrentData().viewTitle;
        }
        get activeStart() {
          return this.dateEnv.toDate(this.getCurrentData().dateProfile.activeRange.start);
        }
        get activeEnd() {
          return this.dateEnv.toDate(this.getCurrentData().dateProfile.activeRange.end);
        }
        get currentStart() {
          return this.dateEnv.toDate(this.getCurrentData().dateProfile.currentRange.start);
        }
        get currentEnd() {
          return this.dateEnv.toDate(this.getCurrentData().dateProfile.currentRange.end);
        }
        getOption(t) {
          return this.getCurrentData().options[t];
        }
      }
      function K6(n, t) {
        let e = G3(t.getCurrentData().eventSources);
        if (1 === e.length && 1 === n.length && Array.isArray(e[0]._raw) && Array.isArray(n[0]))
          return void t.dispatch({ type: 'RESET_RAW_EVENTS', sourceId: e[0].sourceId, rawEvents: n[0] });
        let c = [];
        for (let o of n) {
          let a = !1;
          for (let i = 0; i < e.length; i += 1)
            if (e[i]._raw === o) {
              e.splice(i, 1), (a = !0);
              break;
            }
          a || c.push(o);
        }
        for (let o of e) t.dispatch({ type: 'REMOVE_EVENT_SOURCE', sourceId: o.sourceId });
        for (let o of c) t.calendarApi.addEventSource(o);
      }
      const Pi = [
        O1({
          name: 'array-event-source',
          eventSourceDefs: [
            {
              ignoreRange: !0,
              parseMeta: n => (Array.isArray(n.events) ? n.events : null),
              fetch(n, t) {
                t({ rawEvents: n.eventSource.meta });
              },
            },
          ],
        }),
        O1({
          name: 'func-event-source',
          eventSourceDefs: [
            {
              parseMeta: n => ('function' == typeof n.events ? n.events : null),
              fetch(n, t, e) {
                const { dateEnv: c } = n.context;
                !(function Sa(n, t, e) {
                  let c = !1,
                    o = function (s) {
                      c || ((c = !0), t(s));
                    },
                    a = function (s) {
                      c || ((c = !0), e(s));
                    },
                    i = n(o, a);
                  i && 'function' == typeof i.then && i.then(o, a);
                })(n.eventSource.meta.bind(null, f6(n.range, c)), a => t({ rawEvents: a }), e);
              },
            },
          ],
        }),
        O1({
          name: 'json-event-source',
          eventSourceRefiners: { method: String, extraParams: p, startParam: String, endParam: String, timeZoneParam: String },
          eventSourceDefs: [
            {
              parseMeta: n =>
                !n.url || ('json' !== n.format && n.format)
                  ? null
                  : {
                      url: n.url,
                      format: 'json',
                      method: (n.method || 'GET').toUpperCase(),
                      extraParams: n.extraParams,
                      startParam: n.startParam,
                      endParam: n.endParam,
                      timeZoneParam: n.timeZoneParam,
                    },
              fetch(n, t, e) {
                const { meta: c } = n.eventSource,
                  o = (function Ci(n, t, e) {
                    let a,
                      i,
                      s,
                      l,
                      { dateEnv: c, options: o } = e,
                      f = {};
                    return (
                      (a = n.startParam),
                      null == a && (a = o.startParam),
                      (i = n.endParam),
                      null == i && (i = o.endParam),
                      (s = n.timeZoneParam),
                      null == s && (s = o.timeZoneParam),
                      (l = 'function' == typeof n.extraParams ? n.extraParams() : n.extraParams || {}),
                      Object.assign(f, l),
                      (f[a] = c.formatIso(t.start)),
                      (f[i] = c.formatIso(t.end)),
                      'local' !== c.timeZone && (f[s] = c.timeZone),
                      f
                    );
                  })(c, n.range, n.context);
                (function Aa(n, t, e) {
                  const c = { method: (n = n.toUpperCase()) };
                  return (
                    'GET' === n
                      ? (t += (-1 === t.indexOf('?') ? '?' : '&') + new URLSearchParams(e))
                      : ((c.body = new URLSearchParams(e)), (c.headers = { 'Content-Type': 'application/x-www-form-urlencoded' })),
                    fetch(t, c).then(o => {
                      if (o.ok)
                        return o.json().then(
                          a => [a, o],
                          () => {
                            throw new g6('Failure parsing JSON', o);
                          },
                        );
                      throw new g6('Request failed', o);
                    })
                  );
                })(c.method, c.url, o).then(([a, i]) => {
                  t({ rawEvents: a, response: i });
                }, e);
              },
            },
          ],
        }),
        O1({
          name: 'simple-recurring-event',
          recurringTypes: [
            {
              parse(n, t) {
                if (n.daysOfWeek || n.startTime || n.endTime || n.startRecur || n.endRecur) {
                  let c,
                    e = {
                      daysOfWeek: n.daysOfWeek || null,
                      startTime: n.startTime || null,
                      endTime: n.endTime || null,
                      startRecur: n.startRecur ? t.createMarker(n.startRecur) : null,
                      endRecur: n.endRecur ? t.createMarker(n.endRecur) : null,
                    };
                  return (
                    n.duration && (c = n.duration),
                    !c &&
                      n.startTime &&
                      n.endTime &&
                      (c = (function jo(n, t) {
                        return {
                          years: n.years - t.years,
                          months: n.months - t.months,
                          days: n.days - t.days,
                          milliseconds: n.milliseconds - t.milliseconds,
                        };
                      })(n.endTime, n.startTime)),
                    { allDayGuess: !n.startTime && !n.endTime, duration: c, typeData: e }
                  );
                }
                return null;
              },
              expand(n, t, e) {
                let c = V1(t, { start: n.startRecur, end: n.endRecur });
                return c
                  ? (function Mi(n, t, e, c) {
                      let o = n ? Nn(n) : null,
                        a = V(e.start),
                        i = e.end,
                        s = [];
                      for (; a < i; ) {
                        let l;
                        (!o || o[a.getUTCDay()]) && ((l = t ? c.add(a, t) : a), s.push(l)), (a = e1(a, 1));
                      }
                      return s;
                    })(n.daysOfWeek, n.startTime, c, e)
                  : [];
              },
            },
          ],
          eventRefiners: { daysOfWeek: p, startTime: L, endTime: L, duration: L, startRecur: p, endRecur: p },
        }),
        O1({
          name: 'change-handler',
          optionChangeHandlers: {
            events(n, t) {
              K6([n], t);
            },
            eventSources: K6,
          },
        }),
        O1({
          name: 'misc',
          isLoadingFuncs: [n => Y6(n.eventSources)],
          propSetHandlers: {
            dateProfile: function bi(n, t) {
              t.emitter.trigger('datesSet', Object.assign(Object.assign({}, f6(n.activeRange, t.dateEnv)), { view: t.viewApi }));
            },
            eventStore: function Oi(n, t) {
              let { emitter: e } = t;
              e.hasHandlers('eventsSet') && e.trigger('eventsSet', B1(n, t));
            },
          },
        }),
      ];
      class zi {
        constructor(t, e) {
          (this.runTaskOption = t), (this.drainedOption = e), (this.queue = []), (this.delayedRunner = new L3(this.drain.bind(this)));
        }
        request(t, e) {
          this.queue.push(t), this.delayedRunner.request(e);
        }
        pause(t) {
          this.delayedRunner.pause(t);
        }
        resume(t, e) {
          this.delayedRunner.resume(t, e);
        }
        drain() {
          let { queue: t } = this;
          for (; t.length; ) {
            let c,
              e = [];
            for (; (c = t.shift()); ) this.runTask(c), e.push(c);
            this.drained(e);
          }
        }
        runTask(t) {
          this.runTaskOption && this.runTaskOption(t);
        }
        drained(t) {
          this.drainedOption && this.drainedOption(t);
        }
      }
      function yi(n, t, e) {
        let c;
        return (
          (c = /^(year|month)$/.test(n.currentRangeUnit) ? n.currentRange : n.activeRange),
          e.formatRange(
            c.start,
            c.end,
            U(
              t.titleFormat ||
                (function xi(n) {
                  let { currentRangeUnit: t } = n;
                  if ('year' === t) return { year: 'numeric' };
                  if ('month' === t) return { year: 'numeric', month: 'long' };
                  let e = R2(n.currentRange.start, n.currentRange.end);
                  return null !== e && e > 1
                    ? { year: 'numeric', month: 'short', day: 'numeric' }
                    : { year: 'numeric', month: 'long', day: 'numeric' };
                })(n),
            ),
            { isEndExclusive: n.isRangeAllDay, defaultSeparator: t.titleRangeSeparator },
          )
        );
      }
      class wi {
        constructor(t) {
          (this.computeCurrentViewData = x(this._computeCurrentViewData)),
            (this.organizeRawLocales = x(j6)),
            (this.buildLocale = x(w4)),
            (this.buildPluginHooks = (function Br() {
              let e,
                n = [],
                t = [];
              return (c, o) => (
                (!e || !u1(c, n) || !u1(o, t)) &&
                  (e = (function Ir(n, t) {
                    let e = {},
                      c = {
                        premiumReleaseDate: void 0,
                        reducers: [],
                        isLoadingFuncs: [],
                        contextInit: [],
                        eventRefiners: {},
                        eventDefMemberAdders: [],
                        eventSourceRefiners: {},
                        isDraggableTransformers: [],
                        eventDragMutationMassagers: [],
                        eventDefMutationAppliers: [],
                        dateSelectionTransformers: [],
                        datePointTransforms: [],
                        dateSpanTransforms: [],
                        views: {},
                        viewPropsTransformers: [],
                        isPropsValid: null,
                        externalDefTransforms: [],
                        viewContainerAppends: [],
                        eventDropTransformers: [],
                        componentInteractions: [],
                        calendarInteractions: [],
                        themeClasses: {},
                        eventSourceDefs: [],
                        cmdFormatter: null,
                        recurringTypes: [],
                        namedTimeZonedImpl: null,
                        initialView: '',
                        elementDraggingImpl: null,
                        optionChangeHandlers: {},
                        scrollGridImpl: null,
                        listenerRefiners: {},
                        optionRefiners: {},
                        propSetHandlers: {},
                      };
                    function o(a) {
                      for (let i of a) {
                        const s = i.name,
                          l = e[s];
                        void 0 === l ? ((e[s] = i.id), o(i.deps), (c = jr(c, i))) : l !== i.id && console.warn(`Duplicate plugin '${s}'`);
                      }
                    }
                    return n && o(n), o(t), c;
                  })(c, o)),
                (n = c),
                (t = o),
                e
              );
            })()),
            (this.buildDateEnv = x(ki)),
            (this.buildTheme = x(Ei)),
            (this.parseToolbars = x(fi)),
            (this.buildViewSpecs = x(Yr)),
            (this.buildDateProfileGenerator = T2(Si)),
            (this.buildViewApi = x(Ai)),
            (this.buildViewUiProps = T2(Hi)),
            (this.buildEventUiBySource = x(Li, g1)),
            (this.buildEventUiBases = x(Di)),
            (this.parseContextBusinessHours = T2(Ni)),
            (this.buildTitle = x(yi)),
            (this.emitter = new J2()),
            (this.actionRunner = new zi(this._handleAction.bind(this), this.updateData.bind(this))),
            (this.currentCalendarOptionsInput = {}),
            (this.currentCalendarOptionsRefined = {}),
            (this.currentViewOptionsInput = {}),
            (this.currentViewOptionsRefined = {}),
            (this.currentCalendarOptionsRefiners = {}),
            (this.optionsForRefining = []),
            (this.optionsForHandling = []),
            (this.getCurrentData = () => this.data),
            (this.dispatch = g => {
              this.actionRunner.request(g);
            }),
            (this.props = t),
            this.actionRunner.pause();
          let e = {},
            c = this.computeOptionsData(t.optionOverrides, e, t.calendarApi),
            o = c.calendarOptions.initialView || c.pluginHooks.initialView,
            a = this.computeCurrentViewData(o, c, t.optionOverrides, e);
          (t.calendarApi.currentDataManager = this), this.emitter.setThisContext(t.calendarApi), this.emitter.setOptions(a.options);
          let i = (function G9(n, t) {
              let e = n.initialDate;
              return null != e ? t.createMarker(e) : g2(n.now, t);
            })(c.calendarOptions, c.dateEnv),
            s = a.dateProfileGenerator.build(i);
          _1(s.activeRange, i) || (i = s.currentRange.start);
          let l = {
            dateEnv: c.dateEnv,
            options: c.calendarOptions,
            pluginHooks: c.pluginHooks,
            calendarApi: t.calendarApi,
            dispatch: this.dispatch,
            emitter: this.emitter,
            getCurrentData: this.getCurrentData,
          };
          for (let g of c.pluginHooks.contextInit) g(l);
          let f = (function Kr(n, t, e) {
              let c = t ? t.activeRange : null;
              return Z6(
                {},
                (function ri(n, t) {
                  let e = Qn(t),
                    c = [].concat(n.eventSources || []),
                    o = [];
                  n.initialEvents && c.unshift(n.initialEvents), n.events && c.unshift(n.events);
                  for (let a of c) {
                    let i = $n(a, t, e);
                    i && o.push(i);
                  }
                  return o;
                })(n, e),
                c,
                e,
              );
            })(c.calendarOptions, s, l),
            d = {
              dynamicOptionOverrides: e,
              currentViewType: o,
              currentDate: i,
              dateProfile: s,
              businessHours: this.parseContextBusinessHours(l),
              eventSources: f,
              eventUiBases: {},
              eventStore: { defs: {}, instances: {} },
              renderableEventStore: { defs: {}, instances: {} },
              dateSelection: null,
              eventSelection: '',
              eventDrag: null,
              eventResize: null,
              selectionConfig: this.buildViewUiProps(l).selectionConfig,
            },
            h = Object.assign(Object.assign({}, l), d);
          for (let g of c.pluginHooks.reducers) Object.assign(d, g(null, null, h));
          S4(d, l) && this.emitter.trigger('loading', !0), (this.state = d), this.updateData(), this.actionRunner.resume();
        }
        resetOptions(t, e) {
          let { props: c } = this;
          void 0 === e
            ? (c.optionOverrides = t)
            : ((c.optionOverrides = Object.assign(Object.assign({}, c.optionOverrides || {}), t)), this.optionsForRefining.push(...e)),
            (void 0 === e || e.length) && this.actionRunner.request({ type: 'NOTHING' });
        }
        _handleAction(t) {
          let { props: e, state: c, emitter: o } = this,
            a = (function Xr(n, t) {
              return 'SET_OPTION' === t.type ? Object.assign(Object.assign({}, n), { [t.optionName]: t.rawOptionValue }) : n;
            })(c.dynamicOptionOverrides, t),
            i = this.computeOptionsData(e.optionOverrides, a, e.calendarApi),
            s = (function Qr(n, t) {
              return 'CHANGE_VIEW_TYPE' === t.type && (n = t.viewType), n;
            })(c.currentViewType, t),
            l = this.computeCurrentViewData(s, i, e.optionOverrides, a);
          (e.calendarApi.currentDataManager = this), o.setThisContext(e.calendarApi), o.setOptions(l.options);
          let f = {
              dateEnv: i.dateEnv,
              options: i.calendarOptions,
              pluginHooks: i.pluginHooks,
              calendarApi: e.calendarApi,
              dispatch: this.dispatch,
              emitter: o,
              getCurrentData: this.getCurrentData,
            },
            { currentDate: d, dateProfile: h } = c;
          this.data && this.data.dateProfileGenerator !== l.dateProfileGenerator && (h = l.dateProfileGenerator.build(d)),
            (d = (function U9(n, t) {
              return 'CHANGE_DATE' === t.type ? t.dateMarker : n;
            })(d, t)),
            (h = (function Jr(n, t, e, c) {
              let o;
              switch (t.type) {
                case 'CHANGE_VIEW_TYPE':
                  return c.build(t.dateMarker || e);
                case 'CHANGE_DATE':
                  return c.build(t.dateMarker);
                case 'PREV':
                  if (((o = c.buildPrev(n, e)), o.isValid)) return o;
                  break;
                case 'NEXT':
                  if (((o = c.buildNext(n, e)), o.isValid)) return o;
              }
              return n;
            })(h, t, d, l.dateProfileGenerator)),
            ('PREV' === t.type || 'NEXT' === t.type || !_1(h.currentRange, d)) && (d = h.currentRange.start);
          let g = (function ti(n, t, e, c) {
              let o = e ? e.activeRange : null;
              switch (t.type) {
                case 'ADD_EVENT_SOURCES':
                  return Z6(n, t.sources, o, c);
                case 'REMOVE_EVENT_SOURCE':
                  return (function ni(n, t) {
                    return F1(n, e => e.sourceId !== t);
                  })(n, t.sourceId);
                case 'PREV':
                case 'NEXT':
                case 'CHANGE_DATE':
                case 'CHANGE_VIEW_TYPE':
                  return e ? $6(n, o, c) : n;
                case 'FETCH_EVENT_SOURCES':
                  return E4(n, t.sourceIds ? Nn(t.sourceIds) : Q6(n, c), o, t.isRefetch || !1, c);
                case 'RECEIVE_EVENTS':
                case 'RECEIVE_EVENT_ERROR':
                  return (function ai(n, t, e, c) {
                    let o = n[t];
                    return o && e === o.latestFetchId
                      ? Object.assign(Object.assign({}, n), { [t]: Object.assign(Object.assign({}, o), { isFetching: !1, fetchRange: c }) })
                      : n;
                  })(n, t.sourceId, t.fetchId, t.fetchRange);
                case 'REMOVE_ALL_EVENT_SOURCES':
                  return {};
                default:
                  return n;
              }
            })(c.eventSources, t, h, f),
            u = (function ca(n, t, e, c, o) {
              switch (t.type) {
                case 'RECEIVE_EVENTS':
                  return (function oa(n, t, e, c, o, a) {
                    if (t && e === t.latestFetchId) {
                      let i = h2(Xn(o, t, a), t, a);
                      return c && (i = I1(i, c, a)), n4(t6(n, t.sourceId), i);
                    }
                    return n;
                  })(n, e[t.sourceId], t.fetchId, t.fetchRange, t.rawEvents, o);
                case 'RESET_RAW_EVENTS':
                  return (function aa(n, t, e, c, o) {
                    const { defIdMap: a, instanceIdMap: i } = (function sa(n) {
                      const { defs: t, instances: e } = n,
                        c = {},
                        o = {};
                      for (let a in t) {
                        const i = t[a],
                          { publicId: s } = i;
                        s && (c[s] = a);
                      }
                      for (let a in e) {
                        const s = t[e[a].defId],
                          { publicId: l } = s;
                        l && (o[l] = a);
                      }
                      return { defIdMap: c, instanceIdMap: o };
                    })(n);
                    return I1(h2(Xn(e, t, o), t, o, !1, a, i), c, o);
                  })(n, e[t.sourceId], t.rawEvents, c.activeRange, o);
                case 'ADD_EVENTS':
                  return (function ra(n, t, e, c) {
                    return e && (t = I1(t, e, c)), n4(n, t);
                  })(n, t.eventStore, c ? c.activeRange : null, o);
                case 'RESET_EVENTS':
                  return t.eventStore;
                case 'MERGE_EVENTS':
                  return n4(n, t.eventStore);
                case 'PREV':
                case 'NEXT':
                case 'CHANGE_DATE':
                case 'CHANGE_VIEW_TYPE':
                  return c ? I1(n, c.activeRange, o) : n;
                case 'REMOVE_EVENTS':
                  return (function X9(n, t) {
                    let { defs: e, instances: c } = n,
                      o = {},
                      a = {};
                    for (let i in e) t.defs[i] || (o[i] = e[i]);
                    for (let i in c) !t.instances[i] && o[c[i].defId] && (a[i] = c[i]);
                    return { defs: o, instances: a };
                  })(n, t.eventStore);
                case 'REMOVE_EVENT_SOURCE':
                  return t6(n, t.sourceId);
                case 'REMOVE_ALL_EVENT_SOURCES':
                  return $2(n, a => !a.sourceId);
                case 'REMOVE_ALL_EVENTS':
                  return { defs: {}, instances: {} };
                default:
                  return n;
              }
            })(c.eventStore, t, g, h, f),
            M = (Y6(g) && !l.options.progressiveEventRendering && c.renderableEventStore) || u,
            { eventUiSingleBase: v, selectionConfig: _ } = this.buildViewUiProps(f),
            P = this.buildEventUiBySource(g),
            k = {
              dynamicOptionOverrides: a,
              currentViewType: s,
              currentDate: d,
              dateProfile: h,
              eventSources: g,
              eventStore: u,
              renderableEventStore: M,
              selectionConfig: _,
              eventUiBases: this.buildEventUiBases(M.defs, v, P),
              businessHours: this.parseContextBusinessHours(f),
              dateSelection: ii(c.dateSelection, t),
              eventSelection: si(c.eventSelection, t),
              eventDrag: li(c.eventDrag, t),
              eventResize: di(c.eventResize, t),
            },
            G = Object.assign(Object.assign({}, f), k);
          for (let H of i.pluginHooks.reducers) Object.assign(k, H(c, t, G));
          let R = S4(c, f),
            j = S4(k, f);
          !R && j ? o.trigger('loading', !0) : R && !j && o.trigger('loading', !1), (this.state = k), e.onAction && e.onAction(t);
        }
        updateData() {
          let { props: t, state: e } = this,
            c = this.data,
            o = this.computeOptionsData(t.optionOverrides, e.dynamicOptionOverrides, t.calendarApi),
            a = this.computeCurrentViewData(e.currentViewType, o, t.optionOverrides, e.dynamicOptionOverrides),
            i = (this.data = Object.assign(
              Object.assign(
                Object.assign(
                  {
                    viewTitle: this.buildTitle(e.dateProfile, a.options, o.dateEnv),
                    calendarApi: t.calendarApi,
                    dispatch: this.dispatch,
                    emitter: this.emitter,
                    getCurrentData: this.getCurrentData,
                  },
                  o,
                ),
                a,
              ),
              e,
            )),
            s = o.pluginHooks.optionChangeHandlers,
            l = c && c.calendarOptions,
            f = o.calendarOptions;
          if (l && l !== f) {
            l.timeZone !== f.timeZone &&
              ((e.eventSources = i.eventSources =
                (function ei(n, t, e) {
                  let c = t ? t.activeRange : null;
                  return E4(n, Q6(n, e), c, !0, e);
                })(i.eventSources, e.dateProfile, i)),
              (e.eventStore = i.eventStore = Kn(i.eventStore, c.dateEnv, i.dateEnv)),
              (e.renderableEventStore = i.renderableEventStore = Kn(i.renderableEventStore, c.dateEnv, i.dateEnv)));
            for (let d in s) (-1 !== this.optionsForHandling.indexOf(d) || l[d] !== f[d]) && s[d](f[d], i);
          }
          (this.optionsForHandling = []), t.onData && t.onData(i);
        }
        computeOptionsData(t, e, c) {
          if (!this.optionsForRefining.length && t === this.stableOptionOverrides && e === this.stableDynamicOptionOverrides)
            return this.stableCalendarOptionsData;
          let {
            refinedOptions: o,
            pluginHooks: a,
            localeDefaults: i,
            availableLocaleData: s,
            extra: l,
          } = this.processRawCalendarOptions(t, e);
          t5(l);
          let f = this.buildDateEnv(o.timeZone, o.locale, o.weekNumberCalculation, o.firstDay, o.weekText, a, s, o.defaultRangeSeparator),
            d = this.buildViewSpecs(a.views, this.stableOptionOverrides, this.stableDynamicOptionOverrides, i),
            h = this.buildTheme(o, a),
            g = this.parseToolbars(o, this.stableOptionOverrides, h, d, c);
          return (this.stableCalendarOptionsData = {
            calendarOptions: o,
            pluginHooks: a,
            dateEnv: f,
            viewSpecs: d,
            theme: h,
            toolbarConfig: g,
            localeDefaults: i,
            availableRawLocales: s.map,
          });
        }
        processRawCalendarOptions(t, e) {
          let { locales: c, locale: o } = j3([f2, t, e]),
            a = this.organizeRawLocales(c),
            s = this.buildLocale(o || a.defaultCode, a.map).options,
            l = this.buildPluginHooks(t.plugins || [], Pi),
            f = (this.currentCalendarOptionsRefiners = Object.assign(
              Object.assign(Object.assign(Object.assign(Object.assign({}, Ln), Dn), Hn), l.listenerRefiners),
              l.optionRefiners,
            )),
            d = {},
            h = j3([f2, s, t, e]),
            g = {},
            u = this.currentCalendarOptionsInput,
            C = this.currentCalendarOptionsRefined,
            M = !1;
          for (let v in h)
            -1 === this.optionsForRefining.indexOf(v) && (h[v] === u[v] || (R1[v] && v in u && R1[v](u[v], h[v])))
              ? (g[v] = C[v])
              : f[v]
                ? ((g[v] = f[v](h[v])), (M = !0))
                : (d[v] = u[v]);
          return (
            M &&
              ((this.currentCalendarOptionsInput = h),
              (this.currentCalendarOptionsRefined = g),
              (this.stableOptionOverrides = t),
              (this.stableDynamicOptionOverrides = e)),
            this.optionsForHandling.push(...this.optionsForRefining),
            (this.optionsForRefining = []),
            {
              rawOptions: this.currentCalendarOptionsInput,
              refinedOptions: this.currentCalendarOptionsRefined,
              pluginHooks: l,
              availableLocaleData: a,
              localeDefaults: s,
              extra: d,
            }
          );
        }
        _computeCurrentViewData(t, e, c, o) {
          let a = e.viewSpecs[t];
          if (!a) throw new Error(`viewType "${t}" is not available. Please make sure you've loaded all neccessary plugins`);
          let { refinedOptions: i, extra: s } = this.processRawViewOptions(a, e.pluginHooks, e.localeDefaults, c, o);
          return (
            t5(s),
            {
              viewSpec: a,
              options: i,
              dateProfileGenerator: this.buildDateProfileGenerator({
                dateProfileGeneratorClass: a.optionDefaults.dateProfileGeneratorClass,
                duration: a.duration,
                durationUnit: a.durationUnit,
                usesMinMaxTime: a.optionDefaults.usesMinMaxTime,
                dateEnv: e.dateEnv,
                calendarApi: this.props.calendarApi,
                slotMinTime: i.slotMinTime,
                slotMaxTime: i.slotMaxTime,
                showNonCurrentDates: i.showNonCurrentDates,
                dayCount: i.dayCount,
                dateAlignment: i.dateAlignment,
                dateIncrement: i.dateIncrement,
                hiddenDays: i.hiddenDays,
                weekends: i.weekends,
                nowInput: i.now,
                validRangeInput: i.validRange,
                visibleRangeInput: i.visibleRange,
                fixedWeekCount: i.fixedWeekCount,
              }),
              viewApi: this.buildViewApi(t, this.getCurrentData, e.dateEnv),
            }
          );
        }
        processRawViewOptions(t, e, c, o, a) {
          let i = j3([f2, t.optionDefaults, c, o, t.optionOverrides, a]),
            s = Object.assign(
              Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, Ln), Dn), Hn), _9), e.listenerRefiners),
              e.optionRefiners,
            ),
            l = {},
            f = this.currentViewOptionsInput,
            d = this.currentViewOptionsRefined,
            h = !1,
            g = {};
          for (let u in i)
            i[u] === f[u] || (R1[u] && R1[u](i[u], f[u]))
              ? (l[u] = d[u])
              : (i[u] === this.currentCalendarOptionsInput[u] || (R1[u] && R1[u](i[u], this.currentCalendarOptionsInput[u]))
                  ? u in this.currentCalendarOptionsRefined && (l[u] = this.currentCalendarOptionsRefined[u])
                  : s[u]
                    ? (l[u] = s[u](i[u]))
                    : (g[u] = i[u]),
                (h = !0));
          return (
            h && ((this.currentViewOptionsInput = i), (this.currentViewOptionsRefined = l)),
            { rawOptions: this.currentViewOptionsInput, refinedOptions: this.currentViewOptionsRefined, extra: g }
          );
        }
      }
      function ki(n, t, e, c, o, a, i, s) {
        let l = w4(t || i.defaultCode, i.map);
        return new S9({
          calendarSystem: 'gregory',
          timeZone: n,
          namedTimeZoneImpl: a.namedTimeZonedImpl,
          locale: l,
          weekNumberCalculation: e,
          firstDay: c,
          weekText: o,
          cmdFormatter: a.cmdFormatter,
          defaultSeparator: s,
        });
      }
      function Ei(n, t) {
        return new (t.themeClasses[n.themeSystem] || A1)(n);
      }
      function Si(n) {
        return new (n.dateProfileGeneratorClass || Un)(n);
      }
      function Ai(n, t, e) {
        return new gi(n, t, e);
      }
      function Li(n) {
        return C1(n, t => t.ui);
      }
      function Di(n, t, e) {
        let c = { '': t };
        for (let o in n) {
          let a = n[o];
          a.sourceId && e[a.sourceId] && (c[o] = e[a.sourceId]);
        }
        return c;
      }
      function Hi(n) {
        let { options: t } = n;
        return {
          eventUiSingleBase: X2(
            {
              display: t.eventDisplay,
              editable: t.editable,
              startEditable: t.eventStartEditable,
              durationEditable: t.eventDurationEditable,
              constraint: t.eventConstraint,
              overlap: 'boolean' == typeof t.eventOverlap ? t.eventOverlap : void 0,
              allow: t.eventAllow,
              backgroundColor: t.eventBackgroundColor,
              borderColor: t.eventBorderColor,
              textColor: t.eventTextColor,
              color: t.eventColor,
            },
            n,
          ),
          selectionConfig: X2(
            {
              constraint: t.selectConstraint,
              overlap: 'boolean' == typeof t.selectOverlap ? t.selectOverlap : void 0,
              allow: t.selectAllow,
            },
            n,
          ),
        };
      }
      function S4(n, t) {
        for (let e of t.pluginHooks.isLoadingFuncs) if (e(n)) return !0;
        return !1;
      }
      function Ni(n) {
        return (function ua(n, t) {
          return h2(
            (function ga(n) {
              let t;
              return (
                (t = !0 === n ? [{}] : Array.isArray(n) ? n.filter(e => e.daysOfWeek) : 'object' == typeof n && n ? [n] : []),
                (t = t.map(e => Object.assign(Object.assign({}, fa), e))),
                t
              );
            })(n),
            null,
            t,
          );
        })(n.options.businessHours, n);
      }
      function t5(n, t) {
        for (let e in n) console.warn(`Unknown option '${e}'` + (t ? ` for view '${t}'` : ''));
      }
      class Ri extends T {
        render() {
          return m('div', { className: 'fc-toolbar-chunk' }, ...this.props.widgetGroups.map(e => this.renderWidgetGroup(e)));
        }
        renderWidgetGroup(t) {
          let { props: e } = this,
            { theme: c } = this.context,
            o = [],
            a = !0;
          for (let i of t) {
            let { buttonName: s, buttonClick: l, buttonText: f, buttonIcon: d, buttonHint: h } = i;
            if ('title' === s) (a = !1), o.push(m('h2', { className: 'fc-toolbar-title', id: e.titleId }, e.title));
            else {
              let g = s === e.activeButton,
                u = (!e.isTodayEnabled && 'today' === s) || (!e.isPrevEnabled && 'prev' === s) || (!e.isNextEnabled && 'next' === s),
                C = [`fc-${s}-button`, c.getClass('button')];
              g && C.push(c.getClass('buttonActive')),
                o.push(
                  m(
                    'button',
                    {
                      type: 'button',
                      title: 'function' == typeof h ? h(e.navUnit) : h,
                      disabled: u,
                      'aria-pressed': g,
                      className: C.join(' '),
                      onClick: l,
                    },
                    f || (d ? m('span', { className: d, role: 'img' }) : ''),
                  ),
                );
            }
          }
          return o.length > 1 ? m('div', { className: (a && c.getClass('buttonGroup')) || '' }, ...o) : o[0];
        }
      }
      class e5 extends T {
        render() {
          let o,
            a,
            { model: t, extraClassName: e } = this.props,
            c = !1,
            i = t.sectionWidgets,
            s = i.center;
          return (
            i.left ? ((c = !0), (o = i.left)) : (o = i.start),
            i.right ? ((c = !0), (a = i.right)) : (a = i.end),
            m(
              'div',
              { className: [e || '', 'fc-toolbar', c ? 'fc-toolbar-ltr' : ''].join(' ') },
              this.renderSection('start', o || []),
              this.renderSection('center', s || []),
              this.renderSection('end', a || []),
            )
          );
        }
        renderSection(t, e) {
          let { props: c } = this;
          return m(Ri, {
            key: t,
            widgetGroups: e,
            title: c.title,
            navUnit: c.navUnit,
            activeButton: c.activeButton,
            isTodayEnabled: c.isTodayEnabled,
            isPrevEnabled: c.isPrevEnabled,
            isNextEnabled: c.isNextEnabled,
            titleId: c.titleId,
          });
        }
      }
      class Ti extends T {
        constructor() {
          super(...arguments),
            (this.state = { availableWidth: null }),
            (this.handleEl = t => {
              (this.el = t), M1(this.props.elRef, t), this.updateAvailableWidth();
            }),
            (this.handleResize = () => {
              this.updateAvailableWidth();
            });
        }
        render() {
          let { props: t, state: e } = this,
            { aspectRatio: c } = t,
            a = '',
            i = '';
          return (
            c ? (null !== e.availableWidth ? (a = e.availableWidth / c) : (i = (1 / c) * 100 + '%')) : (a = t.height || ''),
            m(
              'div',
              {
                'aria-labelledby': t.labeledById,
                ref: this.handleEl,
                className: ['fc-view-harness', c || t.liquid || t.height ? 'fc-view-harness-active' : 'fc-view-harness-passive'].join(' '),
                style: { height: a, paddingBottom: i },
              },
              t.children,
            )
          );
        }
        componentDidMount() {
          this.context.addResizeHandler(this.handleResize);
        }
        componentWillUnmount() {
          this.context.removeResizeHandler(this.handleResize);
        }
        updateAvailableWidth() {
          this.el && this.props.aspectRatio && this.setState({ availableWidth: this.el.offsetWidth });
        }
      }
      class Fi extends Q1 {
        constructor(t) {
          super(t),
            (this.handleSegClick = (e, c) => {
              let { component: o } = this,
                { context: a } = o,
                i = $1(c);
              if (i && o.isValidSegDownEl(e.target)) {
                let s = t1(e.target, '.fc-event-forced-url'),
                  l = s ? s.querySelector('a[href]').href : '';
                a.emitter.trigger('eventClick', {
                  el: c,
                  event: new B(o.context, i.eventRange.def, i.eventRange.instance),
                  jsEvent: e,
                  view: a.viewApi,
                }),
                  l && !e.defaultPrevented && (window.location.href = l);
              }
            }),
            (this.destroy = pn(t.el, 'click', '.fc-event', this.handleSegClick));
        }
      }
      class Vi extends Q1 {
        constructor(t) {
          super(t),
            (this.handleEventElRemove = e => {
              e === this.currentSegEl && this.handleSegLeave(null, this.currentSegEl);
            }),
            (this.handleSegEnter = (e, c) => {
              $1(c) && ((this.currentSegEl = c), this.triggerEvent('eventMouseEnter', e, c));
            }),
            (this.handleSegLeave = (e, c) => {
              this.currentSegEl && ((this.currentSegEl = null), this.triggerEvent('eventMouseLeave', e, c));
            }),
            (this.removeHoverListeners = (function wo(n, t, e, c) {
              let o;
              return pn(n, 'mouseover', t, (a, i) => {
                if (i !== o) {
                  (o = i), e(a, i);
                  let s = l => {
                    (o = null), c(l, i), i.removeEventListener('mouseleave', s);
                  };
                  i.addEventListener('mouseleave', s);
                }
              });
            })(t.el, '.fc-event', this.handleSegEnter, this.handleSegLeave));
        }
        destroy() {
          this.removeHoverListeners();
        }
        triggerEvent(t, e, c) {
          let { component: o } = this,
            { context: a } = o,
            i = $1(c);
          (!e || o.isValidSegDownEl(e.target)) &&
            a.emitter.trigger(t, { el: c, event: new B(a, i.eventRange.def, i.eventRange.instance), jsEvent: e, view: a.viewApi });
        }
      }
      class Ii extends W2 {
        constructor() {
          super(...arguments),
            (this.buildViewContext = x(D9)),
            (this.buildViewPropTransformers = x(ji)),
            (this.buildToolbarProps = x(Bi)),
            (this.headerRef = { current: null }),
            (this.footerRef = { current: null }),
            (this.interactionsStore = {}),
            (this.state = { viewLabelId: D2() }),
            (this.registerInteractiveComponent = (t, e) => {
              let c = (function Ha(n, t) {
                  return {
                    component: n,
                    el: t.el,
                    useEventCenter: null == t.useEventCenter || t.useEventCenter,
                    isHitComboAllowed: t.isHitComboAllowed || null,
                  };
                })(t, e),
                i = [Fi, Vi].concat(this.props.pluginHooks.componentInteractions).map(s => new s(c));
              (this.interactionsStore[t.uid] = i), (i4[t.uid] = c);
            }),
            (this.unregisterInteractiveComponent = t => {
              let e = this.interactionsStore[t.uid];
              if (e) {
                for (let c of e) c.destroy();
                delete this.interactionsStore[t.uid];
              }
              delete i4[t.uid];
            }),
            (this.resizeRunner = new L3(() => {
              this.props.emitter.trigger('_resize', !0), this.props.emitter.trigger('windowResize', { view: this.props.viewApi });
            })),
            (this.handleWindowResize = t => {
              let { options: e } = this.props;
              e.handleWindowResize && t.target === window && this.resizeRunner.request(e.windowResizeDelay);
            });
        }
        render() {
          let s,
            { props: t } = this,
            { toolbarConfig: e, options: c } = t,
            o = this.buildToolbarProps(
              t.viewSpec,
              t.dateProfile,
              t.dateProfileGenerator,
              t.currentDate,
              g2(t.options.now, t.dateEnv),
              t.viewTitle,
            ),
            a = !1,
            i = '';
          t.isHeightAuto || t.forPrint
            ? (i = '')
            : null != c.height
              ? (a = !0)
              : null != c.contentHeight
                ? (i = c.contentHeight)
                : (s = Math.max(c.aspectRatio, 0.5));
          let l = this.buildViewContext(
              t.viewSpec,
              t.viewApi,
              t.options,
              t.dateProfileGenerator,
              t.dateEnv,
              t.theme,
              t.pluginHooks,
              t.dispatch,
              t.getCurrentData,
              t.emitter,
              t.calendarApi,
              this.registerInteractiveComponent,
              this.unregisterInteractiveComponent,
            ),
            f = e.header && e.header.hasTitle ? this.state.viewLabelId : void 0;
          return m(
            v1.Provider,
            { value: l },
            e.header && m(e5, Object.assign({ ref: this.headerRef, extraClassName: 'fc-header-toolbar', model: e.header, titleId: f }, o)),
            m(Ti, { liquid: a, height: i, aspectRatio: s, labeledById: f }, this.renderView(t), this.buildAppendContent()),
            e.footer && m(e5, Object.assign({ ref: this.footerRef, extraClassName: 'fc-footer-toolbar', model: e.footer, titleId: '' }, o)),
          );
        }
        componentDidMount() {
          let { props: t } = this;
          (this.calendarInteractions = t.pluginHooks.calendarInteractions.map(c => new c(t))),
            window.addEventListener('resize', this.handleWindowResize);
          let { propSetHandlers: e } = t.pluginHooks;
          for (let c in e) e[c](t[c], t);
        }
        componentDidUpdate(t) {
          let { props: e } = this,
            { propSetHandlers: c } = e.pluginHooks;
          for (let o in c) e[o] !== t[o] && c[o](e[o], e);
        }
        componentWillUnmount() {
          window.removeEventListener('resize', this.handleWindowResize), this.resizeRunner.clear();
          for (let t of this.calendarInteractions) t.destroy();
          this.props.emitter.trigger('_unmount');
        }
        buildAppendContent() {
          let { props: t } = this;
          return m(F, {}, ...t.pluginHooks.viewContainerAppends.map(c => c(t)));
        }
        renderView(t) {
          let { pluginHooks: e } = t,
            { viewSpec: c } = t,
            o = {
              dateProfile: t.dateProfile,
              businessHours: t.businessHours,
              eventStore: t.renderableEventStore,
              eventUiBases: t.eventUiBases,
              dateSelection: t.dateSelection,
              eventSelection: t.eventSelection,
              eventDrag: t.eventDrag,
              eventResize: t.eventResize,
              isHeightAuto: t.isHeightAuto,
              forPrint: t.forPrint,
            },
            a = this.buildViewPropTransformers(e.viewPropsTransformers);
          for (let s of a) Object.assign(o, s.transform(o, t));
          return m(c.component, Object.assign({}, o));
        }
      }
      function Bi(n, t, e, c, o, a) {
        let i = e.build(o, void 0, !1),
          s = e.buildPrev(t, c, !1),
          l = e.buildNext(t, c, !1);
        return {
          title: a,
          activeButton: n.type,
          navUnit: n.singleUnit,
          isTodayEnabled: i.isValid && !_1(t.currentRange, o),
          isPrevEnabled: s.isValid,
          isNextEnabled: l.isValid,
        };
      }
      function ji(n) {
        return n.map(t => new t());
      }
      class Ui extends Na {
        constructor(t, e = {}) {
          super(),
            (this.isRendering = !1),
            (this.isRendered = !1),
            (this.currentClassNames = []),
            (this.customContentRenderId = 0),
            (this.handleAction = c => {
              switch (c.type) {
                case 'SET_EVENT_DRAG':
                case 'SET_EVENT_RESIZE':
                  this.renderRunner.tryDrain();
              }
            }),
            (this.handleData = c => {
              (this.currentData = c), this.renderRunner.request(c.calendarOptions.rerenderDelay);
            }),
            (this.handleRenderRequest = () => {
              if (this.isRendering) {
                this.isRendered = !0;
                let { currentData: c } = this;
                G2(() => {
                  z1(
                    m(
                      Da,
                      { options: c.calendarOptions, theme: c.theme, emitter: c.emitter },
                      (o, a, i, s) => (
                        this.setClassNames(o),
                        this.setHeight(a),
                        m(Vn.Provider, { value: this.customContentRenderId }, m(Ii, Object.assign({ isHeightAuto: i, forPrint: s }, c)))
                      ),
                    ),
                    this.el,
                  );
                });
              } else this.isRendered && ((this.isRendered = !1), z1(null, this.el), this.setClassNames([]), this.setHeight(''));
            }),
            (function Mo(n) {
              n.isConnected && n.getRootNode && dn(n.getRootNode());
            })(t),
            (this.el = t),
            (this.renderRunner = new L3(this.handleRenderRequest)),
            new wi({ optionOverrides: e, calendarApi: this, onAction: this.handleAction, onData: this.handleData });
        }
        render() {
          let t = this.isRendering;
          t ? (this.customContentRenderId += 1) : (this.isRendering = !0), this.renderRunner.request(), t && this.updateSize();
        }
        destroy() {
          this.isRendering && ((this.isRendering = !1), this.renderRunner.request());
        }
        updateSize() {
          G2(() => {
            super.updateSize();
          });
        }
        batchRendering(t) {
          this.renderRunner.pause('batchRendering'), t(), this.renderRunner.resume('batchRendering');
        }
        pauseRendering() {
          this.renderRunner.pause('pauseRendering');
        }
        resumeRendering() {
          this.renderRunner.resume('pauseRendering', !0);
        }
        resetOptions(t, e) {
          this.currentDataManager.resetOptions(t, e);
        }
        setClassNames(t) {
          if (!u1(t, this.currentClassNames)) {
            let { classList: e } = this.el;
            for (let c of this.currentClassNames) e.remove(c);
            for (let c of t) e.add(c);
            this.currentClassNames = t;
          }
        }
        setHeight(t) {
          gn(this.el, 'height', t);
        }
      }
      const Gi = ['*'],
        Wi = ['rootEl'],
        J1 = n => ({ $implicit: n });
      function qi(n, t) {
        if ((1 & n && (r.j41(0, 'div', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      function Yi(n, t) {
        if ((1 & n && (r.j41(0, 'span', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      function Zi(n, t) {
        if ((1 & n && (r.j41(0, 'a', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      function $i(n, t) {
        if ((1 & n && (r.j41(0, 'tr', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      function Qi(n, t) {
        if ((1 & n && (r.j41(0, 'th', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      function Xi(n, t) {
        if ((1 & n && (r.j41(0, 'td', 2, 0), r.eu8(2, 3), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.Y8G('ngClass', e.elClasses || '')('ngStyle', e.elStyle || null),
            r.R7$(2),
            r.Y8G('ngTemplateOutlet', e.template)('ngTemplateOutletContext', r.eq3(4, J1, e.renderProps));
        }
      }
      const Ji = ['dayHeaderContent'],
        Ki = ['dayCellContent'],
        ts = ['weekNumberContent'],
        es = ['nowIndicatorContent'],
        ns = ['eventContent'],
        cs = ['slotLaneContent'],
        os = ['slotLabelContent'],
        as = ['allDayContent'],
        rs = ['moreLinkContent'],
        is = ['noEventsContent'],
        ss = ['resourceAreaHeaderContent'],
        ls = ['resourceGroupLabelContent'],
        ds = ['resourceLabelContent'],
        fs = ['resourceLaneContent'],
        us = ['resourceGroupLaneContent'];
      function gs(n, t) {
        if ((1 & n && r.nrm(0, 'transport-container', 1), 2 & n)) {
          const e = t.$implicit,
            c = r.XpG();
          r.Y8G('inPlaceOf', e.containerEl)('reportEl', e.reportNewContainerEl)('elTag', e.elTag)('elClasses', e.elClasses)(
            'elStyle',
            e.elStyle,
          )('elAttrs', e.elAttrs)('template', c.templateMap[e.generatorName])('renderProps', e.renderProps);
        }
      }
      const c5 = { headerToolbar: !0, footerToolbar: !0, events: !0, eventSources: !0, resources: !0 },
        hs = ['events', 'eventSources', 'resources'],
        ms = Object.prototype.hasOwnProperty;
      function r3(n) {
        return Array.isArray(n) ? n.map(r3) : n instanceof Date ? new Date(n.valueOf()) : 'object' == typeof n && n ? o5(n, r3) : n;
      }
      function o5(n, t) {
        const e = {};
        for (const c in n) ms.call(n, c) && (e[c] = t(n[c], c));
        return e;
      }
      function A4(n, t) {
        if (n === t) return !0;
        if (n && t && 'object' == typeof n && 'object' == typeof t) {
          if (n.constructor !== t.constructor) return !1;
          var e, c, o;
          if (Array.isArray(n)) {
            if ((e = n.length) != t.length) return !1;
            for (c = e; 0 != c--; ) if (!A4(n[c], t[c])) return !1;
            return !0;
          }
          if (n.constructor === RegExp) return n.source === t.source && n.flags === t.flags;
          if (n.valueOf !== Object.prototype.valueOf) return n.valueOf() === t.valueOf();
          if (n.toString !== Object.prototype.toString) return n.toString() === t.toString();
          if ((e = (o = Object.keys(n)).length) !== Object.keys(t).length) return !1;
          for (c = e; 0 != c--; ) if (!Object.prototype.hasOwnProperty.call(t, o[c])) return !1;
          for (c = e; 0 != c--; ) {
            var a = o[c];
            if (!A4(n[a], t[a])) return !1;
          }
          return !0;
        }
        return n != n && t != t;
      }
      const i3 = typeof document < 'u' ? document.createDocumentFragment() : null;
      let ps = (() => {
        class n {
          constructor(e) {
            this.element = e;
          }
          ngAfterViewInit() {
            i3 && i3.appendChild(this.element.nativeElement);
          }
          ngOnDestroy() {
            i3 && i3.removeChild(this.element.nativeElement);
          }
        }
        return (
          (n.ɵfac = function (e) {
            return new (e || n)(r.rXU(r.aKT));
          }),
          (n.ɵcmp = r.VBU({
            type: n,
            selectors: [['offscreen-fragment']],
            ngContentSelectors: Gi,
            decls: 1,
            vars: 0,
            template: function (e, c) {
              1 & e && (r.NAR(), r.SdG(0));
            },
            encapsulation: 2,
          })),
          n
        );
      })();
      const K1 = typeof document < 'u' ? document.createDocumentFragment() : null;
      let Cs = (() => {
        class n {
          ngAfterViewInit() {
            const e = this.rootElRef?.nativeElement;
            a5(e, this.inPlaceOf), L4(e, void 0, this.elAttrs), (this.inPlaceOf.style.display = 'none'), this.reportEl(e);
          }
          ngOnChanges(e) {
            const c = this.rootElRef?.nativeElement;
            if (c)
              if (this.inPlaceOf.parentNode !== K1) a5(c, this.inPlaceOf), L4(c, void 0, this.elAttrs), this.reportEl(c);
              else {
                const o = e.elAttrs;
                o && L4(c, o.previousValue, o.currentValue);
              }
          }
          ngOnDestroy() {
            this.inPlaceOf.parentNode === K1 && K1 && K1.removeChild(this.inPlaceOf), this.reportEl(null);
          }
        }
        return (
          (n.ɵfac = function (e) {
            return new (e || n)();
          }),
          (n.ɵcmp = r.VBU({
            type: n,
            selectors: [['transport-container']],
            viewQuery: function (e, c) {
              if ((1 & e && r.GBs(Wi, 5), 2 & e)) {
                let o;
                r.mGM((o = r.lsd())) && (c.rootElRef = o.first);
              }
            },
            inputs: {
              inPlaceOf: 'inPlaceOf',
              reportEl: 'reportEl',
              elTag: 'elTag',
              elClasses: 'elClasses',
              elStyle: 'elStyle',
              elAttrs: 'elAttrs',
              template: 'template',
              renderProps: 'renderProps',
            },
            features: [r.OA$],
            decls: 6,
            vars: 6,
            consts: [
              ['rootEl', ''],
              [3, 'ngIf'],
              [3, 'ngClass', 'ngStyle'],
              [3, 'ngTemplateOutlet', 'ngTemplateOutletContext'],
            ],
            template: function (e, c) {
              1 & e &&
                r.DNE(0, qi, 3, 6, 'ng-template', 1)(1, Yi, 3, 6, 'ng-template', 1)(2, Zi, 3, 6, 'ng-template', 1)(
                  3,
                  $i,
                  3,
                  6,
                  'ng-template',
                  1,
                )(4, Qi, 3, 6, 'ng-template', 1)(5, Xi, 3, 6, 'ng-template', 1),
                2 & e &&
                  (r.Y8G('ngIf', 'div' == c.elTag),
                  r.R7$(),
                  r.Y8G('ngIf', 'span' == c.elTag),
                  r.R7$(),
                  r.Y8G('ngIf', 'a' == c.elTag),
                  r.R7$(),
                  r.Y8G('ngIf', 'tr' == c.elTag),
                  r.R7$(),
                  r.Y8G('ngIf', 'th' == c.elTag),
                  r.R7$(),
                  r.Y8G('ngIf', 'td' == c.elTag));
            },
            dependencies: [y.bT, y.YU, y.B3, y.T3],
            encapsulation: 2,
          })),
          n
        );
      })();
      function a5(n, t) {
        t.parentNode?.insertBefore(n, t.nextSibling), K1 && K1.appendChild(t);
      }
      function L4(n, t = {}, e = {}) {
        for (const c in t) c in e || (n[c] = null);
        for (const c in e) n[c] = e[c];
      }
      let vs = (() => {
          class n {
            constructor(e, c) {
              (this.element = e),
                (this.calendar = null),
                (this.optionSnapshot = {}),
                (this.customRenderingMap = new Map()),
                (this.templateMap = {});
              const o = new Rr();
              o.subscribe(a => {
                (this.customRenderingMap = a), (this.customRenderingArray = void 0), c.detectChanges();
              }),
                (this.handleCustomRendering = o.handle.bind(o)),
                (this.templateMap = this);
            }
            ngAfterViewInit() {
              const { deepChangeDetection: e } = this,
                c = { ...this.options, ...this.buildInputOptions() };
              this.optionSnapshot = o5(c, (s, l) => (e && c5[l] ? r3(s) : s));
              const o = this.element.nativeElement,
                a = (this.calendar = new Ui(o, { ...c, ...this.buildExtraOptions() })),
                i = o.closest('ion-content');
              i && i.componentOnReady
                ? i.componentOnReady().then(() => {
                    window.requestAnimationFrame(() => {
                      a.render();
                    });
                  })
                : a.render(),
                setTimeout(() => a.updateSize());
            }
            ngDoCheck() {
              if (this.calendar) {
                const { deepChangeDetection: e, optionSnapshot: c } = this,
                  o = { ...this.options, ...this.buildInputOptions() },
                  a = {},
                  i = [];
                for (const l in o)
                  if (o.hasOwnProperty(l)) {
                    let f = o[l];
                    e && c5[l] ? A4(c[l], f) || ((c[l] = r3(f)), i.push(l)) : c[l] !== f && ((c[l] = f), i.push(l)), (a[l] = f);
                  }
                const s = Object.keys(c);
                for (const l of s) l in o || (delete c[l], i.push(l));
                i.length && (this.calendar.pauseRendering(), this.calendar.resetOptions({ ...a, ...this.buildExtraOptions() }, i));
              }
            }
            ngAfterContentChecked() {
              this.calendar && this.calendar.resumeRendering();
            }
            ngOnDestroy() {
              this.calendar && (this.calendar.destroy(), (this.calendar = null));
            }
            get customRenderings() {
              return this.customRenderingArray || (this.customRenderingArray = [...this.customRenderingMap.values()]);
            }
            getApi() {
              return this.calendar;
            }
            buildInputOptions() {
              const e = {};
              for (const c of hs) {
                const o = this[c];
                null != o && (e[c] = o);
              }
              return e;
            }
            buildExtraOptions() {
              return {
                handleCustomRendering: this.handleCustomRendering,
                customRenderingMetaMap: this.templateMap,
                customRenderingReplaces: !0,
              };
            }
            trackCustomRendering(e, c) {
              return c.id;
            }
          }
          return (
            (n.ɵfac = function (e) {
              return new (e || n)(r.rXU(r.aKT), r.rXU(r.gRc));
            }),
            (n.ɵcmp = r.VBU({
              type: n,
              selectors: [['full-calendar']],
              contentQueries: function (e, c, o) {
                if (
                  (1 & e &&
                    (r.wni(o, Ji, 7),
                    r.wni(o, Ki, 7),
                    r.wni(o, ts, 7),
                    r.wni(o, es, 7),
                    r.wni(o, ns, 7),
                    r.wni(o, cs, 7),
                    r.wni(o, os, 7),
                    r.wni(o, as, 7),
                    r.wni(o, rs, 7),
                    r.wni(o, is, 7),
                    r.wni(o, ss, 7),
                    r.wni(o, ls, 7),
                    r.wni(o, ds, 7),
                    r.wni(o, fs, 7),
                    r.wni(o, us, 7)),
                  2 & e)
                ) {
                  let a;
                  r.mGM((a = r.lsd())) && (c.dayHeaderContent = a.first),
                    r.mGM((a = r.lsd())) && (c.dayCellContent = a.first),
                    r.mGM((a = r.lsd())) && (c.weekNumberContent = a.first),
                    r.mGM((a = r.lsd())) && (c.nowIndicatorContent = a.first),
                    r.mGM((a = r.lsd())) && (c.eventContent = a.first),
                    r.mGM((a = r.lsd())) && (c.slotLaneContent = a.first),
                    r.mGM((a = r.lsd())) && (c.slotLabelContent = a.first),
                    r.mGM((a = r.lsd())) && (c.allDayContent = a.first),
                    r.mGM((a = r.lsd())) && (c.moreLinkContent = a.first),
                    r.mGM((a = r.lsd())) && (c.noEventsContent = a.first),
                    r.mGM((a = r.lsd())) && (c.resourceAreaHeaderContent = a.first),
                    r.mGM((a = r.lsd())) && (c.resourceGroupLabelContent = a.first),
                    r.mGM((a = r.lsd())) && (c.resourceLabelContent = a.first),
                    r.mGM((a = r.lsd())) && (c.resourceLaneContent = a.first),
                    r.mGM((a = r.lsd())) && (c.resourceGroupLaneContent = a.first);
                }
              },
              inputs: {
                options: 'options',
                deepChangeDetection: 'deepChangeDetection',
                events: 'events',
                eventSources: 'eventSources',
                resources: 'resources',
              },
              decls: 2,
              vars: 2,
              consts: [
                [
                  3,
                  'inPlaceOf',
                  'reportEl',
                  'elTag',
                  'elClasses',
                  'elStyle',
                  'elAttrs',
                  'template',
                  'renderProps',
                  4,
                  'ngFor',
                  'ngForOf',
                  'ngForTrackBy',
                ],
                [3, 'inPlaceOf', 'reportEl', 'elTag', 'elClasses', 'elStyle', 'elAttrs', 'template', 'renderProps'],
              ],
              template: function (e, c) {
                1 & e && (r.j41(0, 'offscreen-fragment'), r.DNE(1, gs, 1, 8, 'transport-container', 0), r.k0s()),
                  2 & e && (r.R7$(), r.Y8G('ngForOf', c.customRenderings)('ngForTrackBy', c.trackCustomRendering));
              },
              dependencies: [ps, Cs, y.Sq],
              encapsulation: 2,
            })),
            n
          );
        })(),
        Ms = (() => {
          class n {}
          return (
            (n.ɵfac = function (e) {
              return new (e || n)();
            }),
            (n.ɵmod = r.$C({ type: n })),
            (n.ɵinj = r.G2t({ imports: [[y.MD]] })),
            n
          );
        })();
      class _s extends h1 {
        constructor() {
          super(...arguments), (this.headerElRef = { current: null });
        }
        renderSimpleLayout(t, e) {
          let { props: c, context: o } = this,
            a = [],
            i = a3(o.options);
          return (
            t &&
              a.push({
                type: 'header',
                key: 'header',
                isSticky: i,
                chunk: { elRef: this.headerElRef, tableClassName: 'fc-col-header', rowContent: t },
              }),
            a.push({ type: 'body', key: 'body', liquid: !0, chunk: { content: e } }),
            m(
              q2,
              { elClasses: ['fc-daygrid'], viewSpec: o.viewSpec },
              m(b4, { liquid: !c.isHeightAuto && !c.forPrint, collapsibleWidth: c.forPrint, cols: [], sections: a }),
            )
          );
        }
        renderHScrollLayout(t, e, c, o) {
          let a = this.context.pluginHooks.scrollGridImpl;
          if (!a) throw new Error('No ScrollGrid implementation');
          let { props: i, context: s } = this,
            l = !i.forPrint && a3(s.options),
            f = !i.forPrint && L6(s.options),
            d = [];
          return (
            t &&
              d.push({
                type: 'header',
                key: 'header',
                isSticky: l,
                chunks: [{ key: 'main', elRef: this.headerElRef, tableClassName: 'fc-col-header', rowContent: t }],
              }),
            d.push({ type: 'body', key: 'body', liquid: !0, chunks: [{ key: 'main', content: e }] }),
            f && d.push({ type: 'footer', key: 'footer', isSticky: !0, chunks: [{ key: 'main', content: _4 }] }),
            m(
              q2,
              { elClasses: ['fc-daygrid'], viewSpec: s.viewSpec },
              m(a, {
                liquid: !i.isHeightAuto && !i.forPrint,
                forPrint: i.forPrint,
                collapsibleWidth: i.forPrint,
                colGroups: [{ cols: [{ span: c, minWidth: o }] }],
                sections: d,
              }),
            )
          );
        }
      }
      function s3(n, t) {
        let e = [];
        for (let c = 0; c < t; c += 1) e[c] = [];
        for (let c of n) e[c.row].push(c);
        return e;
      }
      function l3(n, t) {
        let e = [];
        for (let c = 0; c < t; c += 1) e[c] = [];
        for (let c of n) e[c.firstCol].push(c);
        return e;
      }
      function r5(n, t) {
        let e = [];
        if (n) {
          for (let c = 0; c < t; c += 1) e[c] = { affectedInstances: n.affectedInstances, isEvent: n.isEvent, segs: [] };
          for (let c of n.segs) e[c.row].segs.push(c);
        } else for (let c = 0; c < t; c += 1) e[c] = null;
        return e;
      }
      const i5 = U({ hour: 'numeric', minute: '2-digit', omitZeroMinute: !0, meridiem: 'narrow' });
      function s5(n) {
        let { display: t } = n.eventRange.ui;
        return 'list-item' === t || ('auto' === t && !n.eventRange.def.allDay && n.firstCol === n.lastCol && n.isStart && n.isEnd);
      }
      class l5 extends T {
        render() {
          let { props: t } = this;
          return m(
            D6,
            Object.assign({}, t, {
              elClasses: ['fc-daygrid-event', 'fc-daygrid-block-event', 'fc-h-event'],
              defaultTimeFormat: i5,
              defaultDisplayEventEnd: t.defaultDisplayEventEnd,
              disableResizing: !t.seg.eventRange.def.allDay,
            }),
          );
        }
      }
      class d5 extends T {
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            { seg: o } = t,
            i = s6(o, c.eventTimeFormat || i5, e, !0, t.defaultDisplayEventEnd);
          return m(
            O4,
            Object.assign({}, t, {
              elTag: 'a',
              elClasses: ['fc-daygrid-event', 'fc-daygrid-dot-event'],
              elAttrs: d6(t.seg, e),
              defaultGenerator: bs,
              timeText: i,
              isResizing: !1,
              isDateSelecting: !1,
            }),
          );
        }
      }
      function bs(n) {
        return m(
          F,
          null,
          m('div', { className: 'fc-daygrid-event-dot', style: { borderColor: n.borderColor || n.backgroundColor } }),
          n.timeText && m('div', { className: 'fc-event-time' }, n.timeText),
          m('div', { className: 'fc-event-title' }, n.event.title || m(F, null, '\xa0')),
        );
      }
      class Os extends T {
        constructor() {
          super(...arguments), (this.compileSegs = x(Ps));
        }
        render() {
          let { props: t } = this,
            { allSegs: e, invisibleSegs: c } = this.compileSegs(t.singlePlacements);
          return m(T6, {
            elClasses: ['fc-daygrid-more-link'],
            dateProfile: t.dateProfile,
            todayRange: t.todayRange,
            allDayDate: t.allDayDate,
            moreCnt: t.moreCnt,
            allSegs: e,
            hiddenSegs: c,
            alignmentElRef: t.alignmentElRef,
            alignGridTop: t.alignGridTop,
            extraDateSpan: t.extraDateSpan,
            popoverContent: () => {
              let o =
                (t.eventDrag ? t.eventDrag.affectedInstances : null) || (t.eventResize ? t.eventResize.affectedInstances : null) || {};
              return m(
                F,
                null,
                e.map(a => {
                  let i = a.eventRange.instance.instanceId;
                  return m(
                    'div',
                    { className: 'fc-daygrid-event-harness', key: i, style: { visibility: o[i] ? 'hidden' : '' } },
                    s5(a)
                      ? m(
                          d5,
                          Object.assign(
                            { seg: a, isDragging: !1, isSelected: i === t.eventSelection, defaultDisplayEventEnd: !1 },
                            S1(a, t.todayRange),
                          ),
                        )
                      : m(
                          l5,
                          Object.assign(
                            {
                              seg: a,
                              isDragging: !1,
                              isResizing: !1,
                              isDateSelecting: !1,
                              isSelected: i === t.eventSelection,
                              defaultDisplayEventEnd: !1,
                            },
                            S1(a, t.todayRange),
                          ),
                        ),
                  );
                }),
              );
            },
          });
        }
      }
      function Ps(n) {
        let t = [],
          e = [];
        for (let c of n) t.push(c.seg), c.isVisible || e.push(c.seg);
        return { allSegs: t, invisibleSegs: e };
      }
      const zs = U({ week: 'narrow' });
      class ys extends h1 {
        constructor() {
          super(...arguments),
            (this.rootElRef = { current: null }),
            (this.state = { dayNumberId: D2() }),
            (this.handleRootEl = t => {
              M1(this.rootElRef, t), M1(this.props.elRef, t);
            });
        }
        render() {
          let { context: t, props: e, state: c, rootElRef: o } = this,
            { options: a, dateEnv: i } = t,
            { date: s, dateProfile: l } = e;
          const f =
            e.showDayNumber &&
            (function ws(n, t, e) {
              const { start: c, end: o } = t,
                a = x1(o, -1),
                i = e.getYear(c),
                s = e.getMonth(c),
                l = e.getYear(a),
                f = e.getMonth(a);
              return !(i === l && s === f) && (n.valueOf() === c.valueOf() || (1 === e.getDay(n) && n.valueOf() < o.valueOf()));
            })(s, l.currentRange, i);
          return m(
            z4,
            {
              elTag: 'td',
              elRef: this.handleRootEl,
              elClasses: ['fc-daygrid-day', ...(e.extraClassNames || [])],
              elAttrs: Object.assign(
                Object.assign(Object.assign({}, e.extraDataAttrs), e.showDayNumber ? { 'aria-labelledby': c.dayNumberId } : {}),
                { role: 'gridcell' },
              ),
              defaultGenerator: xs,
              date: s,
              dateProfile: l,
              todayRange: e.todayRange,
              showDayNumber: e.showDayNumber,
              isMonthStart: f,
              extraRenderProps: e.extraRenderProps,
            },
            (d, h) =>
              m(
                'div',
                { ref: e.innerElRef, className: 'fc-daygrid-day-frame fc-scrollgrid-sync-inner', style: { minHeight: e.minHeight } },
                e.showWeekNumber &&
                  m(R6, { elTag: 'a', elClasses: ['fc-daygrid-week-number'], elAttrs: t3(t, s, 'week'), date: s, defaultFormat: zs }),
                !h.isDisabled && (e.showDayNumber || y4(a) || e.forceDayTop)
                  ? m(
                      'div',
                      { className: 'fc-daygrid-day-top' },
                      m(d, {
                        elTag: 'a',
                        elClasses: ['fc-daygrid-day-number', f && 'fc-daygrid-month-start'],
                        elAttrs: Object.assign(Object.assign({}, t3(t, s)), { id: c.dayNumberId }),
                      }),
                    )
                  : e.showDayNumber
                    ? m(
                        'div',
                        { className: 'fc-daygrid-day-top', style: { visibility: 'hidden' } },
                        m('a', { className: 'fc-daygrid-day-number' }, '\xa0'),
                      )
                    : void 0,
                m(
                  'div',
                  { className: 'fc-daygrid-day-events', ref: e.fgContentElRef },
                  e.fgContent,
                  m(
                    'div',
                    { className: 'fc-daygrid-day-bottom', style: { marginTop: e.moreMarginTop } },
                    m(Os, {
                      allDayDate: s,
                      singlePlacements: e.singlePlacements,
                      moreCnt: e.moreCnt,
                      alignmentElRef: o,
                      alignGridTop: !e.showDayNumber,
                      extraDateSpan: e.extraDateSpan,
                      dateProfile: e.dateProfile,
                      eventSelection: e.eventSelection,
                      eventDrag: e.eventDrag,
                      eventResize: e.eventResize,
                      todayRange: e.todayRange,
                    }),
                  ),
                ),
                m('div', { className: 'fc-daygrid-day-bg' }, e.bgContent),
              ),
          );
        }
      }
      function xs(n) {
        return n.dayNumberText || m(F, null, '\xa0');
      }
      function f5(n) {
        return n.eventRange.instance.instanceId + ':' + n.firstCol;
      }
      function u5(n) {
        return f5(n) + ':' + n.lastCol;
      }
      function t2(n, t, e, c) {
        if (n.firstCol === t && n.lastCol === e - 1) return n;
        let o = n.eventRange,
          a = o.range,
          i = V1(a, { start: c[t].date, end: e1(c[e - 1].date, 1) });
        return Object.assign(Object.assign({}, n), {
          firstCol: t,
          lastCol: e - 1,
          eventRange: { def: o.def, ui: Object.assign(Object.assign({}, o.ui), { durationEditable: !1 }), instance: o.instance, range: i },
          isStart: n.isStart && i.start.valueOf() === a.start.valueOf(),
          isEnd: n.isEnd && i.end.valueOf() === a.end.valueOf(),
        });
      }
      class As extends M6 {
        constructor() {
          super(...arguments), (this.hiddenConsumes = !1), (this.forceHidden = {});
        }
        addSegs(t) {
          const e = super.addSegs(t),
            { entriesByLevel: c } = this,
            o = a => !this.forceHidden[j1(a)];
          for (let a = 0; a < c.length; a += 1) c[a] = c[a].filter(o);
          return e;
        }
        handleInvalidInsertion(t, e, c) {
          const { entriesByLevel: o, forceHidden: a } = this,
            { touchingEntry: i, touchingLevel: s, touchingLateral: l } = t;
          if (this.hiddenConsumes && i) {
            const f = j1(i);
            if (!a[f])
              if (this.allowReslicing) {
                const d = Object.assign(Object.assign({}, i), { span: m4(i.span, e.span) });
                (a[j1(d)] = !0), (o[s][l] = d), c.push(d), this.splitEntry(i, e, c);
              } else (a[f] = !0), c.push(i);
          }
          super.handleInvalidInsertion(t, e, c);
        }
      }
      class g5 extends h1 {
        constructor() {
          super(...arguments),
            (this.cellElRefs = new b1()),
            (this.frameElRefs = new b1()),
            (this.fgElRefs = new b1()),
            (this.segHarnessRefs = new b1()),
            (this.rootElRef = { current: null }),
            (this.state = { framePositions: null, maxContentHeight: null, segHeights: {} }),
            (this.handleResize = t => {
              t && this.updateSizing(!0);
            });
        }
        render() {
          let { props: t, state: e, context: c } = this,
            { options: o } = c,
            a = t.cells.length,
            i = l3(t.businessHourSegs, a),
            s = l3(t.bgEventSegs, a),
            l = l3(this.getHighlightSegs(), a),
            f = l3(this.getMirrorSegs(), a),
            {
              singleColPlacements: d,
              multiColPlacements: h,
              moreCnts: g,
              moreMarginTops: u,
            } = (function ks(n, t, e, c, o, a, i) {
              let s = new As(_ => o[n[_.index].eventRange.instance.instanceId + ':' + _.span.start + ':' + (_.span.end - 1)] || 1);
              (s.allowReslicing = !0),
                (s.strictOrder = c),
                !0 === t || !0 === e
                  ? ((s.maxCoord = a), (s.hiddenConsumes = !0))
                  : 'number' == typeof t
                    ? (s.maxStackCnt = t)
                    : 'number' == typeof e && ((s.maxStackCnt = e), (s.hiddenConsumes = !0));
              let l = [],
                f = [];
              for (let _ = 0; _ < n.length; _ += 1) {
                let P = n[_],
                  S = u5(P);
                null != o[S] ? l.push({ index: _, span: { start: P.firstCol, end: P.lastCol + 1 } }) : f.push(P);
              }
              let d = s.addSegs(l),
                h = s.toRects(),
                {
                  singleColPlacements: g,
                  multiColPlacements: u,
                  leftoverMargins: C,
                } = (function Es(n, t, e) {
                  let c = (function Ss(n, t) {
                      let e = [];
                      for (let c = 0; c < t; c += 1) e.push([]);
                      for (let c of n) for (let o = c.span.start; o < c.span.end; o += 1) e[o].push(c);
                      return e;
                    })(n, e.length),
                    o = [],
                    a = [],
                    i = [];
                  for (let s = 0; s < e.length; s += 1) {
                    let l = c[s],
                      f = [],
                      d = 0,
                      h = 0;
                    for (let u of l)
                      f.push({
                        seg: t2(t[u.index], s, s + 1, e),
                        isVisible: !0,
                        isAbsolute: !1,
                        absoluteTop: u.levelCoord,
                        marginTop: u.levelCoord - d,
                      }),
                        (d = u.levelCoord + u.thickness);
                    let g = [];
                    (d = 0), (h = 0);
                    for (let u of l) {
                      let C = t[u.index],
                        v = u.span.start === s;
                      (h += u.levelCoord - d),
                        (d = u.levelCoord + u.thickness),
                        u.span.end - u.span.start > 1
                          ? ((h += u.thickness),
                            v &&
                              g.push({
                                seg: t2(C, u.span.start, u.span.end, e),
                                isVisible: !0,
                                isAbsolute: !0,
                                absoluteTop: u.levelCoord,
                                marginTop: 0,
                              }))
                          : v &&
                            (g.push({
                              seg: t2(C, u.span.start, u.span.end, e),
                              isVisible: !0,
                              isAbsolute: !1,
                              absoluteTop: u.levelCoord,
                              marginTop: h,
                            }),
                            (h = 0));
                    }
                    o.push(f), a.push(g), i.push(h);
                  }
                  return { singleColPlacements: o, multiColPlacements: a, leftoverMargins: i };
                })(h, n, i),
                M = [],
                v = [];
              for (let _ of f) {
                u[_.firstCol].push({ seg: _, isVisible: !1, isAbsolute: !0, absoluteTop: 0, marginTop: 0 });
                for (let P = _.firstCol; P <= _.lastCol; P += 1)
                  g[P].push({ seg: t2(_, P, P + 1, i), isVisible: !1, isAbsolute: !1, absoluteTop: 0, marginTop: 0 });
              }
              for (let _ = 0; _ < i.length; _ += 1) M.push(0);
              for (let _ of d) {
                let P = n[_.index],
                  S = _.span;
                u[S.start].push({ seg: t2(P, S.start, S.end, i), isVisible: !1, isAbsolute: !0, absoluteTop: 0, marginTop: 0 });
                for (let k = S.start; k < S.end; k += 1)
                  (M[k] += 1), g[k].push({ seg: t2(P, k, k + 1, i), isVisible: !1, isAbsolute: !1, absoluteTop: 0, marginTop: 0 });
              }
              for (let _ = 0; _ < i.length; _ += 1) v.push(C[_]);
              return { singleColPlacements: g, multiColPlacements: u, moreCnts: M, moreMarginTops: v };
            })(
              i6(t.fgEventSegs, o.eventOrder),
              t.dayMaxEvents,
              t.dayMaxEventRows,
              o.eventOrderStrict,
              e.segHeights,
              e.maxContentHeight,
              t.cells,
            ),
            C = (t.eventDrag && t.eventDrag.affectedInstances) || (t.eventResize && t.eventResize.affectedInstances) || {};
          return m(
            'tr',
            { ref: this.rootElRef, role: 'row' },
            t.renderIntro && t.renderIntro(),
            t.cells.map((M, v) => {
              let _ = this.renderFgSegs(v, t.forPrint ? d[v] : h[v], t.todayRange, C),
                P = this.renderFgSegs(
                  v,
                  (function Ls(n, t) {
                    if (!n.length) return [];
                    let e = (function Ds(n) {
                      let t = {};
                      for (let e of n) for (let c of e) t[c.seg.eventRange.instance.instanceId] = c.absoluteTop;
                      return t;
                    })(t);
                    return n.map(c => ({
                      seg: c,
                      isVisible: !0,
                      isAbsolute: !0,
                      absoluteTop: e[c.eventRange.instance.instanceId],
                      marginTop: 0,
                    }));
                  })(f[v], h),
                  t.todayRange,
                  {},
                  !!t.eventDrag,
                  !!t.eventResize,
                  !1,
                );
              return m(ys, {
                key: M.key,
                elRef: this.cellElRefs.createRef(M.key),
                innerElRef: this.frameElRefs.createRef(M.key),
                dateProfile: t.dateProfile,
                date: M.date,
                showDayNumber: t.showDayNumbers,
                showWeekNumber: t.showWeekNumbers && 0 === v,
                forceDayTop: t.showWeekNumbers,
                todayRange: t.todayRange,
                eventSelection: t.eventSelection,
                eventDrag: t.eventDrag,
                eventResize: t.eventResize,
                extraRenderProps: M.extraRenderProps,
                extraDataAttrs: M.extraDataAttrs,
                extraClassNames: M.extraClassNames,
                extraDateSpan: M.extraDateSpan,
                moreCnt: g[v],
                moreMarginTop: u[v],
                singlePlacements: d[v],
                fgContentElRef: this.fgElRefs.createRef(M.key),
                fgContent: m(F, null, m(F, null, _), m(F, null, P)),
                bgContent: m(
                  F,
                  null,
                  this.renderFillSegs(l[v], 'highlight'),
                  this.renderFillSegs(i[v], 'non-business'),
                  this.renderFillSegs(s[v], 'bg-event'),
                ),
                minHeight: t.cellMinHeight,
              });
            }),
          );
        }
        componentDidMount() {
          this.updateSizing(!0), this.context.addResizeHandler(this.handleResize);
        }
        componentDidUpdate(t, e) {
          this.updateSizing(!g1(t, this.props));
        }
        componentWillUnmount() {
          this.context.removeResizeHandler(this.handleResize);
        }
        getHighlightSegs() {
          let { props: t } = this;
          return t.eventDrag && t.eventDrag.segs.length
            ? t.eventDrag.segs
            : t.eventResize && t.eventResize.segs.length
              ? t.eventResize.segs
              : t.dateSelectionSegs;
        }
        getMirrorSegs() {
          let { props: t } = this;
          return t.eventResize && t.eventResize.segs.length ? t.eventResize.segs : [];
        }
        renderFgSegs(t, e, c, o, a, i, s) {
          let { context: l } = this,
            { eventSelection: f } = this.props,
            { framePositions: d } = this.state,
            h = 1 === this.props.cells.length,
            g = a || i || s,
            u = [];
          if (d)
            for (let C of e) {
              let { seg: M } = C,
                { instanceId: v } = M.eventRange.instance,
                _ = C.isVisible && !o[v],
                P = C.isAbsolute,
                S = '',
                k = '';
              P &&
                (l.isRtl
                  ? ((k = 0), (S = d.lefts[M.lastCol] - d.lefts[M.firstCol]))
                  : ((S = 0), (k = d.rights[M.firstCol] - d.rights[M.lastCol]))),
                u.push(
                  m(
                    'div',
                    {
                      className: 'fc-daygrid-event-harness' + (P ? ' fc-daygrid-event-harness-abs' : ''),
                      key: f5(M),
                      ref: g ? null : this.segHarnessRefs.createRef(u5(M)),
                      style: {
                        visibility: _ ? '' : 'hidden',
                        marginTop: P ? '' : C.marginTop,
                        top: P ? C.absoluteTop : '',
                        left: S,
                        right: k,
                      },
                    },
                    s5(M)
                      ? m(d5, Object.assign({ seg: M, isDragging: a, isSelected: v === f, defaultDisplayEventEnd: h }, S1(M, c)))
                      : m(
                          l5,
                          Object.assign(
                            { seg: M, isDragging: a, isResizing: i, isDateSelecting: s, isSelected: v === f, defaultDisplayEventEnd: h },
                            S1(M, c),
                          ),
                        ),
                  ),
                );
            }
          return u;
        }
        renderFillSegs(t, e) {
          let { isRtl: c } = this.context,
            { todayRange: o } = this.props,
            { framePositions: a } = this.state,
            i = [];
          if (a)
            for (let s of t) {
              let l = c
                ? { right: 0, left: a.lefts[s.lastCol] - a.lefts[s.firstCol] }
                : { left: 0, right: a.rights[s.firstCol] - a.rights[s.lastCol] };
              i.push(
                m(
                  'div',
                  { key: l6(s.eventRange), className: 'fc-daygrid-bg-harness', style: l },
                  'bg-event' === e ? m(H6, Object.assign({ seg: s }, S1(s, o))) : N6(e),
                ),
              );
            }
          return m(F, {}, ...i);
        }
        updateSizing(t) {
          let { props: e, state: c, frameElRefs: o } = this;
          if (!e.forPrint && null !== e.clientWidth) {
            if (t) {
              let l = e.cells.map(f => o.currentMap[f.key]);
              if (l.length) {
                let f = this.rootElRef.current,
                  d = new X1(f, l, !0, !1);
                (!c.framePositions || !c.framePositions.similarTo(d)) && this.setState({ framePositions: new X1(f, l, !0, !1) });
              }
            }
            const a = this.state.segHeights,
              i = this.querySegHeights(),
              s = !0 === e.dayMaxEvents || !0 === e.dayMaxEventRows;
            this.safeSetState({
              segHeights: Object.assign(Object.assign({}, a), i),
              maxContentHeight: s ? this.computeMaxContentHeight() : null,
            });
          }
        }
        querySegHeights() {
          let t = this.segHarnessRefs.currentMap,
            e = {};
          for (let c in t) {
            let o = Math.round(t[c].getBoundingClientRect().height);
            e[c] = Math.max(e[c] || 0, o);
          }
          return e;
        }
        computeMaxContentHeight() {
          let t = this.props.cells[0].key,
            c = this.fgElRefs.currentMap[t];
          return this.cellElRefs.currentMap[t].getBoundingClientRect().bottom - c.getBoundingClientRect().top;
        }
        getCellEls() {
          let t = this.cellElRefs.currentMap;
          return this.props.cells.map(e => t[e.key]);
        }
      }
      g5.addStateEquality({ segHeights: g1 });
      class Hs extends h1 {
        constructor() {
          super(...arguments),
            (this.splitBusinessHourSegs = x(s3)),
            (this.splitBgEventSegs = x(s3)),
            (this.splitFgEventSegs = x(s3)),
            (this.splitDateSelectionSegs = x(s3)),
            (this.splitEventDrag = x(r5)),
            (this.splitEventResize = x(r5)),
            (this.rowRefs = new b1());
        }
        render() {
          let { props: t, context: e } = this,
            c = t.cells.length,
            o = this.splitBusinessHourSegs(t.businessHourSegs, c),
            a = this.splitBgEventSegs(t.bgEventSegs, c),
            i = this.splitFgEventSegs(t.fgEventSegs, c),
            s = this.splitDateSelectionSegs(t.dateSelectionSegs, c),
            l = this.splitEventDrag(t.eventDrag, c),
            f = this.splitEventResize(t.eventResize, c),
            d = c >= 7 && t.clientWidth ? t.clientWidth / e.options.aspectRatio / 6 : null;
          return m(n3, { unit: 'day' }, (h, g) =>
            m(
              F,
              null,
              t.cells.map((u, C) =>
                m(g5, {
                  ref: this.rowRefs.createRef(C),
                  key: u.length ? u[0].date.toISOString() : C,
                  showDayNumbers: c > 1,
                  showWeekNumbers: t.showWeekNumbers,
                  todayRange: g,
                  dateProfile: t.dateProfile,
                  cells: u,
                  renderIntro: t.renderRowIntro,
                  businessHourSegs: o[C],
                  eventSelection: t.eventSelection,
                  bgEventSegs: a[C].filter(Ns),
                  fgEventSegs: i[C],
                  dateSelectionSegs: s[C],
                  eventDrag: l[C],
                  eventResize: f[C],
                  dayMaxEvents: t.dayMaxEvents,
                  dayMaxEventRows: t.dayMaxEventRows,
                  clientWidth: t.clientWidth,
                  clientHeight: t.clientHeight,
                  cellMinHeight: d,
                  forPrint: t.forPrint,
                }),
              ),
            ),
          );
        }
        componentDidMount() {
          this.registerInteractiveComponent();
        }
        componentDidUpdate() {
          this.registerInteractiveComponent();
        }
        registerInteractiveComponent() {
          if (!this.rootEl) {
            const t = this.rowRefs.currentMap[0].getCellEls()[0],
              e = t ? t.closest('.fc-daygrid-body') : null;
            e &&
              ((this.rootEl = e),
              this.context.registerInteractiveComponent(this, { el: e, isHitComboAllowed: this.props.isHitComboAllowed }));
          }
        }
        componentWillUnmount() {
          this.rootEl && (this.context.unregisterInteractiveComponent(this), (this.rootEl = null));
        }
        prepareHits() {
          (this.rowPositions = new X1(
            this.rootEl,
            this.rowRefs.collect().map(t => t.getCellEls()[0]),
            !1,
            !0,
          )),
            (this.colPositions = new X1(this.rootEl, this.rowRefs.currentMap[0].getCellEls(), !0, !1));
        }
        queryHit(t, e) {
          let { colPositions: c, rowPositions: o } = this,
            a = c.leftToIndex(t),
            i = o.topToIndex(e);
          if (null != i && null != a) {
            let s = this.props.cells[i][a];
            return {
              dateProfile: this.props.dateProfile,
              dateSpan: Object.assign({ range: this.getCellRange(i, a), allDay: !0 }, s.extraDateSpan),
              dayEl: this.getCellEl(i, a),
              rect: { left: c.lefts[a], right: c.rights[a], top: o.tops[i], bottom: o.bottoms[i] },
              layer: 0,
            };
          }
          return null;
        }
        getCellEl(t, e) {
          return this.rowRefs.currentMap[t].getCellEls()[e];
        }
        getCellRange(t, e) {
          let c = this.props.cells[t][e].date;
          return { start: c, end: e1(c, 1) };
        }
      }
      function Ns(n) {
        return n.eventRange.def.allDay;
      }
      class Rs extends h1 {
        constructor() {
          super(...arguments), (this.elRef = { current: null }), (this.needsScrollReset = !1);
        }
        render() {
          let { props: t } = this,
            { dayMaxEventRows: e, dayMaxEvents: c, expandRows: o } = t,
            a = !0 === c || !0 === e;
          return (
            a && !o && ((a = !1), (e = null), (c = null)),
            m(
              'div',
              {
                ref: this.elRef,
                className: [
                  'fc-daygrid-body',
                  a ? 'fc-daygrid-body-balanced' : 'fc-daygrid-body-unbalanced',
                  o ? '' : 'fc-daygrid-body-natural',
                ].join(' '),
                style: { width: t.clientWidth, minWidth: t.tableMinWidth },
              },
              m(
                'table',
                {
                  role: 'presentation',
                  className: 'fc-scrollgrid-sync-table',
                  style: { width: t.clientWidth, minWidth: t.tableMinWidth, height: o ? t.clientHeight : '' },
                },
                t.colGroupNode,
                m(
                  'tbody',
                  { role: 'presentation' },
                  m(Hs, {
                    dateProfile: t.dateProfile,
                    cells: t.cells,
                    renderRowIntro: t.renderRowIntro,
                    showWeekNumbers: t.showWeekNumbers,
                    clientWidth: t.clientWidth,
                    clientHeight: t.clientHeight,
                    businessHourSegs: t.businessHourSegs,
                    bgEventSegs: t.bgEventSegs,
                    fgEventSegs: t.fgEventSegs,
                    dateSelectionSegs: t.dateSelectionSegs,
                    eventSelection: t.eventSelection,
                    eventDrag: t.eventDrag,
                    eventResize: t.eventResize,
                    dayMaxEvents: c,
                    dayMaxEventRows: e,
                    forPrint: t.forPrint,
                    isHitComboAllowed: t.isHitComboAllowed,
                  }),
                ),
              ),
            )
          );
        }
        componentDidMount() {
          this.requestScrollReset();
        }
        componentDidUpdate(t) {
          t.dateProfile !== this.props.dateProfile ? this.requestScrollReset() : this.flushScrollReset();
        }
        requestScrollReset() {
          (this.needsScrollReset = !0), this.flushScrollReset();
        }
        flushScrollReset() {
          if (this.needsScrollReset && this.props.clientWidth) {
            const t = (function Ts(n, t) {
              let e;
              return (
                t.currentRangeUnit.match(/year|month/) &&
                  (e = n.querySelector(
                    `[data-date="${(function c9(n) {
                      return n.toISOString().match(/^\d{4}-\d{2}/)[0];
                    })(t.currentDate)}-01"]`,
                  )),
                e || (e = n.querySelector(`[data-date="${I3(t.currentDate)}"]`)),
                e
              );
            })(this.elRef.current, this.props.dateProfile);
            if (t) {
              const e = t.closest('.fc-daygrid-body'),
                c = e.closest('.fc-scroller'),
                o = t.getBoundingClientRect().top - e.getBoundingClientRect().top;
              c.scrollTop = o ? o + 1 : 0;
            }
            this.needsScrollReset = !1;
          }
        }
      }
      class Fs extends w6 {
        constructor() {
          super(...arguments), (this.forceDayIfListItem = !0);
        }
        sliceRange(t, e) {
          return e.sliceRange(t);
        }
      }
      class h5 extends h1 {
        constructor() {
          super(...arguments), (this.slicer = new Fs()), (this.tableRef = { current: null });
        }
        render() {
          let { props: t, context: e } = this;
          return m(
            Rs,
            Object.assign({ ref: this.tableRef }, this.slicer.sliceProps(t, t.dateProfile, t.nextDayThreshold, e, t.dayTableModel), {
              dateProfile: t.dateProfile,
              cells: t.dayTableModel.cells,
              colGroupNode: t.colGroupNode,
              tableMinWidth: t.tableMinWidth,
              renderRowIntro: t.renderRowIntro,
              dayMaxEvents: t.dayMaxEvents,
              dayMaxEventRows: t.dayMaxEventRows,
              showWeekNumbers: t.showWeekNumbers,
              expandRows: t.expandRows,
              headerAlignElRef: t.headerAlignElRef,
              clientWidth: t.clientWidth,
              clientHeight: t.clientHeight,
              forPrint: t.forPrint,
            }),
          );
        }
      }
      function Is(n, t) {
        let e = new y6(n.renderRange, t);
        return new x6(e, /year|month|week/.test(n.currentRangeUnit));
      }
      S3(
        ':root{--fc-daygrid-event-dot-width:8px}.fc-daygrid-day-events:after,.fc-daygrid-day-events:before,.fc-daygrid-day-frame:after,.fc-daygrid-day-frame:before,.fc-daygrid-event-harness:after,.fc-daygrid-event-harness:before{clear:both;content:"";display:table}.fc .fc-daygrid-body{position:relative;z-index:1}.fc .fc-daygrid-day.fc-day-today{background-color:var(--fc-today-bg-color)}.fc .fc-daygrid-day-frame{min-height:100%;position:relative}.fc .fc-daygrid-day-top{display:flex;flex-direction:row-reverse}.fc .fc-day-other .fc-daygrid-day-top{opacity:.3}.fc .fc-daygrid-day-number{padding:4px;position:relative;z-index:4}.fc .fc-daygrid-month-start{font-size:1.1em;font-weight:700}.fc .fc-daygrid-day-events{margin-top:1px}.fc .fc-daygrid-body-balanced .fc-daygrid-day-events{left:0;position:absolute;right:0}.fc .fc-daygrid-body-unbalanced .fc-daygrid-day-events{min-height:2em;position:relative}.fc .fc-daygrid-body-natural .fc-daygrid-day-events{margin-bottom:1em}.fc .fc-daygrid-event-harness{position:relative}.fc .fc-daygrid-event-harness-abs{left:0;position:absolute;right:0;top:0}.fc .fc-daygrid-bg-harness{bottom:0;position:absolute;top:0}.fc .fc-daygrid-day-bg .fc-non-business{z-index:1}.fc .fc-daygrid-day-bg .fc-bg-event{z-index:2}.fc .fc-daygrid-day-bg .fc-highlight{z-index:3}.fc .fc-daygrid-event{margin-top:1px;z-index:6}.fc .fc-daygrid-event.fc-event-mirror{z-index:7}.fc .fc-daygrid-day-bottom{font-size:.85em;margin:0 2px}.fc .fc-daygrid-day-bottom:after,.fc .fc-daygrid-day-bottom:before{clear:both;content:"";display:table}.fc .fc-daygrid-more-link{border-radius:3px;cursor:pointer;line-height:1;margin-top:1px;max-width:100%;overflow:hidden;padding:2px;position:relative;white-space:nowrap;z-index:4}.fc .fc-daygrid-more-link:hover{background-color:rgba(0,0,0,.1)}.fc .fc-daygrid-week-number{background-color:var(--fc-neutral-bg-color);color:var(--fc-neutral-text-color);min-width:1.5em;padding:2px;position:absolute;text-align:center;top:0;z-index:5}.fc .fc-more-popover .fc-popover-body{min-width:220px;padding:10px}.fc-direction-ltr .fc-daygrid-event.fc-event-start,.fc-direction-rtl .fc-daygrid-event.fc-event-end{margin-left:2px}.fc-direction-ltr .fc-daygrid-event.fc-event-end,.fc-direction-rtl .fc-daygrid-event.fc-event-start{margin-right:2px}.fc-direction-ltr .fc-daygrid-more-link{float:left}.fc-direction-ltr .fc-daygrid-week-number{border-radius:0 0 3px 0;left:0}.fc-direction-rtl .fc-daygrid-more-link{float:right}.fc-direction-rtl .fc-daygrid-week-number{border-radius:0 0 0 3px;right:0}.fc-liquid-hack .fc-daygrid-day-frame{position:static}.fc-daygrid-event{border-radius:3px;font-size:var(--fc-small-font-size);position:relative;white-space:nowrap}.fc-daygrid-block-event .fc-event-time{font-weight:700}.fc-daygrid-block-event .fc-event-time,.fc-daygrid-block-event .fc-event-title{padding:1px}.fc-daygrid-dot-event{align-items:center;display:flex;padding:2px 0}.fc-daygrid-dot-event .fc-event-title{flex-grow:1;flex-shrink:1;font-weight:700;min-width:0;overflow:hidden}.fc-daygrid-dot-event.fc-event-mirror,.fc-daygrid-dot-event:hover{background:rgba(0,0,0,.1)}.fc-daygrid-dot-event.fc-event-selected:before{bottom:-10px;top:-10px}.fc-daygrid-event-dot{border:calc(var(--fc-daygrid-event-dot-width)/2) solid var(--fc-event-border-color);border-radius:calc(var(--fc-daygrid-event-dot-width)/2);box-sizing:content-box;height:0;margin:0 4px;width:0}.fc-direction-ltr .fc-daygrid-event .fc-event-time{margin-right:3px}.fc-direction-rtl .fc-daygrid-event .fc-event-time{margin-left:3px}',
      );
      var Gs = O1({
        name: '@fullcalendar/daygrid',
        initialView: 'dayGridMonth',
        views: {
          dayGrid: {
            component: class Vs extends _s {
              constructor() {
                super(...arguments),
                  (this.buildDayTableModel = x(Is)),
                  (this.headerRef = { current: null }),
                  (this.tableRef = { current: null });
              }
              render() {
                let { options: t, dateProfileGenerator: e } = this.context,
                  { props: c } = this,
                  o = this.buildDayTableModel(c.dateProfile, e),
                  a =
                    t.dayHeaders &&
                    m(z6, { ref: this.headerRef, dateProfile: c.dateProfile, dates: o.headerDates, datesRepDistinctDays: 1 === o.rowCnt }),
                  i = s =>
                    m(h5, {
                      ref: this.tableRef,
                      dateProfile: c.dateProfile,
                      dayTableModel: o,
                      businessHours: c.businessHours,
                      dateSelection: c.dateSelection,
                      eventStore: c.eventStore,
                      eventUiBases: c.eventUiBases,
                      eventSelection: c.eventSelection,
                      eventDrag: c.eventDrag,
                      eventResize: c.eventResize,
                      nextDayThreshold: t.nextDayThreshold,
                      colGroupNode: s.tableColGroupNode,
                      tableMinWidth: s.tableMinWidth,
                      dayMaxEvents: t.dayMaxEvents,
                      dayMaxEventRows: t.dayMaxEventRows,
                      showWeekNumbers: t.weekNumbers,
                      expandRows: !c.isHeightAuto,
                      headerAlignElRef: this.headerElRef,
                      clientWidth: s.clientWidth,
                      clientHeight: s.clientHeight,
                      forPrint: c.forPrint,
                    });
                return t.dayMinWidth ? this.renderHScrollLayout(a, i, o.colCnt, t.dayMinWidth) : this.renderSimpleLayout(a, i);
              }
            },
            dateProfileGeneratorClass: class Bs extends Un {
              buildRenderRange(t, e, c) {
                let o = super.buildRenderRange(t, e, c),
                  { props: a } = this;
                return (function js(n) {
                  let a,
                    { dateEnv: t, currentRange: e } = n,
                    { start: c, end: o } = e;
                  if (
                    (n.snapToWeek && ((c = t.startOfWeek(c)), (a = t.startOfWeek(o)), a.valueOf() !== o.valueOf() && (o = zn(a, 1))),
                    n.fixedWeekCount)
                  ) {
                    let i = t.startOfWeek(t.startOfMonth(e1(e.end, -1))),
                      s = Math.ceil(
                        (function qo(n, t) {
                          return w1(n, t) / 7;
                        })(i, o),
                      );
                    o = zn(o, 6 - s);
                  }
                  return { start: c, end: o };
                })({ currentRange: o, snapToWeek: /^(year|month)$/.test(e), fixedWeekCount: a.fixedWeekCount, dateEnv: a.dateEnv });
              }
            },
          },
          dayGridDay: { type: 'dayGrid', duration: { days: 1 } },
          dayGridWeek: { type: 'dayGrid', duration: { weeks: 1 } },
          dayGridMonth: { type: 'dayGrid', duration: { months: 1 }, fixedWeekCount: !0 },
          dayGridYear: { type: 'dayGrid', duration: { years: 1 } },
        },
      });
      class Ws extends Ia {
        getKeyInfo() {
          return { allDay: {}, timed: {} };
        }
        getKeysForDateSpan(t) {
          return t.allDay ? ['allDay'] : ['timed'];
        }
        getKeysForEventDef(t) {
          return t.allDay
            ? (function Ca(n) {
                return 'background' === n.ui.display || 'inverse-background' === n.ui.display;
              })(t)
              ? ['timed', 'allDay']
              : ['allDay']
            : ['timed'];
        }
      }
      const qs = U({ hour: 'numeric', minute: '2-digit', omitZeroMinute: !0, meridiem: 'short' });
      function m5(n) {
        let t = ['fc-timegrid-slot', 'fc-timegrid-slot-label', n.isLabeled ? 'fc-scrollgrid-shrink' : 'fc-timegrid-slot-minor'];
        return m(v1.Consumer, null, e => {
          if (!n.isLabeled) return m('td', { className: t.join(' '), 'data-time': n.isoTimeStr });
          let { dateEnv: c, options: o, viewApi: a } = e,
            i = null == o.slotLabelFormat ? qs : Array.isArray(o.slotLabelFormat) ? U(o.slotLabelFormat[0]) : U(o.slotLabelFormat),
            s = { level: 0, time: n.time, date: c.toDate(n.date), view: a, text: c.format(n.date, i) };
          return m(
            l1,
            {
              elTag: 'td',
              elClasses: t,
              elAttrs: { 'data-time': n.isoTimeStr },
              renderProps: s,
              generatorName: 'slotLabelContent',
              customGenerator: o.slotLabelContent,
              defaultGenerator: Ys,
              classNameGenerator: o.slotLabelClassNames,
              didMount: o.slotLabelDidMount,
              willUnmount: o.slotLabelWillUnmount,
            },
            l =>
              m(
                'div',
                { className: 'fc-timegrid-slot-label-frame fc-scrollgrid-shrink-frame' },
                m(l, { elTag: 'div', elClasses: ['fc-timegrid-slot-label-cushion', 'fc-scrollgrid-shrink-cushion'] }),
              ),
          );
        });
      }
      function Ys(n) {
        return n.text;
      }
      class Zs extends T {
        render() {
          return this.props.slatMetas.map(t => m('tr', { key: t.key }, m(m5, Object.assign({}, t))));
        }
      }
      const $s = U({ week: 'short' });
      class Xs extends h1 {
        constructor() {
          super(...arguments),
            (this.allDaySplitter = new Ws()),
            (this.headerElRef = { current: null }),
            (this.rootElRef = { current: null }),
            (this.scrollerElRef = { current: null }),
            (this.state = { slatCoords: null }),
            (this.handleScrollTopRequest = t => {
              let e = this.scrollerElRef.current;
              e && (e.scrollTop = t);
            }),
            (this.renderHeadAxis = (t, e = '') => {
              let { options: c } = this.context,
                { dateProfile: o } = this.props,
                a = o.renderRange,
                s = 1 === w1(a.start, a.end) ? t3(this.context, a.start, 'week') : {};
              return c.weekNumbers && 'day' === t
                ? m(
                    R6,
                    {
                      elTag: 'th',
                      elClasses: ['fc-timegrid-axis', 'fc-scrollgrid-shrink'],
                      elAttrs: { 'aria-hidden': !0 },
                      date: a.start,
                      defaultFormat: $s,
                    },
                    l =>
                      m(
                        'div',
                        {
                          className: ['fc-timegrid-axis-frame', 'fc-scrollgrid-shrink-frame', 'fc-timegrid-axis-frame-liquid'].join(' '),
                          style: { height: e },
                        },
                        m(l, {
                          elTag: 'a',
                          elClasses: ['fc-timegrid-axis-cushion', 'fc-scrollgrid-shrink-cushion', 'fc-scrollgrid-sync-inner'],
                          elAttrs: s,
                        }),
                      ),
                  )
                : m(
                    'th',
                    { 'aria-hidden': !0, className: 'fc-timegrid-axis' },
                    m('div', { className: 'fc-timegrid-axis-frame', style: { height: e } }),
                  );
            }),
            (this.renderTableRowAxis = t => {
              let { options: e, viewApi: c } = this.context;
              return m(
                l1,
                {
                  elTag: 'td',
                  elClasses: ['fc-timegrid-axis', 'fc-scrollgrid-shrink'],
                  elAttrs: { 'aria-hidden': !0 },
                  renderProps: { text: e.allDayText, view: c },
                  generatorName: 'allDayContent',
                  customGenerator: e.allDayContent,
                  defaultGenerator: Js,
                  classNameGenerator: e.allDayClassNames,
                  didMount: e.allDayDidMount,
                  willUnmount: e.allDayWillUnmount,
                },
                a =>
                  m(
                    'div',
                    {
                      className: [
                        'fc-timegrid-axis-frame',
                        'fc-scrollgrid-shrink-frame',
                        null == t ? ' fc-timegrid-axis-frame-liquid' : '',
                      ].join(' '),
                      style: { height: t },
                    },
                    m(a, {
                      elTag: 'span',
                      elClasses: ['fc-timegrid-axis-cushion', 'fc-scrollgrid-shrink-cushion', 'fc-scrollgrid-sync-inner'],
                    }),
                  ),
              );
            }),
            (this.handleSlatCoords = t => {
              this.setState({ slatCoords: t });
            });
        }
        renderSimpleLayout(t, e, c) {
          let { context: o, props: a } = this,
            i = [],
            s = a3(o.options);
          return (
            t &&
              i.push({
                type: 'header',
                key: 'header',
                isSticky: s,
                chunk: { elRef: this.headerElRef, tableClassName: 'fc-col-header', rowContent: t },
              }),
            e &&
              (i.push({ type: 'body', key: 'all-day', chunk: { content: e } }),
              i.push({
                type: 'body',
                key: 'all-day-divider',
                outerContent: m(
                  'tr',
                  { role: 'presentation', className: 'fc-scrollgrid-section' },
                  m('td', { className: 'fc-timegrid-divider ' + o.theme.getClass('tableCellShaded') }),
                ),
              })),
            i.push({
              type: 'body',
              key: 'body',
              liquid: !0,
              expandRows: !!o.options.expandRows,
              chunk: { scrollerElRef: this.scrollerElRef, content: c },
            }),
            m(
              q2,
              { elRef: this.rootElRef, elClasses: ['fc-timegrid'], viewSpec: o.viewSpec },
              m(b4, { liquid: !a.isHeightAuto && !a.forPrint, collapsibleWidth: a.forPrint, cols: [{ width: 'shrink' }], sections: i }),
            )
          );
        }
        renderHScrollLayout(t, e, c, o, a, i, s) {
          let l = this.context.pluginHooks.scrollGridImpl;
          if (!l) throw new Error('No ScrollGrid implementation');
          let { context: f, props: d } = this,
            h = !d.forPrint && a3(f.options),
            g = !d.forPrint && L6(f.options),
            u = [];
          t &&
            u.push({
              type: 'header',
              key: 'header',
              isSticky: h,
              syncRowHeights: !0,
              chunks: [
                { key: 'axis', rowContent: M => m('tr', { role: 'presentation' }, this.renderHeadAxis('day', M.rowSyncHeights[0])) },
                { key: 'cols', elRef: this.headerElRef, tableClassName: 'fc-col-header', rowContent: t },
              ],
            }),
            e &&
              (u.push({
                type: 'body',
                key: 'all-day',
                syncRowHeights: !0,
                chunks: [
                  { key: 'axis', rowContent: M => m('tr', { role: 'presentation' }, this.renderTableRowAxis(M.rowSyncHeights[0])) },
                  { key: 'cols', content: e },
                ],
              }),
              u.push({
                key: 'all-day-divider',
                type: 'body',
                outerContent: m(
                  'tr',
                  { role: 'presentation', className: 'fc-scrollgrid-section' },
                  m('td', { colSpan: 2, className: 'fc-timegrid-divider ' + f.theme.getClass('tableCellShaded') }),
                ),
              }));
          let C = f.options.nowIndicator;
          return (
            u.push({
              type: 'body',
              key: 'body',
              liquid: !0,
              expandRows: !!f.options.expandRows,
              chunks: [
                {
                  key: 'axis',
                  content: M =>
                    m(
                      'div',
                      { className: 'fc-timegrid-axis-chunk' },
                      m(
                        'table',
                        { 'aria-hidden': !0, style: { height: M.expandRows ? M.clientHeight : '' } },
                        M.tableColGroupNode,
                        m('tbody', null, m(Zs, { slatMetas: i })),
                      ),
                      m(
                        'div',
                        { className: 'fc-timegrid-now-indicator-container' },
                        m(n3, { unit: C ? 'minute' : 'day' }, v => {
                          let _ = C && s && s.safeComputeTop(v);
                          return 'number' == typeof _
                            ? m(P4, { elClasses: ['fc-timegrid-now-indicator-arrow'], elStyle: { top: _ }, isAxis: !0, date: v })
                            : null;
                        }),
                      ),
                    ),
                },
                { key: 'cols', scrollerElRef: this.scrollerElRef, content: c },
              ],
            }),
            g &&
              u.push({
                key: 'footer',
                type: 'footer',
                isSticky: !0,
                chunks: [
                  { key: 'axis', content: _4 },
                  { key: 'cols', content: _4 },
                ],
              }),
            m(
              q2,
              { elRef: this.rootElRef, elClasses: ['fc-timegrid'], viewSpec: f.viewSpec },
              m(l, {
                liquid: !d.isHeightAuto && !d.forPrint,
                forPrint: d.forPrint,
                collapsibleWidth: !1,
                colGroups: [{ width: 'shrink', cols: [{ width: 'shrink' }] }, { cols: [{ span: o, minWidth: a }] }],
                sections: u,
              }),
            )
          );
        }
        getAllDayMaxEventProps() {
          let { dayMaxEvents: t, dayMaxEventRows: e } = this.context.options;
          return (!0 === t || !0 === e) && ((t = void 0), (e = 5)), { dayMaxEvents: t, dayMaxEventRows: e };
        }
      }
      function Js(n) {
        return n.text;
      }
      class Ks {
        constructor(t, e, c) {
          (this.positions = t), (this.dateProfile = e), (this.slotDuration = c);
        }
        safeComputeTop(t) {
          let { dateProfile: e } = this;
          if (_1(e.currentRange, t)) {
            let c = V(t),
              o = t.valueOf() - c.valueOf();
            if (o >= r1(e.slotMinTime) && o < r1(e.slotMaxTime)) return this.computeTimeTop(L(o));
          }
          return null;
        }
        computeDateTop(t, e) {
          return e || (e = V(t)), this.computeTimeTop(L(t.valueOf() - e.valueOf()));
        }
        computeTimeTop(t) {
          let i,
            s,
            { positions: e, dateProfile: c } = this,
            o = e.els.length,
            a = (t.milliseconds - r1(c.slotMinTime)) / r1(this.slotDuration);
          return (
            (a = Math.max(0, a)),
            (a = Math.min(o, a)),
            (i = Math.floor(a)),
            (i = Math.min(i, o - 1)),
            (s = a - i),
            e.tops[i] + e.getHeight(i) * s
          );
        }
      }
      class tl extends T {
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            { slatElRefs: o } = t;
          return m(
            'tbody',
            null,
            t.slatMetas.map((a, i) => {
              let s = { time: a.time, date: e.dateEnv.toDate(a.date), view: e.viewApi };
              return m(
                'tr',
                { key: a.key, ref: o.createRef(a.key) },
                t.axis && m(m5, Object.assign({}, a)),
                m(l1, {
                  elTag: 'td',
                  elClasses: ['fc-timegrid-slot', 'fc-timegrid-slot-lane', !a.isLabeled && 'fc-timegrid-slot-minor'],
                  elAttrs: { 'data-time': a.isoTimeStr },
                  renderProps: s,
                  generatorName: 'slotLaneContent',
                  customGenerator: c.slotLaneContent,
                  classNameGenerator: c.slotLaneClassNames,
                  didMount: c.slotLaneDidMount,
                  willUnmount: c.slotLaneWillUnmount,
                }),
              );
            }),
          );
        }
      }
      class el extends T {
        constructor() {
          super(...arguments), (this.rootElRef = { current: null }), (this.slatElRefs = new b1());
        }
        render() {
          let { props: t, context: e } = this;
          return m(
            'div',
            { ref: this.rootElRef, className: 'fc-timegrid-slots' },
            m(
              'table',
              {
                'aria-hidden': !0,
                className: e.theme.getClass('table'),
                style: { minWidth: t.tableMinWidth, width: t.clientWidth, height: t.minHeight },
              },
              t.tableColGroupNode,
              m(tl, { slatElRefs: this.slatElRefs, axis: t.axis, slatMetas: t.slatMetas }),
            ),
          );
        }
        componentDidMount() {
          this.updateSizing();
        }
        componentDidUpdate() {
          this.updateSizing();
        }
        componentWillUnmount() {
          this.props.onCoords && this.props.onCoords(null);
        }
        updateSizing() {
          let { context: t, props: e } = this;
          e.onCoords &&
            null !== e.clientWidth &&
            this.rootElRef.current.offsetHeight &&
            e.onCoords(
              new Ks(
                new X1(
                  this.rootElRef.current,
                  (function nl(n, t) {
                    return t.map(e => n[e.key]);
                  })(this.slatElRefs.currentMap, e.slatMetas),
                  !1,
                  !0,
                ),
                this.props.dateProfile,
                t.options.slotDuration,
              ),
            );
        }
      }
      function m2(n, t) {
        let c,
          e = [];
        for (c = 0; c < t; c += 1) e.push([]);
        if (n) for (c = 0; c < n.length; c += 1) e[n[c].col].push(n[c]);
        return e;
      }
      function p5(n, t) {
        let e = [];
        if (n) {
          for (let c = 0; c < t; c += 1) e[c] = { affectedInstances: n.affectedInstances, isEvent: n.isEvent, segs: [] };
          for (let c of n.segs) e[c.col].segs.push(c);
        } else for (let c = 0; c < t; c += 1) e[c] = null;
        return e;
      }
      class cl extends T {
        render() {
          let { props: t } = this;
          return m(
            T6,
            {
              elClasses: ['fc-timegrid-more-link'],
              elStyle: { top: t.top, bottom: t.bottom },
              allDayDate: null,
              moreCnt: t.hiddenSegs.length,
              allSegs: t.hiddenSegs,
              hiddenSegs: t.hiddenSegs,
              extraDateSpan: t.extraDateSpan,
              dateProfile: t.dateProfile,
              todayRange: t.todayRange,
              popoverContent: () => _5(t.hiddenSegs, t),
              defaultGenerator: ol,
              forceTimed: !0,
            },
            e => m(e, { elTag: 'div', elClasses: ['fc-timegrid-more-link-inner', 'fc-sticky'] }),
          );
        }
      }
      function ol(n) {
        return n.shortText;
      }
      function C5(n, t) {
        if (!n) return [[], 0];
        let { level: e, lateralStart: c, lateralEnd: o } = n,
          a = c,
          i = [];
        for (; a < o; ) i.push(t(e, a)), (a += 1);
        return i.sort(il), [i.map(sl), i[0][1]];
      }
      function il(n, t) {
        return t[1] - n[1];
      }
      function sl(n) {
        return n[0];
      }
      function fl(n) {
        let t = [];
        const e = D4(
          (o, a, i) => j1(o),
          (o, a, i) => {
            let s = Object.assign(Object.assign({}, o), { levelCoord: a, stackDepth: i, stackForward: 0 });
            return t.push(s), (s.stackForward = c(o.nextLevelNodes, a + o.thickness, i + 1) + 1);
          },
        );
        function c(o, a, i) {
          let s = 0;
          for (let l of o) s = Math.max(e(l, a, i), s);
          return s;
        }
        return c(n, 0, 0), t;
      }
      function D4(n, t) {
        const e = {};
        return (...c) => {
          let o = n(...c);
          return o in e ? e[o] : (e[o] = t(...c));
        };
      }
      function v5(n, t, e = null, c = 0) {
        let o = [];
        if (e)
          for (let a = 0; a < n.length; a += 1) {
            let i = n[a],
              s = e.computeDateTop(i.start, t),
              l = Math.max(s + (c || 0), e.computeDateTop(i.end, t));
            o.push({ start: Math.round(s), end: Math.round(l) });
          }
        return o;
      }
      const gl = U({ hour: 'numeric', minute: '2-digit', meridiem: !1 });
      class M5 extends T {
        render() {
          return m(
            D6,
            Object.assign({}, this.props, {
              elClasses: ['fc-timegrid-event', 'fc-v-event', this.props.isShort && 'fc-timegrid-event-short'],
              defaultTimeFormat: gl,
            }),
          );
        }
      }
      class hl extends T {
        constructor() {
          super(...arguments), (this.sortEventSegs = x(i6));
        }
        render() {
          let { props: t, context: e } = this,
            { options: c } = e,
            o = c.selectMirror,
            a = (t.eventDrag && t.eventDrag.segs) || (t.eventResize && t.eventResize.segs) || (o && t.dateSelectionSegs) || [],
            i = (t.eventDrag && t.eventDrag.affectedInstances) || (t.eventResize && t.eventResize.affectedInstances) || {},
            s = this.sortEventSegs(t.fgEventSegs, c.eventOrder);
          return m(
            z4,
            {
              elTag: 'td',
              elRef: t.elRef,
              elClasses: ['fc-timegrid-col', ...(t.extraClassNames || [])],
              elAttrs: Object.assign({ role: 'gridcell' }, t.extraDataAttrs),
              date: t.date,
              dateProfile: t.dateProfile,
              todayRange: t.todayRange,
              extraRenderProps: t.extraRenderProps,
            },
            l =>
              m(
                'div',
                { className: 'fc-timegrid-col-frame' },
                m(
                  'div',
                  { className: 'fc-timegrid-col-bg' },
                  this.renderFillSegs(t.businessHourSegs, 'non-business'),
                  this.renderFillSegs(t.bgEventSegs, 'bg-event'),
                  this.renderFillSegs(t.dateSelectionSegs, 'highlight'),
                ),
                m('div', { className: 'fc-timegrid-col-events' }, this.renderFgSegs(s, i, !1, !1, !1)),
                m('div', { className: 'fc-timegrid-col-events' }, this.renderFgSegs(a, {}, !!t.eventDrag, !!t.eventResize, !!o, 'mirror')),
                m('div', { className: 'fc-timegrid-now-indicator-container' }, this.renderNowIndicator(t.nowIndicatorSegs)),
                y4(c) && m(l, { elTag: 'div', elClasses: ['fc-timegrid-col-misc'] }),
              ),
          );
        }
        renderFgSegs(t, e, c, o, a, i) {
          let { props: s } = this;
          return s.forPrint ? _5(t, s) : this.renderPositionedFgSegs(t, e, c, o, a, i);
        }
        renderPositionedFgSegs(t, e, c, o, a, i) {
          let { eventMaxStack: s, eventShortHeight: l, eventOrderStrict: f, eventMinHeight: d } = this.context.options,
            { date: h, slatCoords: g, eventSelection: u, todayRange: C, nowDate: M } = this.props,
            v = c || o || a,
            _ = v5(t, h, g, d),
            { segPlacements: P, hiddenGroups: S } = (function ul(n, t, e, c) {
              let o = [],
                a = [];
              for (let f = 0; f < n.length; f += 1) {
                let d = t[f];
                d ? o.push({ index: f, thickness: 1, span: d }) : a.push(n[f]);
              }
              let { segRects: i, hiddenGroups: s } = (function al(n, t, e) {
                  let c = new M6();
                  null != t && (c.strictOrder = t), null != e && (c.maxStackCnt = e);
                  let a = (function Ka(n) {
                      let t = [];
                      for (let e of n) {
                        let c = [],
                          o = { span: e.span, entries: [e] };
                        for (let a of t)
                          m4(a.span, o.span) ? (o = { entries: a.entries.concat(o.entries), span: tr(a.span, o.span) }) : c.push(a);
                        c.push(o), (t = c);
                      }
                      return t;
                    })(c.addSegs(n)),
                    i = (function rl(n) {
                      const { entriesByLevel: t } = n,
                        e = D4(
                          (c, o) => c + ':' + o,
                          (c, o) => {
                            let a = (function ll(n, t, e) {
                                let { levelCoords: c, entriesByLevel: o } = n,
                                  a = o[t][e],
                                  i = c[t] + a.thickness,
                                  s = c.length,
                                  l = t;
                                for (; l < s && c[l] < i; l += 1);
                                for (; l < s; l += 1) {
                                  let d,
                                    f = o[l],
                                    h = C4(f, a.span.start, h4),
                                    g = h[0] + h[1],
                                    u = g;
                                  for (; (d = f[u]) && d.span.start < a.span.end; ) u += 1;
                                  if (g < u) return { level: l, lateralStart: g, lateralEnd: u };
                                }
                                return null;
                              })(n, c, o),
                              i = C5(a, e),
                              s = t[c][o];
                            return [Object.assign(Object.assign({}, s), { nextLevelNodes: i[0] }), s.thickness + i[1]];
                          },
                        );
                      return C5(t.length ? { level: 0, lateralStart: 0, lateralEnd: t[0].length } : null, e)[0];
                    })(c);
                  return (
                    (i = (function dl(n, t) {
                      const e = D4(
                        (c, o, a) => j1(c),
                        (c, o, a) => {
                          let d,
                            { nextLevelNodes: i, thickness: s } = c,
                            l = s + a,
                            f = s / l,
                            h = [];
                          if (i.length)
                            for (let u of i)
                              if (void 0 === d) {
                                let C = e(u, o, l);
                                (d = C[0]), h.push(C[1]);
                              } else {
                                let C = e(u, d, 0);
                                h.push(C[1]);
                              }
                          else d = t;
                          let g = (d - o) * f;
                          return [d - g, Object.assign(Object.assign({}, c), { thickness: g, nextLevelNodes: h })];
                        },
                      );
                      return n.map(c => e(c, 0, 0)[1]);
                    })(i, 1)),
                    { segRects: fl(i), hiddenGroups: a }
                  );
                })(o, e, c),
                l = [];
              for (let f of i) l.push({ seg: n[f.index], rect: f });
              for (let f of a) l.push({ seg: f, rect: null });
              return { segPlacements: l, hiddenGroups: s };
            })(t, _, f, s);
          return m(
            F,
            null,
            this.renderHiddenGroups(S, t),
            P.map(k => {
              let { seg: G, rect: R } = k,
                j = G.eventRange.instance.instanceId,
                H = v || !(e[j] || !R),
                L1 = H4(R && R.span),
                P2 = !v && R ? this.computeSegHStyle(R) : { left: 0, right: 0 },
                gM = !!R && R.span.end - R.span.start < l;
              return m(
                'div',
                {
                  className: 'fc-timegrid-event-harness' + (R && R.stackForward > 0 ? ' fc-timegrid-event-harness-inset' : ''),
                  key: i || j,
                  style: Object.assign(Object.assign({ visibility: H ? '' : 'hidden' }, L1), P2),
                },
                m(
                  M5,
                  Object.assign(
                    { seg: G, isDragging: c, isResizing: o, isDateSelecting: a, isSelected: j === u, isShort: gM },
                    S1(G, C, M),
                  ),
                ),
              );
            }),
          );
        }
        renderHiddenGroups(t, e) {
          let { extraDateSpan: c, dateProfile: o, todayRange: a, nowDate: i, eventSelection: s, eventDrag: l, eventResize: f } = this.props;
          return m(
            F,
            null,
            t.map(d => {
              let h = H4(d.span),
                g = (function ml(n, t) {
                  return n.map(e => t[e.index]);
                })(d.entries, e);
              return m(cl, {
                key: kn(V6(g)),
                hiddenSegs: g,
                top: h.top,
                bottom: h.bottom,
                extraDateSpan: c,
                dateProfile: o,
                todayRange: a,
                nowDate: i,
                eventSelection: s,
                eventDrag: l,
                eventResize: f,
              });
            }),
          );
        }
        renderFillSegs(t, e) {
          let { props: c, context: o } = this,
            i = v5(t, c.date, c.slatCoords, o.options.eventMinHeight).map((s, l) => {
              let f = t[l];
              return m(
                'div',
                { key: l6(f.eventRange), className: 'fc-timegrid-bg-harness', style: H4(s) },
                'bg-event' === e ? m(H6, Object.assign({ seg: f }, S1(f, c.todayRange, c.nowDate))) : N6(e),
              );
            });
          return m(F, null, i);
        }
        renderNowIndicator(t) {
          let { slatCoords: e, date: c } = this.props;
          return e
            ? t.map((o, a) =>
                m(P4, {
                  key: a,
                  elClasses: ['fc-timegrid-now-indicator-line'],
                  elStyle: { top: e.computeDateTop(o.start, c) },
                  isAxis: !1,
                  date: c,
                }),
              )
            : null;
        }
        computeSegHStyle(t) {
          let s,
            l,
            { isRtl: e, options: c } = this.context,
            o = c.slotEventOverlap,
            a = t.levelCoord,
            i = t.levelCoord + t.thickness;
          o && (i = Math.min(1, a + 2 * (i - a))), e ? ((s = 1 - i), (l = a)) : ((s = a), (l = 1 - i));
          let f = { zIndex: t.stackDepth + 1, left: 100 * s + '%', right: 100 * l + '%' };
          return o && !t.stackForward && (f[e ? 'marginLeft' : 'marginRight'] = 20), f;
        }
      }
      function _5(n, { todayRange: t, nowDate: e, eventSelection: c, eventDrag: o, eventResize: a }) {
        let i = (o ? o.affectedInstances : null) || (a ? a.affectedInstances : null) || {};
        return m(
          F,
          null,
          n.map(s => {
            let l = s.eventRange.instance.instanceId;
            return m(
              'div',
              { key: l, style: { visibility: i[l] ? 'hidden' : '' } },
              m(
                M5,
                Object.assign(
                  { seg: s, isDragging: !1, isResizing: !1, isDateSelecting: !1, isSelected: l === c, isShort: !1 },
                  S1(s, t, e),
                ),
              ),
            );
          }),
        );
      }
      function H4(n) {
        return n ? { top: n.start, bottom: -n.end } : { top: '', bottom: '' };
      }
      class pl extends T {
        constructor() {
          super(...arguments),
            (this.splitFgEventSegs = x(m2)),
            (this.splitBgEventSegs = x(m2)),
            (this.splitBusinessHourSegs = x(m2)),
            (this.splitNowIndicatorSegs = x(m2)),
            (this.splitDateSelectionSegs = x(m2)),
            (this.splitEventDrag = x(p5)),
            (this.splitEventResize = x(p5)),
            (this.rootElRef = { current: null }),
            (this.cellElRefs = new b1());
        }
        render() {
          let { props: t, context: e } = this,
            c = e.options.nowIndicator && t.slatCoords && t.slatCoords.safeComputeTop(t.nowDate),
            o = t.cells.length,
            a = this.splitFgEventSegs(t.fgEventSegs, o),
            i = this.splitBgEventSegs(t.bgEventSegs, o),
            s = this.splitBusinessHourSegs(t.businessHourSegs, o),
            l = this.splitNowIndicatorSegs(t.nowIndicatorSegs, o),
            f = this.splitDateSelectionSegs(t.dateSelectionSegs, o),
            d = this.splitEventDrag(t.eventDrag, o),
            h = this.splitEventResize(t.eventResize, o);
          return m(
            'div',
            { className: 'fc-timegrid-cols', ref: this.rootElRef },
            m(
              'table',
              { role: 'presentation', style: { minWidth: t.tableMinWidth, width: t.clientWidth } },
              t.tableColGroupNode,
              m(
                'tbody',
                { role: 'presentation' },
                m(
                  'tr',
                  { role: 'row' },
                  t.axis &&
                    m(
                      'td',
                      { 'aria-hidden': !0, className: 'fc-timegrid-col fc-timegrid-axis' },
                      m(
                        'div',
                        { className: 'fc-timegrid-col-frame' },
                        m(
                          'div',
                          { className: 'fc-timegrid-now-indicator-container' },
                          'number' == typeof c &&
                            m(P4, { elClasses: ['fc-timegrid-now-indicator-arrow'], elStyle: { top: c }, isAxis: !0, date: t.nowDate }),
                        ),
                      ),
                    ),
                  t.cells.map((g, u) =>
                    m(hl, {
                      key: g.key,
                      elRef: this.cellElRefs.createRef(g.key),
                      dateProfile: t.dateProfile,
                      date: g.date,
                      nowDate: t.nowDate,
                      todayRange: t.todayRange,
                      extraRenderProps: g.extraRenderProps,
                      extraDataAttrs: g.extraDataAttrs,
                      extraClassNames: g.extraClassNames,
                      extraDateSpan: g.extraDateSpan,
                      fgEventSegs: a[u],
                      bgEventSegs: i[u],
                      businessHourSegs: s[u],
                      nowIndicatorSegs: l[u],
                      dateSelectionSegs: f[u],
                      eventDrag: d[u],
                      eventResize: h[u],
                      slatCoords: t.slatCoords,
                      eventSelection: t.eventSelection,
                      forPrint: t.forPrint,
                    }),
                  ),
                ),
              ),
            ),
          );
        }
        componentDidMount() {
          this.updateCoords();
        }
        componentDidUpdate() {
          this.updateCoords();
        }
        updateCoords() {
          let { props: t } = this;
          t.onColCoords &&
            null !== t.clientWidth &&
            t.onColCoords(
              new X1(
                this.rootElRef.current,
                (function Cl(n, t) {
                  return t.map(e => n[e.key]);
                })(this.cellElRefs.currentMap, t.cells),
                !0,
                !1,
              ),
            );
        }
      }
      class vl extends h1 {
        constructor() {
          super(...arguments),
            (this.processSlotOptions = x(Ml)),
            (this.state = { slatCoords: null }),
            (this.handleRootEl = t => {
              t
                ? this.context.registerInteractiveComponent(this, { el: t, isHitComboAllowed: this.props.isHitComboAllowed })
                : this.context.unregisterInteractiveComponent(this);
            }),
            (this.handleScrollRequest = t => {
              let { onScrollTopRequest: e } = this.props,
                { slatCoords: c } = this.state;
              if (e && c) {
                if (t.time) {
                  let o = c.computeTimeTop(t.time);
                  (o = Math.ceil(o)), o && (o += 1), e(o);
                }
                return !0;
              }
              return !1;
            }),
            (this.handleColCoords = t => {
              this.colCoords = t;
            }),
            (this.handleSlatCoords = t => {
              this.setState({ slatCoords: t }), this.props.onSlatCoords && this.props.onSlatCoords(t);
            });
        }
        render() {
          let { props: t, state: e } = this;
          return m(
            'div',
            { className: 'fc-timegrid-body', ref: this.handleRootEl, style: { width: t.clientWidth, minWidth: t.tableMinWidth } },
            m(el, {
              axis: t.axis,
              dateProfile: t.dateProfile,
              slatMetas: t.slatMetas,
              clientWidth: t.clientWidth,
              minHeight: t.expandRows ? t.clientHeight : '',
              tableMinWidth: t.tableMinWidth,
              tableColGroupNode: t.axis ? t.tableColGroupNode : null,
              onCoords: this.handleSlatCoords,
            }),
            m(pl, {
              cells: t.cells,
              axis: t.axis,
              dateProfile: t.dateProfile,
              businessHourSegs: t.businessHourSegs,
              bgEventSegs: t.bgEventSegs,
              fgEventSegs: t.fgEventSegs,
              dateSelectionSegs: t.dateSelectionSegs,
              eventSelection: t.eventSelection,
              eventDrag: t.eventDrag,
              eventResize: t.eventResize,
              todayRange: t.todayRange,
              nowDate: t.nowDate,
              nowIndicatorSegs: t.nowIndicatorSegs,
              clientWidth: t.clientWidth,
              tableMinWidth: t.tableMinWidth,
              tableColGroupNode: t.tableColGroupNode,
              slatCoords: e.slatCoords,
              onColCoords: this.handleColCoords,
              forPrint: t.forPrint,
            }),
          );
        }
        componentDidMount() {
          this.scrollResponder = this.context.createScrollResponder(this.handleScrollRequest);
        }
        componentDidUpdate(t) {
          this.scrollResponder.update(t.dateProfile !== this.props.dateProfile);
        }
        componentWillUnmount() {
          this.scrollResponder.detach();
        }
        queryHit(t, e) {
          let { dateEnv: c, options: o } = this.context,
            { colCoords: a } = this,
            { dateProfile: i } = this.props,
            { slatCoords: s } = this.state,
            { snapDuration: l, snapsPerSlot: f } = this.processSlotOptions(this.props.slotDuration, o.snapDuration),
            d = a.leftToIndex(t),
            h = s.positions.topToIndex(e);
          if (null != d && null != h) {
            let g = this.props.cells[d],
              u = s.positions.tops[h],
              C = s.positions.getHeight(h),
              v = Math.floor(((e - u) / C) * f),
              P = this.props.cells[d].date,
              S = R3(
                i.slotMinTime,
                (function Uo(n, t) {
                  return { years: n.years * t, months: n.months * t, days: n.days * t, milliseconds: n.milliseconds * t };
                })(l, h * f + v),
              ),
              k = c.add(P, S),
              G = c.add(k, l);
            return {
              dateProfile: i,
              dateSpan: Object.assign({ range: { start: k, end: G }, allDay: !1 }, g.extraDateSpan),
              dayEl: a.els[d],
              rect: { left: a.lefts[d], right: a.rights[d], top: u, bottom: u + C },
              layer: 0,
            };
          }
          return null;
        }
      }
      function Ml(n, t) {
        let e = t || n,
          c = T3(n, e);
        return null === c && ((e = n), (c = 1)), { snapDuration: e, snapsPerSlot: c };
      }
      class _l extends w6 {
        sliceRange(t, e) {
          let c = [];
          for (let o = 0; o < e.length; o += 1) {
            let a = V1(t, e[o]);
            a &&
              c.push({
                start: a.start,
                end: a.end,
                isStart: a.start.valueOf() === t.start.valueOf(),
                isEnd: a.end.valueOf() === t.end.valueOf(),
                col: o,
              });
          }
          return c;
        }
      }
      class bl extends h1 {
        constructor() {
          super(...arguments), (this.buildDayRanges = x(Ol)), (this.slicer = new _l()), (this.timeColsRef = { current: null });
        }
        render() {
          let { props: t, context: e } = this,
            { dateProfile: c, dayTableModel: o } = t,
            { nowIndicator: a, nextDayThreshold: i } = e.options,
            s = this.buildDayRanges(o, c, e.dateEnv);
          return m(n3, { unit: a ? 'minute' : 'day' }, (l, f) =>
            m(
              vl,
              Object.assign({ ref: this.timeColsRef }, this.slicer.sliceProps(t, c, null, e, s), {
                forPrint: t.forPrint,
                axis: t.axis,
                dateProfile: c,
                slatMetas: t.slatMetas,
                slotDuration: t.slotDuration,
                cells: o.cells[0],
                tableColGroupNode: t.tableColGroupNode,
                tableMinWidth: t.tableMinWidth,
                clientWidth: t.clientWidth,
                clientHeight: t.clientHeight,
                expandRows: t.expandRows,
                nowDate: l,
                nowIndicatorSegs: a && this.slicer.sliceNowDate(l, c, i, e, s),
                todayRange: f,
                onScrollTopRequest: t.onScrollTopRequest,
                onSlatCoords: t.onSlatCoords,
              }),
            ),
          );
        }
      }
      function Ol(n, t, e) {
        let c = [];
        for (let o of n.headerDates) c.push({ start: e.add(o, t.slotMinTime), end: e.add(o, t.slotMaxTime) });
        return c;
      }
      const b5 = [{ hours: 1 }, { minutes: 30 }, { minutes: 15 }, { seconds: 30 }, { seconds: 15 }];
      function Pl(n, t, e, c, o) {
        let a = new Date(0),
          i = n,
          s = L(0),
          l =
            e ||
            (function zl(n) {
              let t, e, c;
              for (t = b5.length - 1; t >= 0; t -= 1) if (((e = L(b5[t])), (c = T3(e, n)), null !== c && c > 1)) return e;
              return n;
            })(c),
          f = [];
        for (; r1(i) < r1(t); ) {
          let d = o.add(a, i),
            h = null !== T3(s, l);
          f.push({ date: d, time: i, key: d.toISOString(), isoTimeStr: o9(d), isLabeled: h }), (i = R3(i, c)), (s = R3(s, c));
        }
        return f;
      }
      function xl(n, t) {
        let e = new y6(n.renderRange, t);
        return new x6(e, !1);
      }
      S3(
        '.fc-v-event{background-color:var(--fc-event-bg-color);border:1px solid var(--fc-event-border-color);display:block}.fc-v-event .fc-event-main{color:var(--fc-event-text-color);height:100%}.fc-v-event .fc-event-main-frame{display:flex;flex-direction:column;height:100%}.fc-v-event .fc-event-time{flex-grow:0;flex-shrink:0;max-height:100%;overflow:hidden}.fc-v-event .fc-event-title-container{flex-grow:1;flex-shrink:1;min-height:0}.fc-v-event .fc-event-title{bottom:0;max-height:100%;overflow:hidden;top:0}.fc-v-event:not(.fc-event-start){border-top-left-radius:0;border-top-right-radius:0;border-top-width:0}.fc-v-event:not(.fc-event-end){border-bottom-left-radius:0;border-bottom-right-radius:0;border-bottom-width:0}.fc-v-event.fc-event-selected:before{left:-10px;right:-10px}.fc-v-event .fc-event-resizer-start{cursor:n-resize}.fc-v-event .fc-event-resizer-end{cursor:s-resize}.fc-v-event:not(.fc-event-selected) .fc-event-resizer{height:var(--fc-event-resizer-thickness);left:0;right:0}.fc-v-event:not(.fc-event-selected) .fc-event-resizer-start{top:calc(var(--fc-event-resizer-thickness)/-2)}.fc-v-event:not(.fc-event-selected) .fc-event-resizer-end{bottom:calc(var(--fc-event-resizer-thickness)/-2)}.fc-v-event.fc-event-selected .fc-event-resizer{left:50%;margin-left:calc(var(--fc-event-resizer-dot-total-width)/-2)}.fc-v-event.fc-event-selected .fc-event-resizer-start{top:calc(var(--fc-event-resizer-dot-total-width)/-2)}.fc-v-event.fc-event-selected .fc-event-resizer-end{bottom:calc(var(--fc-event-resizer-dot-total-width)/-2)}.fc .fc-timegrid .fc-daygrid-body{z-index:2}.fc .fc-timegrid-divider{padding:0 0 2px}.fc .fc-timegrid-body{min-height:100%;position:relative;z-index:1}.fc .fc-timegrid-axis-chunk{position:relative}.fc .fc-timegrid-axis-chunk>table,.fc .fc-timegrid-slots{position:relative;z-index:1}.fc .fc-timegrid-slot{border-bottom:0;height:1.5em}.fc .fc-timegrid-slot:empty:before{content:"\\00a0"}.fc .fc-timegrid-slot-minor{border-top-style:dotted}.fc .fc-timegrid-slot-label-cushion{display:inline-block;white-space:nowrap}.fc .fc-timegrid-slot-label{vertical-align:middle}.fc .fc-timegrid-axis-cushion,.fc .fc-timegrid-slot-label-cushion{padding:0 4px}.fc .fc-timegrid-axis-frame-liquid{height:100%}.fc .fc-timegrid-axis-frame{align-items:center;display:flex;justify-content:flex-end;overflow:hidden}.fc .fc-timegrid-axis-cushion{flex-shrink:0;max-width:60px}.fc-direction-ltr .fc-timegrid-slot-label-frame{text-align:right}.fc-direction-rtl .fc-timegrid-slot-label-frame{text-align:left}.fc-liquid-hack .fc-timegrid-axis-frame-liquid{bottom:0;height:auto;left:0;position:absolute;right:0;top:0}.fc .fc-timegrid-col.fc-day-today{background-color:var(--fc-today-bg-color)}.fc .fc-timegrid-col-frame{min-height:100%;position:relative}.fc-media-screen.fc-liquid-hack .fc-timegrid-col-frame{bottom:0;height:auto;left:0;position:absolute;right:0;top:0}.fc-media-screen .fc-timegrid-cols{bottom:0;left:0;position:absolute;right:0;top:0}.fc-media-screen .fc-timegrid-cols>table{height:100%}.fc-media-screen .fc-timegrid-col-bg,.fc-media-screen .fc-timegrid-col-events,.fc-media-screen .fc-timegrid-now-indicator-container{left:0;position:absolute;right:0;top:0}.fc .fc-timegrid-col-bg{z-index:2}.fc .fc-timegrid-col-bg .fc-non-business{z-index:1}.fc .fc-timegrid-col-bg .fc-bg-event{z-index:2}.fc .fc-timegrid-col-bg .fc-highlight{z-index:3}.fc .fc-timegrid-bg-harness{left:0;position:absolute;right:0}.fc .fc-timegrid-col-events{z-index:3}.fc .fc-timegrid-now-indicator-container{bottom:0;overflow:hidden}.fc-direction-ltr .fc-timegrid-col-events{margin:0 2.5% 0 2px}.fc-direction-rtl .fc-timegrid-col-events{margin:0 2px 0 2.5%}.fc-timegrid-event-harness{position:absolute}.fc-timegrid-event-harness>.fc-timegrid-event{bottom:0;left:0;position:absolute;right:0;top:0}.fc-timegrid-event-harness-inset .fc-timegrid-event,.fc-timegrid-event.fc-event-mirror,.fc-timegrid-more-link{box-shadow:0 0 0 1px var(--fc-page-bg-color)}.fc-timegrid-event,.fc-timegrid-more-link{border-radius:3px;font-size:var(--fc-small-font-size)}.fc-timegrid-event{margin-bottom:1px}.fc-timegrid-event .fc-event-main{padding:1px 1px 0}.fc-timegrid-event .fc-event-time{font-size:var(--fc-small-font-size);margin-bottom:1px;white-space:nowrap}.fc-timegrid-event-short .fc-event-main-frame{flex-direction:row;overflow:hidden}.fc-timegrid-event-short .fc-event-time:after{content:"\\00a0-\\00a0"}.fc-timegrid-event-short .fc-event-title{font-size:var(--fc-small-font-size)}.fc-timegrid-more-link{background:var(--fc-more-link-bg-color);color:var(--fc-more-link-text-color);cursor:pointer;margin-bottom:1px;position:absolute;z-index:9999}.fc-timegrid-more-link-inner{padding:3px 2px;top:0}.fc-direction-ltr .fc-timegrid-more-link{right:0}.fc-direction-rtl .fc-timegrid-more-link{left:0}.fc .fc-timegrid-now-indicator-arrow,.fc .fc-timegrid-now-indicator-line{pointer-events:none}.fc .fc-timegrid-now-indicator-line{border-color:var(--fc-now-indicator-color);border-style:solid;border-width:1px 0 0;left:0;position:absolute;right:0;z-index:4}.fc .fc-timegrid-now-indicator-arrow{border-color:var(--fc-now-indicator-color);border-style:solid;margin-top:-5px;position:absolute;z-index:4}.fc-direction-ltr .fc-timegrid-now-indicator-arrow{border-bottom-color:transparent;border-top-color:transparent;border-width:5px 0 5px 6px;left:0}.fc-direction-rtl .fc-timegrid-now-indicator-arrow{border-bottom-color:transparent;border-top-color:transparent;border-width:5px 6px 5px 0;right:0}',
      );
      var kl = O1({
        name: '@fullcalendar/timegrid',
        initialView: 'timeGridWeek',
        optionRefiners: { allDaySlot: Boolean },
        views: {
          timeGrid: {
            component: class yl extends Xs {
              constructor() {
                super(...arguments), (this.buildTimeColsModel = x(xl)), (this.buildSlatMetas = x(Pl));
              }
              render() {
                let { options: t, dateEnv: e, dateProfileGenerator: c } = this.context,
                  { props: o } = this,
                  { dateProfile: a } = o,
                  i = this.buildTimeColsModel(a, c),
                  s = this.allDaySplitter.splitProps(o),
                  l = this.buildSlatMetas(a.slotMinTime, a.slotMaxTime, t.slotLabelInterval, t.slotDuration, e),
                  { dayMinWidth: f } = t,
                  d = !f,
                  h = f,
                  g =
                    t.dayHeaders &&
                    m(z6, { dates: i.headerDates, dateProfile: a, datesRepDistinctDays: !0, renderIntro: d ? this.renderHeadAxis : null }),
                  u =
                    !1 !== t.allDaySlot &&
                    (M =>
                      m(
                        h5,
                        Object.assign(
                          {},
                          s.allDay,
                          {
                            dateProfile: a,
                            dayTableModel: i,
                            nextDayThreshold: t.nextDayThreshold,
                            tableMinWidth: M.tableMinWidth,
                            colGroupNode: M.tableColGroupNode,
                            renderRowIntro: d ? this.renderTableRowAxis : null,
                            showWeekNumbers: !1,
                            expandRows: !1,
                            headerAlignElRef: this.headerElRef,
                            clientWidth: M.clientWidth,
                            clientHeight: M.clientHeight,
                            forPrint: o.forPrint,
                          },
                          this.getAllDayMaxEventProps(),
                        ),
                      )),
                  C = M =>
                    m(
                      bl,
                      Object.assign({}, s.timed, {
                        dayTableModel: i,
                        dateProfile: a,
                        axis: d,
                        slotDuration: t.slotDuration,
                        slatMetas: l,
                        forPrint: o.forPrint,
                        tableColGroupNode: M.tableColGroupNode,
                        tableMinWidth: M.tableMinWidth,
                        clientWidth: M.clientWidth,
                        clientHeight: M.clientHeight,
                        onSlatCoords: this.handleSlatCoords,
                        expandRows: M.expandRows,
                        onScrollTopRequest: this.handleScrollTopRequest,
                      }),
                    );
                return h ? this.renderHScrollLayout(g, u, C, i.colCnt, f, l, this.state.slatCoords) : this.renderSimpleLayout(g, u, C);
              }
            },
            usesMinMaxTime: !0,
            allDaySlot: !0,
            slotDuration: '00:30:00',
            slotEventOverlap: !0,
          },
          timeGridDay: { type: 'timeGrid', duration: { days: 1 } },
          timeGridWeek: { type: 'timeGrid', duration: { weeks: 1 } },
        },
      });
      v4.touchMouseIgnoreWait = 500;
      let N4 = 0,
        d3 = 0,
        R4 = !1;
      class T4 {
        constructor(t) {
          (this.subjectEl = null),
            (this.selector = ''),
            (this.handleSelector = ''),
            (this.shouldIgnoreMove = !1),
            (this.shouldWatchScroll = !0),
            (this.isDragging = !1),
            (this.isTouchDragging = !1),
            (this.wasTouchScroll = !1),
            (this.handleMouseDown = e => {
              if (
                !this.shouldIgnoreMouse() &&
                (function El(n) {
                  return 0 === n.button && !n.ctrlKey;
                })(e) &&
                this.tryStart(e)
              ) {
                let c = this.createEventFromMouse(e, !0);
                this.emitter.trigger('pointerdown', c),
                  this.initScrollWatch(c),
                  this.shouldIgnoreMove || document.addEventListener('mousemove', this.handleMouseMove),
                  document.addEventListener('mouseup', this.handleMouseUp);
              }
            }),
            (this.handleMouseMove = e => {
              let c = this.createEventFromMouse(e);
              this.recordCoords(c), this.emitter.trigger('pointermove', c);
            }),
            (this.handleMouseUp = e => {
              document.removeEventListener('mousemove', this.handleMouseMove),
                document.removeEventListener('mouseup', this.handleMouseUp),
                this.emitter.trigger('pointerup', this.createEventFromMouse(e)),
                this.cleanup();
            }),
            (this.handleTouchStart = e => {
              if (this.tryStart(e)) {
                this.isTouchDragging = !0;
                let c = this.createEventFromTouch(e, !0);
                this.emitter.trigger('pointerdown', c), this.initScrollWatch(c);
                let o = e.target;
                this.shouldIgnoreMove || o.addEventListener('touchmove', this.handleTouchMove),
                  o.addEventListener('touchend', this.handleTouchEnd),
                  o.addEventListener('touchcancel', this.handleTouchEnd),
                  window.addEventListener('scroll', this.handleTouchScroll, !0);
              }
            }),
            (this.handleTouchMove = e => {
              let c = this.createEventFromTouch(e);
              this.recordCoords(c), this.emitter.trigger('pointermove', c);
            }),
            (this.handleTouchEnd = e => {
              if (this.isDragging) {
                let c = e.target;
                c.removeEventListener('touchmove', this.handleTouchMove),
                  c.removeEventListener('touchend', this.handleTouchEnd),
                  c.removeEventListener('touchcancel', this.handleTouchEnd),
                  window.removeEventListener('scroll', this.handleTouchScroll, !0),
                  this.emitter.trigger('pointerup', this.createEventFromTouch(e)),
                  this.cleanup(),
                  (this.isTouchDragging = !1),
                  (function Sl() {
                    (N4 += 1),
                      setTimeout(() => {
                        N4 -= 1;
                      }, v4.touchMouseIgnoreWait);
                  })();
              }
            }),
            (this.handleTouchScroll = () => {
              this.wasTouchScroll = !0;
            }),
            (this.handleScroll = e => {
              if (!this.shouldIgnoreMove) {
                let c = window.scrollX - this.prevScrollX + this.prevPageX,
                  o = window.scrollY - this.prevScrollY + this.prevPageY;
                this.emitter.trigger('pointermove', {
                  origEvent: e,
                  isTouch: this.isTouchDragging,
                  subjectEl: this.subjectEl,
                  pageX: c,
                  pageY: o,
                  deltaX: c - this.origPageX,
                  deltaY: o - this.origPageY,
                });
              }
            }),
            (this.containerEl = t),
            (this.emitter = new J2()),
            t.addEventListener('mousedown', this.handleMouseDown),
            t.addEventListener('touchstart', this.handleTouchStart, { passive: !0 }),
            (function Al() {
              (d3 += 1), 1 === d3 && window.addEventListener('touchmove', O5, { passive: !1 });
            })();
        }
        destroy() {
          this.containerEl.removeEventListener('mousedown', this.handleMouseDown),
            this.containerEl.removeEventListener('touchstart', this.handleTouchStart, { passive: !0 }),
            (function Ll() {
              (d3 -= 1), d3 || window.removeEventListener('touchmove', O5, { passive: !1 });
            })();
        }
        tryStart(t) {
          let e = this.querySubjectEl(t);
          return !(
            !e ||
            (this.handleSelector && !t1(t.target, this.handleSelector)) ||
            ((this.subjectEl = e), (this.isDragging = !0), (this.wasTouchScroll = !1), 0)
          );
        }
        cleanup() {
          (R4 = !1), (this.isDragging = !1), (this.subjectEl = null), this.destroyScrollWatch();
        }
        querySubjectEl(t) {
          return this.selector ? t1(t.target, this.selector) : this.containerEl;
        }
        shouldIgnoreMouse() {
          return N4 || this.isTouchDragging;
        }
        cancelTouchScroll() {
          this.isDragging && (R4 = !0);
        }
        initScrollWatch(t) {
          this.shouldWatchScroll && (this.recordCoords(t), window.addEventListener('scroll', this.handleScroll, !0));
        }
        recordCoords(t) {
          this.shouldWatchScroll &&
            ((this.prevPageX = t.pageX),
            (this.prevPageY = t.pageY),
            (this.prevScrollX = window.scrollX),
            (this.prevScrollY = window.scrollY));
        }
        destroyScrollWatch() {
          this.shouldWatchScroll && window.removeEventListener('scroll', this.handleScroll, !0);
        }
        createEventFromMouse(t, e) {
          let c = 0,
            o = 0;
          return (
            e ? ((this.origPageX = t.pageX), (this.origPageY = t.pageY)) : ((c = t.pageX - this.origPageX), (o = t.pageY - this.origPageY)),
            { origEvent: t, isTouch: !1, subjectEl: this.subjectEl, pageX: t.pageX, pageY: t.pageY, deltaX: c, deltaY: o }
          );
        }
        createEventFromTouch(t, e) {
          let o,
            a,
            c = t.touches,
            i = 0,
            s = 0;
          return (
            c && c.length ? ((o = c[0].pageX), (a = c[0].pageY)) : ((o = t.pageX), (a = t.pageY)),
            e ? ((this.origPageX = o), (this.origPageY = a)) : ((i = o - this.origPageX), (s = a - this.origPageY)),
            { origEvent: t, isTouch: !0, subjectEl: this.subjectEl, pageX: o, pageY: a, deltaX: i, deltaY: s }
          );
        }
      }
      function O5(n) {
        R4 && n.preventDefault();
      }
      class Dl {
        constructor() {
          (this.isVisible = !1),
            (this.sourceEl = null),
            (this.mirrorEl = null),
            (this.sourceElRect = null),
            (this.parentNode = document.body),
            (this.zIndex = 9999),
            (this.revertDuration = 0);
        }
        start(t, e, c) {
          (this.sourceEl = t),
            (this.sourceElRect = this.sourceEl.getBoundingClientRect()),
            (this.origScreenX = e - window.scrollX),
            (this.origScreenY = c - window.scrollY),
            (this.deltaX = 0),
            (this.deltaY = 0),
            this.updateElPosition();
        }
        handleMove(t, e) {
          (this.deltaX = t - window.scrollX - this.origScreenX),
            (this.deltaY = e - window.scrollY - this.origScreenY),
            this.updateElPosition();
        }
        setIsVisible(t) {
          t
            ? this.isVisible || (this.mirrorEl && (this.mirrorEl.style.display = ''), (this.isVisible = t), this.updateElPosition())
            : this.isVisible && (this.mirrorEl && (this.mirrorEl.style.display = 'none'), (this.isVisible = t));
        }
        stop(t, e) {
          let c = () => {
            this.cleanup(), e();
          };
          t && this.mirrorEl && this.isVisible && this.revertDuration && (this.deltaX || this.deltaY)
            ? this.doRevertAnimation(c, this.revertDuration)
            : setTimeout(c, 0);
        }
        doRevertAnimation(t, e) {
          let c = this.mirrorEl,
            o = this.sourceEl.getBoundingClientRect();
          (c.style.transition = 'top ' + e + 'ms,left ' + e + 'ms'),
            l2(c, { left: o.left, top: o.top }),
            (function ko(n, t) {
              let e = c => {
                t(c),
                  Cn.forEach(o => {
                    n.removeEventListener(o, e);
                  });
              };
              Cn.forEach(c => {
                n.addEventListener(c, e);
              });
            })(c, () => {
              (c.style.transition = ''), t();
            });
        }
        cleanup() {
          this.mirrorEl && (D3(this.mirrorEl), (this.mirrorEl = null)), (this.sourceEl = null);
        }
        updateElPosition() {
          this.sourceEl &&
            this.isVisible &&
            l2(this.getMirrorEl(), { left: this.sourceElRect.left + this.deltaX, top: this.sourceElRect.top + this.deltaY });
        }
        getMirrorEl() {
          let t = this.sourceElRect,
            e = this.mirrorEl;
          return (
            e ||
              ((e = this.mirrorEl = this.sourceEl.cloneNode(!0)),
              (e.style.userSelect = 'none'),
              (e.style.webkitUserSelect = 'none'),
              (e.style.pointerEvents = 'none'),
              e.classList.add('fc-event-dragging'),
              l2(e, {
                position: 'fixed',
                zIndex: this.zIndex,
                visibility: '',
                boxSizing: 'border-box',
                width: t.right - t.left,
                height: t.bottom - t.top,
                right: 'auto',
                bottom: 'auto',
                margin: 0,
              }),
              this.parentNode.appendChild(e)),
            e
          );
        }
      }
      class P5 extends g4 {
        constructor(t, e) {
          super(),
            (this.handleScroll = () => {
              (this.scrollTop = this.scrollController.getScrollTop()),
                (this.scrollLeft = this.scrollController.getScrollLeft()),
                this.handleScrollChange();
            }),
            (this.scrollController = t),
            (this.doesListening = e),
            (this.scrollTop = this.origScrollTop = t.getScrollTop()),
            (this.scrollLeft = this.origScrollLeft = t.getScrollLeft()),
            (this.scrollWidth = t.getScrollWidth()),
            (this.scrollHeight = t.getScrollHeight()),
            (this.clientWidth = t.getClientWidth()),
            (this.clientHeight = t.getClientHeight()),
            (this.clientRect = this.computeClientRect()),
            this.doesListening && this.getEventTarget().addEventListener('scroll', this.handleScroll);
        }
        destroy() {
          this.doesListening && this.getEventTarget().removeEventListener('scroll', this.handleScroll);
        }
        getScrollTop() {
          return this.scrollTop;
        }
        getScrollLeft() {
          return this.scrollLeft;
        }
        setScrollTop(t) {
          this.scrollController.setScrollTop(t),
            this.doesListening || ((this.scrollTop = Math.max(Math.min(t, this.getMaxScrollTop()), 0)), this.handleScrollChange());
        }
        setScrollLeft(t) {
          this.scrollController.setScrollLeft(t),
            this.doesListening || ((this.scrollLeft = Math.max(Math.min(t, this.getMaxScrollLeft()), 0)), this.handleScrollChange());
        }
        getClientWidth() {
          return this.clientWidth;
        }
        getClientHeight() {
          return this.clientHeight;
        }
        getScrollWidth() {
          return this.scrollWidth;
        }
        getScrollHeight() {
          return this.scrollHeight;
        }
        handleScrollChange() {}
      }
      class z5 extends P5 {
        constructor(t, e) {
          super(new Xa(t), e);
        }
        getEventTarget() {
          return this.scrollController.el;
        }
        computeClientRect() {
          return $a(this.scrollController.el);
        }
      }
      class Hl extends P5 {
        constructor(t) {
          super(new Ja(), t);
        }
        getEventTarget() {
          return window;
        }
        computeClientRect() {
          return {
            left: this.scrollLeft,
            right: this.scrollLeft + this.clientWidth,
            top: this.scrollTop,
            bottom: this.scrollTop + this.clientHeight,
          };
        }
        handleScrollChange() {
          this.clientRect = this.computeClientRect();
        }
      }
      const y5 = 'function' == typeof performance ? performance.now : Date.now;
      class Nl {
        constructor() {
          (this.isEnabled = !0),
            (this.scrollQuery = [window, '.fc-scroller']),
            (this.edgeThreshold = 50),
            (this.maxVelocity = 300),
            (this.pointerScreenX = null),
            (this.pointerScreenY = null),
            (this.isAnimating = !1),
            (this.scrollCaches = null),
            (this.everMovedUp = !1),
            (this.everMovedDown = !1),
            (this.everMovedLeft = !1),
            (this.everMovedRight = !1),
            (this.animate = () => {
              if (this.isAnimating) {
                let t = this.computeBestEdge(this.pointerScreenX + window.scrollX, this.pointerScreenY + window.scrollY);
                if (t) {
                  let e = y5();
                  this.handleSide(t, (e - this.msSinceRequest) / 1e3), this.requestAnimation(e);
                } else this.isAnimating = !1;
              }
            });
        }
        start(t, e, c) {
          this.isEnabled &&
            ((this.scrollCaches = this.buildCaches(c)),
            (this.pointerScreenX = null),
            (this.pointerScreenY = null),
            (this.everMovedUp = !1),
            (this.everMovedDown = !1),
            (this.everMovedLeft = !1),
            (this.everMovedRight = !1),
            this.handleMove(t, e));
        }
        handleMove(t, e) {
          if (this.isEnabled) {
            let c = t - window.scrollX,
              o = e - window.scrollY,
              a = null === this.pointerScreenY ? 0 : o - this.pointerScreenY,
              i = null === this.pointerScreenX ? 0 : c - this.pointerScreenX;
            a < 0 ? (this.everMovedUp = !0) : a > 0 && (this.everMovedDown = !0),
              i < 0 ? (this.everMovedLeft = !0) : i > 0 && (this.everMovedRight = !0),
              (this.pointerScreenX = c),
              (this.pointerScreenY = o),
              this.isAnimating || ((this.isAnimating = !0), this.requestAnimation(y5()));
          }
        }
        stop() {
          if (this.isEnabled) {
            this.isAnimating = !1;
            for (let t of this.scrollCaches) t.destroy();
            this.scrollCaches = null;
          }
        }
        requestAnimation(t) {
          (this.msSinceRequest = t), requestAnimationFrame(this.animate);
        }
        handleSide(t, e) {
          let { scrollCache: c } = t,
            { edgeThreshold: o } = this,
            a = o - t.distance,
            i = ((a * a) / (o * o)) * this.maxVelocity * e,
            s = 1;
          switch (t.name) {
            case 'left':
              s = -1;
            case 'right':
              c.setScrollLeft(c.getScrollLeft() + i * s);
              break;
            case 'top':
              s = -1;
            case 'bottom':
              c.setScrollTop(c.getScrollTop() + i * s);
          }
        }
        computeBestEdge(t, e) {
          let { edgeThreshold: c } = this,
            o = null,
            a = this.scrollCaches || [];
          for (let i of a) {
            let s = i.clientRect,
              l = t - s.left,
              f = s.right - t,
              d = e - s.top,
              h = s.bottom - e;
            l >= 0 &&
              f >= 0 &&
              d >= 0 &&
              h >= 0 &&
              (d <= c &&
                this.everMovedUp &&
                i.canScrollUp() &&
                (!o || o.distance > d) &&
                (o = { scrollCache: i, name: 'top', distance: d }),
              h <= c &&
                this.everMovedDown &&
                i.canScrollDown() &&
                (!o || o.distance > h) &&
                (o = { scrollCache: i, name: 'bottom', distance: h }),
              l <= c &&
                this.everMovedLeft &&
                i.canScrollLeft() &&
                (!o || o.distance > l) &&
                (o = { scrollCache: i, name: 'left', distance: l }),
              f <= c &&
                this.everMovedRight &&
                i.canScrollRight() &&
                (!o || o.distance > f) &&
                (o = { scrollCache: i, name: 'right', distance: f }));
          }
          return o;
        }
        buildCaches(t) {
          return this.queryScrollEls(t).map(e => (e === window ? new Hl(!1) : new z5(e, !1)));
        }
        queryScrollEls(t) {
          let e = [];
          for (let c of this.scrollQuery)
            'object' == typeof c ? e.push(c) : e.push(...Array.prototype.slice.call(t.getRootNode().querySelectorAll(c)));
          return e;
        }
      }
      class e2 extends _6 {
        constructor(t, e) {
          super(t),
            (this.containerEl = t),
            (this.delay = null),
            (this.minDistance = 0),
            (this.touchScrollAllowed = !0),
            (this.mirrorNeedsRevert = !1),
            (this.isInteracting = !1),
            (this.isDragging = !1),
            (this.isDelayEnded = !1),
            (this.isDistanceSurpassed = !1),
            (this.delayTimeoutId = null),
            (this.onPointerDown = o => {
              this.isDragging ||
                ((this.isInteracting = !0),
                (this.isDelayEnded = !1),
                (this.isDistanceSurpassed = !1),
                (function Eo(n) {
                  (n.style.userSelect = 'none'), (n.style.webkitUserSelect = 'none'), n.addEventListener('selectstart', H2);
                })(document.body),
                (function Ao(n) {
                  n.addEventListener('contextmenu', H2);
                })(document.body),
                o.isTouch || o.origEvent.preventDefault(),
                this.emitter.trigger('pointerdown', o),
                this.isInteracting &&
                  !this.pointer.shouldIgnoreMove &&
                  (this.mirror.setIsVisible(!1),
                  this.mirror.start(o.subjectEl, o.pageX, o.pageY),
                  this.startDelay(o),
                  this.minDistance || this.handleDistanceSurpassed(o)));
            }),
            (this.onPointerMove = o => {
              if (this.isInteracting) {
                if ((this.emitter.trigger('pointermove', o), !this.isDistanceSurpassed)) {
                  let i,
                    a = this.minDistance,
                    { deltaX: s, deltaY: l } = o;
                  (i = s * s + l * l), i >= a * a && this.handleDistanceSurpassed(o);
                }
                this.isDragging &&
                  ('scroll' !== o.origEvent.type &&
                    (this.mirror.handleMove(o.pageX, o.pageY), this.autoScroller.handleMove(o.pageX, o.pageY)),
                  this.emitter.trigger('dragmove', o));
              }
            }),
            (this.onPointerUp = o => {
              this.isInteracting &&
                ((this.isInteracting = !1),
                (function So(n) {
                  (n.style.userSelect = ''), (n.style.webkitUserSelect = ''), n.removeEventListener('selectstart', H2);
                })(document.body),
                (function Lo(n) {
                  n.removeEventListener('contextmenu', H2);
                })(document.body),
                this.emitter.trigger('pointerup', o),
                this.isDragging && (this.autoScroller.stop(), this.tryStopDrag(o)),
                this.delayTimeoutId && (clearTimeout(this.delayTimeoutId), (this.delayTimeoutId = null)));
            });
          let c = (this.pointer = new T4(t));
          c.emitter.on('pointerdown', this.onPointerDown),
            c.emitter.on('pointermove', this.onPointerMove),
            c.emitter.on('pointerup', this.onPointerUp),
            e && (c.selector = e),
            (this.mirror = new Dl()),
            (this.autoScroller = new Nl());
        }
        destroy() {
          this.pointer.destroy(), this.onPointerUp({});
        }
        startDelay(t) {
          'number' == typeof this.delay
            ? (this.delayTimeoutId = setTimeout(() => {
                (this.delayTimeoutId = null), this.handleDelayEnd(t);
              }, this.delay))
            : this.handleDelayEnd(t);
        }
        handleDelayEnd(t) {
          (this.isDelayEnded = !0), this.tryStartDrag(t);
        }
        handleDistanceSurpassed(t) {
          (this.isDistanceSurpassed = !0), this.tryStartDrag(t);
        }
        tryStartDrag(t) {
          this.isDelayEnded &&
            this.isDistanceSurpassed &&
            (!this.pointer.wasTouchScroll || this.touchScrollAllowed) &&
            ((this.isDragging = !0),
            (this.mirrorNeedsRevert = !1),
            this.autoScroller.start(t.pageX, t.pageY, this.containerEl),
            this.emitter.trigger('dragstart', t),
            !1 === this.touchScrollAllowed && this.pointer.cancelTouchScroll());
        }
        tryStopDrag(t) {
          this.mirror.stop(this.mirrorNeedsRevert, this.stopDrag.bind(this, t));
        }
        stopDrag(t) {
          (this.isDragging = !1), this.emitter.trigger('dragend', t);
        }
        setIgnoreMove(t) {
          this.pointer.shouldIgnoreMove = t;
        }
        setMirrorIsVisible(t) {
          this.mirror.setIsVisible(t);
        }
        setMirrorNeedsRevert(t) {
          this.mirrorNeedsRevert = t;
        }
        setAutoScrollEnabled(t) {
          this.autoScroller.isEnabled = t;
        }
      }
      class Rl {
        constructor(t) {
          (this.el = t), (this.origRect = u4(t)), (this.scrollCaches = v6(t).map(e => new z5(e, !0)));
        }
        destroy() {
          for (let t of this.scrollCaches) t.destroy();
        }
        computeLeft() {
          let t = this.origRect.left;
          for (let e of this.scrollCaches) t += e.origScrollLeft - e.getScrollLeft();
          return t;
        }
        computeTop() {
          let t = this.origRect.top;
          for (let e of this.scrollCaches) t += e.origScrollTop - e.getScrollTop();
          return t;
        }
        isWithinClipping(t, e) {
          let c = { left: t, top: e };
          for (let o of this.scrollCaches) if (!Tl(o.getEventTarget()) && !Ra(c, o.clientRect)) return !1;
          return !0;
        }
      }
      function Tl(n) {
        let t = n.tagName;
        return 'HTML' === t || 'BODY' === t;
      }
      class p2 {
        constructor(t, e) {
          (this.useSubjectCenter = !1),
            (this.requireInitial = !0),
            (this.disablePointCheck = !1),
            (this.initialHit = null),
            (this.movingHit = null),
            (this.finalHit = null),
            (this.handlePointerDown = c => {
              let { dragging: o } = this;
              (this.initialHit = null),
                (this.movingHit = null),
                (this.finalHit = null),
                this.prepareHits(),
                this.processFirstCoord(c),
                this.initialHit || !this.requireInitial
                  ? (o.setIgnoreMove(!1), this.emitter.trigger('pointerdown', c))
                  : o.setIgnoreMove(!0);
            }),
            (this.handleDragStart = c => {
              this.emitter.trigger('dragstart', c), this.handleMove(c, !0);
            }),
            (this.handleDragMove = c => {
              this.emitter.trigger('dragmove', c), this.handleMove(c);
            }),
            (this.handlePointerUp = c => {
              this.releaseHits(), this.emitter.trigger('pointerup', c);
            }),
            (this.handleDragEnd = c => {
              this.movingHit && this.emitter.trigger('hitupdate', null, !0, c),
                (this.finalHit = this.movingHit),
                (this.movingHit = null),
                this.emitter.trigger('dragend', c);
            }),
            (this.droppableStore = e),
            t.emitter.on('pointerdown', this.handlePointerDown),
            t.emitter.on('dragstart', this.handleDragStart),
            t.emitter.on('dragmove', this.handleDragMove),
            t.emitter.on('pointerup', this.handlePointerUp),
            t.emitter.on('dragend', this.handleDragEnd),
            (this.dragging = t),
            (this.emitter = new J2());
        }
        processFirstCoord(t) {
          let a,
            e = { left: t.pageX, top: t.pageY },
            c = e,
            o = t.subjectEl;
          o instanceof HTMLElement &&
            ((a = u4(o)),
            (c = (function Ta(n, t) {
              return { left: Math.min(Math.max(n.left, t.left), t.right), top: Math.min(Math.max(n.top, t.top), t.bottom) };
            })(c, a)));
          let i = (this.initialHit = this.queryHitForOffset(c.left, c.top));
          if (i) {
            if (this.useSubjectCenter && a) {
              let s = m6(a, i.rect);
              s &&
                (c = (function Fa(n) {
                  return { left: (n.left + n.right) / 2, top: (n.top + n.bottom) / 2 };
                })(s));
            }
            this.coordAdjust = (function Va(n, t) {
              return { left: n.left - t.left, top: n.top - t.top };
            })(c, e);
          } else this.coordAdjust = { left: 0, top: 0 };
        }
        handleMove(t, e) {
          let c = this.queryHitForOffset(t.pageX + this.coordAdjust.left, t.pageY + this.coordAdjust.top);
          (e || !f3(this.movingHit, c)) && ((this.movingHit = c), this.emitter.trigger('hitupdate', c, !1, t));
        }
        prepareHits() {
          this.offsetTrackers = C1(this.droppableStore, t => (t.component.prepareHits(), new Rl(t.el)));
        }
        releaseHits() {
          let { offsetTrackers: t } = this;
          for (let e in t) t[e].destroy();
          this.offsetTrackers = {};
        }
        queryHitForOffset(t, e) {
          let { droppableStore: c, offsetTrackers: o } = this,
            a = null;
          for (let i in c) {
            let s = c[i].component,
              l = o[i];
            if (l && l.isWithinClipping(t, e)) {
              let f = l.computeLeft(),
                d = l.computeTop(),
                h = t - f,
                g = e - d,
                { origRect: u } = l,
                C = u.right - u.left,
                M = u.bottom - u.top;
              if (h >= 0 && h < C && g >= 0 && g < M) {
                let v = s.queryHit(h, g, C, M);
                v &&
                  Y2(v.dateProfile.activeRange, v.dateSpan.range) &&
                  (this.disablePointCheck ||
                    l.el.contains(l.el.getRootNode().elementFromPoint(h + f - window.scrollX, g + d - window.scrollY))) &&
                  (!a || v.layer > a.layer) &&
                  ((v.componentId = i),
                  (v.context = s.context),
                  (v.rect.left += f),
                  (v.rect.right += f),
                  (v.rect.top += d),
                  (v.rect.bottom += d),
                  (a = v));
              }
            }
          }
          return a;
        }
      }
      function f3(n, t) {
        return (
          (!n && !t) ||
          (!!n == !!t &&
            (function xa(n, t) {
              return (
                (function B9(n, t) {
                  return (
                    (null === n.start ? null : n.start.valueOf()) === (null === t.start ? null : t.start.valueOf()) &&
                    (null === n.end ? null : n.end.valueOf()) === (null === t.end ? null : t.end.valueOf())
                  );
                })(n.range, t.range) &&
                n.allDay === t.allDay &&
                (function wa(n, t) {
                  for (let e in t) if ('range' !== e && 'allDay' !== e && n[e] !== t[e]) return !1;
                  for (let e in n) if (!(e in t)) return !1;
                  return !0;
                })(n, t)
              );
            })(n.dateSpan, t.dateSpan))
        );
      }
      function F4(n, t) {
        let e = {};
        for (let c of t.pluginHooks.datePointTransforms) Object.assign(e, c(n, t));
        return (
          Object.assign(
            e,
            (function Fl(n, t) {
              return { date: t.toDate(n.range.start), dateStr: t.formatIso(n.range.start, { omitTime: n.allDay }), allDay: n.allDay };
            })(n, t.dateEnv),
          ),
          e
        );
      }
      let x5 = (() => {
        class n extends Q1 {
          constructor(e) {
            super(e),
              (this.subjectEl = null),
              (this.subjectSeg = null),
              (this.isDragging = !1),
              (this.eventRange = null),
              (this.relevantEvents = null),
              (this.receivingContext = null),
              (this.validMutation = null),
              (this.mutatedRelevantEvents = null),
              (this.handlePointerDown = s => {
                let l = s.origEvent.target,
                  { component: f, dragging: d } = this,
                  { mirror: h } = d,
                  { options: g } = f.context,
                  u = f.context;
                this.subjectEl = s.subjectEl;
                let C = (this.subjectSeg = $1(s.subjectEl)),
                  v = (this.eventRange = C.eventRange).instance.instanceId;
                (this.relevantEvents = e4(u.getCurrentData().eventStore, v)),
                  (d.minDistance = s.isTouch ? 0 : g.eventDragMinDistance),
                  (d.delay =
                    s.isTouch && v !== f.props.eventSelection
                      ? (function Gl(n) {
                          let { options: t } = n.context,
                            e = t.eventLongPressDelay;
                          return null == e && (e = t.longPressDelay), e;
                        })(f)
                      : null),
                  (h.parentNode = g.fixedMirrorParent ? g.fixedMirrorParent : t1(l, '.fc')),
                  (h.revertDuration = g.dragRevertDuration);
                let _ = f.isValidSegDownEl(l) && !t1(l, '.fc-event-resizer');
                d.setIgnoreMove(!_), (this.isDragging = _ && s.subjectEl.classList.contains('fc-event-draggable'));
              }),
              (this.handleDragStart = s => {
                let l = this.component.context,
                  f = this.eventRange,
                  d = f.instance.instanceId;
                s.isTouch
                  ? d !== this.component.props.eventSelection && l.dispatch({ type: 'SELECT_EVENT', eventInstanceId: d })
                  : l.dispatch({ type: 'UNSELECT_EVENT' }),
                  this.isDragging &&
                    (l.calendarApi.unselect(s),
                    l.emitter.trigger('eventDragStart', {
                      el: this.subjectEl,
                      event: new B(l, f.def, f.instance),
                      jsEvent: s.origEvent,
                      view: l.viewApi,
                    }));
              }),
              (this.handleHitUpdate = (s, l) => {
                if (!this.isDragging) return;
                let f = this.relevantEvents,
                  d = this.hitDragging.initialHit,
                  h = this.component.context,
                  g = null,
                  u = null,
                  C = null,
                  M = !1,
                  v = { affectedEvents: f, mutatedEvents: { defs: {}, instances: {} }, isEvent: !0 };
                if (s) {
                  g = s.context;
                  let _ = g.options;
                  h === g || (_.editable && _.droppable)
                    ? ((u = (function Ul(n, t, e, c) {
                        let o = n.dateSpan,
                          a = t.dateSpan,
                          i = o.range.start,
                          s = a.range.start,
                          l = {};
                        o.allDay !== a.allDay &&
                          ((l.allDay = a.allDay), (l.hasEnd = t.context.options.allDayMaintainDuration), (i = a.allDay ? V(e) : e));
                        let f = Y1(i, s, n.context.dateEnv, n.componentId === t.componentId ? n.largeUnit : null);
                        f.milliseconds && (l.allDay = !1);
                        let d = { datesDelta: f, standardProps: l };
                        for (let h of c) h(d, n, t);
                        return d;
                      })(d, s, this.eventRange.instance.range.start, g.getCurrentData().pluginHooks.eventDragMutationMassagers)),
                      u &&
                        ((C = o4(f, g.getCurrentData().eventUiBases, u, g)),
                        (v.mutatedEvents = C),
                        k6(v, s.dateProfile, g) || ((M = !0), (u = null), (C = null), (v.mutatedEvents = { defs: {}, instances: {} }))))
                    : (g = null);
                }
                this.displayDrag(g, v),
                  M ? H3() : N3(),
                  l ||
                    (h === g && f3(d, s) && (u = null),
                    this.dragging.setMirrorNeedsRevert(!u),
                    this.dragging.setMirrorIsVisible(!s || !this.subjectEl.getRootNode().querySelector('.fc-event-mirror')),
                    (this.receivingContext = g),
                    (this.validMutation = u),
                    (this.mutatedRelevantEvents = C));
              }),
              (this.handlePointerUp = () => {
                this.isDragging || this.cleanup();
              }),
              (this.handleDragEnd = s => {
                if (this.isDragging) {
                  let l = this.component.context,
                    f = l.viewApi,
                    { receivingContext: d, validMutation: h } = this,
                    g = this.eventRange.def,
                    u = this.eventRange.instance,
                    C = new B(l, g, u),
                    M = this.relevantEvents,
                    v = this.mutatedRelevantEvents,
                    { finalHit: _ } = this.hitDragging;
                  if (
                    (this.clearDrag(),
                    l.emitter.trigger('eventDragStop', { el: this.subjectEl, event: C, jsEvent: s.origEvent, view: f }),
                    h)
                  ) {
                    if (d === l) {
                      let P = new B(l, v.defs[g.defId], u ? v.instances[u.instanceId] : null);
                      l.dispatch({ type: 'MERGE_EVENTS', eventStore: v });
                      let S = {
                          oldEvent: C,
                          event: P,
                          relatedEvents: B1(v, l, u),
                          revert() {
                            l.dispatch({ type: 'MERGE_EVENTS', eventStore: M });
                          },
                        },
                        k = {};
                      for (let G of l.getCurrentData().pluginHooks.eventDropTransformers) Object.assign(k, G(h, l));
                      l.emitter.trigger(
                        'eventDrop',
                        Object.assign(Object.assign(Object.assign({}, S), k), {
                          el: s.subjectEl,
                          delta: h.datesDelta,
                          jsEvent: s.origEvent,
                          view: f,
                        }),
                      ),
                        l.emitter.trigger('eventChange', S);
                    } else if (d) {
                      let P = {
                        event: C,
                        relatedEvents: B1(M, l, u),
                        revert() {
                          l.dispatch({ type: 'MERGE_EVENTS', eventStore: M });
                        },
                      };
                      l.emitter.trigger('eventLeave', Object.assign(Object.assign({}, P), { draggedEl: s.subjectEl, view: f })),
                        l.dispatch({ type: 'REMOVE_EVENTS', eventStore: M }),
                        l.emitter.trigger('eventRemove', P);
                      let k = v.instances[u.instanceId],
                        G = new B(d, v.defs[g.defId], k);
                      d.dispatch({ type: 'MERGE_EVENTS', eventStore: v });
                      let R = {
                        event: G,
                        relatedEvents: B1(v, d, k),
                        revert() {
                          d.dispatch({ type: 'REMOVE_EVENTS', eventStore: v });
                        },
                      };
                      d.emitter.trigger('eventAdd', R),
                        s.isTouch && d.dispatch({ type: 'SELECT_EVENT', eventInstanceId: u.instanceId }),
                        d.emitter.trigger(
                          'drop',
                          Object.assign(Object.assign({}, F4(_.dateSpan, d)), {
                            draggedEl: s.subjectEl,
                            jsEvent: s.origEvent,
                            view: _.context.viewApi,
                          }),
                        ),
                        d.emitter.trigger(
                          'eventReceive',
                          Object.assign(Object.assign({}, R), { draggedEl: s.subjectEl, view: _.context.viewApi }),
                        );
                    }
                  } else l.emitter.trigger('_noEventDrop');
                }
                this.cleanup();
              });
            let { component: c } = this,
              { options: o } = c.context,
              a = (this.dragging = new e2(e.el));
            (a.pointer.selector = n.SELECTOR), (a.touchScrollAllowed = !1), (a.autoScroller.isEnabled = o.dragScroll);
            let i = (this.hitDragging = new p2(this.dragging, i4));
            (i.useSubjectCenter = e.useEventCenter),
              i.emitter.on('pointerdown', this.handlePointerDown),
              i.emitter.on('dragstart', this.handleDragStart),
              i.emitter.on('hitupdate', this.handleHitUpdate),
              i.emitter.on('pointerup', this.handlePointerUp),
              i.emitter.on('dragend', this.handleDragEnd);
          }
          destroy() {
            this.dragging.destroy();
          }
          displayDrag(e, c) {
            let a = this.receivingContext;
            a &&
              a !== e &&
              a.dispatch(
                a === this.component.context
                  ? {
                      type: 'SET_EVENT_DRAG',
                      state: { affectedEvents: c.affectedEvents, mutatedEvents: { defs: {}, instances: {} }, isEvent: !0 },
                    }
                  : { type: 'UNSET_EVENT_DRAG' },
              ),
              e && e.dispatch({ type: 'SET_EVENT_DRAG', state: c });
          }
          clearDrag() {
            let e = this.component.context,
              { receivingContext: c } = this;
            c && c.dispatch({ type: 'UNSET_EVENT_DRAG' }), e !== c && e.dispatch({ type: 'UNSET_EVENT_DRAG' });
          }
          cleanup() {
            (this.subjectSeg = null),
              (this.isDragging = !1),
              (this.eventRange = null),
              (this.relevantEvents = null),
              (this.receivingContext = null),
              (this.validMutation = null),
              (this.mutatedRelevantEvents = null);
          }
        }
        return (n.SELECTOR = '.fc-event-draggable, .fc-event-resizable'), n;
      })();
      const Zl = { fixedMirrorParent: p },
        $l = {
          dateClick: p,
          eventDragStart: p,
          eventDragStop: p,
          eventDrop: p,
          eventResizeStart: p,
          eventResizeStop: p,
          eventResize: p,
          drop: p,
          eventReceive: p,
          eventLeave: p,
        };
      v4.dataAttrPrefix = '';
      var td = O1({
          name: '@fullcalendar/interaction',
          componentInteractions: [
            class Vl extends Q1 {
              constructor(t) {
                super(t),
                  (this.handlePointerDown = c => {
                    let { dragging: o } = this;
                    o.setIgnoreMove(!this.component.isValidDateDownEl(c.origEvent.target));
                  }),
                  (this.handleDragEnd = c => {
                    let { component: o } = this,
                      { pointer: a } = this.dragging;
                    if (!a.wasTouchScroll) {
                      let { initialHit: i, finalHit: s } = this.hitDragging;
                      if (i && s && f3(i, s)) {
                        let { context: l } = o,
                          f = Object.assign(Object.assign({}, F4(i.dateSpan, l)), {
                            dayEl: i.dayEl,
                            jsEvent: c.origEvent,
                            view: l.viewApi || l.calendarApi.view,
                          });
                        l.emitter.trigger('dateClick', f);
                      }
                    }
                  }),
                  (this.dragging = new e2(t.el)),
                  (this.dragging.autoScroller.isEnabled = !1);
                let e = (this.hitDragging = new p2(this.dragging, r4(t)));
                e.emitter.on('pointerdown', this.handlePointerDown), e.emitter.on('dragend', this.handleDragEnd);
              }
              destroy() {
                this.dragging.destroy();
              }
            },
            class Il extends Q1 {
              constructor(t) {
                super(t),
                  (this.dragSelection = null),
                  (this.handlePointerDown = i => {
                    let { component: s, dragging: l } = this,
                      { options: f } = s.context,
                      d = f.selectable && s.isValidDateDownEl(i.origEvent.target);
                    l.setIgnoreMove(!d),
                      (l.delay = i.isTouch
                        ? (function Bl(n) {
                            let { options: t } = n.context,
                              e = t.selectLongPressDelay;
                            return null == e && (e = t.longPressDelay), e;
                          })(s)
                        : null);
                  }),
                  (this.handleDragStart = i => {
                    this.component.context.calendarApi.unselect(i);
                  }),
                  (this.handleHitUpdate = (i, s) => {
                    let { context: l } = this.component,
                      f = null,
                      d = !1;
                    if (i) {
                      let h = this.hitDragging.initialHit;
                      (i.componentId === h.componentId && this.isHitComboAllowed && !this.isHitComboAllowed(h, i)) ||
                        (f = (function jl(n, t, e) {
                          let c = n.dateSpan,
                            o = t.dateSpan,
                            a = [c.range.start, c.range.end, o.range.start, o.range.end];
                          a.sort(To);
                          let i = {};
                          for (let s of e) {
                            let l = s(n, t);
                            if (!1 === l) return null;
                            l && Object.assign(i, l);
                          }
                          return (i.range = { start: a[0], end: a[3] }), (i.allDay = c.allDay), i;
                        })(h, i, l.pluginHooks.dateSelectionTransformers)),
                        (!f ||
                          !(function ir(n, t, e) {
                            return !!Y2(t.validRange, n.range) && E6({ dateSelection: n }, e);
                          })(f, i.dateProfile, l)) &&
                          ((d = !0), (f = null));
                    }
                    f ? l.dispatch({ type: 'SELECT_DATES', selection: f }) : s || l.dispatch({ type: 'UNSELECT_DATES' }),
                      d ? H3() : N3(),
                      s || (this.dragSelection = f);
                  }),
                  (this.handlePointerUp = i => {
                    this.dragSelection && (e6(this.dragSelection, i, this.component.context), (this.dragSelection = null));
                  });
                let { component: e } = t,
                  { options: c } = e.context,
                  o = (this.dragging = new e2(t.el));
                (o.touchScrollAllowed = !1), (o.minDistance = c.selectMinDistance || 0), (o.autoScroller.isEnabled = c.dragScroll);
                let a = (this.hitDragging = new p2(this.dragging, r4(t)));
                a.emitter.on('pointerdown', this.handlePointerDown),
                  a.emitter.on('dragstart', this.handleDragStart),
                  a.emitter.on('hitupdate', this.handleHitUpdate),
                  a.emitter.on('pointerup', this.handlePointerUp);
              }
              destroy() {
                this.dragging.destroy();
              }
            },
            x5,
            class Wl extends Q1 {
              constructor(t) {
                super(t),
                  (this.draggingSegEl = null),
                  (this.draggingSeg = null),
                  (this.eventRange = null),
                  (this.relevantEvents = null),
                  (this.validMutation = null),
                  (this.mutatedRelevantEvents = null),
                  (this.handlePointerDown = a => {
                    let { component: i } = this,
                      l = $1(this.querySegEl(a)),
                      f = (this.eventRange = l.eventRange);
                    (this.dragging.minDistance = i.context.options.eventDragMinDistance),
                      this.dragging.setIgnoreMove(
                        !this.component.isValidSegDownEl(a.origEvent.target) ||
                          (a.isTouch && this.component.props.eventSelection !== f.instance.instanceId),
                      );
                  }),
                  (this.handleDragStart = a => {
                    let { context: i } = this.component,
                      s = this.eventRange;
                    this.relevantEvents = e4(i.getCurrentData().eventStore, this.eventRange.instance.instanceId);
                    let l = this.querySegEl(a);
                    (this.draggingSegEl = l),
                      (this.draggingSeg = $1(l)),
                      i.calendarApi.unselect(),
                      i.emitter.trigger('eventResizeStart', {
                        el: l,
                        event: new B(i, s.def, s.instance),
                        jsEvent: a.origEvent,
                        view: i.viewApi,
                      });
                  }),
                  (this.handleHitUpdate = (a, i, s) => {
                    let { context: l } = this.component,
                      f = this.relevantEvents,
                      d = this.hitDragging.initialHit,
                      h = this.eventRange.instance,
                      g = null,
                      u = null,
                      C = !1,
                      M = { affectedEvents: f, mutatedEvents: { defs: {}, instances: {} }, isEvent: !0 };
                    a &&
                      ((a.componentId === d.componentId && this.isHitComboAllowed && !this.isHitComboAllowed(d, a)) ||
                        (g = (function ql(n, t, e, c) {
                          let o = n.context.dateEnv,
                            s = Y1(n.dateSpan.range.start, t.dateSpan.range.start, o, n.largeUnit);
                          if (e) {
                            if (o.add(c.start, s) < c.end) return { startDelta: s };
                          } else if (o.add(c.end, s) > c.start) return { endDelta: s };
                          return null;
                        })(d, a, s.subjectEl.classList.contains('fc-event-resizer-start'), h.range))),
                      g &&
                        ((u = o4(f, l.getCurrentData().eventUiBases, g, l)),
                        (M.mutatedEvents = u),
                        k6(M, a.dateProfile, l) || ((C = !0), (g = null), (u = null), (M.mutatedEvents = null))),
                      l.dispatch(u ? { type: 'SET_EVENT_RESIZE', state: M } : { type: 'UNSET_EVENT_RESIZE' }),
                      C ? H3() : N3(),
                      i || (g && f3(d, a) && (g = null), (this.validMutation = g), (this.mutatedRelevantEvents = u));
                  }),
                  (this.handleDragEnd = a => {
                    let { context: i } = this.component,
                      s = this.eventRange.def,
                      l = this.eventRange.instance,
                      f = new B(i, s, l),
                      d = this.relevantEvents,
                      h = this.mutatedRelevantEvents;
                    if (
                      (i.emitter.trigger('eventResizeStop', { el: this.draggingSegEl, event: f, jsEvent: a.origEvent, view: i.viewApi }),
                      this.validMutation)
                    ) {
                      let g = new B(i, h.defs[s.defId], l ? h.instances[l.instanceId] : null);
                      i.dispatch({ type: 'MERGE_EVENTS', eventStore: h });
                      let u = {
                        oldEvent: f,
                        event: g,
                        relatedEvents: B1(h, i, l),
                        revert() {
                          i.dispatch({ type: 'MERGE_EVENTS', eventStore: d });
                        },
                      };
                      i.emitter.trigger(
                        'eventResize',
                        Object.assign(Object.assign({}, u), {
                          el: this.draggingSegEl,
                          startDelta: this.validMutation.startDelta || L(0),
                          endDelta: this.validMutation.endDelta || L(0),
                          jsEvent: a.origEvent,
                          view: i.viewApi,
                        }),
                      ),
                        i.emitter.trigger('eventChange', u);
                    } else i.emitter.trigger('_noEventResize');
                    (this.draggingSeg = null), (this.relevantEvents = null), (this.validMutation = null);
                  });
                let { component: e } = t,
                  c = (this.dragging = new e2(t.el));
                (c.pointer.selector = '.fc-event-resizer'),
                  (c.touchScrollAllowed = !1),
                  (c.autoScroller.isEnabled = e.context.options.dragScroll);
                let o = (this.hitDragging = new p2(this.dragging, r4(t)));
                o.emitter.on('pointerdown', this.handlePointerDown),
                  o.emitter.on('dragstart', this.handleDragStart),
                  o.emitter.on('hitupdate', this.handleHitUpdate),
                  o.emitter.on('dragend', this.handleDragEnd);
              }
              destroy() {
                this.dragging.destroy();
              }
              querySegEl(t) {
                return t1(t.subjectEl, '.fc-event');
              }
            },
          ],
          calendarInteractions: [
            class Yl {
              constructor(t) {
                (this.context = t),
                  (this.isRecentPointerDateSelect = !1),
                  (this.matchesCancel = !1),
                  (this.matchesEvent = !1),
                  (this.onSelect = c => {
                    c.jsEvent && (this.isRecentPointerDateSelect = !0);
                  }),
                  (this.onDocumentPointerDown = c => {
                    let o = this.context.options.unselectCancel,
                      a = hn(c.origEvent);
                    (this.matchesCancel = !!t1(a, o)), (this.matchesEvent = !!t1(a, x5.SELECTOR));
                  }),
                  (this.onDocumentPointerUp = c => {
                    let { context: o } = this,
                      { documentPointer: a } = this,
                      i = o.getCurrentData();
                    if (!a.wasTouchScroll) {
                      if (i.dateSelection && !this.isRecentPointerDateSelect) {
                        let s = o.options.unselectAuto;
                        s && (!s || !this.matchesCancel) && o.calendarApi.unselect(c);
                      }
                      i.eventSelection && !this.matchesEvent && o.dispatch({ type: 'UNSELECT_EVENT' });
                    }
                    this.isRecentPointerDateSelect = !1;
                  });
                let e = (this.documentPointer = new T4(document));
                (e.shouldIgnoreMove = !0),
                  (e.shouldWatchScroll = !1),
                  e.emitter.on('pointerdown', this.onDocumentPointerDown),
                  e.emitter.on('pointerup', this.onDocumentPointerUp),
                  t.emitter.on('select', this.onSelect);
              }
              destroy() {
                this.context.emitter.off('select', this.onSelect), this.documentPointer.destroy();
              }
            },
          ],
          elementDraggingImpl: e2,
          optionRefiners: Zl,
          listenerRefiners: $l,
        }),
        ed = b(7374),
        W = b.n(ed),
        nd = b(501),
        cd = b.n(nd),
        od = b(8037),
        ad = b.n(od),
        rd = b(5859),
        id = b.n(rd),
        sd = b(2411),
        ld = b.n(sd);
      const dd = ['fc'];
      function fd(n, t) {
        if ((1 & n && (r.j41(0, 'div', 19), r.EFF(1), r.k0s()), 2 & n)) {
          const e = r.XpG();
          r.R7$(), r.SpI('\n    No events ', 'timeGridDay' === e.activeView ? 'today' : 'this week', '.\n  ');
        }
      }
      W().extend(id()), W().extend(cd()), W().extend(ad()), W().extend(ld());
      let ud = (() => {
        class n {
          set events(e) {
            if (((this._events = [...e]), this.viewReady)) {
              const c = this.calendarComp.getApi();
              c.refetchEvents(), this.updateEventCount(c.view), this.adjustTimeWindow(c.view);
            }
          }
          get events() {
            return this._events;
          }
          constructor(e) {
            (this._events = []),
              (this.eventSelected = new r.bkB()),
              (this.activeView = 'dayGridMonth'),
              (this.calendarTitle = ''),
              (this.eventCountText = ''),
              (this.noEventsInRange = !1),
              (this.calendarOptions = {
                plugins: [Gs, kl, td],
                timeZone: 'local',
                headerToolbar: !1,
                initialView: 'dayGridMonth',
                nowIndicator: !0,
                dayMaxEventRows: 4,
                contentHeight: 'auto',
                events: (c, o) => o(this.toFullCalendarEvents(this._events)),
                datesSet: ({ view: c }) => {
                  (this.activeView = c.type),
                    this.updateCalendarTitle(c),
                    this.updateEventCount(c),
                    this.adjustTimeWindow(c),
                    this.cdr.markForCheck();
                },
                eventClick: c => this.onEventClick(c),
              }),
              (this.viewReady = !1),
              (this.router = (0, r.WQX)(Q.Ix)),
              (this.cdr = (0, r.WQX)(r.gRc)),
              e.addIcons(c1.Wzs, c1.XkK);
          }
          ngAfterViewInit() {
            (this.viewReady = !0),
              this.updateCalendarTitle(this.calendarComp.getApi().view),
              this.updateEventCount(this.calendarComp.getApi().view),
              this.cdr.detectChanges();
          }
          prev() {
            this.calendarComp.getApi().prev();
          }
          next() {
            this.calendarComp.getApi().next();
          }
          today() {
            this.calendarComp.getApi().today();
          }
          setCalendarView(e) {
            this.calendarComp.getApi().changeView(e);
          }
          prevEvent() {
            this.goToAdjacentEvent(-1);
          }
          nextEvent() {
            this.goToAdjacentEvent(1);
          }
          get hideGrid() {
            return this.noEventsInRange && ('timeGridDay' === this.activeView || 'timeGridWeek' === this.activeView);
          }
          onEventClick(e) {
            e.jsEvent.preventDefault();
            const c = Number(e.event.id);
            c && (this.eventSelected.emit(c), this.router.navigate(['/event', c, 'view']));
          }
          toFullCalendarEvents(e) {
            return e
              .filter(c => c.date)
              .flatMap(c => this.splitIntoDaySegments({ id: String(c.id), title: c.title ?? '', date: c.date, duration: c.duration }));
          }
          updateEventCount(e) {
            const c = W()(e.activeStart),
              o = W()(e.activeEnd),
              a = this._events.filter(s => !!s.date && W().utc(s.date).isBetween(c, o, null, '[]')).length;
            this.eventCountText = `${a} ${'dayGridMonth' === e.type ? (1 === a ? 'event this month' : 'events this month') : 'timeGridWeek' === e.type ? (1 === a ? 'event this week' : 'events this week') : 1 === a ? 'event today' : 'events today'}`;
          }
          updateCalendarTitle(e) {
            const c = e.calendar.getDate(),
              o = new Intl.DateTimeFormat(navigator.language, { month: 'long', year: 'numeric' });
            if ('dayGridMonth' === e.type) return void (this.calendarTitle = o.format(c));
            if ('timeGridDay' === e.type)
              return void (this.calendarTitle = new Intl.DateTimeFormat(navigator.language, { dateStyle: 'full' }).format(c));
            const a = e.activeStart,
              i = W()(e.activeEnd).subtract(1, 'day').toDate(),
              s = new Intl.DateTimeFormat(navigator.language, { month: 'short', day: 'numeric' }),
              l = new Intl.DateTimeFormat(navigator.language, { month: 'long', day: 'numeric', year: 'numeric' }),
              f = a.getFullYear() === i.getFullYear();
            this.calendarTitle =
              f && a.getMonth() === i.getMonth()
                ? `${this.ordinal(a.getDate())} - ${this.ordinal(i.getDate())} ${o.format(a)}`
                : f
                  ? `${s.format(a)} - ${s.format(i)} ${a.getFullYear()}`
                  : `${l.format(a)} - ${l.format(i)}`;
          }
          ordinal(e) {
            return `${e}${{ one: 'st', two: 'nd', few: 'rd', other: 'th' }[new Intl.PluralRules('en', { type: 'ordinal' }).select(e)] ?? 'th'}`;
          }
          minutesToHHMMSS(e) {
            const c = Math.floor(e / 60),
              o = e % 60;
            return W()().hour(c).minute(o).second(0).format('HH:mm:ss');
          }
          goToAdjacentEvent(e) {
            if (!this._events.length) return;
            const c = this.calendarComp.getApi(),
              o = W()(c.getDate()),
              a = this.toFullCalendarEvents(this._events).sort((l, f) => {
                const h = f.start;
                return l.start.getTime() - h.getTime();
              }),
              i = Array.from(
                new Map(
                  a.map(l => {
                    const f = W()(l.start);
                    return [l.id, f];
                  }),
                ).values(),
              ),
              s = 1 === e ? i.find(l => l.isAfter(o)) : [...i].reverse().find(l => l.isBefore(o));
            s && (c.gotoDate(s.toDate()), this.activeView.startsWith('timeGrid') && c.setOption('scrollTime', s.format('HH:mm:ss')));
          }
          adjustTimeWindow(e) {
            const c = this.calendarComp.getApi();
            if ('timeGridDay' !== e.type && 'timeGridWeek' !== e.type) return (this.noEventsInRange = !1), void this.resetTimeWindow();
            const o = W()(e.activeStart),
              a = W()(e.activeEnd),
              i = [];
            for (const f of this.toFullCalendarEvents(this._events)) {
              const d = W()(f.start),
                h = W()(f.end);
              !h.isAfter(o) || !d.isBefore(a) || i.push({ start: W().max(d, o), end: W().min(h, a) });
            }
            if (0 === i.length) return (this.noEventsInRange = !0), void this.resetTimeWindow();
            this.noEventsInRange = !1;
            let s = 1440,
              l = 0;
            for (const { start: f, end: d } of i) {
              const h = f.startOf('day');
              (s = Math.min(s, f.diff(h, 'minute'))), (l = Math.max(l, d.diff(h, 'minute')));
            }
            (s = Math.max(0, s - 60)),
              (l = Math.min(1440, l + 60)),
              l - s < 60
                ? this.resetTimeWindow()
                : (c.setOption('slotMinTime', this.minutesToHHMMSS(s)),
                  c.setOption('slotMaxTime', this.minutesToHHMMSS(l)),
                  c.setOption('scrollTime', this.minutesToHHMMSS(s)));
          }
          resetTimeWindow() {
            const e = this.calendarComp.getApi();
            e.setOption('slotMinTime', '00:00:00'), e.setOption('slotMaxTime', '24:00:00'), e.setOption('scrollTime', '00:00:00');
          }
          splitIntoDaySegments(e) {
            const c = [],
              o = W().utc(e.date),
              a = e.duration ? o.clone().add(e.duration, 'hour') : o.clone();
            if (!e.duration || a.isSame(o))
              return [{ id: e.id, title: e.title, start: o.toDate(), allDay: !1, extendedProps: { segmentKey: o.format('YYYY-MM-DD') } }];
            let i = o.clone();
            for (; i.isBefore(a); ) {
              const s = i.clone().startOf('day'),
                l = s.clone().add(1, 'day'),
                f = W().max(i, s),
                d = W().min(a, l);
              d.isAfter(f) &&
                c.push({
                  id: e.id,
                  title: e.title,
                  start: f.toDate(),
                  end: d.toDate(),
                  allDay: !1,
                  extendedProps: { segmentKey: s.format('YYYY-MM-DD') },
                }),
                (i = l);
            }
            return c;
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)(r.rXU(D.QB));
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-calendar']],
              viewQuery: function (c, o) {
                if ((1 & c && r.GBs(dd, 7), 2 & c)) {
                  let a;
                  r.mGM((a = r.lsd())) && (o.calendarComp = a.first);
                }
              },
              inputs: { events: 'events', society: 'society' },
              outputs: { eventSelected: 'eventSelected' },
              standalone: !0,
              features: [r.aNF],
              decls: 62,
              vars: 19,
              consts: [
                ['fc', ''],
                ['id', 'calendar-section', 'aria-labelledby', 'calendar-title', 1, 'calendar-card'],
                ['id', 'calendar-title', 1, 'section-title'],
                ['role', 'group', 'aria-label', 'Calendar navigation', 1, 'calendar-header'],
                ['role', 'group', 'aria-label', 'Change period', 1, 'btn-group', 'nav-group'],
                ['type', 'button', 'aria-label', 'Show previous period', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click'],
                ['aria-hidden', 'true', 3, 'icon'],
                ['type', 'button', 'aria-label', 'Show next period', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click'],
                ['role', 'group', 'aria-label', 'Calendar view mode', 1, 'btn-group', 'view-group'],
                ['type', 'button', 'aria-label', 'Switch to day view', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click'],
                ['type', 'button', 'aria-label', 'Switch to week view', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click'],
                ['type', 'button', 'aria-label', 'Switch to month view', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click'],
                ['role', 'group', 'aria-label', 'Go to previous or next event', 1, 'btn-group', 'event-nav-group'],
                [
                  'type',
                  'button',
                  'aria-label',
                  'Go to previous event',
                  1,
                  'btn',
                  'btn-outline-secondary',
                  'btn-sm',
                  3,
                  'click',
                  'disabled',
                ],
                ['type', 'button', 'aria-label', 'Go to next event', 1, 'btn', 'btn-outline-secondary', 'btn-sm', 3, 'click', 'disabled'],
                ['role', 'status', 'aria-live', 'polite', 'aria-atomic', 'true', 1, 'calendar-title'],
                ['role', 'status', 'aria-live', 'polite', 'aria-atomic', 'true', 1, 'calendar-event-count'],
                ['aria-label', 'Interactive society events calendar', 3, 'options'],
                ['class', 'no-events-overlay', 'role', 'status', 'aria-live', 'polite', 'aria-atomic', 'true', 4, 'ngIf'],
                ['role', 'status', 'aria-live', 'polite', 'aria-atomic', 'true', 1, 'no-events-overlay'],
              ],
              template: function (c, o) {
                if (1 & c) {
                  const a = r.RV6();
                  r.EFF(0, '\n'),
                    r.j41(1, 'section', 1),
                    r.EFF(2, '\n  '),
                    r.EFF(3, '\n  '),
                    r.j41(4, 'h2', 2),
                    r.EFF(5, 'Society Calendar'),
                    r.k0s(),
                    r.EFF(6, '\n  '),
                    r.EFF(7, '\n  '),
                    r.j41(8, 'div', 3),
                    r.EFF(9, '\n    '),
                    r.EFF(10, '\n    '),
                    r.j41(11, 'div', 4),
                    r.EFF(12, '\n      '),
                    r.j41(13, 'button', 5),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.prev());
                    }),
                    r.EFF(14, '\n        '),
                    r.nrm(15, 'fa-icon', 6),
                    r.EFF(16, '\n      '),
                    r.k0s(),
                    r.EFF(17, '\n\n      '),
                    r.j41(18, 'button', 7),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.next());
                    }),
                    r.EFF(19, '\n        '),
                    r.nrm(20, 'fa-icon', 6),
                    r.EFF(21, '\n      '),
                    r.k0s(),
                    r.EFF(22, '\n    '),
                    r.k0s(),
                    r.EFF(23, '\n\n    '),
                    r.EFF(24, '\n    '),
                    r.j41(25, 'div', 8),
                    r.EFF(26, '\n      '),
                    r.j41(27, 'button', 9),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.setCalendarView('timeGridDay'));
                    }),
                    r.EFF(28, '\n        Day\n      '),
                    r.k0s(),
                    r.EFF(29, '\n\n      '),
                    r.j41(30, 'button', 10),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.setCalendarView('timeGridWeek'));
                    }),
                    r.EFF(31, '\n        Week\n      '),
                    r.k0s(),
                    r.EFF(32, '\n\n      '),
                    r.j41(33, 'button', 11),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.setCalendarView('dayGridMonth'));
                    }),
                    r.EFF(34, '\n        Month\n      '),
                    r.k0s(),
                    r.EFF(35, '\n    '),
                    r.k0s(),
                    r.EFF(36, '\n    '),
                    r.j41(37, 'div', 12),
                    r.EFF(38, '\n      '),
                    r.j41(39, 'button', 13),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.prevEvent());
                    }),
                    r.EFF(40, '\n        Previous Event\n      '),
                    r.k0s(),
                    r.EFF(41, '\n\n      '),
                    r.j41(42, 'button', 14),
                    r.bIt('click', function () {
                      return r.eBV(a), r.Njj(o.nextEvent());
                    }),
                    r.EFF(43, '\n        Next Event\n      '),
                    r.k0s(),
                    r.EFF(44, '\n    '),
                    r.k0s(),
                    r.EFF(45, '\n  '),
                    r.k0s(),
                    r.EFF(46, '\n\n  '),
                    r.EFF(47, '\n  '),
                    r.j41(48, 'div', 15),
                    r.EFF(49),
                    r.k0s(),
                    r.EFF(50, '\n  '),
                    r.j41(51, 'div', 16),
                    r.EFF(52),
                    r.k0s(),
                    r.EFF(53, '\n\n  '),
                    r.EFF(54, '\n  '),
                    r.j41(55, 'full-calendar', 17, 0),
                    r.EFF(57, '\n  '),
                    r.k0s(),
                    r.EFF(58, '\n\n  '),
                    r.DNE(59, fd, 2, 1, 'div', 18),
                    r.EFF(60, '\n'),
                    r.k0s(),
                    r.EFF(61, '\n');
                }
                2 & c &&
                  (r.R7$(15),
                  r.Y8G('icon', 'chevron-left'),
                  r.R7$(5),
                  r.Y8G('icon', 'chevron-right'),
                  r.R7$(7),
                  r.AVh('active', 'timeGridDay' === o.activeView),
                  r.BMQ('aria-pressed', 'timeGridDay' === o.activeView),
                  r.R7$(3),
                  r.AVh('active', 'timeGridWeek' === o.activeView),
                  r.BMQ('aria-pressed', 'timeGridWeek' === o.activeView),
                  r.R7$(3),
                  r.AVh('active', 'dayGridMonth' === o.activeView),
                  r.BMQ('aria-pressed', 'dayGridMonth' === o.activeView),
                  r.R7$(6),
                  r.Y8G('disabled', 0 === o._events.length),
                  r.R7$(3),
                  r.Y8G('disabled', 0 === o._events.length),
                  r.R7$(7),
                  r.SpI('\n    ', o.calendarTitle, '\n  '),
                  r.R7$(3),
                  r.SpI('\n    ', o.eventCountText, '\n  '),
                  r.R7$(3),
                  r.xc7('display', o.hideGrid ? 'none' : 'block'),
                  r.Y8G('options', o.calendarOptions),
                  r.R7$(4),
                  r.Y8G('ngIf', o.noEventsInRange));
              },
              dependencies: [y.MD, y.bT, Ms, vs, D.aY],
              styles: [
                '@charset "UTF-8";.calendar-card[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;margin:2rem auto;padding:1.5rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:10px;box-shadow:0 4px 12px #0000000d}.calendar-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{font-size:1.5rem;margin-bottom:1rem;border-bottom:1px solid var(--t41-border);padding-bottom:.5rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin-bottom:1rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .nav-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .view-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .event-nav-group[_ngcontent-%COMP%]{display:flex;flex:1 1 auto;flex-wrap:wrap;justify-content:center;gap:.25rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1 1 32%;min-width:2.5rem;padding:.4rem .8rem;margin:0;border:1px solid var(--t41-border);background:none;border-radius:4px;cursor:pointer;transition:background .2s ease,box-shadow .2s ease}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{color:var(--t41-blue);border-color:var(--t41-blue);background-color:var(--t41-background-color)}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background-color:var(--t41-background-hover)}.calendar-card[_ngcontent-%COMP%]   .calendar-title[_ngcontent-%COMP%]{font-size:1.6rem;font-weight:500;margin:1rem 0;color:var(--t41-text-color)}.calendar-card[_ngcontent-%COMP%]   .calendar-event-count[_ngcontent-%COMP%]{margin:-20px 0 20px}.calendar-card[_ngcontent-%COMP%]   full-calendar[_ngcontent-%COMP%]{border:1px solid var(--t41-border);border-radius:6px;overflow:hidden}@media (max-width: 576px){.calendar-card[_ngcontent-%COMP%]{padding:1rem}.calendar-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{font-size:1.25rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(4.5rem,1fr));gap:.25rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .nav-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .view-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .event-nav-group[_ngcontent-%COMP%]{flex:none;justify-content:center;grid-column:span 2}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .view-group[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{font-size:.75rem;padding:.25rem .5rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .event-nav-group[_ngcontent-%COMP%]{display:none}.calendar-card[_ngcontent-%COMP%]   .calendar-title[_ngcontent-%COMP%]{font-size:1.4rem}}@media (max-width: 576px){.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .nav-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .view-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .event-nav-group[_ngcontent-%COMP%]{display:flex;width:100%;justify-content:space-between}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 .25rem;padding:.5rem}}@media (max-width: 576px){.calendar-card[_ngcontent-%COMP%]{padding:.75rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .nav-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .view-group[_ngcontent-%COMP%], .calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   .event-nav-group[_ngcontent-%COMP%]{margin-left:0;justify-content:space-between;flex:0 0 auto}.calendar-card[_ngcontent-%COMP%]   .calendar-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 .25rem}}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      var d1 = b(9417),
        k5 = b(1626),
        gd = b(1413),
        hd = b(6977);
      const md = ['reviews'],
        pd = () => [1, 2, 3, 4, 5];
      function Cd(n, t) {
        1 & n &&
          (r.j41(0, 'div', 12),
          r.EFF(1, '\n    '),
          r.j41(2, 'small'),
          r.EFF(3, 'Please sign in to submit a review.'),
          r.k0s(),
          r.EFF(4, '\n  '),
          r.k0s());
      }
      function vd(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'button', 19),
            r.bIt('click', function () {
              const o = r.eBV(e).$implicit,
                a = r.XpG(2);
              return r.Njj(a.feedbackForm.controls.rating.setValue(o));
            }),
            r.EFF(1, '\n          '),
            r.nrm(2, 'fa-icon', 20),
            r.EFF(3, '\n        '),
            r.k0s();
        }
        if (2 & n) {
          let e;
          const c = t.$implicit,
            o = r.XpG(2);
          r.AVh('filled', (null !== (e = o.feedbackForm.controls.rating.value) && void 0 !== e ? e : 0) >= c),
            r.BMQ('aria-checked', o.feedbackForm.controls.rating.value === c),
            r.R7$(2),
            r.Y8G('icon', o.faStar);
        }
      }
      function Md(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'form', 13),
            r.bIt('ngSubmit', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.submit());
            }),
            r.EFF(1, '\n    '),
            r.nrm(2, 'textarea', 14),
            r.EFF(3, '\n\n    '),
            r.j41(4, 'div', 15),
            r.EFF(5, '\n      '),
            r.EFF(6, '\n      '),
            r.j41(7, 'div', 16),
            r.EFF(8, '\n        '),
            r.DNE(9, vd, 4, 4, 'button', 17),
            r.EFF(10, '\n      '),
            r.k0s(),
            r.EFF(11, '\n\n      '),
            r.j41(12, 'button', 18),
            r.EFF(13, 'Save Feedback'),
            r.k0s(),
            r.EFF(14, '\n    '),
            r.k0s(),
            r.EFF(15, '\n  '),
            r.k0s();
        }
        if (2 & n) {
          const e = r.XpG();
          r.Y8G('formGroup', e.feedbackForm), r.R7$(9), r.Y8G('ngForOf', r.lJ4(3, pd)), r.R7$(3), r.Y8G('disabled', e.feedbackForm.invalid);
        }
      }
      function _d(n, t) {
        if (
          (1 & n &&
            (r.j41(0, 'div', 21),
            r.EFF(1, '\n      '),
            r.nrm(2, 'jhi-app-rating-stars', 22),
            r.EFF(3, '\n      '),
            r.j41(4, 'small', 23),
            r.EFF(5),
            r.nI1(6, 'date'),
            r.k0s(),
            r.EFF(7, '\n      '),
            r.j41(8, 'p', 24),
            r.EFF(9),
            r.k0s(),
            r.EFF(10, '\n    '),
            r.k0s()),
          2 & n)
        ) {
          let e;
          const c = t.$implicit,
            o = r.XpG();
          r.R7$(2),
            r.Y8G('rating', null !== (e = c.rating) && void 0 !== e ? e : 0),
            r.R7$(3),
            r.SpI('\n        ', r.ii3(6, 3, o.toNativeDate(c.createdDate), 'shortDate', 'Europe/London', 'en-GB'), '\n      '),
            r.R7$(4),
            r.JRh(c.comment);
        }
      }
      let bd = (() => {
        class n {
          constructor() {
            (this.feedbacks = []),
              (this.submitted = new r.bkB()),
              (this.faStar = c1.yy),
              (this.isLoggedIn = !1),
              (this.fb = (0, r.WQX)(d1.ok)),
              (this.feedbackForm = this.fb.group({
                comment: this.fb.control('', { nonNullable: !0, validators: [d1.k0.required] }),
                rating: this.fb.control(null, { validators: [d1.k0.required, d1.k0.min(1)] }),
              })),
              (this.http = (0, r.WQX)(k5.Qq)),
              (this.accountService = (0, r.WQX)(n1.D)),
              (this.cdr = (0, r.WQX)(r.gRc)),
              (this.destroy$ = new gd.B());
          }
          ngOnInit() {
            this.accountService
              .getAuthenticationState()
              .pipe((0, hd.Q)(this.destroy$))
              .subscribe(e => {
                (this.isLoggedIn = null != e), this.cdr.markForCheck();
              });
          }
          ngAfterViewInit() {
            const e = this.reviewsSectionEl.nativeElement;
            this.setSectionHeight(e.getBoundingClientRect().height),
              (this.resizeObserver = new ResizeObserver(c => {
                for (const o of c) {
                  let a;
                  const i = o.borderBoxSize;
                  i && (Array.isArray(i) ? (a = i[0]?.blockSize) : 'object' == typeof i && (a = i.blockSize)),
                    (null == a || isNaN(a)) && (a = o.target.getBoundingClientRect().height),
                    this.setSectionHeight(a);
                }
              }));
            try {
              this.resizeObserver.observe(e, { box: 'border-box' });
            } catch {
              this.resizeObserver.observe(e);
            }
          }
          ngOnDestroy() {
            this.destroy$.next(), this.destroy$.complete(), this.resizeObserver?.disconnect();
          }
          get ownFeedbacks() {
            return this.feedbacks.filter(e => e.society?.id === this.societyId);
          }
          get reviewCount() {
            return this.ownFeedbacks.length;
          }
          get ratingAverage() {
            const e = this.ownFeedbacks;
            return 0 === e.length ? 0 : e.reduce((c, o) => c + (o.rating ?? 0), 0) / e.length;
          }
          trackById(e, c) {
            return c.id;
          }
          toNativeDate(e) {
            return null == e ? null : e instanceof Date ? e : W().isDayjs(e) ? e.toDate() : new Date(e);
          }
          submit() {
            if (!this.isLoggedIn || this.feedbackForm.invalid) return;
            const { comment: e, rating: c } = this.feedbackForm.value,
              o = W()().toDate();
            this.http.post('/api/society-feedbacks', { comment: e, rating: c, createdDate: o, society: { id: this.societyId } }).subscribe({
              next: a => {
                a.society || (a = { ...a, society: { id: this.societyId } }),
                  (this.feedbacks = [...this.feedbacks, a]),
                  this.feedbackForm.reset({ comment: '', rating: null }),
                  this.cdr.markForCheck(),
                  this.submitted.emit();
              },
              error: () => alert('Could not save feedback. Please try again.'),
            });
          }
          setSectionHeight(e) {
            this.reviewsSectionEl.nativeElement.style.setProperty('--reviews-h', `${e}px`);
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)();
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-reviews']],
              viewQuery: function (c, o) {
                if ((1 & c && r.GBs(md, 7), 2 & c)) {
                  let a;
                  r.mGM((a = r.lsd())) && (o.reviewsSectionEl = a.first);
                }
              },
              inputs: { societyId: 'societyId', feedbacks: 'feedbacks' },
              outputs: { submitted: 'submitted' },
              standalone: !0,
              features: [r.aNF],
              decls: 36,
              vars: 10,
              consts: [
                ['reviews', ''],
                ['id', 'reviews-section', 1, 'reviews-section', 'info-card'],
                [1, 'section-title'],
                [1, 'reviews-header-compact'],
                [1, 'avg-block'],
                [1, 'inline-stars', 3, 'rating'],
                [1, 'avg-value'],
                [1, 'total-reviews'],
                ['class', 'review-notice', 4, 'ngIf'],
                ['class', 'reviews-form', 3, 'formGroup', 'ngSubmit', 4, 'ngIf'],
                [1, 'reviews-list'],
                ['class', 'review-card', 4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                [1, 'review-notice'],
                [1, 'reviews-form', 3, 'ngSubmit', 'formGroup'],
                ['formControlName', 'comment', 'rows', '2', 'placeholder', 'Write your review here\u2026', 'aria-label', 'Review comment'],
                [1, 'form-controls'],
                ['role', 'radiogroup', 'aria-label', 'Select rating', 1, 'star-picker'],
                ['type', 'button', 'class', 'star-btn', 'role', 'radio', 3, 'filled', 'click', 4, 'ngFor', 'ngForOf'],
                ['type', 'submit', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['type', 'button', 'role', 'radio', 1, 'star-btn', 3, 'click'],
                [3, 'icon'],
                [1, 'review-card'],
                [1, 'inline-stars', 'small', 3, 'rating'],
                [1, 'date'],
                [1, 'comment'],
              ],
              template: function (c, o) {
                1 & c &&
                  (r.j41(0, 'section', 1, 0),
                  r.EFF(2, '\n  '),
                  r.EFF(3, '\n  '),
                  r.j41(4, 'h1', 2),
                  r.EFF(5, 'Society Reviews'),
                  r.k0s(),
                  r.EFF(6, '\n\n  '),
                  r.EFF(7, '\n  '),
                  r.j41(8, 'div', 3),
                  r.EFF(9, '\n    '),
                  r.j41(10, 'div', 4),
                  r.EFF(11, '\n      '),
                  r.nrm(12, 'jhi-app-rating-stars', 5),
                  r.EFF(13, '\n      '),
                  r.j41(14, 'span', 6),
                  r.EFF(15),
                  r.nI1(16, 'number'),
                  r.k0s(),
                  r.EFF(17, '\n    '),
                  r.k0s(),
                  r.EFF(18, '\n    '),
                  r.j41(19, 'span', 7),
                  r.EFF(20),
                  r.k0s(),
                  r.EFF(21, '\n  '),
                  r.k0s(),
                  r.EFF(22, '\n\n  '),
                  r.EFF(23, '\n  '),
                  r.DNE(24, Cd, 5, 0, 'div', 8),
                  r.EFF(25, '\n\n  '),
                  r.EFF(26, '\n  '),
                  r.DNE(27, Md, 16, 4, 'form', 9),
                  r.EFF(28, '\n\n  '),
                  r.EFF(29, '\n  '),
                  r.j41(30, 'div', 10),
                  r.EFF(31, '\n    '),
                  r.DNE(32, _d, 11, 8, 'div', 11),
                  r.EFF(33, '\n  '),
                  r.k0s(),
                  r.EFF(34, '\n'),
                  r.k0s(),
                  r.EFF(35, '\n')),
                  2 & c &&
                    (r.R7$(12),
                    r.Y8G('rating', o.ratingAverage),
                    r.R7$(3),
                    r.SpI('\n        ', r.i5U(16, 7, o.ratingAverage, '1.1-1'), '\n      '),
                    r.R7$(5),
                    r.SpI(' ', o.reviewCount, ' Reviews '),
                    r.R7$(4),
                    r.Y8G('ngIf', !o.isLoggedIn),
                    r.R7$(3),
                    r.Y8G('ngIf', o.isLoggedIn),
                    r.R7$(5),
                    r.Y8G('ngForOf', o.ownFeedbacks)('ngForTrackBy', o.trackById));
              },
              dependencies: [y.MD, y.Sq, y.bT, y.QX, y.vh, d1.X1, d1.qT, d1.me, d1.BC, d1.cb, d1.j4, d1.JD, D.dX, D.aY, ge],
              styles: [
                '@charset "UTF-8";.reviews-section[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;margin:2rem auto;padding:1.75rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:10px;box-shadow:0 4px 12px #0000000d;display:flex;flex-direction:column;gap:1.5rem}@media (max-width: 768px){.reviews-section[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}}.reviews-section[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:600;margin:0 0 1rem;border-bottom:1px solid var(--t41-border-color);padding-bottom:.5rem;color:var(--t41-text-color)}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .inline-stars[_ngcontent-%COMP%]{font-size:1.3rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .avg-value[_ngcontent-%COMP%]{font-weight:600;font-size:1.6rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .total-reviews[_ngcontent-%COMP%]{background:var(--t41-accent-bg);color:var(--t41-accent-text);border-radius:999px;padding:.2rem .9rem;font-weight:600;font-size:.85rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{flex:1 1 100%;border:1px solid var(--t41-border-color);background-color:var(--t41-background-color);border-radius:8px;padding:.75rem;resize:vertical;font:inherit;line-height:1.4;transition:border .2s}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]:focus{outline:none;border-color:var(--t41-blue)}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;width:100%}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]{display:flex;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .star-btn[_ngcontent-%COMP%]{border:none;background:none;font-size:1.4rem;cursor:pointer;opacity:.4;padding:.15rem;transition:transform .15s,opacity .2s}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .star-btn.filled[_ngcontent-%COMP%]{opacity:1;color:var(--t41-orange)}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .star-btn[_ngcontent-%COMP%]:hover, .reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .star-btn[_ngcontent-%COMP%]:focus-visible{color:var(--t41-orange);transform:scale(1.1);outline:none}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]{border:none;background:var(--t41-blue);color:var(--t41-background-color);padding:.45rem 1.2rem;border-radius:6px;font-weight:600;cursor:pointer;transition:background .25s,box-shadow .25s,transform .25s,color .3s ease}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]:hover:not(:disabled){background:var(--t41-blue-dark);box-shadow:0 2px 6px var(--t41-shadow-color);transform:translateY(-1px)}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]:active:not(:disabled){transform:scale(.96);box-shadow:none}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]:disabled{opacity:.6;cursor:not-allowed}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]{background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:8px;padding:1rem 1.25rem;display:flex;flex-direction:column;gap:.35rem;box-shadow:0 2px 4px #00000008}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .inline-stars.small[_ngcontent-%COMP%]{font-size:1.1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%]{color:var(--t41-text-muted);font-size:.85rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .comment[_ngcontent-%COMP%]{margin:.25rem 0 0;line-height:1.45;word-break:break-word}@media (min-width: 768px){#reviews-section[_ngcontent-%COMP%]{scroll-margin-top:155px;margin-bottom:max(0px,100vh - 154px - var(--reviews-h) - 2rem)}}@media (max-width: 576px){.reviews-section[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]{justify-content:flex-start;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .inline-stars[_ngcontent-%COMP%]{font-size:1.1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .avg-value[_ngcontent-%COMP%]{font-size:1.4rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .total-reviews[_ngcontent-%COMP%]{font-size:.75rem;padding:.2rem .6rem}.reviews-section[_ngcontent-%COMP%]   .review-notice[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{font-size:.8rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{padding:.5rem;font-size:.9rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:stretch;gap:.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]{justify-content:center}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .form-controls[_ngcontent-%COMP%]   button[type=submit][_ngcontent-%COMP%]{width:100%;padding:.6rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]{padding:.75rem 1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .inline-stars.small[_ngcontent-%COMP%]{font-size:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%]{font-size:.75rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .comment[_ngcontent-%COMP%]{font-size:.9rem;line-height:1.4}}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      const C2 = {
          prefix: 'fab',
          iconName: 'discord',
          icon: [
            640,
            512,
            [],
            'f392',
            'M524.531,69.836a1.5,1.5,0,0,0-.764-.7A485.065,485.065,0,0,0,404.081,32.03a1.816,1.816,0,0,0-1.923.91,337.461,337.461,0,0,0-14.9,30.6,447.848,447.848,0,0,0-134.426,0,309.541,309.541,0,0,0-15.135-30.6,1.89,1.89,0,0,0-1.924-.91A483.689,483.689,0,0,0,116.085,69.137a1.712,1.712,0,0,0-.788.676C39.068,183.651,18.186,294.69,28.43,404.354a2.016,2.016,0,0,0,.765,1.375A487.666,487.666,0,0,0,176.02,479.918a1.9,1.9,0,0,0,2.063-.676A348.2,348.2,0,0,0,208.12,430.4a1.86,1.86,0,0,0-1.019-2.588,321.173,321.173,0,0,1-45.868-21.853,1.885,1.885,0,0,1-.185-3.126c3.082-2.309,6.166-4.711,9.109-7.137a1.819,1.819,0,0,1,1.9-.256c96.229,43.917,200.41,43.917,295.5,0a1.812,1.812,0,0,1,1.924.233c2.944,2.426,6.027,4.851,9.132,7.16a1.884,1.884,0,0,1-.162,3.126,301.407,301.407,0,0,1-45.89,21.83,1.875,1.875,0,0,0-1,2.611,391.055,391.055,0,0,0,30.014,48.815,1.864,1.864,0,0,0,2.063.7A486.048,486.048,0,0,0,610.7,405.729a1.882,1.882,0,0,0,.765-1.352C623.729,277.594,590.933,167.465,524.531,69.836ZM222.491,337.58c-28.972,0-52.844-26.587-52.844-59.239S193.056,219.1,222.491,219.1c29.665,0,53.306,26.82,52.843,59.239C275.334,310.993,251.924,337.58,222.491,337.58Zm195.38,0c-28.971,0-52.843-26.587-52.843-59.239S388.437,219.1,417.871,219.1c29.667,0,53.307,26.82,52.844,59.239C470.715,310.993,447.538,337.58,417.871,337.58Z',
          ],
        },
        v2 = {
          prefix: 'fab',
          iconName: 'instagram',
          icon: [
            448,
            512,
            [],
            'f16d',
            'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z',
          ],
        },
        M2 = {
          prefix: 'fab',
          iconName: 'facebook',
          icon: [
            512,
            512,
            [62e3],
            'f09a',
            'M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z',
          ],
        },
        _2 = {
          prefix: 'fab',
          iconName: 'whatsapp',
          icon: [
            448,
            512,
            [],
            'f232',
            'M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z',
          ],
        },
        b2 = {
          prefix: 'fab',
          iconName: 'youtube',
          icon: [
            576,
            512,
            [61802],
            'f167',
            'M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z',
          ],
        },
        O2 = {
          prefix: 'fab',
          iconName: 'twitter',
          icon: [
            512,
            512,
            [],
            'f099',
            'M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z',
          ],
        };
      function Jv(n, t) {
        if (
          (1 & n &&
            (r.j41(0, 'li', 3),
            r.EFF(1, '\n      '),
            r.j41(2, 'a', 4),
            r.EFF(3, '\n        '),
            r.nrm(4, 'fa-icon', 5),
            r.EFF(5, '\n        '),
            r.j41(6, 'span', 6),
            r.EFF(7),
            r.k0s(),
            r.EFF(8, '\n        '),
            r.j41(9, 'span', 7),
            r.EFF(10),
            r.k0s(),
            r.EFF(11, '\n      '),
            r.k0s(),
            r.EFF(12, '\n    '),
            r.k0s()),
          2 & n)
        ) {
          const e = t.$implicit,
            c = r.XpG();
          r.Y8G('ngClass', e.type.toLowerCase()),
            r.R7$(2),
            r.Y8G('href', e.href, r.B4B),
            r.BMQ('aria-label', 'Visit our ' + e.type),
            r.R7$(2),
            r.Y8G('icon', c.iconFor(e.type)),
            r.R7$(3),
            r.JRh(e.type),
            r.R7$(3),
            r.JRh(e.display);
        }
      }
      let Kv = (() => {
        class n {
          constructor(e) {
            (this.profiles = []), e.addIcons(C2, v2, M2, O2, _2, b2, c1.Bwz, c1.y_8);
          }
          get items() {
            const e = [];
            this.society.website &&
              e.push({ type: 'Website', href: this.society.website, display: this.stripProtocol(this.society.website) }),
              this.society.email && e.push({ type: 'Email', href: `mailto:${this.society.email}`, display: this.society.email });
            for (const c of this.profiles) c.type && c.url && e.push({ type: c.type, href: c.url, display: this.stripProtocol(c.url) });
            return e;
          }
          trackByType(e, c) {
            return c.type;
          }
          iconFor(e) {
            switch (e?.toUpperCase()) {
              case 'DISCORD':
                return C2;
              case 'INSTAGRAM':
                return v2;
              case 'FACEBOOK':
                return M2;
              case 'TWITTER':
                return O2;
              case 'WHATSAPP':
                return _2;
              case 'YOUTUBE':
                return b2;
              case 'WEBSITE':
              default:
                return c1.Bwz;
              case 'EMAIL':
                return c1.y_8;
            }
          }
          stripProtocol(e) {
            return e.replace(/^https?:\/\//, '');
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)(r.rXU(D.QB));
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-contact-card']],
              inputs: { society: 'society', profiles: 'profiles' },
              standalone: !0,
              features: [r.aNF],
              decls: 11,
              vars: 2,
              consts: [
                ['aria-label', 'Contact us', 1, 'contact-us'],
                [1, 'contact-list'],
                ['class', 'contact-item', 3, 'ngClass', 4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                [1, 'contact-item', 3, 'ngClass'],
                ['target', '_blank', 'rel', 'noopener noreferrer', 1, 'contact-link', 3, 'href'],
                ['aria-hidden', 'true', 3, 'icon'],
                [1, 'label'],
                [1, 'value'],
              ],
              template: function (c, o) {
                1 & c &&
                  (r.j41(0, 'div', 0),
                  r.EFF(1, '\n  '),
                  r.j41(2, 'h2'),
                  r.EFF(3, 'Connect with us'),
                  r.k0s(),
                  r.EFF(4, '\n\n  '),
                  r.j41(5, 'ul', 1),
                  r.EFF(6, '\n    '),
                  r.DNE(7, Jv, 13, 6, 'li', 2),
                  r.EFF(8, '\n  '),
                  r.k0s(),
                  r.EFF(9, '\n'),
                  r.k0s(),
                  r.EFF(10, '\n')),
                  2 & c && (r.R7$(7), r.Y8G('ngForOf', o.items)('ngForTrackBy', o.trackByType));
              },
              dependencies: [y.MD, y.YU, y.Sq, D.dX, D.aY],
              styles: [
                '.contact-us[_ngcontent-%COMP%]{background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:12px;box-shadow:0 4px 12px #0000000d;padding:1.5rem}.contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:1.5rem;color:var(--t41-text-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;padding:.75rem 1rem;border:2px solid currentColor;border-radius:20px;text-decoration:none;width:396px;transition:background .3s ease,box-shadow .3s ease,transform .3s ease}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{font-size:1.3rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%]{font-weight:600;margin-right:1rem;margin-left:.75rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:underline;font-weight:400}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-facebook);border-color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-facebook);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-instagram);border-color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-instagram);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-discord);border-color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-discord);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-twitter);border-color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-twitter);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-whatsapp);border-color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-whatsapp);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-youtube);border-color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-youtube);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-website);border-color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-website);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-email);border-color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-email);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--t41-blue-dark);border-color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--t41-blue-dark);color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@media (max-width: 768px){.contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{width:100%}}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      function tM(n, t) {
        if (
          (1 & n &&
            (r.j41(0, 'li', 6),
            r.EFF(1, '\n        '),
            r.j41(2, 'a', 7),
            r.EFF(3, '\n          '),
            r.nrm(4, 'fa-icon', 8),
            r.EFF(5, '\n          '),
            r.j41(6, 'span', 9),
            r.EFF(7),
            r.k0s(),
            r.EFF(8, '\n          '),
            r.j41(9, 'span', 10),
            r.EFF(10),
            r.k0s(),
            r.EFF(11, '\n        '),
            r.k0s(),
            r.EFF(12, '\n      '),
            r.k0s()),
          2 & n)
        ) {
          const e = t.$implicit,
            c = r.XpG();
          r.Y8G('ngClass', e.type.toLowerCase()),
            r.R7$(2),
            r.Y8G('href', e.href, r.B4B),
            r.BMQ('aria-label', 'Visit our ' + e.type),
            r.R7$(2),
            r.Y8G('icon', c.iconFor(e.type)),
            r.R7$(3),
            r.JRh(e.type),
            r.R7$(3),
            r.JRh(e.display);
        }
      }
      let eM = (() => {
        class n {
          constructor(e) {
            (this.profiles = []), (this.closed = new r.bkB()), e.addIcons(C2, v2, M2, O2, _2, b2, c1.Bwz, c1.y_8);
          }
          get items() {
            const e = [];
            this.society.website &&
              e.push({ type: 'Website', href: this.society.website, display: this.stripProtocol(this.society.website) }),
              this.society.email && e.push({ type: 'Email', href: `mailto:${this.society.email}`, display: this.society.email });
            for (const c of this.profiles) c.type && c.url && e.push({ type: c.type, href: c.url, display: this.stripProtocol(c.url) });
            return e;
          }
          trackByType(e, c) {
            return c.type;
          }
          iconFor(e) {
            switch (e?.toUpperCase()) {
              case 'DISCORD':
                return C2;
              case 'INSTAGRAM':
                return v2;
              case 'FACEBOOK':
                return M2;
              case 'TWITTER':
                return O2;
              case 'WHATSAPP':
                return _2;
              case 'YOUTUBE':
                return b2;
              case 'WEBSITE':
              default:
                return c1.Bwz;
              case 'EMAIL':
                return c1.y_8;
            }
          }
          onEscape() {
            this.closed.emit();
          }
          stripProtocol(e) {
            return e.replace(/^https?:\/\//, '');
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)(r.rXU(D.QB));
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-contact-sheet']],
              hostBindings: function (c, o) {
                1 & c &&
                  r.bIt(
                    'keydown.escape',
                    function () {
                      return o.onEscape();
                    },
                    !1,
                    r.EBC,
                  );
              },
              inputs: { society: 'society', profiles: 'profiles' },
              outputs: { closed: 'closed' },
              standalone: !0,
              features: [r.aNF],
              decls: 22,
              vars: 2,
              consts: [
                [1, 'contact-backdrop', 3, 'click'],
                [1, 'contact-popup'],
                ['aria-label', 'Close', 'type', 'button', 1, 'close-btn', 3, 'click'],
                [1, 'contact-us'],
                [1, 'contact-list'],
                ['class', 'contact-item', 3, 'ngClass', 4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                [1, 'contact-item', 3, 'ngClass'],
                ['target', '_blank', 'rel', 'noopener noreferrer', 1, 'contact-link', 3, 'href'],
                ['aria-hidden', 'true', 1, 'icon', 3, 'icon'],
                [1, 'label'],
                [1, 'value'],
              ],
              template: function (c, o) {
                1 & c &&
                  (r.EFF(0, '\n'),
                  r.j41(1, 'div', 0),
                  r.bIt('click', function () {
                    return o.closed.emit();
                  }),
                  r.k0s(),
                  r.EFF(2, '\n\n'),
                  r.EFF(3, '\n'),
                  r.j41(4, 'aside', 1),
                  r.EFF(5, '\n  '),
                  r.EFF(6, '\n  '),
                  r.j41(7, 'button', 2),
                  r.bIt('click', function () {
                    return o.closed.emit();
                  }),
                  r.EFF(8, '\u2715'),
                  r.k0s(),
                  r.EFF(9, '\n\n  '),
                  r.j41(10, 'div', 3),
                  r.EFF(11, '\n    '),
                  r.j41(12, 'h2'),
                  r.EFF(13, 'Connect with us'),
                  r.k0s(),
                  r.EFF(14, '\n\n    '),
                  r.j41(15, 'ul', 4),
                  r.EFF(16, '\n      '),
                  r.DNE(17, tM, 13, 6, 'li', 5),
                  r.EFF(18, '\n    '),
                  r.k0s(),
                  r.EFF(19, '\n  '),
                  r.k0s(),
                  r.EFF(20, '\n'),
                  r.k0s(),
                  r.EFF(21, '\n')),
                  2 & c && (r.R7$(17), r.Y8G('ngForOf', o.items)('ngForTrackBy', o.trackByType));
              },
              dependencies: [y.MD, y.YU, y.Sq, D.dX, D.aY],
              styles: [
                '.contact-backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;background:#0006;z-index:998}.contact-popup[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:120px;max-height:calc(100% - 120px);background:var(--t41-box-background);border:1px solid var(--t41-border-color);border-radius:16px 16px 0 0;box-shadow:0 -4px 16px #0000001a;padding:1rem;overflow-y:auto;z-index:999;transform:translateY(100%);animation:_ngcontent-%COMP%_slideUp .3s ease-out forwards}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]{position:absolute;top:.5rem;right:1rem;background:none;border:none;font-size:1.4rem;cursor:pointer;color:var(--t41-text-color);transition:transform .3s}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover{transform:rotate(180deg)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]{border:none;box-shadow:none}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.25rem;margin:0 0 1rem}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{display:flex;align-items:center;flex-wrap:wrap;padding:.75rem 1rem;border:2px solid currentColor;border-radius:20px;text-decoration:none;width:100%;transition:background .3s ease,box-shadow .3s ease,transform .3s ease}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{margin-right:.75rem;font-size:1.3rem}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%]{font-weight:600;margin-right:1rem}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:underline;font-weight:400}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-facebook);border-color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-facebook);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-instagram);border-color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-instagram);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-discord);border-color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-discord);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-twitter);border-color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-twitter);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-whatsapp);border-color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-whatsapp);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-youtube);border-color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-youtube);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-website);border-color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-website);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--brand-email);border-color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--brand-email);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]{color:var(--t41-blue-dark);border-color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover{background:var(--t41-blue-dark);color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   .contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@keyframes _ngcontent-%COMP%_slideUp{0%{transform:translateY(100%)}to{transform:translateY(0)}}@media (min-width: 769px){.contact-backdrop[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]{display:none}}.contact-list[_ngcontent-%COMP%]{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}@media (max-width: 480px){.contact-popup[_ngcontent-%COMP%]{max-height:90vh;border-radius:12px 12px 0 0;padding:.75rem .75rem calc(1rem + env(safe-area-inset-bottom))}.contact-popup[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.1rem;margin-bottom:.75rem}.contact-link[_ngcontent-%COMP%]{padding:.5rem .75rem;font-size:.9rem;flex-wrap:wrap}.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{font-size:1.2rem;margin-right:.5rem}.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{flex:1 1 100%;white-space:normal}}@media (min-width: 481px) and (max-width: 768px){.contact-list[_ngcontent-%COMP%]{grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
      var nM = b(9392),
        cM = b(9586),
        oM = b(2896),
        aM = b(9601),
        rM = b(1346),
        iM = b(7522);
      const I4 = () => [];
      function sM(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'div', 14),
            r.bIt('click', function () {
              r.eBV(e);
              const o = r.XpG(2);
              return r.Njj(o.toggleContactPopup());
            }),
            r.k0s();
        }
      }
      function lM(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'jhi-society-contact-sheet', 15),
            r.bIt('closed', function () {
              r.eBV(e);
              const o = r.XpG(2);
              return r.Njj(o.toggleContactPopup());
            }),
            r.k0s();
        }
        if (2 & n) {
          const e = r.XpG(2);
          r.Y8G('society', e.society)('profiles', e.socialMediaProfiles);
        }
      }
      function dM(n, t) {
        if (1 & n) {
          const e = r.RV6();
          r.j41(0, 'jhi-analytics-tracker-wrapper', 1),
            r.EFF(1, '\n  '),
            r.j41(2, 'div', 2),
            r.EFF(3, '\n    '),
            r.j41(4, 'jhi-society-header', 3),
            r.bIt('contactToggle', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.toggleContactPopup());
            })('joinToggle', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.toggleMembership());
            })('favoriteToggle', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.toggleFavorite());
            })('openMembership', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.goToMembership());
            }),
            r.k0s(),
            r.EFF(5, '\n    '),
            r.nrm(6, 'jhi-society-nav', 4),
            r.EFF(7, '\n    '),
            r.j41(8, 'div', 5),
            r.EFF(9, '\n      '),
            r.EFF(10, '\n      '),
            r.j41(11, 'div', 6),
            r.EFF(12, '\n        '),
            r.nrm(13, 'jhi-society-info-card', 7),
            r.EFF(14, '\n        '),
            r.nrm(15, 'jhi-society-calendar', 8),
            r.EFF(16, '\n        '),
            r.j41(17, 'jhi-society-reviews', 9),
            r.bIt('submitted', function () {
              r.eBV(e);
              const o = r.XpG();
              return r.Njj(o.loadFeedbacks(o.society.id));
            }),
            r.k0s(),
            r.EFF(18, '\n      '),
            r.k0s(),
            r.EFF(19, '\n      '),
            r.j41(20, 'aside', 10),
            r.EFF(21, '\n        '),
            r.nrm(22, 'jhi-society-contact-card', 11),
            r.EFF(23, '\n      '),
            r.k0s(),
            r.EFF(24, '\n    '),
            r.k0s(),
            r.EFF(25, '\n    '),
            r.DNE(26, sM, 1, 0, 'div', 12),
            r.EFF(27, '\n    '),
            r.DNE(28, lM, 1, 2, 'jhi-society-contact-sheet', 13),
            r.EFF(29, '\n  '),
            r.k0s(),
            r.EFF(30, '\n'),
            r.k0s();
        }
        if (2 & n) {
          let e, c, o;
          const a = r.XpG();
          r.Y8G('pageId', a.pageId),
            r.R7$(4),
            r.Y8G('society', a.society)('isMember', a.isMember)('membershipId', a.membershipId)('isFavorite', a.isFavorite)(
              'isAdmin',
              a.isAdmin(),
            )('sticky', a.sticky)('showContactPopup', a.showContactPopup),
            r.R7$(2),
            r.Y8G('sticky', a.sticky),
            r.R7$(5),
            r.AVh('max-set', a.sticky),
            r.R7$(2),
            r.Y8G('society', a.society)('feedbacks', null !== (e = a.society.societyFeedbacks) && void 0 !== e ? e : r.lJ4(24, I4))(
              'sticky',
              a.sticky,
            ),
            r.R7$(2),
            r.Y8G('events', null !== (c = a.society.events) && void 0 !== c ? c : r.lJ4(25, I4))('society', a.society),
            r.R7$(2),
            r.Y8G('societyId', a.society.id)('feedbacks', null !== (o = a.society.societyFeedbacks) && void 0 !== o ? o : r.lJ4(26, I4)),
            r.R7$(3),
            r.AVh('sticky', a.sticky),
            r.R7$(2),
            r.Y8G('society', a.society)('profiles', a.socialMediaProfiles),
            r.R7$(4),
            r.Y8G('ngIf', a.showContactPopup),
            r.R7$(2),
            r.Y8G('ngIf', a.showContactPopup);
        }
      }
      let fM = (() => {
        class n {
          constructor(e, c, o, a, i, s, l, f, d, h) {
            (this.http = e),
              (this.smService = c),
              (this.pageService = o),
              (this.router = a),
              (this.cdr = i),
              (this.authServer = s),
              (this.config = l),
              (this.teamProUserService = f),
              (this.societyService = d),
              (this.accountService = h),
              (this.society = null),
              (this.sticky = !1),
              (this.showContactPopup = !1),
              (this.isMember = !1),
              (this.membershipId = null),
              (this.isFavorite = !1),
              (this.userId = -1),
              (this.isAdmin = (0, r.EWP)(() => this.globalAdminSignal() || this.societySpecificAdminSignal())),
              (this.societyAdmins = []),
              (this.socialMediaProfiles = []),
              (this.stickyThreshold = 210),
              (this.userId$ = this.http.get('/api/team-pro-users/me').pipe(
                (0, E.T)(g => ((this.userId = g.id), g.id)),
                (0, N.t)(1),
              )),
              (this.globalAdminSignal = (0, r.vPA)(!1)),
              (this.societySpecificAdminSignal = (0, r.vPA)(!1)),
              this.accountService.getAuthenticationState().subscribe(g => {
                let u = !1;
                g?.authorities && (u = g.authorities.some(C => ('string' == typeof C ? 'ROLE_ADMIN' === C : 'ROLE_ADMIN' === C.name))),
                  this.globalAdminSignal.set(u);
              });
          }
          ngOnChanges(e) {
            if (
              (console.log('SocietyDetailComponent: ngOnChanges triggered', e),
              console.log('SocietyDetailComponent: Checking globalAdmin status (signal):', this.globalAdminSignal()),
              console.log('SocietyDetailComponent: Checking society input:', this.society),
              !this.society?.id)
            )
              return (
                console.log('SocietyDetailComponent: Society input is invalid or has no ID, returning.'),
                void this.societySpecificAdminSignal.set(!1)
              );
            const c = this.society.id;
            console.log(`SocietyDetailComponent: Proceeding with data loading for society ID: ${c}`);
            const o = this.loadMembershipStatus$(c),
              a = this.userId$.pipe((0, Z.n)(s => (-1 === s || -2 === s ? (0, Y.of)(!1) : this.loadAdmins$(s, c)))),
              i = this.userId$.pipe((0, Z.n)(s => (-1 === s || -2 === s ? (0, Y.of)(void 0) : this.loadFavoriteFlag$(s, c))));
            (0, q.p)({ memberAdmin: o, listedAdmin: a, favLoaded: i }).subscribe(s => {
              this.societySpecificAdminSignal.set(s.memberAdmin || s.listedAdmin),
                console.log('SocietyDetailComponent: Base data loaded (membership, fav, admins).'),
                console.log(`SocietyDetailComponent: SocietySpecificAdminSignal: ${this.societySpecificAdminSignal()}`),
                console.log(`SocietyDetailComponent: Final isAdmin computed signal status after checks: ${this.isAdmin()}`);
            }),
              console.log(`SocietyDetailComponent: Calling loadPageDetails(${c})`),
              (this.pageId = c),
              this.loadPageDetails(c),
              this.loadSocialMediaProfiles(c),
              this.loadFeedbacks(c);
          }
          onWindowScroll() {
            const e = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
            e !== this.sticky && ((this.sticky = e), this.cdr.markForCheck());
          }
          loadFeedbacks(e) {
            this.http.get(`/api/society-feedbacks?societyId.equals=${e}`).subscribe(c => {
              this.society && ((this.society.societyFeedbacks = c), this.cdr.markForCheck());
            });
          }
          toggleContactPopup() {
            this.showContactPopup = !this.showContactPopup;
          }
          toggleFavorite() {
            this.society?.id &&
              this.guardLoggedInAndPro('manage favourites').subscribe(e => {
                if (!e) return;
                const c = `/api/team-pro-users/${this.userId}/favorites/${this.society.id}`;
                (this.isFavorite ? this.http.delete(c) : this.http.post(c, {})).subscribe({
                  next: () => {
                    (this.isFavorite = !this.isFavorite), this.cdr.markForCheck();
                  },
                  error: () => alert('Updating favourites failed.'),
                });
              });
          }
          toggleMembership() {
            this.society?.id &&
              this.guardLoggedInAndPro('change membership').subscribe(e => {
                e &&
                  this.http.post('/api/society-memberships/toggle', { societyId: this.society.id }).subscribe({
                    next: c => {
                      (this.isMember = c.membership),
                        (this.membershipId = c.id),
                        this.societySpecificAdminSignal.set(!!c.societyrank && 'NORMAL' !== c.societyrank),
                        this.cdr.markForCheck();
                    },
                    error: () => alert('Updating membership failed.'),
                  });
              });
          }
          goToMembership() {
            null != this.membershipId && this.router.navigate(['/society-membership', this.membershipId, 'view']);
          }
          loadMembershipStatus$(e) {
            return this.http
              .get(`/api/society-memberships/status/${e}`)
              .pipe(
                (0, E.T)(
                  c => ((this.isMember = c.membership), (this.membershipId = c.id ?? null), !!c.societyrank && 'NORMAL' !== c.societyrank),
                ),
              );
          }
          loadFavoriteFlag$(e, c) {
            return -1 === e || -2 === e
              ? ((this.isFavorite = !1), (0, Y.of)(void 0))
              : this.http.get(`/api/team-pro-users/${e}/favorites`).pipe(
                  (0, $.M)(o => (this.isFavorite = o.some(a => a.id === c))),
                  (0, E.T)(() => {}),
                );
          }
          loadAdmins$(e, c) {
            return -1 === e || -2 === e
              ? ((this.societyAdmins = []), (0, Y.of)(!1))
              : this.societyService
                  .getSocietyAdmins(c)
                  .pipe((0, E.T)(o => ((this.societyAdmins = o.body ?? []), this.societyAdmins.some(a => a.id === e))));
          }
          loadSocietyAdmins(e) {
            this.societyService.getSocietyAdmins(e).subscribe({
              next: c => {
                (this.societyAdmins = c.body ?? []), this.checkAdminFromList(), this.cdr.markForCheck();
              },
              error: () => console.error('Failed to load society admins'),
            });
          }
          checkAdminFromList() {
            -1 !== this.userId && this.societyAdmins.some(e => e.id === this.userId) && this.societySpecificAdminSignal.set(!0);
          }
          loadMembershipStatus(e) {
            this.http.get(`/api/society-memberships/status/${e}`).subscribe(c => {
              (this.isMember = c.membership), (this.membershipId = c.id ?? null), this.checkAdminFromList(), this.cdr.markForCheck();
            });
          }
          loadStaticSocietyData(e) {
            this.loadPageDetails(e), this.loadSocialMediaProfiles(e), this.loadFeedbacks(e);
          }
          guardLoggedInAndPro(e) {
            return this.authServer.getToken()
              ? this.http.get(this.config.getEndpointFor('api/account')).pipe(
                  (0, Z.n)(o => {
                    const a = o?.id;
                    return a
                      ? this.teamProUserService.query({ 'sysuserId.equals': a }).pipe(
                          (0, E.T)(i => (i.body?.length ?? 0) > 0),
                          (0, $.M)(i => {
                            i || alert(`You need a Team Pro account to ${e}`);
                          }),
                        )
                      : (alert(`Unable to determine your user identity to ${e}`), (0, Y.of)(!1));
                  }),
                )
              : (alert(`Please log in to ${e}`), (0, Y.of)(!1));
          }
          loadSocialMediaProfiles(e) {
            this.smService.query().subscribe(c => {
              (this.socialMediaProfiles = (c.body ?? []).filter(o => o.society?.id === e)), this.cdr.markForCheck();
            });
          }
          loadPageDetails(e) {
            console.log('Attempting to load page details for society ID:', e),
              this.pageService.getBySociety(e).subscribe({
                next: c => {
                  console.log('Received page data response:', c.body);
                  const o = c.body?.find(a => a.title?.toLowerCase().includes('detail'));
                  console.log('Found detail page:', o),
                    (this.pageId = o?.id ?? this.pageId),
                    console.log('Set pageId to:', this.pageId),
                    void 0 === this.pageId && console.warn('Could not find a detail page for society ID:', e),
                    this.cdr.markForCheck();
                },
                error: c => {
                  console.error('Error loading page details:', c), (this.pageId = void 0), this.cdr.markForCheck();
                },
              });
          }
          ensureUserId() {
            return -1 !== this.userId
              ? (0, Y.of)(void 0)
              : this.http.get('/api/team-pro-users/me').pipe(
                  (0, $.M)(e => (this.userId = e.id)),
                  (0, E.T)(() => {}),
                );
          }
          refreshFavoriteFlag(e) {
            -1 === this.userId ||
              -2 === this.userId ||
              this.http.get(`/api/team-pro-users/${this.userId}/favorites`).subscribe(c => {
                (this.isFavorite = c.some(o => o.id === e)), this.cdr.markForCheck();
              });
          }
          static {
            this.ɵfac = function (c) {
              return new (c || n)(
                r.rXU(k5.Qq),
                r.rXU(nM.m),
                r.rXU(cM.b),
                r.rXU(Q.Ix),
                r.rXU(r.gRc),
                r.rXU(oM.l),
                r.rXU(aM.a),
                r.rXU(rM.r),
                r.rXU(iM.m),
                r.rXU(n1.D),
              );
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: n,
              selectors: [['jhi-society-detail']],
              hostBindings: function (c, o) {
                1 & c &&
                  r.bIt(
                    'scroll',
                    function () {
                      return o.onWindowScroll();
                    },
                    !1,
                    r.tSv,
                  );
              },
              inputs: { society: 'society' },
              standalone: !0,
              features: [r.OA$, r.aNF],
              decls: 4,
              vars: 1,
              consts: [
                [3, 'pageId', 4, 'ngIf'],
                [3, 'pageId'],
                [1, 'society-page'],
                [
                  3,
                  'contactToggle',
                  'joinToggle',
                  'favoriteToggle',
                  'openMembership',
                  'society',
                  'isMember',
                  'membershipId',
                  'isFavorite',
                  'isAdmin',
                  'sticky',
                  'showContactPopup',
                ],
                [3, 'sticky'],
                [1, 'society-detail-wrapper'],
                [1, 'detail-main'],
                [3, 'society', 'feedbacks', 'sticky'],
                [3, 'events', 'society'],
                [3, 'submitted', 'societyId', 'feedbacks'],
                [1, 'detail-sidebar'],
                [3, 'society', 'profiles'],
                ['class', 'contact-backdrop', 3, 'click', 4, 'ngIf'],
                [3, 'society', 'profiles', 'closed', 4, 'ngIf'],
                [1, 'contact-backdrop', 3, 'click'],
                [3, 'closed', 'society', 'profiles'],
              ],
              template: function (c, o) {
                1 & c && (r.EFF(0, '\n'), r.EFF(1, '\n'), r.DNE(2, dM, 31, 27, 'jhi-analytics-tracker-wrapper', 0), r.EFF(3, '\n')),
                  2 & c && (r.R7$(2), r.Y8G('ngIf', o.society && void 0 !== o.pageId));
              },
              dependencies: [y.MD, y.bT, O, h0, m0, Ec, ud, bd, Kv, eM],
              styles: [
                '.society-detail-wrapper[_ngcontent-%COMP%]{display:grid;grid-template-columns:3fr 1fr;gap:2rem;max-width:1200px;margin:auto;padding:1rem}@media (max-width: 768px){.society-detail-wrapper[_ngcontent-%COMP%]{grid-template-columns:1fr;padding-top:0}}@media (min-width: 768px){.detail-main[_ngcontent-%COMP%]{width:calc(min(100vw,1200px) - 6rem - 445px)}}.detail-sidebar[_ngcontent-%COMP%]{position:sticky;top:80px;align-self:start;max-width:445px;width:445px;overflow:hidden}@media (min-width: 768px){.detail-sidebar.sticky[_ngcontent-%COMP%]{position:fixed;top:155px;right:max((100vw - 1151px) / 2,1rem)}}@media (max-width: 768px){.detail-sidebar[_ngcontent-%COMP%]{display:none}}.contact-us[_ngcontent-%COMP%]{background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:12px;box-shadow:0 4px 12px #0000000d;padding:1.5rem}.contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:1.5rem;color:var(--t41-text-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0;display:grid;gap:1rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;padding:.75rem 1rem;border:2px solid;border-radius:20px;text-decoration:none;width:396px;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}@media (max-width: 768px){.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{width:calc(100vw - 6rem)}}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{flex:0 0 auto;margin-right:.75rem;font-size:1.25rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%]{flex:0 0 auto;font-weight:600;margin-right:1rem}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{flex:1 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:underline;font-weight:400;text-wrap:wrap}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-facebook);color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-facebook)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-instagram);color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-instagram)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-discord);color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-discord)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-twitter);color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-twitter)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-whatsapp);color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-whatsapp)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-youtube);color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-youtube)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-website);color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-website)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-email);color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-email)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--t41-blue-dark);color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--t41-blue-dark)}.contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-us[_ngcontent-%COMP%]   .contact-list[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@media (max-width: 768px){.contact-backdrop[_ngcontent-%COMP%]{position:fixed;inset:0;background:#0006;z-index:998}.contact-popup[_ngcontent-%COMP%]{position:fixed;left:0;right:0;bottom:120px;max-height:calc(100% - 120px);background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:16px 16px 0 0;box-shadow:0 -4px 16px #0000001a;padding:1rem;overflow-y:auto;z-index:999;transform:translateY(100%);animation:slideUp .3s ease-out forwards}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]{border:none;box-shadow:none}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]{position:absolute;top:.5rem;right:1rem;background:none;border:none;font-size:1.4rem;cursor:pointer;color:var(--t41-text-color);transition:transform .3s}.contact-popup[_ngcontent-%COMP%]   .close-btn[_ngcontent-%COMP%]:hover{transform:rotate(180deg)}.contact-popup[_ngcontent-%COMP%]   .contact-us[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.25rem}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-facebook);color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-facebook)}.contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.facebook[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-instagram);color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-instagram)}.contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.instagram[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-discord);color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-discord)}.contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.discord[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-twitter);color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-twitter)}.contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.twitter[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-whatsapp);color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-whatsapp)}.contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.whatsapp[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-youtube);color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-youtube)}.contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.youtube[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-website);color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-website)}.contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.website[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--brand-email);color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--brand-email)}.contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.email[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]{border-color:var(--t41-blue-dark);color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%]{color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover{background-color:var(--t41-blue-dark)}.contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .icon[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .label[_ngcontent-%COMP%], .contact-popup[_ngcontent-%COMP%]   .contact-item.other[_ngcontent-%COMP%]   a.contact-link[_ngcontent-%COMP%]:hover   .value[_ngcontent-%COMP%]{color:var(--t41-background-color)}@keyframes slideUp{0%{transform:translateY(100%)}to{transform:translateY(0)}}}.society-logo[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;height:120px;border-radius:20px;border:1px solid var(--t41-border-color)}.society-logo[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.society-logo[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.tag[_ngcontent-%COMP%]{transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease;background:var(--t41-background-color);color:var(--t41-text-color);border:1px solid var(--t41-border-color);font-weight:700;padding:4px 12px;border-radius:20px;display:inline-flex;gap:4px}.tag[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.tag[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.tag.fake-tag[_ngcontent-%COMP%]{margin-right:4px}.info-card[_ngcontent-%COMP%]{box-sizing:border-box;width:100%;max-width:100%;margin:0 auto;padding:1.75rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:10px;box-shadow:0 4px 12px #0000000d;display:flex;flex-direction:column;gap:1.5rem}@media (max-width: 768px){.info-card[_ngcontent-%COMP%]{padding:1rem;margin:1rem 0}}.info-card[_ngcontent-%COMP%]   .section-title[_ngcontent-%COMP%]{margin:0 0 1rem;font-size:1.5rem;font-weight:600;color:var(--t41-text-color);border-bottom:1px solid var(--t41-border-color);padding-bottom:.5rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]{flex:1 1 100%}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;font-size:1.75rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .titles[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:1.1rem;font-weight:400;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem;margin-top:.5rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%]{padding:.25rem .75rem;border-radius:999px;font-size:.85rem;text-transform:uppercase;border:1px solid var(--t41-border-color)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .category[_ngcontent-%COMP%]{background:var(--t41-accent-bg);color:var(--t41-accent-text)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.open[_ngcontent-%COMP%]{background:var(--t41-green);color:var(--t41-background-color);border-color:var(--t41-green)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .status.closed[_ngcontent-%COMP%]{background:var(--t41-red);color:var(--t41-background-color);border-color:var(--t41-red)}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.25rem}.info-card[_ngcontent-%COMP%]   .info-header[_ngcontent-%COMP%]   .badges[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%]   small[_ngcontent-%COMP%]{color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]{word-break:break-word}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .description[_ngcontent-%COMP%]{margin:0 0 1rem;line-height:1.6}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .blurb[_ngcontent-%COMP%]{margin:0 0 1rem;font-style:italic}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem}.info-card[_ngcontent-%COMP%]   .info-body[_ngcontent-%COMP%]   .tags[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]{padding:.25rem .75rem;background:var(--t41-border);border-radius:999px;font-size:.85rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]{display:flex;gap:2rem;flex-wrap:wrap;border-top:1px solid var(--t41-border-color);padding-top:1rem;margin-top:1rem}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]{text-align:center}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;font-size:.9rem;color:var(--t41-text-muted)}.info-card[_ngcontent-%COMP%]   .info-stats[_ngcontent-%COMP%]   .stat[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-size:1.25rem;font-weight:700}.header-controls[_ngcontent-%COMP%]{display:grid;grid-gap:8px;width:fit-content;margin-left:auto;margin-top:2px}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{display:block;text-align:start;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .add[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-90deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .tick[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(360deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .star[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-144deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover   .admin[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]{float:left;padding-right:8px}.header-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   .icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transition:transform .3s ease,fill .3s ease}.mobile-header-controls[_ngcontent-%COMP%]{display:none}@media (max-width: 768px){.mobile-header-controls[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:8px;padding:.5rem 0;background:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color);z-index:500;margin:2px 0 16px}.mobile-header-controls.sticky[_ngcontent-%COMP%]{position:fixed;top:50px;left:0;right:0;z-index:500;padding-left:16px}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]{background:none;display:flex;align-items:center;color:var(--t41-text-color);padding:.5rem;cursor:pointer;border-radius:20px;max-width:fit-content;border:none;transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .3s ease}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{transform:translateY(-1px);box-shadow:0 2px 6px var(--t41-shadow-color)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:active{transform:scale(.95);box-shadow:none!important}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover{box-shadow:none}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%]{transform:scale(1.1)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .add[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-90deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .tick[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(360deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .star[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-144deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]:hover   .admin[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{transform:rotate(-30deg)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{margin-bottom:.25rem;transition:transform .3s ease,fill .3s ease}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%]{color:var(--t41-blue);border-top:2px solid var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button[_ngcontent-%COMP%]   .selected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{fill:var(--t41-blue)}.mobile-header-controls[_ngcontent-%COMP%]   .nav-button.addBorder[_ngcontent-%COMP%]{border:1px solid var(--t41-border-color)}}body[_ngcontent-%COMP%]{font-family:Roboto,sans-serif;line-height:1.6;max-width:1200px;margin:auto}.header-elements[_ngcontent-%COMP%]{display:inline-flex}.header-text[_ngcontent-%COMP%]{padding:14px 14px 0;margin-bottom:-14px}.tag-holder[_ngcontent-%COMP%]{padding-top:6px;padding-left:0}.flex[_ngcontent-%COMP%]{display:flex}.star.active[_ngcontent-%COMP%]{background-color:var(--t41-orange)}.main-nav[_ngcontent-%COMP%]{display:inline-flex;gap:8px;padding:20px 0 12px;width:100%;margin-bottom:16px;background:var(--t41-background-color);box-shadow:0 1px 3px var(--t41-shadow-color)}.main-nav.sticky[_ngcontent-%COMP%]{position:fixed;top:60px;left:0;right:0;z-index:500;padding:12px 0 12px 16px;max-width:1200px;margin:0 auto;box-shadow:0 1px 0 0 var(--t41-shadow-color)}header[_ngcontent-%COMP%]:has(.sticky){margin-bottom:72px}@media (max-width: 768px){header[_ngcontent-%COMP%]:has(.sticky){margin-bottom:92px}.header-controls[_ngcontent-%COMP%], .tag-holder[_ngcontent-%COMP%], .main-nav[_ngcontent-%COMP%]{display:none}.society-detail-wrapper[_ngcontent-%COMP%]{padding-top:0;display:block}}.reviews-section[_ngcontent-%COMP%]{padding:1.5rem;background:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:8px}.reviews-section[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-top:0}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .inline-stars[_ngcontent-%COMP%]{font-size:1.2rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .avg-block[_ngcontent-%COMP%]   .avg-value[_ngcontent-%COMP%]{font-weight:700;font-size:1.5rem}.reviews-section[_ngcontent-%COMP%]   .reviews-header-compact[_ngcontent-%COMP%]   .total-reviews[_ngcontent-%COMP%]{background:transparent;border:1px solid var(--t41-border-color);border-radius:999px;padding:.25rem .75rem;font-weight:600}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]{display:flex;gap:1rem;margin-bottom:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   textarea[_ngcontent-%COMP%]{flex:1;border:1px solid var(--t41-border-color);border-radius:8px;padding:.75rem;resize:vertical}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .selectable-star[_ngcontent-%COMP%]{cursor:pointer;opacity:.4;transition:opacity .2s}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   .star-picker[_ngcontent-%COMP%]   .selectable-star.filled[_ngcontent-%COMP%]{opacity:1}.reviews-section[_ngcontent-%COMP%]   .reviews-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{align-self:flex-end}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.75rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]{background:#fff;border:1px solid var(--t41-border-color);border-radius:8px;padding:1rem;display:flex;flex-direction:column;gap:.25rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .inline-stars.small[_ngcontent-%COMP%]{font-size:1rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .date[_ngcontent-%COMP%]{color:var(--t41-text-muted);font-size:.85rem}.reviews-section[_ngcontent-%COMP%]   .reviews-list[_ngcontent-%COMP%]   .review-card[_ngcontent-%COMP%]   .comment[_ngcontent-%COMP%]{margin:0}',
              ],
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
    },
    1346: (f1, X, b) => {
      'use strict';
      b.d(X, { r: () => r });
      var y = b(4438),
        Y = b(1626),
        q = b(6354),
        E = b(1036),
        N = b(8768),
        Z = b(9601),
        $ = b(6404);
      let r = (() => {
        class A {
          constructor() {
            (this.http = (0, y.WQX)(Y.Qq)),
              (this.applicationConfigService = (0, y.WQX)(Z.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(w) {
            const O = this.convertDateFromClient(w);
            return this.http.post(this.resourceUrl, O, { observe: 'response' }).pipe((0, q.T)(D => this.convertResponseFromServer(D)));
          }
          update(w) {
            const O = this.convertDateFromClient(w);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(w)}`, O, { observe: 'response' })
              .pipe((0, q.T)(D => this.convertResponseFromServer(D)));
          }
          partialUpdate(w) {
            const O = this.convertDateFromClient(w);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(w)}`, O, { observe: 'response' })
              .pipe((0, q.T)(D => this.convertResponseFromServer(D)));
          }
          find(w) {
            return this.http
              .get(`${this.resourceUrl}/${w}`, { observe: 'response' })
              .pipe((0, q.T)(O => this.convertResponseFromServer(O)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, q.T)(w => this.convertResponseFromServer(w)));
          }
          query(w) {
            const O = (0, $.$)(w);
            return this.http
              .get(this.resourceUrl, { params: O, observe: 'response' })
              .pipe((0, q.T)(D => this.convertResponseArrayFromServer(D)));
          }
          delete(w) {
            return this.http.delete(`${this.resourceUrl}/${w}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(w) {
            return w.id;
          }
          compareTeamProUser(w, O) {
            return w && O ? this.getTeamProUserIdentifier(w) === this.getTeamProUserIdentifier(O) : w === O;
          }
          addTeamProUserToCollectionIfMissing(w, ...O) {
            const D = O.filter(N.W);
            if (D.length > 0) {
              const Q = w.map(J => this.getTeamProUserIdentifier(J));
              return [
                ...D.filter(J => {
                  const P1 = this.getTeamProUserIdentifier(J);
                  return !Q.includes(P1) && (Q.push(P1), !0);
                }),
                ...w,
              ];
            }
            return w;
          }
          convertDateFromClient(w) {
            return { ...w, creationtime: w.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(w) {
            return { ...w, creationtime: w.creationtime ? (0, E.A)(w.creationtime) : void 0 };
          }
          convertResponseFromServer(w) {
            return w.clone({ body: w.body ? this.convertDateFromServer(w.body) : null });
          }
          convertResponseArrayFromServer(w) {
            return w.clone({ body: w.body ? w.body.map(O => this.convertDateFromServer(O)) : null });
          }
          static {
            this.ɵfac = function (O) {
              return new (O || A)();
            };
          }
          static {
            this.ɵprov = y.jDH({ token: A, factory: A.ɵfac, providedIn: 'root' });
          }
        }
        return A;
      })();
    },
    501: function (f1) {
      f1.exports = (function () {
        'use strict';
        return function (X, b, y) {
          b.prototype.isBetween = function (Y, q, E, N) {
            var Z = y(Y),
              $ = y(q),
              r = '(' === (N = N || '()')[0],
              A = ')' === N[1];
            return (
              ((r ? this.isAfter(Z, E) : !this.isBefore(Z, E)) && (A ? this.isBefore($, E) : !this.isAfter($, E))) ||
              ((r ? this.isBefore(Z, E) : !this.isAfter(Z, E)) && (A ? this.isAfter($, E) : !this.isBefore($, E)))
            );
          };
        };
      })();
    },
    8037: function (f1) {
      f1.exports = (function () {
        'use strict';
        return function (X, b) {
          b.prototype.isSameOrBefore = function (y, Y) {
            return this.isSame(y, Y) || this.isBefore(y, Y);
          };
        };
      })();
    },
    2411: function (f1) {
      f1.exports = (function () {
        'use strict';
        return function (X, b, y) {
          var Y = function (q, E) {
            if (!E || !E.length || (1 === E.length && !E[0]) || (1 === E.length && Array.isArray(E[0]) && !E[0].length)) return null;
            var N;
            1 === E.length && E[0].length > 0 && (E = E[0]),
              (N = (E = E.filter(function ($) {
                return $;
              }))[0]);
            for (var Z = 1; Z < E.length; Z += 1) (E[Z].isValid() && !E[Z][q](N)) || (N = E[Z]);
            return N;
          };
          (y.max = function () {
            var q = [].slice.call(arguments, 0);
            return Y('isAfter', q);
          }),
            (y.min = function () {
              var q = [].slice.call(arguments, 0);
              return Y('isBefore', q);
            });
        };
      })();
    },
    5859: function (f1) {
      f1.exports = (function () {
        'use strict';
        var X = 'minute',
          b = /[+-]\d\d(?::?\d\d)?/g,
          y = /([+-]|\d\d)/g;
        return function (Y, q, E) {
          var N = q.prototype;
          (E.utc = function (O) {
            return new q({ date: O, utc: !0, args: arguments });
          }),
            (N.utc = function (O) {
              var D = E(this.toDate(), { locale: this.$L, utc: !0 });
              return O ? D.add(this.utcOffset(), X) : D;
            }),
            (N.local = function () {
              return E(this.toDate(), { locale: this.$L, utc: !1 });
            });
          var Z = N.parse;
          N.parse = function (O) {
            O.utc && (this.$u = !0), this.$utils().u(O.$offset) || (this.$offset = O.$offset), Z.call(this, O);
          };
          var $ = N.init;
          N.init = function () {
            if (this.$u) {
              var O = this.$d;
              (this.$y = O.getUTCFullYear()),
                (this.$M = O.getUTCMonth()),
                (this.$D = O.getUTCDate()),
                (this.$W = O.getUTCDay()),
                (this.$H = O.getUTCHours()),
                (this.$m = O.getUTCMinutes()),
                (this.$s = O.getUTCSeconds()),
                (this.$ms = O.getUTCMilliseconds());
            } else $.call(this);
          };
          var r = N.utcOffset;
          N.utcOffset = function (O, D) {
            var Q = this.$utils().u;
            if (Q(O)) return this.$u ? 0 : Q(this.$offset) ? r.call(this) : this.$offset;
            if (
              'string' == typeof O &&
              null ===
                (O = (function (n2) {
                  void 0 === n2 && (n2 = '');
                  var z2 = n2.match(b);
                  if (!z2) return null;
                  var c2 = ('' + z2[0]).match(y) || ['-', 0, 0],
                    o2 = 60 * +c2[1] + +c2[2];
                  return 0 === o2 ? 0 : '+' === c2[0] ? o2 : -o2;
                })(O))
            )
              return this;
            var s1 = Math.abs(O) <= 16 ? 60 * O : O,
              J = this;
            if (D) return (J.$offset = s1), (J.$u = 0 === O), J;
            if (0 !== O) {
              var P1 = this.$u ? this.toDate().getTimezoneOffset() : -1 * this.utcOffset();
              ((J = this.local().add(s1 + P1, X)).$offset = s1), (J.$x.$localOffset = P1);
            } else J = this.utc();
            return J;
          };
          var A = N.format;
          (N.format = function (O) {
            return A.call(this, O || (this.$u ? 'YYYY-MM-DDTHH:mm:ss[Z]' : ''));
          }),
            (N.valueOf = function () {
              var O = this.$utils().u(this.$offset) ? 0 : this.$offset + (this.$x.$localOffset || this.$d.getTimezoneOffset());
              return this.$d.valueOf() - 6e4 * O;
            }),
            (N.isUTC = function () {
              return !!this.$u;
            }),
            (N.toISOString = function () {
              return this.toDate().toISOString();
            }),
            (N.toString = function () {
              return this.toDate().toUTCString();
            });
          var n1 = N.toDate;
          N.toDate = function (O) {
            return 's' === O && this.$offset ? E(this.format('YYYY-MM-DD HH:mm:ss:SSS')).toDate() : n1.call(this);
          };
          var w = N.diff;
          N.diff = function (O, D, Q) {
            if (O && this.$u === O.$u) return w.call(this, O, D, Q);
            var s1 = this.local(),
              J = E(O).local();
            return w.call(s1, J, D, Q);
          };
        };
      })();
    },
  },
]);
