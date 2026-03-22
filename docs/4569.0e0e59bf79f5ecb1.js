'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [4569, 5535],
  {
    4569: (U, v, i) => {
      i.r(v), i.d(v, { TeamProUserComponent: () => X });
      var t = i(4438),
        p = i(4937),
        h = i(4572),
        u = i(8141),
        C = i(5964),
        d = i(9149),
        k = i(9543),
        l = i(5535),
        F = i(2564),
        j = i(9417),
        s = i(6160),
        a = i(3403),
        c = i(1346),
        m = i(60),
        f = i(651);
      function y(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(n);
              const r = t.XpG();
              return t.Njj(r.confirmDelete(r.teamProUser.id));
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
          t.R7$(14), t.SpI('Are you sure you want to delete Team Pro User ', n.teamProUser.id, '?');
        }
      }
      let S = (() => {
        class o {
          constructor() {
            (this.teamProUserService = (0, t.WQX)(c.r)), (this.activeModal = (0, t.WQX)(d.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(n) {
            this.teamProUserService.delete(n).subscribe(() => {
              this.activeModal.close(s.zK);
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
                ['data-cy', 'teamProUserDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-teamProUser-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['id', 'jhi-confirm-delete-teamProUser', 'data-cy', 'entityConfirmDeleteButton', 'type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (e, r) {
                1 & e && t.DNE(0, y, 37, 1), 2 & e && t.vxM(r.teamProUser ? 0 : -1);
              },
              dependencies: [k.A, m.aY, f.U, j.YN, j.qT, j.cb, j.cV],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
      var b = i(8372);
      function g(o, E) {
        return this.trackId(E);
      }
      const R = () => ['/team-pro-user/new'],
        D = o => ['/team-pro-user', o, 'view'],
        T = () => ({ null: '', NORMAL: 'NORMAL', ADMIN: 'ADMIN', DEVELOPER: 'DEVELOPER' }),
        B = o => ['/team-pro-user', o, 'edit'],
        $ = o => ['/accessibility', o, 'view'],
        _ = o => ['/user-preferences', o, 'view'],
        I = o => ['/society', o, 'view'];
      function M(o, E) {
        1 & o &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 6),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Team Pro Users found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function Y(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n                  '),
            t.j41(1, 'a', 37),
            t.bIt('click', function () {
              t.eBV(n);
              const r = t.XpG().$implicit,
                P = t.XpG(2);
              return t.Njj(P.openFile(r.avatar, r.avatarContentType));
            }),
            t.EFF(2, '\n                    '),
            t.nrm(3, 'img', 38),
            t.EFF(4, '\n                  '),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.j41(6, 'span'),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n                ');
        }
        if (2 & o) {
          const n = t.XpG().$implicit,
            e = t.XpG(2);
          t.R7$(3),
            t.Y8G('src', 'data:' + n.avatarContentType + ';base64,' + n.avatar, t.B4B),
            t.R7$(4),
            t.Lme('', n.avatarContentType, ', ', e.byteSize(n.avatar), '');
        }
      }
      function A(o, E) {
        if (
          (1 & o &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 27),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & o)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, $, n.accessibility.id)), t.R7$(), t.JRh(n.accessibility.id);
        }
      }
      function G(o, E) {
        if (
          (1 & o &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 27),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                  '),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & o)
        ) {
          const n = t.XpG().$implicit;
          t.R7$(3), t.Y8G('routerLink', t.eq3(2, _, n.preferences.id)), t.R7$(), t.JRh(n.preferences.id);
        }
      }
      function L(o, E) {
        if (
          (1 & o &&
            (t.EFF(0, '\n                  '),
            t.j41(1, 'span'),
            t.EFF(2, '\n                    '),
            t.j41(3, 'a', 39),
            t.EFF(4),
            t.k0s(),
            t.EFF(5),
            t.k0s(),
            t.EFF(6, '\n                ')),
          2 & o)
        ) {
          const n = E.$implicit,
            e = E.$index,
            r = E.$count;
          t.R7$(3),
            t.Y8G('routerLink', t.eq3(3, I, n.id)),
            t.R7$(),
            t.JRh(n.id),
            t.R7$(),
            t.SpI('', e === r - 1 ? '' : ', ', '\n                  ');
        }
      }
      function x(o, E) {
        if (1 & o) {
          const n = t.RV6();
          t.EFF(0, '\n            '),
            t.j41(1, 'tr', 26),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 27),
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
            t.EFF(22, '\n                '),
            t.DNE(23, Y, 9, 3),
            t.k0s(),
            t.EFF(24, '\n              '),
            t.j41(25, 'td'),
            t.EFF(26),
            t.nI1(27, 'formatMediumDatetime'),
            t.k0s(),
            t.EFF(28, '\n              '),
            t.j41(29, 'td'),
            t.EFF(30),
            t.k0s(),
            t.EFF(31, '\n              '),
            t.j41(32, 'td'),
            t.EFF(33),
            t.k0s(),
            t.EFF(34, '\n              '),
            t.j41(35, 'td'),
            t.EFF(36, '\n                '),
            t.DNE(37, A, 7, 4),
            t.k0s(),
            t.EFF(38, '\n              '),
            t.j41(39, 'td'),
            t.EFF(40, '\n                '),
            t.DNE(41, G, 7, 4),
            t.k0s(),
            t.EFF(42, '\n              '),
            t.j41(43, 'td'),
            t.EFF(44),
            t.k0s(),
            t.EFF(45, '\n              '),
            t.j41(46, 'td'),
            t.EFF(47, '\n                '),
            t.Z7z(48, L, 7, 5, null, null, t.Vm6),
            t.k0s(),
            t.EFF(50, '\n              '),
            t.j41(51, 'td', 28),
            t.EFF(52, '\n                '),
            t.j41(53, 'div', 29),
            t.EFF(54, '\n                  '),
            t.j41(55, 'a', 30),
            t.EFF(56, '\n                    '),
            t.nrm(57, 'fa-icon', 31),
            t.EFF(58, '\n                    '),
            t.j41(59, 'span', 32),
            t.EFF(60, 'View'),
            t.k0s(),
            t.EFF(61, '\n                  '),
            t.k0s(),
            t.EFF(62, '\n\n                  '),
            t.j41(63, 'a', 33),
            t.EFF(64, '\n                    '),
            t.nrm(65, 'fa-icon', 34),
            t.EFF(66, '\n                    '),
            t.j41(67, 'span', 32),
            t.EFF(68, 'Edit'),
            t.k0s(),
            t.EFF(69, '\n                  '),
            t.k0s(),
            t.EFF(70, '\n\n                  '),
            t.j41(71, 'button', 35),
            t.bIt('click', function () {
              const r = t.eBV(n).$implicit,
                P = t.XpG(2);
              return t.Njj(P.delete(r));
            }),
            t.EFF(72, '\n                    '),
            t.nrm(73, 'fa-icon', 36),
            t.EFF(74, '\n                    '),
            t.j41(75, 'span', 32),
            t.EFF(76, 'Delete'),
            t.k0s(),
            t.EFF(77, '\n                  '),
            t.k0s(),
            t.EFF(78, '\n                '),
            t.k0s(),
            t.EFF(79, '\n              '),
            t.k0s(),
            t.EFF(80, '\n            '),
            t.k0s(),
            t.EFF(81, '\n          ');
        }
        if (2 & o) {
          let n;
          const e = E.$implicit;
          t.R7$(5),
            t.Y8G('routerLink', t.eq3(17, D, e.id)),
            t.R7$(),
            t.JRh(e.id),
            t.R7$(4),
            t.JRh(e.userID),
            t.R7$(3),
            t.JRh(e.username),
            t.R7$(3),
            t.JRh(e.email),
            t.R7$(3),
            t.JRh(e.password),
            t.R7$(4),
            t.vxM(e.avatar ? 23 : -1),
            t.R7$(3),
            t.JRh(t.bMT(27, 15, e.creationtime)),
            t.R7$(4),
            t.JRh(e.activated),
            t.R7$(3),
            t.JRh(t.lJ4(19, T)[null !== (n = e.authority) && void 0 !== n ? n : 'null']),
            t.R7$(4),
            t.vxM(e.accessibility ? 37 : -1),
            t.R7$(4),
            t.vxM(e.preferences ? 41 : -1),
            t.R7$(3),
            t.SpI('\n                ', null == e.sysuser ? null : e.sysuser.id, '\n              '),
            t.R7$(4),
            t.Dyx(e.favoriteds),
            t.R7$(7),
            t.Y8G('routerLink', t.eq3(20, D, e.id)),
            t.R7$(8),
            t.Y8G('routerLink', t.eq3(22, B, e.id));
        }
      }
      function N(o, E) {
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
              const P = t.XpG();
              return t.Njj(P.navigateToWithComponentValues(r));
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
            t.EFF(25, 'User ID'),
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
            t.EFF(36, 'Username'),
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
            t.EFF(47, 'Email'),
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
            t.EFF(58, 'Password'),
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
            t.EFF(69, 'Avatar'),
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
            t.EFF(80, 'Creationtime'),
            t.k0s(),
            t.EFF(81, '\n\n                '),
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
            t.EFF(91, 'Activated'),
            t.k0s(),
            t.EFF(92, '\n\n                '),
            t.nrm(93, 'fa-icon', 12),
            t.EFF(94, '\n              '),
            t.k0s(),
            t.EFF(95, '\n            '),
            t.k0s(),
            t.EFF(96, '\n            '),
            t.j41(97, 'th', 20),
            t.EFF(98, '\n              '),
            t.j41(99, 'div', 11),
            t.EFF(100, '\n                '),
            t.j41(101, 'span'),
            t.EFF(102, 'Authority'),
            t.k0s(),
            t.EFF(103, '\n\n                '),
            t.nrm(104, 'fa-icon', 12),
            t.EFF(105, '\n              '),
            t.k0s(),
            t.EFF(106, '\n            '),
            t.k0s(),
            t.EFF(107, '\n            '),
            t.j41(108, 'th', 21),
            t.EFF(109, '\n              '),
            t.j41(110, 'div', 11),
            t.EFF(111, '\n                '),
            t.j41(112, 'span'),
            t.EFF(113, 'Accessibility'),
            t.k0s(),
            t.EFF(114, '\n                '),
            t.nrm(115, 'fa-icon', 12),
            t.EFF(116, '\n              '),
            t.k0s(),
            t.EFF(117, '\n            '),
            t.k0s(),
            t.EFF(118, '\n            '),
            t.j41(119, 'th', 22),
            t.EFF(120, '\n              '),
            t.j41(121, 'div', 11),
            t.EFF(122, '\n                '),
            t.j41(123, 'span'),
            t.EFF(124, 'Preferences'),
            t.k0s(),
            t.EFF(125, '\n                '),
            t.nrm(126, 'fa-icon', 12),
            t.EFF(127, '\n              '),
            t.k0s(),
            t.EFF(128, '\n            '),
            t.k0s(),
            t.EFF(129, '\n            '),
            t.j41(130, 'th', 23),
            t.EFF(131, '\n              '),
            t.j41(132, 'div', 11),
            t.EFF(133, '\n                '),
            t.j41(134, 'span'),
            t.EFF(135, 'Sysuser'),
            t.k0s(),
            t.EFF(136, '\n                '),
            t.nrm(137, 'fa-icon', 12),
            t.EFF(138, '\n              '),
            t.k0s(),
            t.EFF(139, '\n            '),
            t.k0s(),
            t.EFF(140, '\n            '),
            t.j41(141, 'th', 24),
            t.EFF(142, '\n              '),
            t.j41(143, 'div', 11),
            t.EFF(144, '\n                '),
            t.j41(145, 'span'),
            t.EFF(146, 'Favorited'),
            t.k0s(),
            t.EFF(147, '\n                '),
            t.nrm(148, 'fa-icon', 12),
            t.EFF(149, '\n              '),
            t.k0s(),
            t.EFF(150, '\n            '),
            t.k0s(),
            t.EFF(151, '\n            '),
            t.nrm(152, 'th', 25),
            t.EFF(153, '\n          '),
            t.k0s(),
            t.EFF(154, '\n        '),
            t.k0s(),
            t.EFF(155, '\n        '),
            t.j41(156, 'tbody'),
            t.EFF(157, '\n          '),
            t.Z7z(158, x, 82, 24, null, null, g, !0),
            t.k0s(),
            t.EFF(160, '\n      '),
            t.k0s(),
            t.EFF(161, '\n    '),
            t.k0s(),
            t.EFF(162, '\n  ');
        }
        if (2 & o) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(151), t.Dyx(n.teamProUsers);
        }
      }
      let X = (() => {
        class o {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, l.qb)({})),
              (this.router = (0, t.WQX)(p.Ix)),
              (this.teamProUserService = (0, t.WQX)(c.r)),
              (this.activatedRoute = (0, t.WQX)(p.nX)),
              (this.sortService = (0, t.WQX)(l.ay)),
              (this.dataUtils = (0, t.WQX)(a.G)),
              (this.modalService = (0, t.WQX)(d.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.teamProUserService.getTeamProUserIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, h.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, u.M)(([n, e]) => this.fillComponentAttributeFromRoute(n, e)),
                (0, u.M)(() => {
                  (!this.teamProUsers || 0 === this.teamProUsers.length) && this.load();
                }),
              )
              .subscribe();
          }
          byteSize(n) {
            return this.dataUtils.byteSize(n);
          }
          openFile(n, e) {
            return this.dataUtils.openFile(n, e);
          }
          delete(n) {
            const e = this.modalService.open(S, { size: 'lg', backdrop: 'static' });
            (e.componentInstance.teamProUser = n),
              e.closed
                .pipe(
                  (0, C.p)(r => r === s.zK),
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
            this.sortState.set(this.sortService.parseSortParam(n.get(s.fv) ?? e[s.k7]));
          }
          onResponseSuccess(n) {
            const e = this.fillComponentAttributesFromResponseBody(n.body);
            this.teamProUsers = this.refineData(e);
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
            const n = { eagerload: !0, sort: this.sortService.buildSortParam(this.sortState()) };
            return this.teamProUserService.query(n).pipe((0, u.M)(() => (this.isLoading = !1)));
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
              selectors: [['jhi-team-pro-user']],
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 6,
              consts: [
                ['id', 'page-heading', 'data-cy', 'TeamProUserHeading'],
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
                  'create-team-pro-user',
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
                ['scope', 'col', 'jhiSortBy', 'userID'],
                ['scope', 'col', 'jhiSortBy', 'username'],
                ['scope', 'col', 'jhiSortBy', 'email'],
                ['scope', 'col', 'jhiSortBy', 'password'],
                ['scope', 'col', 'jhiSortBy', 'avatar'],
                ['scope', 'col', 'jhiSortBy', 'creationtime'],
                ['scope', 'col', 'jhiSortBy', 'activated'],
                ['scope', 'col', 'jhiSortBy', 'authority'],
                ['scope', 'col', 'jhiSortBy', 'accessibility.id'],
                ['scope', 'col', 'jhiSortBy', 'preferences.id'],
                ['scope', 'col', 'jhiSortBy', 'sysuser.id'],
                ['scope', 'col', 'jhiSortBy', 'favorited.id'],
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
                [3, 'click'],
                ['alt', 'teamProUser', 2, 'max-height', '30px', 3, 'src'],
                [1, 'form-control-static', 3, 'routerLink'],
              ],
              template: function (e, r) {
                1 & e &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Team Pro Users'),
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
                  t.EFF(22, 'Create a new Team Pro User'),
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
                  t.DNE(31, M, 7, 0)(32, N, 163, 1),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & e &&
                    (t.R7$(9),
                    t.Y8G('disabled', r.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', r.isLoading ? 'spin' : void 0),
                    t.R7$(6),
                    t.Y8G('routerLink', t.lJ4(5, R)),
                    t.R7$(14),
                    t.vxM(0 === (null == r.teamProUsers ? null : r.teamProUsers.length) ? 31 : -1),
                    t.R7$(),
                    t.vxM(r.teamProUsers && r.teamProUsers.length > 0 ? 32 : -1));
              },
              dependencies: [p.iI, p.Wk, j.YN, k.A, m.aY, b.C, f.U, l._1, l.b5, F.kP],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
    },
    2564: (U, v, i) => {
      i.d(v, { hA: () => u, kP: () => C }), i(1036);
      var h = i(4438);
      let u = (() => {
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
              this.ɵpipe = h.EJ8({ name: 'formatMediumDate', type: d, pure: !0, standalone: !0 });
            }
          }
          return d;
        })(),
        C = (() => {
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
              this.ɵpipe = h.EJ8({ name: 'formatMediumDatetime', type: d, pure: !0, standalone: !0 });
            }
          }
          return d;
        })();
    },
    5535: (U, v, i) => {
      i.d(v, { b5: () => C, _1: () => u, ay: () => l, qb: () => d });
      var t = i(4438),
        p = i(60),
        h = i(5383);
      let u = (() => {
          class F {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(s) {
              const { predicate: a, order: c } = this.sortState();
              this.sortChange.emit({ predicate: s, order: s !== a ? 'asc' : 'asc' === c ? 'desc' : 'asc' });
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
        C = (() => {
          class F {
            constructor() {
              (this.iconComponent = (0, t.sbv)(p.aY)),
                (this.sortIcon = h.OM7),
                (this.sortAscIcon = h.Dvs),
                (this.sortDescIcon = h.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let s = this.sortIcon;
                    const { predicate: a, order: c } = this.sort.sortState();
                    a === this.jhiSortBy && void 0 !== c && (s = 'asc' === c ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = s.iconName),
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
                contentQueries: function (a, c, m) {
                  1 & a && t.C6U(m, c.iconComponent, p.aY, 5), 2 & a && t.NyB();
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
      const d = F => (0, t.vPA)(F, { equal: (j, s) => j.predicate === s.predicate && j.order === s.order });
      var k = i(1036);
      let l = (() => {
        class F {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: s, order: a }, c) {
            const m = 'desc' === a ? -1 : 1;
            return (f, y) => {
              if ('date' === s) {
                const b = (0, k.A)(f[s]),
                  g = (0, k.A)(y[s]),
                  R = b.isBefore(g) ? -1 : b.isAfter(g) ? 1 : 0;
                return 0 === R && c ? this.startSort(c)(f, y) : R * m;
              }
              const S = this.collator.compare(f[s], y[s]);
              return 0 === S && c ? this.startSort(c)(f, y) : S * m;
            };
          }
          parseSortParam(s) {
            if (s?.includes(',')) {
              const a = s.split(',');
              if (a[0]) return { predicate: a[0], order: a[1] };
            }
            return { predicate: s?.length ? s : void 0 };
          }
          buildSortParam({ predicate: s, order: a }, c) {
            const m = s && a ? [`${s},${a}`] : [];
            return c && s !== c && m.push(`${c},asc`), m;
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
