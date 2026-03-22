'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2734, 5535],
  {
    2734: (B, j, o) => {
      o.r(j), o.d(j, { SessionComponent: () => G });
      var t = o(4438),
        m = o(4937),
        p = o(4572),
        E = o(8141),
        k = o(5964),
        l = o(9149),
        v = o(9543),
        d = o(5535),
        a = o(2564),
        h = o(9417),
        i = o(6160),
        r = o(5738),
        c = o(60),
        u = o(651);
      function S(s, f) {
        if (1 & s) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const F = t.XpG();
              return t.Njj(F.confirmDelete(F.session.id));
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
              const F = t.XpG();
              return t.Njj(F.cancel());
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
        if (2 & s) {
          const n = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Session ', n.session.id, '?');
        }
      }
      let y = (() => {
        class s {
          constructor() {
            (this.sessionService = (0, t.WQX)(r.Q)), (this.activeModal = (0, t.WQX)(l.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.sessionService.delete(n).subscribe(() => {
              this.activeModal.close(i.zK);
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || s)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: s,
              selectors: [['ng-component']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                ['data-cy', 'sessionDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-session-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['id', 'jhi-confirm-delete-session', 'data-cy', 'entityConfirmDeleteButton', 'type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (e, F) {
                1 & e && t.DNE(0, S, 37, 1), 2 & e && t.vxM(F.session ? 0 : -1);
              },
              dependencies: [v.A, c.aY, u.U, h.YN, h.qT, h.cb, h.cV],
              encapsulation: 2,
            });
          }
        }
        return s;
      })();
      var C = o(8372);
      function b(s, f) {
        return this.trackId(f);
      }
      const D = () => ['/session/new'],
        g = s => ['/session', s, 'view'],
        T = () => ({ null: '', MOBILE: 'MOBILE', DESKTOP: 'DESKTOP', TABLET: 'TABLET', OTHER: 'OTHER' }),
        $ = s => ['/session', s, 'edit'],
        M = s => ['/page', s, 'view'],
        I = s => ['/team-pro-user', s, 'view'];
      function Y(s, f) {
        1 & s &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Sessions found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function P(s, f) {
        if (
          (1 & s &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 22),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & s)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, M, n.page.id)), t.R7$(), t.JRh(n.page.id);
        }
      }
      function A(s, f) {
        if (
          (1 & s &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 22),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & s)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, I, n.user.id)), t.R7$(), t.JRh(n.user.id);
        }
      }
      function L(s, f) {
        if (1 & s) {
          const n = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 21),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 22),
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
            t.nI1(15, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(16, '\n              '),
            t.j41(17, 'td'),
            t.EFF(18),
            t.k0s(),
            t.EFF(19, '\n              '),
            t.j41(20, 'td'),
            t.EFF(21),
            t.k0s(),
            t.EFF(22, '\n              '),
            t.j41(23, 'td'),
            t.EFF(24),
            t.k0s(),
            t.EFF(25, '\n              '),
            t.j41(26, 'td'),
            t.EFF(27, '\n                '),
            t.DNE(28, P, 7, 4),
            t.k0s(),
            t.EFF(29, '\n              '),
            t.j41(30, 'td'),
            t.EFF(31, '\n                '),
            t.DNE(32, A, 7, 4),
            t.k0s(),
            t.EFF(33, '\n              '),
            t.j41(34, 'td', 23),
            t.EFF(35, '\n                '),
            t.j41(36, 'div', 24),
            t.EFF(37, '\n                  '),
            t.j41(38, 'a', 25),
            t.EFF(39, '\n                    '),
            t.nrm(40, 'fa-icon', 26),
            t.EFF(41, '\n                    '),
            t.j41(42, 'span', 27),
            t.EFF(43, 'View'),
            t.k0s(),
            t.EFF(44, '\n                  '),
            t.k0s(),
            t.EFF(45, '\n\n                  '),
            t.j41(46, 'a', 28),
            t.EFF(47, '\n                    '),
            t.nrm(48, 'fa-icon', 29),
            t.EFF(49, '\n                    '),
            t.j41(50, 'span', 27),
            t.EFF(51, 'Edit'),
            t.k0s(),
            t.EFF(52, '\n                  '),
            t.k0s(),
            t.EFF(53, '\n\n                  '),
            t.j41(54, 'button', 30),
            t.bIt('click', function () {
              const F = t.eBV(n).$implicit,
                R = t.XpG(2);
              return t.Njj(R.delete(F));
            }),
            t.EFF(55, '\n                    '),
            t.nrm(56, 'fa-icon', 31),
            t.EFF(57, '\n                    '),
            t.j41(58, 'span', 27),
            t.EFF(59, 'Delete'),
            t.k0s(),
            t.EFF(60, '\n                  '),
            t.k0s(),
            t.EFF(61, '\n                '),
            t.k0s(),
            t.EFF(62, '\n              '),
            t.k0s(),
            t.EFF(63, '\n            '),
            t.k0s(),
            t.EFF(64, '\n          ');
        }
        if (2 & s) {
          let n;
          const e = f.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(15, g, e.id)),
            t.R7$(),
            t.JRh(e.id),
            t.R7$(4),
            t.JRh(t.bMT(11, 11, e.startTime)),
            t.R7$(4),
            t.JRh(t.bMT(15, 13, e.endTime)),
            t.R7$(4),
            t.JRh(e.browser),
            t.R7$(3),
            t.JRh(e.ipAddress),
            t.R7$(3),
            t.SpI('\n                ', t.lJ4(17, T)[null !== (n = e.deviceType) && void 0 !== n ? n : 'null'], '\n              '),
            t.R7$(4),
            t.vxM(e.page ? 28 : -1),
            t.R7$(4),
            t.vxM(e.user ? 32 : -1),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(18, g, e.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(20, $, e.id));
        }
      }
      function X(s, f) {
        if (1 & s) {
          const n = t.RV6();
          t.EFF(0, '\n    '),
            t.j41(1, 'div', 7),
            t.EFF(2, '\n      '),
            t.j41(3, 'table', 8),
            t.EFF(4, '\n        '),
            t.j41(5, 'thead'),
            t.EFF(6, '\n          '),
            t.j41(7, 'tr', 9),
            t.bIt('sortChange', function (F) {
              t.eBV(n);
              const R = t.XpG();
              return t.Njj(R.navigateToWithComponentValues(F));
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
            t.EFF(25, 'Start Time'),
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
            t.EFF(36, 'End Time'),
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
            t.EFF(47, 'Browser'),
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
            t.EFF(58, 'Ip Address'),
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
            t.EFF(69, 'Device Type'),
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
            t.EFF(80, 'Page'),
            t.k0s(),
            t.EFF(81, '\n                '),
            t.nrm(82, 'fa-icon', 12),
            t.EFF(83, '\n              '),
            t.k0s(),
            t.EFF(84, '\n            '),
            t.k0s(),
            t.EFF(85, '\n            '),
            t.j41(86, 'th', 19),
            t.EFF(87, '\n              '),
            t.j41(88, 'div', 11),
            t.EFF(89, '\n                '),
            t.j41(90, 'span'),
            t.EFF(91, 'User'),
            t.k0s(),
            t.EFF(92, '\n                '),
            t.nrm(93, 'fa-icon', 12),
            t.EFF(94, '\n              '),
            t.k0s(),
            t.EFF(95, '\n            '),
            t.k0s(),
            t.EFF(96, '\n            '),
            t.nrm(97, 'th', 20),
            t.EFF(98, '\n          '),
            t.k0s(),
            t.EFF(99, '\n        '),
            t.k0s(),
            t.EFF(100, '\n        '),
            t.j41(101, 'tbody'),
            t.EFF(102, '\n          '),
            t.Z7z(103, L, 65, 22, null, null, b, !0),
            t.k0s(),
            t.EFF(105, '\n      '),
            t.k0s(),
            t.EFF(106, '\n    '),
            t.k0s(),
            t.EFF(107, '\n  ');
        }
        if (2 & s) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(96), t.Dyx(n.sessions);
        }
      }
      let G = (() => {
        class s {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, d.qb)({})),
              (this.router = (0, t.WQX)(m.Ix)),
              (this.sessionService = (0, t.WQX)(r.Q)),
              (this.activatedRoute = (0, t.WQX)(m.nX)),
              (this.sortService = (0, t.WQX)(d.ay)),
              (this.modalService = (0, t.WQX)(l.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.sessionService.getSessionIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, p.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, E.M)(([n, e]) => this.fillComponentAttributeFromRoute(n, e)),
                (0, E.M)(() => {
                  (!this.sessions || 0 === this.sessions.length) && this.load();
                }),
              )
              .subscribe();
          }
          delete(n) {
            const e = this.modalService.open(y, { size: 'lg', backdrop: 'static' });
            (e.componentInstance.session = n),
              e.closed
                .pipe(
                  (0, k.p)(F => F === i.zK),
                  (0, E.M)(() => this.load()),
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
            this.sortState.set(this.sortService.parseSortParam(n.get(i.fv) ?? e[i.k7]));
          }
          onResponseSuccess(n) {
            const e = this.fillComponentAttributesFromResponseBody(n.body);
            this.sessions = this.refineData(e);
          }
          refineData(n) {
            const { predicate: e, order: F } = this.sortState();
            return e && F ? n.sort(this.sortService.startSort({ predicate: e, order: F })) : n;
          }
          fillComponentAttributesFromResponseBody(n) {
            return n ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const n = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.sessionService.query(n).pipe((0, E.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(n) {
            const e = { sort: this.sortService.buildSortParam(n) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: e });
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || s)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: s,
              selectors: [['jhi-session']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'SessionHeading'],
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
                  'create-session',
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
                ['scope', 'col', 'jhiSortBy', 'startTime'],
                ['scope', 'col', 'jhiSortBy', 'endTime'],
                ['scope', 'col', 'jhiSortBy', 'browser'],
                ['scope', 'col', 'jhiSortBy', 'ipAddress'],
                ['scope', 'col', 'jhiSortBy', 'deviceType'],
                ['scope', 'col', 'jhiSortBy', 'page.id'],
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
              template: function (e, F) {
                1 & e &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Sessions'),
                  t.k0s(),
                  t.EFF(6, '\n\n    '),
                  t.j41(7, 'div', 1),
                  t.EFF(8, '\n      '),
                  t.j41(9, 'button', 2),
                  t.bIt('click', function () {
                    return F.load();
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
                  t.EFF(22, 'Create a new Session'),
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
                  t.DNE(31, Y, 7, 0)(32, X, 108, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & e &&
                    (t.R7$(9),
                    t.Y8G('disabled', F.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', F.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, D)),
                    t.R7$(14),
                    t.vxM(0 === (null == F.sessions ? null : F.sessions.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(F.sessions && F.sessions.length > 0 ? 32 : -1));
              },
              dependencies: [m.iI, m.Wk, h.YN, v.A, c.aY, C.C, u.U, d._1, d.b5, a.kP],
              encapsulation: 2,
            });
          }
        }
        return s;
      })();
    },
    2564: (B, j, o) => {
      o.d(j, { hA: () => E, kP: () => k }), o(1036);
      var p = o(4438);
      let E = (() => {
          class l {
            transform(d) {
              return d ? d.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (a) {
                return new (a || l)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDate', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })(),
        k = (() => {
          class l {
            transform(d) {
              return d ? d.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (a) {
                return new (a || l)();
              };
            }
            static {
              this.ɵpipe = p.EJ8({ name: 'formatMediumDatetime', type: l, pure: !0, standalone: !0 });
            }
          }
          return l;
        })();
    },
    5535: (B, j, o) => {
      o.d(j, { b5: () => k, _1: () => E, ay: () => d, qb: () => l });
      var t = o(4438),
        m = o(60),
        p = o(5383);
      let E = (() => {
          class a {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(i) {
              const { predicate: r, order: c } = this.sortState();
              this.sortChange.emit({ predicate: i, order: i !== r ? 'asc' : 'asc' === c ? 'desc' : 'asc' });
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
        k = (() => {
          class a {
            constructor() {
              (this.iconComponent = (0, t.sbv)(m.aY)),
                (this.sortIcon = p.OM7),
                (this.sortAscIcon = p.Dvs),
                (this.sortDescIcon = p.Ync),
                (this.sort = (0, t.WQX)(E, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let i = this.sortIcon;
                    const { predicate: r, order: c } = this.sort.sortState();
                    r === this.jhiSortBy && void 0 !== c && (i = 'asc' === c ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = i.iconName),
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
                contentQueries: function (r, c, u) {
                  1 & r && t.C6U(u, c.iconComponent, m.aY, 5), 2 & r && t.NyB();
                },
                hostBindings: function (r, c) {
                  1 & r &&
                    t.bIt('click', function () {
                      return c.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return a;
        })();
      const l = a => (0, t.vPA)(a, { equal: (h, i) => h.predicate === i.predicate && h.order === i.order });
      var v = o(1036);
      let d = (() => {
        class a {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: i, order: r }, c) {
            const u = 'desc' === r ? -1 : 1;
            return (S, y) => {
              if ('date' === i) {
                const b = (0, v.A)(S[i]),
                  D = (0, v.A)(y[i]),
                  g = b.isBefore(D) ? -1 : b.isAfter(D) ? 1 : 0;
                return 0 === g && c ? this.startSort(c)(S, y) : g * u;
              }
              const C = this.collator.compare(S[i], y[i]);
              return 0 === C && c ? this.startSort(c)(S, y) : C * u;
            };
          }
          parseSortParam(i) {
            if (i?.includes(',')) {
              const r = i.split(',');
              if (r[0]) return { predicate: r[0], order: r[1] };
            }
            return { predicate: i?.length ? i : void 0 };
          }
          buildSortParam({ predicate: i, order: r }, c) {
            const u = i && r ? [`${i},${r}`] : [];
            return c && i !== c && u.push(`${c},asc`), u;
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
