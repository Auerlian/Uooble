'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5827, 5535],
  {
    8208: (B, f, s) => {
      s.r(f), s.d(f, { SocietyFeedbackComponent: () => A });
      var t = s(4438),
        h = s(4937),
        p = s(4572),
        m = s(8141),
        v = s(5964),
        l = s(9149),
        b = s(9543),
        d = s(5535),
        r = s(2564),
        E = s(9417),
        n = s(6160),
        a = s(3403),
        F = s(3596),
        u = s(60),
        y = s(651);
      function j(i, k) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(e);
              const c = t.XpG();
              return t.Njj(c.confirmDelete(c.societyFeedback.id));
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
              t.eBV(e);
              const c = t.XpG();
              return t.Njj(c.cancel());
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
          const e = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Society Feedback ', e.societyFeedback.id, '?');
        }
      }
      let S = (() => {
        class i {
          constructor() {
            (this.societyFeedbackService = (0, t.WQX)(F.$)), (this.activeModal = (0, t.WQX)(l.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(e) {
            this.societyFeedbackService.delete(e).subscribe(() => {
              this.activeModal.close(n.zK);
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
                ['data-cy', 'societyFeedbackDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-societyFeedback-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                [
                  'id',
                  'jhi-confirm-delete-societyFeedback',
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
              template: function (o, c) {
                1 & o && t.DNE(0, j, 37, 1), 2 & o && t.vxM(c.societyFeedback ? 0 : -1);
              },
              dependencies: [b.A, u.aY, y.U, E.YN, E.qT, E.cb, E.cV],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
      var g = s(8372);
      function C(i, k) {
        return this.trackId(k);
      }
      const D = () => ['/society-feedback/new'],
        $ = i => ['/society-feedback', i, 'view'],
        M = i => ['/society-feedback', i, 'edit'],
        I = i => ['/society', i, 'view'];
      function Y(i, k) {
        1 & i &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Society Feedbacks found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function T(i, k) {
        if (
          (1 & i &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 19),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & i)
        ) {
          const e = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, I, e.society.id)), t.R7$(), t.JRh(e.society.id);
        }
      }
      function P(i, k) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 18),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 19),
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
            t.nI1(17, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(18, '\n              '),
            t.j41(19, 'td'),
            t.EFF(20, '\n                '),
            t.DNE(21, T, 7, 4),
            t.k0s(),
            t.EFF(22, '\n              '),
            t.j41(23, 'td', 20),
            t.EFF(24, '\n                '),
            t.j41(25, 'div', 21),
            t.EFF(26, '\n                  '),
            t.j41(27, 'a', 22),
            t.EFF(28, '\n                    '),
            t.nrm(29, 'fa-icon', 23),
            t.EFF(30, '\n                    '),
            t.j41(31, 'span', 24),
            t.EFF(32, 'View'),
            t.k0s(),
            t.EFF(33, '\n                  '),
            t.k0s(),
            t.EFF(34, '\n\n                  '),
            t.j41(35, 'a', 25),
            t.EFF(36, '\n                    '),
            t.nrm(37, 'fa-icon', 26),
            t.EFF(38, '\n                    '),
            t.j41(39, 'span', 24),
            t.EFF(40, 'Edit'),
            t.k0s(),
            t.EFF(41, '\n                  '),
            t.k0s(),
            t.EFF(42, '\n\n                  '),
            t.j41(43, 'button', 27),
            t.bIt('click', function () {
              const c = t.eBV(e).$implicit,
                R = t.XpG(2);
              return t.Njj(R.delete(c));
            }),
            t.EFF(44, '\n                    '),
            t.nrm(45, 'fa-icon', 28),
            t.EFF(46, '\n                    '),
            t.j41(47, 'span', 24),
            t.EFF(48, 'Delete'),
            t.k0s(),
            t.EFF(49, '\n                  '),
            t.k0s(),
            t.EFF(50, '\n                '),
            t.k0s(),
            t.EFF(51, '\n              '),
            t.k0s(),
            t.EFF(52, '\n            '),
            t.k0s(),
            t.EFF(53, '\n          ');
        }
        if (2 & i) {
          const e = k.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(10, $, e.id)),
            t.R7$(),
            t.JRh(e.id),
            t.R7$(4),
            t.JRh(e.comment),
            t.R7$(3),
            t.JRh(e.rating),
            t.R7$(3),
            t.JRh(t.bMT(17, 8, e.createdDate)),
            t.R7$(5),
            t.vxM(e.society ? 21 : -1),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(12, $, e.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(14, M, e.id));
        }
      }
      function X(i, k) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n    '),
            t.j41(1, 'div', 7),
            t.EFF(2, '\n      '),
            t.j41(3, 'table', 8),
            t.EFF(4, '\n        '),
            t.j41(5, 'thead'),
            t.EFF(6, '\n          '),
            t.j41(7, 'tr', 9),
            t.bIt('sortChange', function (c) {
              t.eBV(e);
              const R = t.XpG();
              return t.Njj(R.navigateToWithComponentValues(c));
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
            t.EFF(25, 'Comment'),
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
            t.EFF(36, 'Rating'),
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
            t.EFF(47, 'Created Date'),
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
            t.EFF(58, 'Society'),
            t.k0s(),
            t.EFF(59, '\n                '),
            t.nrm(60, 'fa-icon', 12),
            t.EFF(61, '\n              '),
            t.k0s(),
            t.EFF(62, '\n            '),
            t.k0s(),
            t.EFF(63, '\n            '),
            t.nrm(64, 'th', 17),
            t.EFF(65, '\n          '),
            t.k0s(),
            t.EFF(66, '\n        '),
            t.k0s(),
            t.EFF(67, '\n        '),
            t.j41(68, 'tbody'),
            t.EFF(69, '\n          '),
            t.Z7z(70, P, 54, 16, null, null, C, !0),
            t.k0s(),
            t.EFF(72, '\n      '),
            t.k0s(),
            t.EFF(73, '\n    '),
            t.k0s(),
            t.EFF(74, '\n  ');
        }
        if (2 & i) {
          const e = t.XpG();
          t.R7$(7), t.Y8G('sortState', e.sortState), t.R7$(63), t.Dyx(e.societyFeedbacks);
        }
      }
      let A = (() => {
        class i {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, d.qb)({})),
              (this.router = (0, t.WQX)(h.Ix)),
              (this.societyFeedbackService = (0, t.WQX)(F.$)),
              (this.activatedRoute = (0, t.WQX)(h.nX)),
              (this.sortService = (0, t.WQX)(d.ay)),
              (this.dataUtils = (0, t.WQX)(a.G)),
              (this.modalService = (0, t.WQX)(l.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = e => this.societyFeedbackService.getSocietyFeedbackIdentifier(e));
          }
          ngOnInit() {
            this.subscription = (0, p.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, m.M)(([e, o]) => this.fillComponentAttributeFromRoute(e, o)),
                (0, m.M)(() => {
                  (!this.societyFeedbacks || 0 === this.societyFeedbacks.length) && this.load();
                }),
              )
              .subscribe();
          }
          byteSize(e) {
            return this.dataUtils.byteSize(e);
          }
          openFile(e, o) {
            return this.dataUtils.openFile(e, o);
          }
          delete(e) {
            const o = this.modalService.open(S, { size: 'lg', backdrop: 'static' });
            (o.componentInstance.societyFeedback = e),
              o.closed
                .pipe(
                  (0, v.p)(c => c === n.zK),
                  (0, m.M)(() => this.load()),
                )
                .subscribe();
          }
          load() {
            this.queryBackend().subscribe({
              next: e => {
                this.onResponseSuccess(e);
              },
            });
          }
          navigateToWithComponentValues(e) {
            this.handleNavigation(e);
          }
          fillComponentAttributeFromRoute(e, o) {
            this.sortState.set(this.sortService.parseSortParam(e.get(n.fv) ?? o[n.k7]));
          }
          onResponseSuccess(e) {
            const o = this.fillComponentAttributesFromResponseBody(e.body);
            this.societyFeedbacks = this.refineData(o);
          }
          refineData(e) {
            const { predicate: o, order: c } = this.sortState();
            return o && c ? e.sort(this.sortService.startSort({ predicate: o, order: c })) : e;
          }
          fillComponentAttributesFromResponseBody(e) {
            return e ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const e = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.societyFeedbackService.query(e).pipe((0, m.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(e) {
            const o = { sort: this.sortService.buildSortParam(e) };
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
              selectors: [['jhi-society-feedback']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'SocietyFeedbackHeading'],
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
                  'create-society-feedback',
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
                ['scope', 'col', 'jhiSortBy', 'comment'],
                ['scope', 'col', 'jhiSortBy', 'rating'],
                ['scope', 'col', 'jhiSortBy', 'createdDate'],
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
              template: function (o, c) {
                1 & o &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Society Feedbacks'),
                  t.k0s(),
                  t.EFF(6, '\n\n    '),
                  t.j41(7, 'div', 1),
                  t.EFF(8, '\n      '),
                  t.j41(9, 'button', 2),
                  t.bIt('click', function () {
                    return c.load();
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
                  t.EFF(22, 'Create a new Society Feedback'),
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
                  t.DNE(31, Y, 7, 0)(32, X, 75, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & o &&
                    (t.R7$(9),
                    t.Y8G('disabled', c.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', c.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, D)),
                    t.R7$(14),
                    t.vxM(0 === (null == c.societyFeedbacks ? null : c.societyFeedbacks.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(c.societyFeedbacks && c.societyFeedbacks.length > 0 ? 32 : -1));
              },
              dependencies: [h.iI, h.Wk, E.YN, b.A, u.aY, g.C, y.U, d._1, d.b5, r.kP],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
    },
    2564: (B, f, s) => {
      s.d(f, { hA: () => m, kP: () => v }), s(1036);
      var p = s(4438);
      let m = (() => {
          class l {
            transform(d) {
              return d ? d.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (r) {
                return new (r || l)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDate', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })(),
        v = (() => {
          class l {
            transform(d) {
              return d ? d.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (r) {
                return new (r || l)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDatetime', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })();
    },
    5535: (B, f, s) => {
      s.d(f, { b5: () => v, _1: () => m, ay: () => d, qb: () => l });
      var t = s(4438),
        h = s(60),
        p = s(5383);
      let m = (() => {
          class r {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(n) {
              const { predicate: a, order: F } = this.sortState();
              this.sortChange.emit({ predicate: n, order: n !== a ? 'asc' : 'asc' === F ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (a) {
                return new (a || r)();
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
        v = (() => {
          class r {
            constructor() {
              (this.iconComponent = (0, t.sbv)(h.aY)),
                (this.sortIcon = p.OM7),
                (this.sortAscIcon = p.Dvs),
                (this.sortDescIcon = p.Ync),
                (this.sort = (0, t.WQX)(m, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let n = this.sortIcon;
                    const { predicate: a, order: F } = this.sort.sortState();
                    a === this.jhiSortBy && void 0 !== F && (n = 'asc' === F ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = n.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (a) {
                return new (a || r)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: r,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (a, F, u) {
                  1 & a && t.C6U(u, F.iconComponent, h.aY, 5), 2 & a && t.NyB();
                },
                hostBindings: function (a, F) {
                  1 & a &&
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
      const l = r => (0, t.vPA)(r, { equal: (E, n) => E.predicate === n.predicate && E.order === n.order });
      var b = s(1036);
      let d = (() => {
        class r {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: n, order: a }, F) {
            const u = 'desc' === a ? -1 : 1;
            return (y, j) => {
              if ('date' === n) {
                const g = (0, b.A)(y[n]),
                  C = (0, b.A)(j[n]),
                  D = g.isBefore(C) ? -1 : g.isAfter(C) ? 1 : 0;
                return 0 === D && F ? this.startSort(F)(y, j) : D * u;
              }
              const S = this.collator.compare(y[n], j[n]);
              return 0 === S && F ? this.startSort(F)(y, j) : S * u;
            };
          }
          parseSortParam(n) {
            if (n?.includes(',')) {
              const a = n.split(',');
              if (a[0]) return { predicate: a[0], order: a[1] };
            }
            return { predicate: n?.length ? n : void 0 };
          }
          buildSortParam({ predicate: n, order: a }, F) {
            const u = n && a ? [`${n},${a}`] : [];
            return F && n !== F && u.push(`${F},asc`), u;
          }
          static {
            this.ɵfac = function (a) {
              return new (a || r)();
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
