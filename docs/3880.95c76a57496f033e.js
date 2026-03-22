'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3880, 5535],
  {
    3880: (R, y, c) => {
      c.r(y), c.d(y, { SocialMediaProfileComponent: () => N });
      var t = c(4438),
        d = c(4937),
        j = c(4572),
        u = c(8141),
        P = c(5964),
        k = c(9149),
        S = c(9543),
        m = c(5535),
        a = c(9417),
        f = c(6160),
        i = c(9392),
        s = c(60),
        l = c(651);
      function F(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const r = t.XpG();
              return t.Njj(r.confirmDelete(r.socialMediaProfile.id));
            }),
            t.EFF(2, '\n    '),
            t.j41(3, 'div', 1),
            t.EFF(4, '\n      '),
            t.j41(5, 'h4', 2),
            t.EFF(6, 'Confirm delete operation'),
            t.k0s(),
            t.EFF(7, '\n    '),
            t.k0s(),
            t.EFF(8, '\n\n    '),
            t.j41(9, 'div', 3),
            t.EFF(10, '\n      '),
            t.nrm(11, 'jhi-alert-error'),
            t.EFF(12, '\n      '),
            t.j41(13, 'p', 4),
            t.EFF(14),
            t.k0s(),
            t.EFF(15, '\n    '),
            t.k0s(),
            t.EFF(16, '\n\n    '),
            t.j41(17, 'div', 5),
            t.EFF(18, '\n      '),
            t.j41(19, 'button', 6),
            t.bIt('click', function () {
              t.eBV(n);
              const r = t.XpG();
              return t.Njj(r.cancel());
            }),
            t.EFF(20, '\n        '),
            t.nrm(21, 'fa-icon', 7),
            t.EFF(22, '\xa0'),
            t.j41(23, 'span'),
            t.EFF(24, 'Cancel'),
            t.k0s(),
            t.EFF(25, '\n      '),
            t.k0s(),
            t.EFF(26, '\n\n      '),
            t.j41(27, 'button', 8),
            t.EFF(28, '\n        '),
            t.nrm(29, 'fa-icon', 9),
            t.EFF(30, '\xa0'),
            t.j41(31, 'span'),
            t.EFF(32, 'Delete'),
            t.k0s(),
            t.EFF(33, '\n      '),
            t.k0s(),
            t.EFF(34, '\n    '),
            t.k0s(),
            t.EFF(35, '\n  '),
            t.k0s(),
            t.EFF(36, '\n');
        }
        if (2 & o) {
          const n = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Social Media Profile ', n.socialMediaProfile.id, '?');
        }
      }
      let h = (() => {
        class o {
          constructor() {
            (this.socialMediaProfileService = (0, t.WQX)(i.m)), (this.activeModal = (0, t.WQX)(k.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.socialMediaProfileService.delete(n).subscribe(() => {
              this.activeModal.close(f.zK);
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || o)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: o,
              selectors: [['ng-component']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                ['data-cy', 'socialMediaProfileDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-socialMediaProfile-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                [
                  'id',
                  'jhi-confirm-delete-socialMediaProfile',
                  'data-cy',
                  'entityConfirmDeleteButton',
                  'type',
                  'submit',
                  1,
                  'btn',
                  'btn-danger',
                ],
                ['icon', 'times'],
              ],
              template: function (e, r) {
                1 & e && t.DNE(0, F, 37, 1), 2 & e && t.vxM(r.socialMediaProfile ? 0 : -1);
              },
              dependencies: [S.A, s.aY, l.U, a.YN, a.qT, a.cb, a.cV],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
      var p = c(8372);
      function C(o, E) {
        return this.trackId(E);
      }
      const g = () => ['/social-media-profile/new'],
        v = o => ['/social-media-profile', o, 'view'],
        M = () => ({
          null: '',
          DISCORD: 'DISCORD',
          INSTAGRAM: 'INSTAGRAM',
          FACEBOOK: 'FACEBOOK',
          TWITTER: 'TWITTER',
          WHATSAPP: 'WHATSAPP',
          YOUTUBE: 'YOUTUBE',
          OTHER: 'OTHER',
        }),
        D = o => ['/social-media-profile', o, 'edit'],
        B = o => ['/society', o, 'view'];
      function T(o, E) {
        1 & o &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Social Media Profiles found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function I(o, E) {
        if (
          (1 & o &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 18),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & o)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, B, n.society.id)), t.R7$(), t.JRh(n.society.id);
        }
      }
      function A(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 17),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 18),
            t.EFF(6),
            t.k0s(),
            t.EFF(7, '\n              '),
            t.k0s(),
            t.EFF(8, '\n              '),
            t.j41(9, 'td'),
            t.EFF(10),
            t.k0s(),
            t.EFF(11, '\n              '),
            t.j41(12, 'td'),
            t.EFF(13),
            t.k0s(),
            t.EFF(14, '\n              '),
            t.j41(15, 'td'),
            t.EFF(16, '\n                '),
            t.DNE(17, I, 7, 4),
            t.k0s(),
            t.EFF(18, '\n              '),
            t.j41(19, 'td', 19),
            t.EFF(20, '\n                '),
            t.j41(21, 'div', 20),
            t.EFF(22, '\n                  '),
            t.j41(23, 'a', 21),
            t.EFF(24, '\n                    '),
            t.nrm(25, 'fa-icon', 22),
            t.EFF(26, '\n                    '),
            t.j41(27, 'span', 23),
            t.EFF(28, 'View'),
            t.k0s(),
            t.EFF(29, '\n                  '),
            t.k0s(),
            t.EFF(30, '\n\n                  '),
            t.j41(31, 'a', 24),
            t.EFF(32, '\n                    '),
            t.nrm(33, 'fa-icon', 25),
            t.EFF(34, '\n                    '),
            t.j41(35, 'span', 23),
            t.EFF(36, 'Edit'),
            t.k0s(),
            t.EFF(37, '\n                  '),
            t.k0s(),
            t.EFF(38, '\n\n                  '),
            t.j41(39, 'button', 26),
            t.bIt('click', function () {
              const r = t.eBV(n).$implicit,
                b = t.XpG(2);
              return t.Njj(b.delete(r));
            }),
            t.EFF(40, '\n                    '),
            t.nrm(41, 'fa-icon', 27),
            t.EFF(42, '\n                    '),
            t.j41(43, 'span', 23),
            t.EFF(44, 'Delete'),
            t.k0s(),
            t.EFF(45, '\n                  '),
            t.k0s(),
            t.EFF(46, '\n                '),
            t.k0s(),
            t.EFF(47, '\n              '),
            t.k0s(),
            t.EFF(48, '\n            '),
            t.k0s(),
            t.EFF(49, '\n          ');
        }
        if (2 & o) {
          let n;
          const e = E.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(7, v, e.id)),
            t.R7$(),
            t.JRh(e.id),
            t.R7$(4),
            t.SpI('\n                ', t.lJ4(9, M)[null !== (n = e.type) && void 0 !== n ? n : 'null'], '\n              '),
            t.R7$(3),
            t.JRh(e.url),
            t.R7$(4),
            t.vxM(e.society ? 17 : -1),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(10, v, e.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(12, D, e.id));
        }
      }
      function $(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n    '),
            t.j41(1, 'div', 7),
            t.EFF(2, '\n      '),
            t.j41(3, 'table', 8),
            t.EFF(4, '\n        '),
            t.j41(5, 'thead'),
            t.EFF(6, '\n          '),
            t.j41(7, 'tr', 9),
            t.bIt('sortChange', function (r) {
              t.eBV(n);
              const b = t.XpG();
              return t.Njj(b.navigateToWithComponentValues(r));
            }),
            t.EFF(8, '\n            '),
            t.j41(9, 'th', 10),
            t.EFF(10, '\n              '),
            t.j41(11, 'div', 11),
            t.EFF(12, '\n                '),
            t.j41(13, 'span'),
            t.EFF(14, 'ID'),
            t.k0s(),
            t.EFF(15, '\n\n                '),
            t.nrm(16, 'fa-icon', 12),
            t.EFF(17, '\n              '),
            t.k0s(),
            t.EFF(18, '\n            '),
            t.k0s(),
            t.EFF(19, '\n            '),
            t.j41(20, 'th', 13),
            t.EFF(21, '\n              '),
            t.j41(22, 'div', 11),
            t.EFF(23, '\n                '),
            t.j41(24, 'span'),
            t.EFF(25, 'Type'),
            t.k0s(),
            t.EFF(26, '\n\n                '),
            t.nrm(27, 'fa-icon', 12),
            t.EFF(28, '\n              '),
            t.k0s(),
            t.EFF(29, '\n            '),
            t.k0s(),
            t.EFF(30, '\n            '),
            t.j41(31, 'th', 14),
            t.EFF(32, '\n              '),
            t.j41(33, 'div', 11),
            t.EFF(34, '\n                '),
            t.j41(35, 'span'),
            t.EFF(36, 'Url'),
            t.k0s(),
            t.EFF(37, '\n\n                '),
            t.nrm(38, 'fa-icon', 12),
            t.EFF(39, '\n              '),
            t.k0s(),
            t.EFF(40, '\n            '),
            t.k0s(),
            t.EFF(41, '\n            '),
            t.j41(42, 'th', 15),
            t.EFF(43, '\n              '),
            t.j41(44, 'div', 11),
            t.EFF(45, '\n                '),
            t.j41(46, 'span'),
            t.EFF(47, 'Society'),
            t.k0s(),
            t.EFF(48, '\n                '),
            t.nrm(49, 'fa-icon', 12),
            t.EFF(50, '\n              '),
            t.k0s(),
            t.EFF(51, '\n            '),
            t.k0s(),
            t.EFF(52, '\n            '),
            t.nrm(53, 'th', 16),
            t.EFF(54, '\n          '),
            t.k0s(),
            t.EFF(55, '\n        '),
            t.k0s(),
            t.EFF(56, '\n        '),
            t.j41(57, 'tbody'),
            t.EFF(58, '\n          '),
            t.Z7z(59, A, 50, 14, null, null, C, !0),
            t.k0s(),
            t.EFF(61, '\n      '),
            t.k0s(),
            t.EFF(62, '\n    '),
            t.k0s(),
            t.EFF(63, '\n  ');
        }
        if (2 & o) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(52), t.Dyx(n.socialMediaProfiles);
        }
      }
      let N = (() => {
        class o {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, m.qb)({})),
              (this.router = (0, t.WQX)(d.Ix)),
              (this.socialMediaProfileService = (0, t.WQX)(i.m)),
              (this.activatedRoute = (0, t.WQX)(d.nX)),
              (this.sortService = (0, t.WQX)(m.ay)),
              (this.modalService = (0, t.WQX)(k.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.socialMediaProfileService.getSocialMediaProfileIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, j.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, u.M)(([n, e]) => this.fillComponentAttributeFromRoute(n, e)),
                (0, u.M)(() => {
                  (!this.socialMediaProfiles || 0 === this.socialMediaProfiles.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(n) {
            const e = this.modalService.open(h, { size: 'lg', backdrop: 'static' });
            (e.componentInstance.socialMediaProfile = n),
              e.closed
                .pipe(
                  (0, P.p)(r => r === f.zK),
                  (0, u.M)(() => this.load()),
                )
                .subscribe();
          }
          load() {
            this.queryBackend().subscribe({
              next: n => {
                this.onResponseSuccess(n);
              },
            });
          }
          navigateToWithComponentValues(n) {
            this.handleNavigation(n);
          }
          fillComponentAttributeFromRoute(n, e) {
            this.sortState.set(this.sortService.parseSortParam(n.get(f.fv) ?? e[f.k7]));
          }
          onResponseSuccess(n) {
            const e = this.fillComponentAttributesFromResponseBody(n.body);
            this.socialMediaProfiles = this.refineData(e);
          }
          refineData(n) {
            const { predicate: e, order: r } = this.sortState();
            return e && r ? n.sort(this.sortService.startSort({ predicate: e, order: r })) : n;
          }
          fillComponentAttributesFromResponseBody(n) {
            return n ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const n = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.socialMediaProfileService.query(n).pipe((0, u.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(n) {
            const e = { sort: this.sortService.buildSortParam(n) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: e });
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || o)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: o,
              selectors: [['jhi-social-media-profile']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'SocialMediaProfileHeading'],
                [1, 'd-flex', 'justify-content-end'],
                [1, 'btn', 'btn-info', 'me-2', 3, 'click', 'disabled'],
                ['icon', 'sync', 3, 'animation'],
                [
                  'id',
                  'jh-create-entity',
                  'data-cy',
                  'entityCreateButton',
                  1,
                  'btn',
                  'btn-primary',
                  'jh-create-entity',
                  'create-social-media-profile',
                  3,
                  'routerLink',
                ],
                ['icon', 'plus'],
                ['id', 'no-result', 1, 'alert', 'alert-warning'],
                ['id', 'entities', 1, 'table-responsive', 'table-entities'],
                ['aria-describedby', 'page-heading', 1, 'table', 'table-striped'],
                ['jhiSort', '', 3, 'sortChange', 'sortState'],
                ['scope', 'col', 'jhiSortBy', 'id'],
                [1, 'd-flex'],
                ['icon', 'sort', 1, 'p-1'],
                ['scope', 'col', 'jhiSortBy', 'type'],
                ['scope', 'col', 'jhiSortBy', 'url'],
                ['scope', 'col', 'jhiSortBy', 'society.id'],
                ['scope', 'col'],
                ['data-cy', 'entityTable'],
                [3, 'routerLink'],
                [1, 'text-end'],
                [1, 'btn-group'],
                ['data-cy', 'entityDetailsButton', 1, 'btn', 'btn-info', 'btn-sm', 3, 'routerLink'],
                ['icon', 'eye'],
                [1, 'd-none', 'd-md-inline'],
                ['data-cy', 'entityEditButton', 1, 'btn', 'btn-primary', 'btn-sm', 3, 'routerLink'],
                ['icon', 'pencil-alt'],
                ['type', 'submit', 'data-cy', 'entityDeleteButton', 1, 'btn', 'btn-danger', 'btn-sm', 3, 'click'],
                ['icon', 'times'],
              ],
              template: function (e, r) {
                1 & e &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Social Media Profiles'),
                  t.k0s(),
                  t.EFF(6, '\n\n    '),
                  t.j41(7, 'div', 1),
                  t.EFF(8, '\n      '),
                  t.j41(9, 'button', 2),
                  t.bIt('click', function () {
                    return r.load();
                  }),
                  t.EFF(10, '\n        '),
                  t.nrm(11, 'fa-icon', 3),
                  t.EFF(12, '\n        '),
                  t.j41(13, 'span'),
                  t.EFF(14, 'Refresh list'),
                  t.k0s(),
                  t.EFF(15, '\n      '),
                  t.k0s(),
                  t.EFF(16, '\n\n      '),
                  t.j41(17, 'button', 4),
                  t.EFF(18, '\n        '),
                  t.nrm(19, 'fa-icon', 5),
                  t.EFF(20, '\n        '),
                  t.j41(21, 'span'),
                  t.EFF(22, 'Create a new Social Media Profile'),
                  t.k0s(),
                  t.EFF(23, '\n      '),
                  t.k0s(),
                  t.EFF(24, '\n    '),
                  t.k0s(),
                  t.EFF(25, '\n  '),
                  t.k0s(),
                  t.EFF(26, '\n\n  '),
                  t.nrm(27, 'jhi-alert-error'),
                  t.EFF(28, '\n\n  '),
                  t.nrm(29, 'jhi-alert'),
                  t.EFF(30, '\n\n  '),
                  t.DNE(31, T, 7, 0)(32, $, 64, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & e &&
                    (t.R7$(9),
                    t.Y8G('disabled', r.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', r.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, g)),
                    t.R7$(14),
                    t.vxM(0 === (null == r.socialMediaProfiles ? null : r.socialMediaProfiles.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(r.socialMediaProfiles && r.socialMediaProfiles.length > 0 ? 32 : -1));
              },
              dependencies: [d.iI, d.Wk, a.YN, S.A, s.aY, p.C, l.U, m._1, m.b5],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
    },
    5535: (R, y, c) => {
      c.d(y, { b5: () => P, _1: () => u, ay: () => m, qb: () => k });
      var t = c(4438),
        d = c(60),
        j = c(5383);
      let u = (() => {
          class a {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(i) {
              const { predicate: s, order: l } = this.sortState();
              this.sortChange.emit({ predicate: i, order: i !== s ? 'asc' : 'asc' === l ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (s) {
                return new (s || a)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: a,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return a;
        })(),
        P = (() => {
          class a {
            constructor() {
              (this.iconComponent = (0, t.sbv)(d.aY)),
                (this.sortIcon = j.OM7),
                (this.sortAscIcon = j.Dvs),
                (this.sortDescIcon = j.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let i = this.sortIcon;
                    const { predicate: s, order: l } = this.sort.sortState();
                    s === this.jhiSortBy && void 0 !== l && (i = 'asc' === l ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = i.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (s) {
                return new (s || a)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: a,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (s, l, F) {
                  1 & s && t.C6U(F, l.iconComponent, d.aY, 5), 2 & s && t.NyB();
                },
                hostBindings: function (s, l) {
                  1 & s &&
                    t.bIt('click', function () {
                      return l.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return a;
        })();
      const k = a => (0, t.vPA)(a, { equal: (f, i) => f.predicate === i.predicate && f.order === i.order });
      var S = c(1036);
      let m = (() => {
        class a {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: i, order: s }, l) {
            const F = 'desc' === s ? -1 : 1;
            return (h, p) => {
              if ('date' === i) {
                const g = (0, S.A)(h[i]),
                  v = (0, S.A)(p[i]),
                  M = g.isBefore(v) ? -1 : g.isAfter(v) ? 1 : 0;
                return 0 === M && l ? this.startSort(l)(h, p) : M * F;
              }
              const C = this.collator.compare(h[i], p[i]);
              return 0 === C && l ? this.startSort(l)(h, p) : C * F;
            };
          }
          parseSortParam(i) {
            if (i?.includes(',')) {
              const s = i.split(',');
              if (s[0]) return { predicate: s[0], order: s[1] };
            }
            return { predicate: i?.length ? i : void 0 };
          }
          buildSortParam({ predicate: i, order: s }, l) {
            const F = i && s ? [`${i},${s}`] : [];
            return l && i !== l && F.push(`${l},asc`), F;
          }
          static {
            this.ɵfac = function (s) {
              return new (s || a)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: a, factory: a.ɵfac, providedIn: 'root' });
          }
        }
        return a;
      })();
    },
  },
]);
