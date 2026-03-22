'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [4546, 5535],
  {
    4546: (D, v, a) => {
      a.r(v), a.d(v, { AccessibilityComponent: () => T });
      var t = a(4438),
        E = a(4937),
        f = a(4572),
        u = a(8141),
        R = a(5964),
        k = a(9149),
        j = a(9543),
        m = a(5535),
        r = a(9417),
        h = a(6160),
        i = a(7142),
        o = a(60),
        F = a(651);
      function d(c, b) {
        if (1 & c) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const s = t.XpG();
              return t.Njj(s.confirmDelete(s.accessibility.id));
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
              const s = t.XpG();
              return t.Njj(s.cancel());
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
        if (2 & c) {
          const n = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Accessibility ', n.accessibility.id, '?');
        }
      }
      let p = (() => {
        class c {
          constructor() {
            (this.accessibilityService = (0, t.WQX)(i.s)), (this.activeModal = (0, t.WQX)(k.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.accessibilityService.delete(n).subscribe(() => {
              this.activeModal.close(h.zK);
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || c)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: c,
              selectors: [['ng-component']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                ['data-cy', 'accessibilityDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-accessibility-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                [
                  'id',
                  'jhi-confirm-delete-accessibility',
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
              template: function (e, s) {
                1 & e && t.DNE(0, d, 37, 1), 2 & e && t.vxM(s.accessibility ? 0 : -1);
              },
              dependencies: [j.A, o.aY, F.U, r.YN, r.qT, r.cb, r.cV],
              encapsulation: 2,
            });
          }
        }
        return c;
      })();
      var y = a(8372);
      function g(c, b) {
        return this.trackId(b);
      }
      const C = () => ['/accessibility/new'],
        S = c => ['/accessibility', c, 'view'],
        A = () => ({ null: '', HOME: 'HOME', SOCIETIES: 'SOCIETIES', QUIZ: 'QUIZ', ADMIN: 'ADMIN', ANALYTICS: 'ANALYTICS' }),
        I = () => ({ null: '', ENGLISH: 'ENGLISH', SPANISH: 'SPANISH', FRENCH: 'FRENCH', CHINESE: 'CHINESE' }),
        B = () => ({ null: '', SMALL: 'SMALL', DEFAULT: 'DEFAULT', LARGE: 'LARGE' }),
        L = c => ['/accessibility', c, 'edit'];
      function N(c, b) {
        1 & c &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Accessibilities found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function M(c, b) {
        if (1 & c) {
          const n = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 20),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 21),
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
            t.EFF(16),
            t.k0s(),
            t.EFF(17, '\n              '),
            t.j41(18, 'td'),
            t.EFF(19),
            t.k0s(),
            t.EFF(20, '\n              '),
            t.j41(21, 'td'),
            t.EFF(22),
            t.k0s(),
            t.EFF(23, '\n              '),
            t.j41(24, 'td'),
            t.EFF(25),
            t.k0s(),
            t.EFF(26, '\n              '),
            t.j41(27, 'td', 22),
            t.EFF(28, '\n                '),
            t.j41(29, 'div', 23),
            t.EFF(30, '\n                  '),
            t.j41(31, 'a', 24),
            t.EFF(32, '\n                    '),
            t.nrm(33, 'fa-icon', 25),
            t.EFF(34, '\n                    '),
            t.j41(35, 'span', 26),
            t.EFF(36, 'View'),
            t.k0s(),
            t.EFF(37, '\n                  '),
            t.k0s(),
            t.EFF(38, '\n\n                  '),
            t.j41(39, 'a', 27),
            t.EFF(40, '\n                    '),
            t.nrm(41, 'fa-icon', 28),
            t.EFF(42, '\n                    '),
            t.j41(43, 'span', 26),
            t.EFF(44, 'Edit'),
            t.k0s(),
            t.EFF(45, '\n                  '),
            t.k0s(),
            t.EFF(46, '\n\n                  '),
            t.j41(47, 'button', 29),
            t.bIt('click', function () {
              const s = t.eBV(n).$implicit,
                l = t.XpG(2);
              return t.Njj(l.delete(s));
            }),
            t.EFF(48, '\n                    '),
            t.nrm(49, 'fa-icon', 30),
            t.EFF(50, '\n                    '),
            t.j41(51, 'span', 26),
            t.EFF(52, 'Delete'),
            t.k0s(),
            t.EFF(53, '\n                  '),
            t.k0s(),
            t.EFF(54, '\n                '),
            t.k0s(),
            t.EFF(55, '\n              '),
            t.k0s(),
            t.EFF(56, '\n            '),
            t.k0s(),
            t.EFF(57, '\n          ');
        }
        if (2 & c) {
          let n, e, s;
          const l = b.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(10, S, l.id)),
            t.R7$(),
            t.JRh(l.id),
            t.R7$(4),
            t.JRh(l.darkMode),
            t.R7$(3),
            t.JRh(l.highContrast),
            t.R7$(3),
            t.JRh(l.reducedMotion),
            t.R7$(3),
            t.SpI('\n                ', t.lJ4(12, A)[null !== (n = l.landingPage) && void 0 !== n ? n : 'null'], '\n              '),
            t.R7$(3),
            t.SpI('\n                ', t.lJ4(13, I)[null !== (e = l.language) && void 0 !== e ? e : 'null'], '\n              '),
            t.R7$(3),
            t.JRh(t.lJ4(14, B)[null !== (s = l.fontSize) && void 0 !== s ? s : 'null']),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(15, S, l.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(17, L, l.id));
        }
      }
      function $(c, b) {
        if (1 & c) {
          const n = t.RV6();
          t.EFF(0, '\n    '),
            t.j41(1, 'div', 7),
            t.EFF(2, '\n      '),
            t.j41(3, 'table', 8),
            t.EFF(4, '\n        '),
            t.j41(5, 'thead'),
            t.EFF(6, '\n          '),
            t.j41(7, 'tr', 9),
            t.bIt('sortChange', function (s) {
              t.eBV(n);
              const l = t.XpG();
              return t.Njj(l.navigateToWithComponentValues(s));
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
            t.EFF(25, 'Dark Mode'),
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
            t.EFF(36, 'High Contrast'),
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
            t.EFF(47, 'Reduced Motion'),
            t.k0s(),
            t.EFF(48, '\n\n                '),
            t.nrm(49, 'fa-icon', 12),
            t.EFF(50, '\n              '),
            t.k0s(),
            t.EFF(51, '\n            '),
            t.k0s(),
            t.EFF(52, '\n            '),
            t.j41(53, 'th', 16),
            t.EFF(54, '\n              '),
            t.j41(55, 'div', 11),
            t.EFF(56, '\n                '),
            t.j41(57, 'span'),
            t.EFF(58, 'Landing Page'),
            t.k0s(),
            t.EFF(59, '\n\n                '),
            t.nrm(60, 'fa-icon', 12),
            t.EFF(61, '\n              '),
            t.k0s(),
            t.EFF(62, '\n            '),
            t.k0s(),
            t.EFF(63, '\n            '),
            t.j41(64, 'th', 17),
            t.EFF(65, '\n              '),
            t.j41(66, 'div', 11),
            t.EFF(67, '\n                '),
            t.j41(68, 'span'),
            t.EFF(69, 'Language'),
            t.k0s(),
            t.EFF(70, '\n\n                '),
            t.nrm(71, 'fa-icon', 12),
            t.EFF(72, '\n              '),
            t.k0s(),
            t.EFF(73, '\n            '),
            t.k0s(),
            t.EFF(74, '\n            '),
            t.j41(75, 'th', 18),
            t.EFF(76, '\n              '),
            t.j41(77, 'div', 11),
            t.EFF(78, '\n                '),
            t.j41(79, 'span'),
            t.EFF(80, 'Font Size'),
            t.k0s(),
            t.EFF(81, '\n\n                '),
            t.nrm(82, 'fa-icon', 12),
            t.EFF(83, '\n              '),
            t.k0s(),
            t.EFF(84, '\n            '),
            t.k0s(),
            t.EFF(85, '\n            '),
            t.nrm(86, 'th', 19),
            t.EFF(87, '\n          '),
            t.k0s(),
            t.EFF(88, '\n        '),
            t.k0s(),
            t.EFF(89, '\n        '),
            t.j41(90, 'tbody'),
            t.EFF(91, '\n          '),
            t.Z7z(92, M, 58, 19, null, null, g, !0),
            t.k0s(),
            t.EFF(94, '\n      '),
            t.k0s(),
            t.EFF(95, '\n    '),
            t.k0s(),
            t.EFF(96, '\n  ');
        }
        if (2 & c) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(85), t.Dyx(n.accessibilities);
        }
      }
      let T = (() => {
        class c {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, m.qb)({})),
              (this.router = (0, t.WQX)(E.Ix)),
              (this.accessibilityService = (0, t.WQX)(i.s)),
              (this.activatedRoute = (0, t.WQX)(E.nX)),
              (this.sortService = (0, t.WQX)(m.ay)),
              (this.modalService = (0, t.WQX)(k.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.accessibilityService.getAccessibilityIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, f.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, u.M)(([n, e]) => this.fillComponentAttributeFromRoute(n, e)),
                (0, u.M)(() => {
                  (!this.accessibilities || 0 === this.accessibilities.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(n) {
            const e = this.modalService.open(p, { size: 'lg', backdrop: 'static' });
            (e.componentInstance.accessibility = n),
              e.closed
                .pipe(
                  (0, R.p)(s => s === h.zK),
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
            this.sortState.set(this.sortService.parseSortParam(n.get(h.fv) ?? e[h.k7]));
          }
          onResponseSuccess(n) {
            const e = this.fillComponentAttributesFromResponseBody(n.body);
            this.accessibilities = this.refineData(e);
          }
          refineData(n) {
            const { predicate: e, order: s } = this.sortState();
            return e && s ? n.sort(this.sortService.startSort({ predicate: e, order: s })) : n;
          }
          fillComponentAttributesFromResponseBody(n) {
            return n ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const n = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.accessibilityService.query(n).pipe((0, u.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(n) {
            const e = { sort: this.sortService.buildSortParam(n) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: e });
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || c)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: c,
              selectors: [['jhi-accessibility']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'AccessibilityHeading'],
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
                  'create-accessibility',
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
                ['scope', 'col', 'jhiSortBy', 'darkMode'],
                ['scope', 'col', 'jhiSortBy', 'highContrast'],
                ['scope', 'col', 'jhiSortBy', 'reducedMotion'],
                ['scope', 'col', 'jhiSortBy', 'landingPage'],
                ['scope', 'col', 'jhiSortBy', 'language'],
                ['scope', 'col', 'jhiSortBy', 'fontSize'],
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
              template: function (e, s) {
                1 & e &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Accessibilities'),
                  t.k0s(),
                  t.EFF(6, '\n\n    '),
                  t.j41(7, 'div', 1),
                  t.EFF(8, '\n      '),
                  t.j41(9, 'button', 2),
                  t.bIt('click', function () {
                    return s.load();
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
                  t.EFF(22, 'Create a new Accessibility'),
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
                  t.DNE(31, N, 7, 0)(32, $, 97, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & e &&
                    (t.R7$(9),
                    t.Y8G('disabled', s.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', s.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, C)),
                    t.R7$(14),
                    t.vxM(0 === (null == s.accessibilities ? null : s.accessibilities.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(s.accessibilities && s.accessibilities.length > 0 ? 32 : -1));
              },
              dependencies: [E.iI, E.Wk, r.YN, j.A, o.aY, y.C, F.U, m._1, m.b5],
              encapsulation: 2,
            });
          }
        }
        return c;
      })();
    },
    5535: (D, v, a) => {
      a.d(v, { b5: () => R, _1: () => u, ay: () => m, qb: () => k });
      var t = a(4438),
        E = a(60),
        f = a(5383);
      let u = (() => {
          class r {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(i) {
              const { predicate: o, order: F } = this.sortState();
              this.sortChange.emit({ predicate: i, order: i !== o ? 'asc' : 'asc' === F ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || r)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: r,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return r;
        })(),
        R = (() => {
          class r {
            constructor() {
              (this.iconComponent = (0, t.sbv)(E.aY)),
                (this.sortIcon = f.OM7),
                (this.sortAscIcon = f.Dvs),
                (this.sortDescIcon = f.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let i = this.sortIcon;
                    const { predicate: o, order: F } = this.sort.sortState();
                    o === this.jhiSortBy && void 0 !== F && (i = 'asc' === F ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = i.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (o) {
                return new (o || r)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: r,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (o, F, d) {
                  1 & o && t.C6U(d, F.iconComponent, E.aY, 5), 2 & o && t.NyB();
                },
                hostBindings: function (o, F) {
                  1 & o &&
                    t.bIt('click', function () {
                      return F.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return r;
        })();
      const k = r => (0, t.vPA)(r, { equal: (h, i) => h.predicate === i.predicate && h.order === i.order });
      var j = a(1036);
      let m = (() => {
        class r {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: i, order: o }, F) {
            const d = 'desc' === o ? -1 : 1;
            return (p, y) => {
              if ('date' === i) {
                const C = (0, j.A)(p[i]),
                  S = (0, j.A)(y[i]),
                  A = C.isBefore(S) ? -1 : C.isAfter(S) ? 1 : 0;
                return 0 === A && F ? this.startSort(F)(p, y) : A * d;
              }
              const g = this.collator.compare(p[i], y[i]);
              return 0 === g && F ? this.startSort(F)(p, y) : g * d;
            };
          }
          parseSortParam(i) {
            if (i?.includes(',')) {
              const o = i.split(',');
              if (o[0]) return { predicate: o[0], order: o[1] };
            }
            return { predicate: i?.length ? i : void 0 };
          }
          buildSortParam({ predicate: i, order: o }, F) {
            const d = i && o ? [`${i},${o}`] : [];
            return F && i !== F && d.push(`${F},asc`), d;
          }
          static {
            this.ɵfac = function (o) {
              return new (o || r)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: r, factory: r.ɵfac, providedIn: 'root' });
          }
        }
        return r;
      })();
    },
  },
]);
