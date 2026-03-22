'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5408],
  {
    5408: (y, m, l) => {
      l.r(m), l.d(m, { TeamProUserDetailComponent: () => O });
      var e = l(4438),
        p = l(4937),
        d = l(9543),
        E = l(2564),
        g = l(3403),
        c = l(1626),
        v = l(5100),
        F = l(177),
        _ = l(8372),
        k = l(651);
      const h = () => ['/search-engine'],
        f = () => ({ filterType: 'societies' });
      function j(n, o) {
        if ((1 & n && e.nrm(0, 'img', 26), 2 & n)) {
          const t = e.XpG().$implicit;
          e.Y8G('src', 'data:' + t.logoContentType + ';base64,' + t.logo, e.B4B);
        }
      }
      function T(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.j41(0, 'div', 23),
            e.bIt('click', function () {
              const s = e.eBV(t).$implicit,
                r = e.XpG(4);
              return e.Njj(r.goToSociety(s.id));
            }),
            e.EFF(1, '\n                '),
            e.DNE(2, j, 1, 1, 'img', 24),
            e.EFF(3, '\n                '),
            e.j41(4, 'div', 25),
            e.EFF(5, '\n                  '),
            e.j41(6, 'h4'),
            e.EFF(7),
            e.k0s(),
            e.EFF(8, '\n                  '),
            e.j41(9, 'p'),
            e.EFF(10),
            e.k0s(),
            e.EFF(11, '\n                '),
            e.k0s(),
            e.EFF(12, '\n              '),
            e.k0s();
        }
        if (2 & n) {
          const t = o.$implicit;
          e.R7$(2), e.Y8G('ngIf', t.logo && t.logoContentType), e.R7$(5), e.JRh(t.title), e.R7$(3), e.JRh(t.tagline);
        }
      }
      function D(n, o) {
        if (
          (1 & n && (e.j41(0, 'div', 21), e.EFF(1, '\n              '), e.DNE(2, T, 13, 3, 'div', 22), e.EFF(3, '\n            '), e.k0s()),
          2 & n)
        ) {
          const t = e.XpG(3);
          e.R7$(2), e.Y8G('ngForOf', t.favoriteSocieties);
        }
      }
      function P(n, o) {
        1 & n &&
          (e.j41(0, 'div'),
          e.EFF(1, '\n              '),
          e.j41(2, 'a', 27),
          e.EFF(3, '\n                Try to find an interesting Society\n              '),
          e.k0s(),
          e.EFF(4, '\n            '),
          e.k0s()),
          2 & n && (e.R7$(2), e.Y8G('routerLink', e.lJ4(2, h))('queryParams', e.lJ4(3, f)));
      }
      function b(n, o) {
        if ((1 & n && e.nrm(0, 'img', 26), 2 & n)) {
          const t = e.XpG().$implicit;
          e.Y8G(
            'src',
            'data:' + (null == t.society ? null : t.society.logoContentType) + ';base64,' + (null == t.society ? null : t.society.logo),
            e.B4B,
          );
        }
      }
      function C(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.j41(0, 'div', 29),
            e.bIt('click', function () {
              const s = e.eBV(t).$implicit,
                r = e.XpG(4);
              return e.Njj(r.goToMembership(s.id));
            }),
            e.EFF(1, '\n                '),
            e.DNE(2, b, 1, 1, 'img', 24),
            e.EFF(3, '\n                '),
            e.j41(4, 'div', 25),
            e.EFF(5, '\n                  '),
            e.j41(6, 'h4'),
            e.EFF(7),
            e.k0s(),
            e.EFF(8, '\n                  '),
            e.j41(9, 'p'),
            e.EFF(10),
            e.k0s(),
            e.EFF(11, '\n                '),
            e.k0s(),
            e.EFF(12, '\n              '),
            e.k0s();
        }
        if (2 & n) {
          const t = o.$implicit;
          e.R7$(2),
            e.Y8G('ngIf', (null == t.society ? null : t.society.logo) && (null == t.society ? null : t.society.logoContentType)),
            e.R7$(5),
            e.JRh(null == t.society ? null : t.society.title),
            e.R7$(3),
            e.JRh(null == t.society ? null : t.society.tagline);
        }
      }
      function R(n, o) {
        if (
          (1 & n && (e.j41(0, 'div', 21), e.EFF(1, '\n              '), e.DNE(2, C, 13, 3, 'div', 28), e.EFF(3, '\n            '), e.k0s()),
          2 & n)
        ) {
          const t = e.XpG(3);
          e.R7$(2), e.Y8G('ngForOf', t.membershipList);
        }
      }
      function U(n, o) {
        1 & n &&
          (e.j41(0, 'div'),
          e.EFF(1, '\n              '),
          e.j41(2, 'p'),
          e.EFF(3, 'You are not a member of any societies yet.'),
          e.k0s(),
          e.EFF(4, '\n            '),
          e.k0s());
      }
      function x(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n        '),
            e.j41(1, 'div', 4),
            e.EFF(2, '\n          '),
            e.j41(3, 'div', 5),
            e.EFF(4, '\n            '),
            e.j41(5, 'h1', 6),
            e.EFF(6, 'Personal Profile'),
            e.k0s(),
            e.EFF(7, '\n\n            '),
            e.nrm(8, 'jhi-alert-error'),
            e.EFF(9, '\n            '),
            e.nrm(10, 'jhi-alert'),
            e.EFF(11, '\n\n            '),
            e.j41(12, 'div', 7),
            e.EFF(13, '\n              '),
            e.EFF(14, '\n              '),
            e.j41(15, 'div', 8),
            e.EFF(16, '\n                '),
            e.j41(17, 'div', 9),
            e.EFF(18, '\n                  '),
            e.nrm(19, 'img', 10),
            e.EFF(20, '\n                  '),
            e.EFF(21, '\n                  '),
            e.j41(22, 'div', 11),
            e.EFF(23, '\n                    '),
            e.j41(24, 'label', 12),
            e.EFF(25, '\n                      Upload Avatar\n                      '),
            e.j41(26, 'input', 13),
            e.bIt('change', function (s) {
              e.eBV(t);
              const r = e.XpG(2);
              return e.Njj(r.onAvatarSelected(s));
            }),
            e.k0s(),
            e.EFF(27, '\n                    '),
            e.k0s(),
            e.EFF(28, '\n                  '),
            e.k0s(),
            e.EFF(29, '\n                '),
            e.k0s(),
            e.EFF(30, '\n              '),
            e.k0s(),
            e.EFF(31, '\n\n              '),
            e.EFF(32, '\n              '),
            e.j41(33, 'div', 14),
            e.EFF(34, '\n                '),
            e.j41(35, 'dl', 15),
            e.EFF(36, '\n                  '),
            e.j41(37, 'dt', 16),
            e.EFF(38, 'Username'),
            e.k0s(),
            e.EFF(39, '\n                  '),
            e.j41(40, 'dd', 17),
            e.EFF(41),
            e.k0s(),
            e.EFF(42, '\n\n                  '),
            e.j41(43, 'dt', 16),
            e.EFF(44, 'Email'),
            e.k0s(),
            e.EFF(45, '\n                  '),
            e.j41(46, 'dd', 17),
            e.EFF(47),
            e.k0s(),
            e.EFF(48, '\n\n                  '),
            e.j41(49, 'dt', 16),
            e.EFF(50, 'Joining Time'),
            e.k0s(),
            e.EFF(51, '\n                  '),
            e.j41(52, 'dd', 17),
            e.EFF(53),
            e.nI1(54, 'formatMediumDatetime'),
            e.k0s(),
            e.EFF(55, '\n\n                  '),
            e.j41(56, 'dd', 16),
            e.EFF(57),
            e.k0s(),
            e.EFF(58, '\n                '),
            e.k0s(),
            e.EFF(59, '\n              '),
            e.k0s(),
            e.EFF(60, '\n            '),
            e.k0s(),
            e.EFF(61, '\n\n            '),
            e.j41(62, 'h2', 18),
            e.EFF(63, 'Favorite Societies'),
            e.k0s(),
            e.EFF(64, '\n\n            '),
            e.DNE(65, D, 4, 1, 'div', 19),
            e.EFF(66, '\n\n            '),
            e.DNE(67, P, 5, 4, 'div', 20),
            e.EFF(68, '\n\n            '),
            e.j41(69, 'h2', 18),
            e.EFF(70, 'Your Memberships'),
            e.k0s(),
            e.EFF(71, '\n\n            '),
            e.DNE(72, R, 4, 1, 'div', 19),
            e.EFF(73, '\n\n            '),
            e.DNE(74, U, 5, 0, 'div', 20),
            e.EFF(75, '\n          '),
            e.k0s(),
            e.EFF(76, '\n        '),
            e.k0s(),
            e.EFF(77, '\n      ');
        }
        if (2 & n) {
          const t = o,
            i = e.XpG(2);
          e.R7$(19),
            e.Y8G('src', t.avatar ? 'data:' + t.avatarContentType + ';base64,' + t.avatar : 'content/images/default_avatar.png', e.B4B),
            e.R7$(22),
            e.JRh(t.username),
            e.R7$(6),
            e.JRh(t.email),
            e.R7$(6),
            e.JRh(e.bMT(54, 9, t.creationtime)),
            e.R7$(4),
            e.SpI('You are the ', t.userID, 'th user!'),
            e.R7$(8),
            e.Y8G('ngIf', i.favoriteSocieties && i.favoriteSocieties.length > 0),
            e.R7$(2),
            e.Y8G('ngIf', !i.favoriteSocieties || 0 === i.favoriteSocieties.length),
            e.R7$(5),
            e.Y8G('ngIf', i.membershipList && i.membershipList.length > 0),
            e.R7$(2),
            e.Y8G('ngIf', !i.membershipList || 0 === i.membershipList.length);
        }
      }
      function $(n, o) {
        if (
          (1 & n &&
            (e.qex(0),
            e.EFF(1, '\n  '),
            e.j41(2, 'div', 2),
            e.EFF(3, '\n    '),
            e.j41(4, 'div', 3),
            e.EFF(5, '\n      '),
            e.DNE(6, x, 78, 11),
            e.k0s(),
            e.EFF(7, '\n  '),
            e.k0s(),
            e.EFF(8, '\n'),
            e.bVm()),
          2 & n)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(6), e.vxM((t = i.teamProUser()) ? 6 : -1, t);
        }
      }
      function I(n, o) {
        if ((1 & n && e.nrm(0, 'img', 46), 2 & n)) {
          const t = e.XpG().$implicit;
          e.Y8G('src', 'data:' + t.logoContentType + ';base64,' + t.logo, e.B4B);
        }
      }
      function M(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.j41(0, 'div', 43),
            e.bIt('click', function () {
              const s = e.eBV(t).$implicit,
                r = e.XpG(2);
              return e.Njj(r.goToSociety(s.id));
            }),
            e.EFF(1, '\n        '),
            e.j41(2, 'div', 44),
            e.EFF(3, '\n          '),
            e.DNE(4, I, 1, 1, 'img', 45),
            e.EFF(5, '\n          '),
            e.j41(6, 'div'),
            e.EFF(7, '\n            '),
            e.j41(8, 'strong'),
            e.EFF(9),
            e.k0s(),
            e.EFF(10, '\n            '),
            e.j41(11, 'div', 35),
            e.EFF(12),
            e.k0s(),
            e.EFF(13, '\n          '),
            e.k0s(),
            e.EFF(14, '\n        '),
            e.k0s(),
            e.EFF(15, '\n      '),
            e.k0s();
        }
        if (2 & n) {
          const t = o.$implicit;
          e.R7$(4), e.Y8G('ngIf', t.logo && t.logoContentType), e.R7$(5), e.JRh(t.title), e.R7$(3), e.JRh(t.tagline);
        }
      }
      function G(n, o) {
        1 & n &&
          (e.j41(0, 'div', 47),
          e.EFF(1, '\n      '),
          e.j41(2, 'a', 48),
          e.EFF(3, '\n        Find Societies\n      '),
          e.k0s(),
          e.EFF(4, '\n    '),
          e.k0s()),
          2 & n && (e.R7$(2), e.Y8G('routerLink', e.lJ4(2, h))('queryParams', e.lJ4(3, f)));
      }
      function Y(n, o) {
        if ((1 & n && e.nrm(0, 'img', 46), 2 & n)) {
          const t = e.XpG().$implicit;
          e.Y8G(
            'src',
            'data:' + (null == t.society ? null : t.society.logoContentType) + ';base64,' + (null == t.society ? null : t.society.logo),
            e.B4B,
          );
        }
      }
      function S(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.j41(0, 'div', 49),
            e.bIt('click', function () {
              const s = e.eBV(t).$implicit,
                r = e.XpG(2);
              return e.Njj(r.goToMembership(s.id));
            }),
            e.EFF(1, '\n        '),
            e.j41(2, 'div', 44),
            e.EFF(3, '\n          '),
            e.DNE(4, Y, 1, 1, 'img', 45),
            e.EFF(5, '\n          '),
            e.j41(6, 'div'),
            e.EFF(7, '\n            '),
            e.j41(8, 'strong'),
            e.EFF(9),
            e.k0s(),
            e.EFF(10, '\n            '),
            e.j41(11, 'div', 35),
            e.EFF(12),
            e.k0s(),
            e.EFF(13, '\n          '),
            e.k0s(),
            e.EFF(14, '\n        '),
            e.k0s(),
            e.EFF(15, '\n      '),
            e.k0s();
        }
        if (2 & n) {
          const t = o.$implicit;
          e.R7$(4),
            e.Y8G('ngIf', (null == t.society ? null : t.society.logo) && (null == t.society ? null : t.society.logoContentType)),
            e.R7$(5),
            e.JRh(null == t.society ? null : t.society.title),
            e.R7$(3),
            e.JRh(null == t.society ? null : t.society.tagline);
        }
      }
      function L(n, o) {
        1 & n &&
          (e.j41(0, 'div', 47),
          e.EFF(1, '\n      '),
          e.j41(2, 'p', 34),
          e.EFF(3, 'You are not a member of any societies yet.'),
          e.k0s(),
          e.EFF(4, '\n    '),
          e.k0s());
      }
      function B(n, o) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n  '),
            e.EFF(1, '\n  '),
            e.j41(2, 'div', 30),
            e.EFF(3, '\n    '),
            e.EFF(4, '\n    '),
            e.j41(5, 'div', 31),
            e.EFF(6, '\n      '),
            e.nrm(7, 'img', 32),
            e.EFF(8, '\n      '),
            e.j41(9, 'div', 11),
            e.EFF(10, '\n        '),
            e.j41(11, 'label', 12),
            e.EFF(12, '\n          Upload Avatar\n          '),
            e.j41(13, 'input', 13),
            e.bIt('change', function (s) {
              e.eBV(t);
              const r = e.XpG();
              return e.Njj(r.onAvatarSelected(s));
            }),
            e.k0s(),
            e.EFF(14, '\n        '),
            e.k0s(),
            e.EFF(15, '\n      '),
            e.k0s(),
            e.EFF(16, '\n    '),
            e.k0s(),
            e.EFF(17, '\n\n    '),
            e.EFF(18, '\n    '),
            e.j41(19, 'div', 33),
            e.EFF(20, '\n      '),
            e.j41(21, 'h4'),
            e.EFF(22),
            e.k0s(),
            e.EFF(23, '\n      '),
            e.j41(24, 'p', 34),
            e.EFF(25),
            e.k0s(),
            e.EFF(26, '\n      '),
            e.j41(27, 'p', 35),
            e.EFF(28),
            e.nI1(29, 'formatMediumDate'),
            e.k0s(),
            e.EFF(30, '\n      '),
            e.j41(31, 'p', 35),
            e.EFF(32),
            e.k0s(),
            e.EFF(33, '\n    '),
            e.k0s(),
            e.EFF(34, '\n\n    '),
            e.EFF(35, '\n    '),
            e.j41(36, 'h5', 36),
            e.EFF(37, 'Favorite Societies'),
            e.k0s(),
            e.EFF(38, '\n    '),
            e.j41(39, 'div', 37),
            e.EFF(40, '\n      '),
            e.DNE(41, M, 16, 3, 'div', 38),
            e.EFF(42, '\n    '),
            e.k0s(),
            e.EFF(43, '\n    '),
            e.DNE(44, G, 5, 4, 'div', 39),
            e.EFF(45, '\n\n    '),
            e.EFF(46, '\n    '),
            e.j41(47, 'h5', 36),
            e.EFF(48, 'Your Memberships'),
            e.k0s(),
            e.EFF(49, '\n    '),
            e.j41(50, 'div', 37),
            e.EFF(51, '\n      '),
            e.DNE(52, S, 16, 3, 'div', 40),
            e.EFF(53, '\n    '),
            e.k0s(),
            e.EFF(54, '\n    '),
            e.DNE(55, L, 5, 0, 'div', 39),
            e.EFF(56, '\n  '),
            e.k0s(),
            e.EFF(57, '\n  '),
            e.j41(58, 'div', 41),
            e.EFF(59, '\n    '),
            e.j41(60, 'button', 42),
            e.bIt('click', function () {
              e.eBV(t);
              const s = e.XpG();
              return e.Njj(s.logout());
            }),
            e.EFF(61, 'Log Out'),
            e.k0s(),
            e.EFF(62, '\n  '),
            e.k0s(),
            e.EFF(63, '\n');
        }
        if (2 & n) {
          let t, i, s, r, u;
          const a = e.XpG();
          e.R7$(7),
            e.Y8G(
              'src',
              null != (t = a.teamProUser()) && t.avatar
                ? 'data:' +
                    (null == (t = a.teamProUser()) ? null : t.avatarContentType) +
                    ';base64,' +
                    (null == (t = a.teamProUser()) ? null : t.avatar)
                : 'content/images/default_avatar.png',
              e.B4B,
            ),
            e.R7$(15),
            e.JRh(null == (i = a.teamProUser()) ? null : i.username),
            e.R7$(3),
            e.JRh(null == (s = a.teamProUser()) ? null : s.email),
            e.R7$(3),
            e.SpI('Joined: ', e.bMT(29, 9, null == (r = a.teamProUser()) ? null : r.creationtime), ''),
            e.R7$(4),
            e.SpI('User ID: ', null == (u = a.teamProUser()) ? null : u.userID, ''),
            e.R7$(9),
            e.Y8G('ngForOf', a.favoriteSocieties),
            e.R7$(3),
            e.Y8G('ngIf', !a.favoriteSocieties || 0 === a.favoriteSocieties.length),
            e.R7$(8),
            e.Y8G('ngForOf', a.membershipList),
            e.R7$(3),
            e.Y8G('ngIf', !a.membershipList || 0 === a.membershipList.length);
        }
      }
      let O = (() => {
        class n {
          constructor() {
            (this.teamProUser = (0, e.hFB)(null)),
              (this.favoriteSocieties = []),
              (this.membershipList = []),
              (this.isMobile = !1),
              (this.dataUtils = (0, e.WQX)(g.G)),
              (this.router = (0, e.WQX)(p.Ix)),
              (this.loginService = (0, e.WQX)(v.H)),
              (this.http = (0, e.WQX)(c.Qq)),
              this.setupMobileCheck(),
              (0, e.QZP)(() => {
                const t = this.teamProUser();
                t?.id &&
                  (this.http
                    .get(`/api/team-pro-users/${t.id}/favorites`)
                    .subscribe({
                      next: i => (this.favoriteSocieties = i),
                      error: i => console.warn('\u52a0\u8f7d\u6536\u85cf\u5931\u8d25', i),
                    }),
                  this.http
                    .get(`/api/team-pro-users/${t.id}/memberships`)
                    .subscribe({
                      next: i => (this.membershipList = i),
                      error: i => console.warn('\u52a0\u8f7d membership \u5931\u8d25', i),
                    }));
              });
          }
          ngOnDestroy() {
            window.removeEventListener('resize', this.checkIsMobile.bind(this));
          }
          byteSize(t) {
            return this.dataUtils.byteSize(t);
          }
          openFile(t, i) {
            this.dataUtils.openFile(t, i);
          }
          previousState() {
            window.history.back();
          }
          goToSociety(t) {
            this.router.navigate(['/society', t, 'view']);
          }
          onAvatarSelected(t) {
            const i = t.target;
            if (i.files?.[0] && this.teamProUser()) {
              const s = i.files[0],
                r = new FileReader();
              (r.onload = () => {
                const u = r.result.split(',')[1],
                  a = this.teamProUser();
                (a.avatar = u), (a.avatarContentType = s.type), this.saveAvatarToServer(a);
              }),
                r.readAsDataURL(s);
            }
          }
          saveAvatarToServer(t) {
            this.http.put(`/api/team-pro-users/${t.id}`, t).subscribe({
              next() {
                window.alert('\u5934\u50cf\u66f4\u65b0\u6210\u529f');
              },
              error(i) {
                console.error('\u5934\u50cf\u66f4\u65b0\u5931\u8d25', i);
              },
            });
          }
          goToMembership(t) {
            this.router.navigate(['/society-membership', t, 'view']);
          }
          logout() {
            this.loginService.logout(), this.router.navigate(['']);
          }
          setupMobileCheck() {
            this.checkIsMobile(), window.addEventListener('resize', this.checkIsMobile.bind(this));
          }
          checkIsMobile() {
            this.isMobile = window.innerWidth < 768;
          }
          static {
            this.ɵfac = function (i) {
              return new (i || n)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: n,
              selectors: [['jhi-team-pro-user-detail']],
              inputs: { teamProUser: [1, 'teamProUser'] },
              standalone: !0,
              features: [e.aNF],
              decls: 6,
              vars: 2,
              consts: [
                ['mobileProfile', ''],
                [4, 'ngIf', 'ngIfElse'],
                [1, 'd-flex', 'justify-content-center', 'my-4'],
                [1, 'col-md-10'],
                [1, 'card', 'shadow'],
                [1, 'card-body'],
                ['data-cy', 'teamProUserDetailsHeading', 1, 'card-title', 'text-center', 'mb-4'],
                [1, 'row', 'align-items-center'],
                [1, 'col-md-4', 'text-center'],
                [1, 'avatar-section', 'text-center'],
                ['alt', 'User Avatar', 1, 'img-fluid', 'rounded', 2, 'max-height', '250px', 3, 'src'],
                [1, 'mt-2'],
                [1, 'btn', 'btn-outline-primary', 'btn-sm'],
                ['type', 'file', 'accept', 'image/*', 'hidden', '', 3, 'change'],
                [1, 'col-md-8'],
                [1, 'row'],
                [1, 'col-sm-4'],
                [1, 'col-sm-8'],
                ['align', 'left', 'data-cy', 'teamProUserDetailsHeading', 1, 'card-title', 'mb-4'],
                ['class', 'row align-items-start', 4, 'ngIf'],
                [4, 'ngIf'],
                [1, 'row', 'align-items-start'],
                ['class', 'society-card', 'title', 'Click to view society', 3, 'click', 4, 'ngFor', 'ngForOf'],
                ['title', 'Click to view society', 1, 'society-card', 3, 'click'],
                ['alt', 'Society Logo', 'class', 'society-logo', 3, 'src', 4, 'ngIf'],
                [1, 'society-info'],
                ['alt', 'Society Logo', 1, 'society-logo', 3, 'src'],
                [1, 'btn', 'btn-outline-primary', 3, 'routerLink', 'queryParams'],
                ['class', 'society-card', 'title', 'Click to view membership', 3, 'click', 4, 'ngFor', 'ngForOf'],
                ['title', 'Click to view membership', 1, 'society-card', 3, 'click'],
                [1, 'mobile-profile', 'p-3'],
                [1, 'text-center', 'mb-3'],
                ['alt', 'Avatar', 1, 'rounded-circle', 2, 'width', '100px', 'height', '100px', 'object-fit', 'cover', 3, 'src'],
                [1, 'text-center'],
                [1, 'text-muted'],
                [1, 'text-muted', 'small'],
                [1, 'mt-4'],
                [1, 'd-flex', 'flex-column', 'gap-2'],
                ['class', 'card p-2', 'title', 'View society', 3, 'click', 4, 'ngFor', 'ngForOf'],
                ['class', 'text-center mt-2', 4, 'ngIf'],
                ['class', 'card p-2', 'title', 'View membership', 3, 'click', 4, 'ngFor', 'ngForOf'],
                [1, 'text-center', 'mt-4'],
                [1, 'btn', 'btn-outline-danger', 'btn-sm', 'w-75', 3, 'click'],
                ['title', 'View society', 1, 'card', 'p-2', 3, 'click'],
                [1, 'd-flex', 'align-items-center', 'gap-3'],
                ['alt', 'Logo', 'style', 'width: 50px; height: 50px; object-fit: cover', 'class', 'rounded', 3, 'src', 4, 'ngIf'],
                ['alt', 'Logo', 1, 'rounded', 2, 'width', '50px', 'height', '50px', 'object-fit', 'cover', 3, 'src'],
                [1, 'text-center', 'mt-2'],
                [1, 'btn', 'btn-outline-primary', 'btn-sm', 3, 'routerLink', 'queryParams'],
                ['title', 'View membership', 1, 'card', 'p-2', 3, 'click'],
              ],
              template: function (i, s) {
                if (
                  (1 & i &&
                    (e.EFF(0, '\n\n'),
                    e.DNE(1, $, 9, 1, 'ng-container', 1),
                    e.EFF(2, '\n\n'),
                    e.DNE(3, B, 64, 11, 'ng-template', null, 0, e.C5r),
                    e.EFF(5, '\n')),
                  2 & i)
                ) {
                  const r = e.sdS(4);
                  e.R7$(), e.Y8G('ngIf', !s.isMobile)('ngIfElse', r);
                }
              },
              dependencies: [d.A, F.Sq, F.bT, _.C, k.U, p.iI, p.Wk, E.kP, E.hA],
              encapsulation: 2,
            });
          }
        }
        return n;
      })();
    },
    2564: (y, m, l) => {
      l.d(m, { hA: () => E, kP: () => g }), l(1036);
      var d = l(4438);
      let E = (() => {
          class c {
            transform(F) {
              return F ? F.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (_) {
                return new (_ || c)();
              };
            }
            static {
              this.ɵpipe = d.EJ8({ name: 'formatMediumDate', type: c, pure: !0, standalone: !0 });
            }
          }
          return c;
        })(),
        g = (() => {
          class c {
            transform(F) {
              return F ? F.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (_) {
                return new (_ || c)();
              };
            }
            static {
              this.ɵpipe = d.EJ8({ name: 'formatMediumDatetime', type: c, pure: !0, standalone: !0 });
            }
          }
          return c;
        })();
    },
  },
]);
