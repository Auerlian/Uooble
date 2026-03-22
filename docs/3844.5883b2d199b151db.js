'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3844, 5535],
  {
    3844: (B, y, c) => {
      c.r(y), c.d(y, { PageComponent: () => X });
      var t = c(4438),
        d = c(4937),
        f = c(4572),
        u = c(8141),
        D = c(5964),
        k = c(9149),
        j = c(9543),
        E = c(5535),
        a = c(9417),
        p = c(6160),
        e = c(9586),
        s = c(60),
        F = c(651);
      function l(i, h) {
        if (1 & i) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const r = t.XpG();
              return t.Njj(r.confirmDelete(r.page.id));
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
        if (2 & i) {
          const n = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Page ', n.page.id, '?');
        }
      }
      let m = (() => {
        class i {
          constructor() {
            (this.pageService = (0, t.WQX)(e.b)), (this.activeModal = (0, t.WQX)(k.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.pageService.delete(n).subscribe(() => {
              this.activeModal.close(p.zK);
            });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || i)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: i,
              selectors: [['ng-component']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                ['data-cy', 'pageDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-page-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['id', 'jhi-confirm-delete-page', 'data-cy', 'entityConfirmDeleteButton', 'type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (o, r) {
                1 & o && t.DNE(0, l, 37, 1), 2 & o && t.vxM(r.page ? 0 : -1);
              },
              dependencies: [j.A, s.aY, F.U, a.YN, a.qT, a.cb, a.cV],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
      var g = c(8372);
      function b(i, h) {
        return this.trackId(h);
      }
      const C = () => ['/page/new'],
        v = i => ['/page', i, 'view'],
        S = i => ['/page', i, 'edit'],
        P = i => ['/society', i, 'view'];
      function $(i, h) {
        1 & i &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Pages found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function I(i, h) {
        if (
          (1 & i &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 18),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & i)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, P, n.society.id)), t.R7$(), t.JRh(n.society.id);
        }
      }
      function L(i, h) {
        if (1 & i) {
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
                R = t.XpG(2);
              return t.Njj(R.delete(r));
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
        if (2 & i) {
          const n = h.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(7, v, n.id)),
            t.R7$(),
            t.JRh(n.id),
            t.R7$(4),
            t.JRh(n.pageURL),
            t.R7$(3),
            t.JRh(n.title),
            t.R7$(4),
            t.vxM(n.society ? 17 : -1),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(9, v, n.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(11, S, n.id));
        }
      }
      function T(i, h) {
        if (1 & i) {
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
              const R = t.XpG();
              return t.Njj(R.navigateToWithComponentValues(r));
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
            t.EFF(25, 'Page URL'),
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
            t.EFF(36, 'Title'),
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
            t.Z7z(59, L, 50, 13, null, null, b, !0),
            t.k0s(),
            t.EFF(61, '\n      '),
            t.k0s(),
            t.EFF(62, '\n    '),
            t.k0s(),
            t.EFF(63, '\n  ');
        }
        if (2 & i) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(52), t.Dyx(n.pages);
        }
      }
      let X = (() => {
        class i {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, E.qb)({})),
              (this.router = (0, t.WQX)(d.Ix)),
              (this.pageService = (0, t.WQX)(e.b)),
              (this.activatedRoute = (0, t.WQX)(d.nX)),
              (this.sortService = (0, t.WQX)(E.ay)),
              (this.modalService = (0, t.WQX)(k.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.pageService.getPageIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, f.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, u.M)(([n, o]) => this.fillComponentAttributeFromRoute(n, o)),
                (0, u.M)(() => {
                  (!this.pages || 0 === this.pages.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(n) {
            const o = this.modalService.open(m, { size: 'lg', backdrop: 'static' });
            (o.componentInstance.page = n),
              o.closed
                .pipe(
                  (0, D.p)(r => r === p.zK),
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
          fillComponentAttributeFromRoute(n, o) {
            this.sortState.set(this.sortService.parseSortParam(n.get(p.fv) ?? o[p.k7]));
          }
          onResponseSuccess(n) {
            const o = this.fillComponentAttributesFromResponseBody(n.body);
            this.pages = this.refineData(o);
          }
          refineData(n) {
            const { predicate: o, order: r } = this.sortState();
            return o && r ? n.sort(this.sortService.startSort({ predicate: o, order: r })) : n;
          }
          fillComponentAttributesFromResponseBody(n) {
            return n ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const n = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.pageService.query(n).pipe((0, u.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(n) {
            const o = { sort: this.sortService.buildSortParam(n) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: o });
            });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || i)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: i,
              selectors: [['jhi-page']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'PageHeading'],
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
                  'create-page',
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
                ['scope', 'col', 'jhiSortBy', 'pageURL'],
                ['scope', 'col', 'jhiSortBy', 'title'],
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
              template: function (o, r) {
                1 & o &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Pages'),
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
                  t.EFF(22, 'Create a new Page'),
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
                  t.DNE(31, $, 7, 0)(32, T, 64, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & o &&
                    (t.R7$(9),
                    t.Y8G('disabled', r.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', r.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, C)),
                    t.R7$(14),
                    t.vxM(0 === (null == r.pages ? null : r.pages.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(r.pages && r.pages.length > 0 ? 32 : -1));
              },
              dependencies: [d.iI, d.Wk, a.YN, j.A, s.aY, g.C, F.U, E._1, E.b5],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
    },
    5535: (B, y, c) => {
      c.d(y, { b5: () => D, _1: () => u, ay: () => E, qb: () => k });
      var t = c(4438),
        d = c(60),
        f = c(5383);
      let u = (() => {
          class a {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(e) {
              const { predicate: s, order: F } = this.sortState();
              this.sortChange.emit({ predicate: e, order: e !== s ? 'asc' : 'asc' === F ? 'desc' : 'asc' });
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
        D = (() => {
          class a {
            constructor() {
              (this.iconComponent = (0, t.sbv)(d.aY)),
                (this.sortIcon = f.OM7),
                (this.sortAscIcon = f.Dvs),
                (this.sortDescIcon = f.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let e = this.sortIcon;
                    const { predicate: s, order: F } = this.sort.sortState();
                    s === this.jhiSortBy && void 0 !== F && (e = 'asc' === F ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = e.iconName),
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
                contentQueries: function (s, F, l) {
                  1 & s && t.C6U(l, F.iconComponent, d.aY, 5), 2 & s && t.NyB();
                },
                hostBindings: function (s, F) {
                  1 & s &&
                    t.bIt('click', function () {
                      return F.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return a;
        })();
      const k = a => (0, t.vPA)(a, { equal: (p, e) => p.predicate === e.predicate && p.order === e.order });
      var j = c(1036);
      let E = (() => {
        class a {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: e, order: s }, F) {
            const l = 'desc' === s ? -1 : 1;
            return (m, g) => {
              if ('date' === e) {
                const C = (0, j.A)(m[e]),
                  v = (0, j.A)(g[e]),
                  S = C.isBefore(v) ? -1 : C.isAfter(v) ? 1 : 0;
                return 0 === S && F ? this.startSort(F)(m, g) : S * l;
              }
              const b = this.collator.compare(m[e], g[e]);
              return 0 === b && F ? this.startSort(F)(m, g) : b * l;
            };
          }
          parseSortParam(e) {
            if (e?.includes(',')) {
              const s = e.split(',');
              if (s[0]) return { predicate: s[0], order: s[1] };
            }
            return { predicate: e?.length ? e : void 0 };
          }
          buildSortParam({ predicate: e, order: s }, F) {
            const l = e && s ? [`${e},${s}`] : [];
            return F && e !== F && l.push(`${F},asc`), l;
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
