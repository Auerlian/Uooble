'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2896, 5535],
  {
    515: (R, f, o) => {
      o.r(f), o.d(f, { SocietyMembershipComponent: () => X });
      var t = o(4438),
        h = o(4937),
        u = o(4572),
        p = o(8141),
        S = o(5964),
        l = o(9149),
        b = o(9543),
        m = o(5535),
        a = o(2564),
        E = o(9417),
        s = o(6160),
        r = o(4198),
        F = o(60),
        d = o(651);
      function j(i, y) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(e);
              const c = t.XpG();
              return t.Njj(c.confirmDelete(c.societyMembership.id));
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
          t.R7$(14), t.SpI('Are you sure you want to delete Society Membership ', e.societyMembership.id, '?');
        }
      }
      let v = (() => {
        class i {
          constructor() {
            (this.societyMembershipService = (0, t.WQX)(r.s)), (this.activeModal = (0, t.WQX)(l.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(e) {
            this.societyMembershipService.delete(e).subscribe(() => {
              this.activeModal.close(s.zK);
            });
          }
          static {
            this.ɵfac = function (n) {
              return new (n || i)();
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
                ['data-cy', 'societyMembershipDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-societyMembership-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                [
                  'id',
                  'jhi-confirm-delete-societyMembership',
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
              template: function (n, c) {
                1 & n && t.DNE(0, j, 37, 1), 2 & n && t.vxM(c.societyMembership ? 0 : -1);
              },
              dependencies: [b.A, F.aY, d.U, E.YN, E.qT, E.cb, E.cV],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
      var M = o(8372);
      function g(i, y) {
        return this.trackId(y);
      }
      const C = () => ['/society-membership/new'],
        k = i => ['/society-membership', i, 'view'],
        B = () => ({ null: '', NORMAL: 'NORMAL', ADMIN: 'ADMIN', OWNER: 'OWNER' }),
        $ = i => ['/society-membership', i, 'edit'],
        I = i => ['/society', i, 'view'],
        T = i => ['/team-pro-user', i, 'view'];
      function Y(i, y) {
        1 & i &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Society Memberships found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function N(i, y) {
        if (
          (1 & i &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 20),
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
      function A(i, y) {
        if (
          (1 & i &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 20),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & i)
        ) {
          const e = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, T, e.user.id)), t.R7$(), t.JRh(e.user.id);
        }
      }
      function L(i, y) {
        if (1 & i) {
          const e = t.RV6();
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
            t.nI1(11, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(12, '\n              '),
            t.j41(13, 'td'),
            t.EFF(14),
            t.k0s(),
            t.EFF(15, '\n              '),
            t.j41(16, 'td'),
            t.EFF(17),
            t.k0s(),
            t.EFF(18, '\n              '),
            t.j41(19, 'td'),
            t.EFF(20, '\n                '),
            t.DNE(21, N, 7, 4),
            t.k0s(),
            t.EFF(22, '\n              '),
            t.j41(23, 'td'),
            t.EFF(24, '\n                '),
            t.DNE(25, A, 7, 4),
            t.k0s(),
            t.EFF(26, '\n              '),
            t.j41(27, 'td', 21),
            t.EFF(28, '\n                '),
            t.j41(29, 'div', 22),
            t.EFF(30, '\n                  '),
            t.j41(31, 'a', 23),
            t.EFF(32, '\n                    '),
            t.nrm(33, 'fa-icon', 24),
            t.EFF(34, '\n                    '),
            t.j41(35, 'span', 25),
            t.EFF(36, 'View'),
            t.k0s(),
            t.EFF(37, '\n                  '),
            t.k0s(),
            t.EFF(38, '\n\n                  '),
            t.j41(39, 'a', 26),
            t.EFF(40, '\n                    '),
            t.nrm(41, 'fa-icon', 27),
            t.EFF(42, '\n                    '),
            t.j41(43, 'span', 25),
            t.EFF(44, 'Edit'),
            t.k0s(),
            t.EFF(45, '\n                  '),
            t.k0s(),
            t.EFF(46, '\n\n                  '),
            t.j41(47, 'button', 28),
            t.bIt('click', function () {
              const c = t.eBV(e).$implicit,
                D = t.XpG(2);
              return t.Njj(D.delete(c));
            }),
            t.EFF(48, '\n                    '),
            t.nrm(49, 'fa-icon', 29),
            t.EFF(50, '\n                    '),
            t.j41(51, 'span', 25),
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
        if (2 & i) {
          let e;
          const n = y.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(11, k, n.id)),
            t.R7$(),
            t.JRh(n.id),
            t.R7$(4),
            t.JRh(t.bMT(11, 9, n.joiningTime)),
            t.R7$(4),
            t.JRh(n.membership),
            t.R7$(3),
            t.JRh(t.lJ4(13, B)[null !== (e = n.societyrank) && void 0 !== e ? e : 'null']),
            t.R7$(4),
            t.vxM(n.society ? 21 : -1),
            t.R7$(4),
            t.vxM(n.user ? 25 : -1),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(14, k, n.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(16, $, n.id));
        }
      }
      function P(i, y) {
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
              const D = t.XpG();
              return t.Njj(D.navigateToWithComponentValues(c));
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
            t.EFF(25, 'Joining Time'),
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
            t.EFF(36, 'Membership'),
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
            t.EFF(47, 'Societyrank'),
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
            t.j41(64, 'th', 17),
            t.EFF(65, '\n              '),
            t.j41(66, 'div', 11),
            t.EFF(67, '\n                '),
            t.j41(68, 'span'),
            t.EFF(69, 'User'),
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
            t.Z7z(81, L, 58, 18, null, null, g, !0),
            t.k0s(),
            t.EFF(83, '\n      '),
            t.k0s(),
            t.EFF(84, '\n    '),
            t.k0s(),
            t.EFF(85, '\n  ');
        }
        if (2 & i) {
          const e = t.XpG();
          t.R7$(7), t.Y8G('sortState', e.sortState), t.R7$(74), t.Dyx(e.societyMemberships);
        }
      }
      let X = (() => {
        class i {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, m.qb)({})),
              (this.router = (0, t.WQX)(h.Ix)),
              (this.societyMembershipService = (0, t.WQX)(r.s)),
              (this.activatedRoute = (0, t.WQX)(h.nX)),
              (this.sortService = (0, t.WQX)(m.ay)),
              (this.modalService = (0, t.WQX)(l.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = e => this.societyMembershipService.getSocietyMembershipIdentifier(e));
          }
          ngOnInit() {
            this.subscription = (0, u.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, p.M)(([e, n]) => this.fillComponentAttributeFromRoute(e, n)),
                (0, p.M)(() => {
                  (!this.societyMemberships || 0 === this.societyMemberships.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(e) {
            const n = this.modalService.open(v, { size: 'lg', backdrop: 'static' });
            (n.componentInstance.societyMembership = e),
              n.closed
                .pipe(
                  (0, S.p)(c => c === s.zK),
                  (0, p.M)(() => this.load()),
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
          fillComponentAttributeFromRoute(e, n) {
            this.sortState.set(this.sortService.parseSortParam(e.get(s.fv) ?? n[s.k7]));
          }
          onResponseSuccess(e) {
            const n = this.fillComponentAttributesFromResponseBody(e.body);
            this.societyMemberships = this.refineData(n);
          }
          refineData(e) {
            const { predicate: n, order: c } = this.sortState();
            return n && c ? e.sort(this.sortService.startSort({ predicate: n, order: c })) : e;
          }
          fillComponentAttributesFromResponseBody(e) {
            return e ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const e = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.societyMembershipService.query(e).pipe((0, p.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(e) {
            const n = { sort: this.sortService.buildSortParam(e) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: n });
            });
          }
          static {
            this.ɵfac = function (n) {
              return new (n || i)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: i,
              selectors: [['jhi-society-membership']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'SocietyMembershipHeading'],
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
                  'create-society-membership',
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
                ['scope', 'col', 'jhiSortBy', 'joiningTime'],
                ['scope', 'col', 'jhiSortBy', 'membership'],
                ['scope', 'col', 'jhiSortBy', 'societyrank'],
                ['scope', 'col', 'jhiSortBy', 'society.id'],
                ['scope', 'col', 'jhiSortBy', 'user.id'],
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
              template: function (n, c) {
                1 & n &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Society Memberships'),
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
                  t.EFF(22, 'Create a new Society Membership'),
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
                  t.DNE(31, Y, 7, 0)(32, P, 86, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & n &&
                    (t.R7$(9),
                    t.Y8G('disabled', c.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', c.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, C)),
                    t.R7$(14),
                    t.vxM(0 === (null == c.societyMemberships ? null : c.societyMemberships.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(c.societyMemberships && c.societyMemberships.length > 0 ? 32 : -1));
              },
              dependencies: [h.iI, h.Wk, E.YN, b.A, F.aY, M.C, d.U, m._1, m.b5, a.kP],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
    },
    2564: (R, f, o) => {
      o.d(f, { hA: () => p, kP: () => S }), o(1036);
      var u = o(4438);
      let p = (() => {
          class l {
            transform(m) {
              return m ? m.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (a) {
                return new (a || l)();
              };
            }
            static {
              this.ɵpipe = u.EJ8({ name: 'formatMediumDate', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })(),
        S = (() => {
          class l {
            transform(m) {
              return m ? m.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (a) {
                return new (a || l)();
              };
            }
            static {
              this.ɵpipe = u.EJ8({ name: 'formatMediumDatetime', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })();
    },
    5535: (R, f, o) => {
      o.d(f, { b5: () => S, _1: () => p, ay: () => m, qb: () => l });
      var t = o(4438),
        h = o(60),
        u = o(5383);
      let p = (() => {
          class a {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(s) {
              const { predicate: r, order: F } = this.sortState();
              this.sortChange.emit({ predicate: s, order: s !== r ? 'asc' : 'asc' === F ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (r) {
                return new (r || a)();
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
        S = (() => {
          class a {
            constructor() {
              (this.iconComponent = (0, t.sbv)(h.aY)),
                (this.sortIcon = u.OM7),
                (this.sortAscIcon = u.Dvs),
                (this.sortDescIcon = u.Ync),
                (this.sort = (0, t.WQX)(p, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let s = this.sortIcon;
                    const { predicate: r, order: F } = this.sort.sortState();
                    r === this.jhiSortBy && void 0 !== F && (s = 'asc' === F ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = s.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (r) {
                return new (r || a)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: a,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (r, F, d) {
                  1 & r && t.C6U(d, F.iconComponent, h.aY, 5), 2 & r && t.NyB();
                },
                hostBindings: function (r, F) {
                  1 & r &&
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
      const l = a => (0, t.vPA)(a, { equal: (E, s) => E.predicate === s.predicate && E.order === s.order });
      var b = o(1036);
      let m = (() => {
        class a {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: s, order: r }, F) {
            const d = 'desc' === r ? -1 : 1;
            return (j, v) => {
              if ('date' === s) {
                const g = (0, b.A)(j[s]),
                  C = (0, b.A)(v[s]),
                  k = g.isBefore(C) ? -1 : g.isAfter(C) ? 1 : 0;
                return 0 === k && F ? this.startSort(F)(j, v) : k * d;
              }
              const M = this.collator.compare(j[s], v[s]);
              return 0 === M && F ? this.startSort(F)(j, v) : M * d;
            };
          }
          parseSortParam(s) {
            if (s?.includes(',')) {
              const r = s.split(',');
              if (r[0]) return { predicate: r[0], order: r[1] };
            }
            return { predicate: s?.length ? s : void 0 };
          }
          buildSortParam({ predicate: s, order: r }, F) {
            const d = s && r ? [`${s},${r}`] : [];
            return F && s !== F && d.push(`${F},asc`), d;
          }
          static {
            this.ɵfac = function (r) {
              return new (r || a)();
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
