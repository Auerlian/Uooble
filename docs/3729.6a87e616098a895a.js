'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3729, 5535],
  {
    3729: (R, g, s) => {
      s.r(g), s.d(g, { TagComponent: () => L });
      var t = s(4438),
        E = s(4937),
        p = s(4572),
        h = s(8141),
        k = s(5964),
        d = s(9149),
        j = s(9543),
        l = s(5535),
        F = s(2564),
        f = s(9417),
        e = s(6160),
        a = s(8338),
        c = s(60),
        u = s(651);
      function v(i, m) {
        if (1 & i) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const r = t.XpG();
              return t.Njj(r.confirmDelete(r.tag.id));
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
          t.R7$(14), t.SpI('Are you sure you want to delete Tag ', n.tag.id, '?');
        }
      }
      let y = (() => {
        class i {
          constructor() {
            (this.tagService = (0, t.WQX)(a.w)), (this.activeModal = (0, t.WQX)(d.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.tagService.delete(n).subscribe(() => {
              this.activeModal.close(e.zK);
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
                ['data-cy', 'tagDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-tag-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['id', 'jhi-confirm-delete-tag', 'data-cy', 'entityConfirmDeleteButton', 'type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (o, r) {
                1 & o && t.DNE(0, v, 37, 1), 2 & o && t.vxM(r.tag ? 0 : -1);
              },
              dependencies: [j.A, c.aY, u.U, f.YN, f.qT, f.cb, f.cV],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
      var S = s(8372);
      function C(i, m) {
        return this.trackId(m);
      }
      const D = () => ['/tag/new'],
        b = i => ['/tag', i, 'view'],
        B = i => ['/tag', i, 'edit'],
        $ = i => ['/society', i, 'view'];
      function I(i, m) {
        1 & i &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Tags found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function M(i, m) {
        if (
          (1 & i &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'span'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 30),
            t.EFF(4),
            t.k0s(),
            t.EFF(5),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & i)
        ) {
          const n = m.$implicit,
            o = m.$index,
            r = m.$count;
          t.R7$(3),
            t.Y8G('routerLink', t.eq3(3, $, n.id)),
            t.R7$(),
            t.JRh(n.id),
            t.R7$(),
            t.SpI('', o === r - 1 ? '' : ', ', '\n                  ');
        }
      }
      function Y(i, m) {
        if (1 & i) {
          const n = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 19),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 20),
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
            t.nI1(14, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(15, '\n              '),
            t.j41(16, 'td'),
            t.EFF(17),
            t.nI1(18, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(19, '\n              '),
            t.j41(20, 'td'),
            t.EFF(21),
            t.k0s(),
            t.EFF(22, '\n              '),
            t.j41(23, 'td'),
            t.EFF(24, '\n                '),
            t.Z7z(25, M, 7, 5, null, null, t.Vm6),
            t.k0s(),
            t.EFF(27, '\n              '),
            t.j41(28, 'td', 21),
            t.EFF(29, '\n                '),
            t.j41(30, 'div', 22),
            t.EFF(31, '\n                  '),
            t.j41(32, 'a', 23),
            t.EFF(33, '\n                    '),
            t.nrm(34, 'fa-icon', 24),
            t.EFF(35, '\n                    '),
            t.j41(36, 'span', 25),
            t.EFF(37, 'View'),
            t.k0s(),
            t.EFF(38, '\n                  '),
            t.k0s(),
            t.EFF(39, '\n\n                  '),
            t.j41(40, 'a', 26),
            t.EFF(41, '\n                    '),
            t.nrm(42, 'fa-icon', 27),
            t.EFF(43, '\n                    '),
            t.j41(44, 'span', 25),
            t.EFF(45, 'Edit'),
            t.k0s(),
            t.EFF(46, '\n                  '),
            t.k0s(),
            t.EFF(47, '\n\n                  '),
            t.j41(48, 'button', 28),
            t.bIt('click', function () {
              const r = t.eBV(n).$implicit,
                T = t.XpG(2);
              return t.Njj(T.delete(r));
            }),
            t.EFF(49, '\n                    '),
            t.nrm(50, 'fa-icon', 29),
            t.EFF(51, '\n                    '),
            t.j41(52, 'span', 25),
            t.EFF(53, 'Delete'),
            t.k0s(),
            t.EFF(54, '\n                  '),
            t.k0s(),
            t.EFF(55, '\n                '),
            t.k0s(),
            t.EFF(56, '\n              '),
            t.k0s(),
            t.EFF(57, '\n            '),
            t.k0s(),
            t.EFF(58, '\n          ');
        }
        if (2 & i) {
          const n = m.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(12, b, n.id)),
            t.R7$(),
            t.JRh(n.id),
            t.R7$(4),
            t.JRh(n.label),
            t.R7$(3),
            t.JRh(t.bMT(14, 8, n.createdAt)),
            t.R7$(4),
            t.JRh(t.bMT(18, 10, n.lastUpdatedAt)),
            t.R7$(4),
            t.JRh(n.question),
            t.R7$(4),
            t.Dyx(n.societies),
            t.R7$(7),
            t.Y8G('routerLink', t.eq3(14, b, n.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(16, B, n.id));
        }
      }
      function A(i, m) {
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
              const T = t.XpG();
              return t.Njj(T.navigateToWithComponentValues(r));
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
            t.EFF(25, 'Label'),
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
            t.EFF(36, 'Created At'),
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
            t.EFF(47, 'Last Updated At'),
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
            t.EFF(58, 'Question'),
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
            t.EFF(69, 'Societies'),
            t.k0s(),
            t.EFF(70, '\n                '),
            t.nrm(71, 'fa-icon', 12),
            t.EFF(72, '\n              '),
            t.k0s(),
            t.EFF(73, '\n            '),
            t.k0s(),
            t.EFF(74, '\n            '),
            t.nrm(75, 'th', 18),
            t.EFF(76, '\n          '),
            t.k0s(),
            t.EFF(77, '\n        '),
            t.k0s(),
            t.EFF(78, '\n        '),
            t.j41(79, 'tbody'),
            t.EFF(80, '\n          '),
            t.Z7z(81, Y, 59, 18, null, null, C, !0),
            t.k0s(),
            t.EFF(83, '\n      '),
            t.k0s(),
            t.EFF(84, '\n    '),
            t.k0s(),
            t.EFF(85, '\n  ');
        }
        if (2 & i) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(74), t.Dyx(n.tags);
        }
      }
      let L = (() => {
        class i {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, l.qb)({})),
              (this.router = (0, t.WQX)(E.Ix)),
              (this.tagService = (0, t.WQX)(a.w)),
              (this.activatedRoute = (0, t.WQX)(E.nX)),
              (this.sortService = (0, t.WQX)(l.ay)),
              (this.modalService = (0, t.WQX)(d.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.tagService.getTagIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, p.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, h.M)(([n, o]) => this.fillComponentAttributeFromRoute(n, o)),
                (0, h.M)(() => {
                  (!this.tags || 0 === this.tags.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(n) {
            const o = this.modalService.open(y, { size: 'lg', backdrop: 'static' });
            (o.componentInstance.tag = n),
              o.closed
                .pipe(
                  (0, k.p)(r => r === e.zK),
                  (0, h.M)(() => this.load()),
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
            this.sortState.set(this.sortService.parseSortParam(n.get(e.fv) ?? o[e.k7]));
          }
          onResponseSuccess(n) {
            const o = this.fillComponentAttributesFromResponseBody(n.body);
            this.tags = this.refineData(o);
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
            return this.tagService.query(n).pipe((0, h.M)(() => (this.isLoading = !1)));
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
              selectors: [['jhi-tag']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'TagHeading'],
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
                  'create-tag',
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
                ['scope', 'col', 'jhiSortBy', 'label'],
                ['scope', 'col', 'jhiSortBy', 'createdAt'],
                ['scope', 'col', 'jhiSortBy', 'lastUpdatedAt'],
                ['scope', 'col', 'jhiSortBy', 'question'],
                ['scope', 'col', 'jhiSortBy', 'societies.id'],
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
                [1, 'form-control-static', 3, 'routerLink'],
              ],
              template: function (o, r) {
                1 & o &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Tags'),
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
                  t.EFF(22, 'Create a new Tag'),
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
                  t.DNE(31, I, 7, 0)(32, A, 86, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & o &&
                    (t.R7$(9),
                    t.Y8G('disabled', r.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', r.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, D)),
                    t.R7$(14),
                    t.vxM(0 === (null == r.tags ? null : r.tags.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(r.tags && r.tags.length > 0 ? 32 : -1));
              },
              dependencies: [E.iI, E.Wk, f.YN, j.A, c.aY, S.C, u.U, l._1, l.b5, F.kP],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
    },
    2564: (R, g, s) => {
      s.d(g, { hA: () => h, kP: () => k }), s(1036);
      var p = s(4438);
      let h = (() => {
          class d {
            transform(l) {
              return l ? l.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (F) {
                return new (F || d)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDate', type: d, pure: !0, standalone: !0 });
            }
          }
          return d;
        })(),
        k = (() => {
          class d {
            transform(l) {
              return l ? l.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (F) {
                return new (F || d)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDatetime', type: d, pure: !0, standalone: !0 });
            }
          }
          return d;
        })();
    },
    5535: (R, g, s) => {
      s.d(g, { b5: () => k, _1: () => h, ay: () => l, qb: () => d });
      var t = s(4438),
        E = s(60),
        p = s(5383);
      let h = (() => {
          class F {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(e) {
              const { predicate: a, order: c } = this.sortState();
              this.sortChange.emit({ predicate: e, order: e !== a ? 'asc' : 'asc' === c ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (a) {
                return new (a || F)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: F,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return F;
        })(),
        k = (() => {
          class F {
            constructor() {
              (this.iconComponent = (0, t.sbv)(E.aY)),
                (this.sortIcon = p.OM7),
                (this.sortAscIcon = p.Dvs),
                (this.sortDescIcon = p.Ync),
                (this.sort = (0, t.WQX)(h, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let e = this.sortIcon;
                    const { predicate: a, order: c } = this.sort.sortState();
                    a === this.jhiSortBy && void 0 !== c && (e = 'asc' === c ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = e.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (a) {
                return new (a || F)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: F,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (a, c, u) {
                  1 & a && t.C6U(u, c.iconComponent, E.aY, 5), 2 & a && t.NyB();
                },
                hostBindings: function (a, c) {
                  1 & a &&
                    t.bIt('click', function () {
                      return c.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return F;
        })();
      const d = F => (0, t.vPA)(F, { equal: (f, e) => f.predicate === e.predicate && f.order === e.order });
      var j = s(1036);
      let l = (() => {
        class F {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: e, order: a }, c) {
            const u = 'desc' === a ? -1 : 1;
            return (v, y) => {
              if ('date' === e) {
                const C = (0, j.A)(v[e]),
                  D = (0, j.A)(y[e]),
                  b = C.isBefore(D) ? -1 : C.isAfter(D) ? 1 : 0;
                return 0 === b && c ? this.startSort(c)(v, y) : b * u;
              }
              const S = this.collator.compare(v[e], y[e]);
              return 0 === S && c ? this.startSort(c)(v, y) : S * u;
            };
          }
          parseSortParam(e) {
            if (e?.includes(',')) {
              const a = e.split(',');
              if (a[0]) return { predicate: a[0], order: a[1] };
            }
            return { predicate: e?.length ? e : void 0 };
          }
          buildSortParam({ predicate: e, order: a }, c) {
            const u = e && a ? [`${e},${a}`] : [];
            return c && e !== c && u.push(`${c},asc`), u;
          }
          static {
            this.ɵfac = function (a) {
              return new (a || F)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: F, factory: F.ɵfac, providedIn: 'root' });
          }
        }
        return F;
      })();
    },
  },
]);
