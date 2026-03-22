(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2076],
  {
    3208: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { default: () => F });
      var t = i(4438),
        C = i(4937),
        M = i(4572),
        S = i(9149),
        D = i(9543),
        s = i(5535),
        j = i(2346),
        k = i(6160),
        m = i(4573),
        E = i(6192),
        r = i(9417),
        A = i(60),
        $ = i(651);
      function R(a, n) {
        if (1 & a) {
          const e = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV(e);
              const c = t.XpG();
              return t.Njj(c.confirmDelete(c.user.login));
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
            t.EFF(12, '\n\n      '),
            t.j41(13, 'p'),
            t.EFF(14),
            t.k0s(),
            t.EFF(15, '\n    '),
            t.k0s(),
            t.EFF(16, '\n\n    '),
            t.j41(17, 'div', 4),
            t.EFF(18, '\n      '),
            t.j41(19, 'button', 5),
            t.bIt('click', function () {
              t.eBV(e);
              const c = t.XpG();
              return t.Njj(c.cancel());
            }),
            t.EFF(20, '\n        '),
            t.nrm(21, 'fa-icon', 6),
            t.EFF(22, '\xa0'),
            t.j41(23, 'span'),
            t.EFF(24, 'Cancel'),
            t.k0s(),
            t.EFF(25, '\n      '),
            t.k0s(),
            t.EFF(26, '\n\n      '),
            t.j41(27, 'button', 7),
            t.nrm(28, 'fa-icon', 8),
            t.EFF(29, '\xa0'),
            t.j41(30, 'span'),
            t.EFF(31, 'Delete'),
            t.k0s()(),
            t.EFF(32, '\n    '),
            t.k0s(),
            t.EFF(33, '\n  '),
            t.k0s(),
            t.EFF(34, '\n');
        }
        if (2 & a) {
          const e = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete user ', e.user.login, '?');
        }
      }
      let O = (() => {
        class a {
          constructor() {
            (this.userService = (0, t.WQX)(E.G)), (this.activeModal = (0, t.WQX)(S.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete(e) {
            this.userService.delete(e).subscribe(() => {
              this.activeModal.close('deleted');
            });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-user-mgmt-delete-dialog']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                [1, 'modal-title'],
                [1, 'modal-body'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (o, c) {
                1 & o && t.DNE(0, R, 35, 1), 2 & o && t.vxM(c.user ? 0 : -1);
              },
              dependencies: [D.A, A.aY, $.U, r.YN, r.qT, r.cb, r.cV],
              encapsulation: 2,
            });
          }
        }
        return a;
      })();
      var U = i(177);
      function v(a, n) {
        return this.trackIdentity(n);
      }
      const T = a => ['/admin/user-management', a, 'edit'];
      function p(a, n) {
        if ((1 & a && (t.EFF(0, '\n                '), t.j41(1, 'span', 13), t.EFF(2), t.k0s(), t.EFF(3, '\n              ')), 2 & a)) {
          const e = n.$implicit;
          t.R7$(2), t.JRh(e);
        }
      }
      function _(a, n) {
        if (1 & a) {
          const e = t.RV6();
          t.EFF(0, '\n          '),
            t.j41(1, 'tr'),
            t.EFF(2, '\n            '),
            t.j41(3, 'td'),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n            '),
            t.j41(6, 'td', 7),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n            '),
            t.j41(9, 'td', 7),
            t.EFF(10, '\n              '),
            t.j41(11, 'button', 9),
            t.bIt('click', function () {
              const c = t.eBV(e).$implicit,
                l = t.XpG();
              return t.Njj(l.setActive(c, !c.activated));
            }),
            t.EFF(12),
            t.k0s(),
            t.EFF(13, '\n            '),
            t.k0s(),
            t.EFF(14, '\n            '),
            t.j41(15, 'td'),
            t.EFF(16, '\n              '),
            t.Z7z(17, p, 4, 1, null, null, t.Vm6),
            t.k0s(),
            t.EFF(19, '\n            '),
            t.j41(20, 'td', 8),
            t.EFF(21, '\n              '),
            t.j41(22, 'div', 10),
            t.EFF(23, '\n                '),
            t.j41(24, 'button', 11),
            t.EFF(25, '\n                  EDIT\n                '),
            t.k0s(),
            t.EFF(26, '\n                '),
            t.j41(27, 'button', 12),
            t.bIt('click', function () {
              const c = t.eBV(e).$implicit,
                l = t.XpG();
              return t.Njj(l.deleteUser(c));
            }),
            t.EFF(28, '\n                  DELETE\n                '),
            t.k0s(),
            t.EFF(29, '\n              '),
            t.k0s(),
            t.EFF(30, '\n            '),
            t.k0s(),
            t.EFF(31, '\n          '),
            t.k0s(),
            t.EFF(32, '\n        ');
        }
        if (2 & a) {
          let e, o;
          const c = n.$implicit,
            l = t.XpG();
          t.R7$(4),
            t.JRh(c.login),
            t.R7$(3),
            t.JRh(c.email),
            t.R7$(4),
            t.Y8G('ngClass', c.activated ? 'btn-success' : 'btn-danger')(
              'disabled',
              !l.currentAccount() || (null == (e = l.currentAccount()) ? null : e.login) === c.login,
            ),
            t.R7$(),
            t.SpI('\n                ', c.activated ? 'Activated' : 'Deactivated', '\n              '),
            t.R7$(5),
            t.Dyx(c.authorities),
            t.R7$(7),
            t.Y8G('routerLink', t.eq3(7, T, c.login)),
            t.R7$(3),
            t.Y8G('disabled', !l.currentAccount() || (null == (o = l.currentAccount()) ? null : o.login) === c.login);
        }
      }
      let F = (() => {
        class a {
          constructor() {
            (this.currentAccount = (0, t.WQX)(m.D).trackCurrentAccount()),
              (this.users = (0, t.vPA)(null)),
              (this.isLoading = (0, t.vPA)(!1)),
              (this.totalItems = (0, t.vPA)(0)),
              (this.itemsPerPage = j.re),
              (this.sortState = (0, s.qb)({})),
              (this.userService = (0, t.WQX)(E.G)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.router = (0, t.WQX)(C.Ix)),
              (this.sortService = (0, t.WQX)(s.ay)),
              (this.modalService = (0, t.WQX)(S.Bq));
          }
          ngOnInit() {
            this.handleNavigation();
          }
          setActive(e, o) {
            this.userService.update({ ...e, activated: o }).subscribe(() => this.loadAll());
          }
          trackIdentity(e) {
            return e.id;
          }
          deleteUser(e) {
            const o = this.modalService.open(O, { size: 'lg', backdrop: 'static' });
            (o.componentInstance.user = e),
              o.closed.subscribe(c => {
                'deleted' === c && this.loadAll();
              });
          }
          loadAll() {
            this.isLoading.set(!0),
              this.userService
                .query({ page: this.page - 1, size: this.itemsPerPage, sort: this.sortService.buildSortParam(this.sortState(), 'id') })
                .subscribe({
                  next: e => {
                    this.isLoading.set(!1), this.onSuccess(e.body, e.headers);
                  },
                  error: () => this.isLoading.set(!1),
                });
          }
          transition(e) {
            this.router.navigate(['./'], {
              relativeTo: this.activatedRoute.parent,
              queryParams: { page: this.page, sort: this.sortService.buildSortParam(e ?? this.sortState()) },
            });
          }
          handleNavigation() {
            (0, M.z)([this.activatedRoute.data, this.activatedRoute.queryParamMap]).subscribe(([e, o]) => {
              const c = o.get('page');
              (this.page = +(c ?? 1)), this.sortState.set(this.sortService.parseSortParam(o.get(k.fv) ?? e.defaultSort)), this.loadAll();
            });
          }
          onSuccess(e, o) {
            this.totalItems.set(Number(o.get('X-Total-Count'))), this.users.set(e);
          }
          static {
            this.ɵfac = function (o) {
              return new (o || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-user-mgmt']],
              standalone: !0,
              features: [t.aNF],
              decls: 46,
              vars: 2,
              consts: [
                [1, 'admin-user-management'],
                [1, 'toolbar', 'd-flex', 'justify-content-between', 'align-items-center', 'mb-3'],
                [1, 'button-group'],
                [1, 'btn', 'btn-secondary', 3, 'click', 'disabled'],
                ['icon', 'sync', 3, 'animation'],
                [1, 'table-responsive'],
                ['aria-describedby', 'user-management-page-heading', 1, 'table', 'admin-table'],
                [1, 'd-none', 'd-md-table-cell'],
                [1, 'text-end'],
                [1, 'btn', 'btn-sm', 3, 'click', 'ngClass', 'disabled'],
                [1, 'btn-group'],
                ['type', 'button', 'queryParamsHandling', 'merge', 1, 'btn', 'btn-edit', 3, 'routerLink'],
                ['type', 'button', 1, 'btn', 'btn-delete', 3, 'click', 'disabled'],
                [1, 'badge', 'bg-info', 'me-1'],
              ],
              template: function (o, c) {
                1 & o &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'div', 1),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'div', 2),
                  t.EFF(5, '\n      '),
                  t.j41(6, 'button', 3),
                  t.bIt('click', function () {
                    return c.loadAll();
                  }),
                  t.EFF(7, '\n        '),
                  t.nrm(8, 'fa-icon', 4),
                  t.EFF(9, '\n        Refresh\n      '),
                  t.k0s(),
                  t.EFF(10, '\n    '),
                  t.k0s(),
                  t.EFF(11, '\n  '),
                  t.k0s(),
                  t.EFF(12, '\n\n  '),
                  t.j41(13, 'div', 5),
                  t.EFF(14, '\n    '),
                  t.j41(15, 'table', 6),
                  t.EFF(16, '\n      '),
                  t.j41(17, 'thead'),
                  t.EFF(18, '\n        '),
                  t.j41(19, 'tr'),
                  t.EFF(20, '\n          '),
                  t.j41(21, 'th'),
                  t.EFF(22, 'User'),
                  t.k0s(),
                  t.EFF(23, '\n          '),
                  t.j41(24, 'th', 7),
                  t.EFF(25, 'Email'),
                  t.k0s(),
                  t.EFF(26, '\n          '),
                  t.j41(27, 'th', 7),
                  t.EFF(28, 'Activated'),
                  t.k0s(),
                  t.EFF(29, '\n          '),
                  t.j41(30, 'th'),
                  t.EFF(31, 'Profiles'),
                  t.k0s(),
                  t.EFF(32, '\n          '),
                  t.j41(33, 'th', 8),
                  t.EFF(34, 'Actions'),
                  t.k0s(),
                  t.EFF(35, '\n        '),
                  t.k0s(),
                  t.EFF(36, '\n      '),
                  t.k0s(),
                  t.EFF(37, '\n      '),
                  t.j41(38, 'tbody'),
                  t.EFF(39, '\n        '),
                  t.Z7z(40, _, 33, 9, null, null, v, !0),
                  t.k0s(),
                  t.EFF(42, '\n    '),
                  t.k0s(),
                  t.EFF(43, '\n  '),
                  t.k0s(),
                  t.EFF(44, '\n'),
                  t.k0s(),
                  t.EFF(45, '\n')),
                  2 & o &&
                    (t.R7$(6),
                    t.Y8G('disabled', c.isLoading()),
                    t.R7$(2),
                    t.Y8G('animation', c.isLoading() ? 'spin' : void 0),
                    t.R7$(32),
                    t.Dyx(c.users()));
              },
              dependencies: [C.iI, C.Wk, D.A, U.YU, A.aY],
            });
          }
        }
        return a;
      })();
    },
    6192: (L, b, i) => {
      'use strict';
      i.d(b, { G: () => s });
      var t = i(4438),
        C = i(1626),
        M = i(6354),
        S = i(9601),
        D = i(6404);
      let s = (() => {
        class j {
          constructor() {
            (this.http = (0, t.WQX)(C.Qq)),
              (this.applicationConfigService = (0, t.WQX)(S.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/admin/users'));
          }
          create(m) {
            return this.http.post(this.resourceUrl, m);
          }
          update(m) {
            return this.http.put(this.resourceUrl, m);
          }
          find(m) {
            return this.http.get(`${this.resourceUrl}/${m}`);
          }
          query(m) {
            const E = (0, D.$)(m);
            return this.http.get(this.resourceUrl, { params: E, observe: 'response' });
          }
          delete(m) {
            return this.http.delete(`${this.resourceUrl}/${m}`);
          }
          authorities() {
            return this.http.get(this.applicationConfigService.getEndpointFor('api/authorities')).pipe((0, M.T)(m => m.map(E => E.name)));
          }
          static {
            this.ɵfac = function (E) {
              return new (E || j)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: j, factory: j.ɵfac, providedIn: 'root' });
          }
        }
        return j;
      })();
    },
    6160: (L, b, i) => {
      'use strict';
      i.d(b, { fv: () => M, k7: () => D, kg: () => t, zK: () => S });
      const t = 'asc',
        M = 'sort',
        S = 'deleted',
        D = 'defaultSort';
    },
    2346: (L, b, i) => {
      'use strict';
      i.d(b, { DI: () => t, re: () => M });
      const t = 'X-Total-Count',
        M = 20;
    },
    4845: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { SitewideAnalyticsComponent: () => $ });
      var t = i(151),
        C = i(1694),
        M = i(1245),
        S = i(3410),
        D = i(9119),
        s = i(5797),
        j = i(4838),
        k = i(8087),
        m = i(3954),
        E = i(2820),
        r = i(4438),
        A = i(1626);
      C.Y([S.a, D.a, s.a, j.a, k.a, m.a, t.a]);
      let $ = (() => {
        class R {
          constructor(U) {
            (this.http = U),
              (this.chartOptionBar = {}),
              (this.chartOptionPieBrowsers = {}),
              (this.chartOptionPieDevices = {}),
              (this.uniqueVisitors = 0);
          }
          ngOnInit() {
            this.http.get('/api/analytics/admin-statistics').subscribe(U => {
              (this.uniqueVisitors = U.uniqueVisitorsLast7Days),
                (this.chartOptionBar = {
                  color: ['#00aaff'],
                  title: { text: 'Views Over Last 7 Days' },
                  tooltip: { trigger: 'axis' },
                  xAxis: { type: 'category', data: U.last7DaysViews.map(v => v.label), axisLabel: { interval: 0, rotate: 45 } },
                  yAxis: { type: 'value' },
                  series: [{ name: 'Views', type: 'bar', data: U.last7DaysViews.map(v => v.count) }],
                }),
                (this.chartOptionPieBrowsers = {
                  title: { text: 'Browser Distribution', left: 'center' },
                  tooltip: { trigger: 'item' },
                  legend: { show: !1 },
                  series: [
                    {
                      name: 'Browsers',
                      type: 'pie',
                      radius: '50%',
                      data: Object.entries(U.browserDistribution).map(([v, T]) => ({ name: v, value: T })),
                    },
                  ],
                }),
                (this.chartOptionPieDevices = {
                  title: { text: 'Device Distribution', left: 'center' },
                  tooltip: { trigger: 'item' },
                  legend: { show: !1 },
                  series: [
                    {
                      name: 'Devices',
                      type: 'pie',
                      radius: '50%',
                      data: Object.entries(U.deviceDistribution).map(([v, T]) => ({ name: v, value: T })),
                    },
                  ],
                });
            });
          }
          static {
            this.ɵfac = function (v) {
              return new (v || R)(r.rXU(A.Qq));
            };
          }
          static {
            this.ɵcmp = r.VBU({
              type: R,
              selectors: [['jhi-sitewide-analytics']],
              standalone: !0,
              features: [r.Jv_([(0, E.fM)({ echarts: M })]), r.aNF],
              decls: 36,
              vars: 4,
              consts: [
                [1, 'analytics-wrapper'],
                [1, 'page-title'],
                [1, 'stat-card'],
                [1, 'big-number'],
                [1, 'chart-container'],
                [
                  'echarts',
                  '',
                  'role',
                  'img',
                  'aria-label',
                  'Bar chart showing daily unique visitors for the last 7 days',
                  'tabindex',
                  '0',
                  2,
                  'width',
                  '100%',
                  'height',
                  '350px',
                  3,
                  'options',
                ],
                [1, 'charts-row'],
                [1, 'chart-half'],
                [
                  'echarts',
                  '',
                  'role',
                  'img',
                  'aria-label',
                  'Pie chart showing visitor distribution by browser',
                  'tabindex',
                  '0',
                  3,
                  'options',
                ],
                [
                  'echarts',
                  '',
                  'role',
                  'img',
                  'aria-label',
                  'Pie chart showing visitor distribution by device type',
                  'tabindex',
                  '0',
                  3,
                  'options',
                ],
              ],
              template: function (v, T) {
                1 & v &&
                  (r.j41(0, 'div', 0),
                  r.EFF(1, '\n  '),
                  r.j41(2, 'h1', 1),
                  r.EFF(3, 'Site-Wide Analytics'),
                  r.k0s(),
                  r.EFF(4, '\n\n  '),
                  r.EFF(5, '\n  '),
                  r.j41(6, 'div', 2),
                  r.EFF(7, '\n    '),
                  r.j41(8, 'h2'),
                  r.EFF(9, 'Unique Visitors in Last 7 Days'),
                  r.k0s(),
                  r.EFF(10, '\n    '),
                  r.j41(11, 'p', 3),
                  r.EFF(12),
                  r.k0s(),
                  r.EFF(13, '\n  '),
                  r.k0s(),
                  r.EFF(14, '\n\n  '),
                  r.EFF(15, '\n  '),
                  r.j41(16, 'div', 4),
                  r.EFF(17, '\n    '),
                  r.nrm(18, 'div', 5),
                  r.EFF(19, '\n  '),
                  r.k0s(),
                  r.EFF(20, '\n\n  '),
                  r.EFF(21, '\n  '),
                  r.j41(22, 'div', 6),
                  r.EFF(23, '\n    '),
                  r.j41(24, 'div', 7),
                  r.EFF(25, '\n      '),
                  r.nrm(26, 'div', 8),
                  r.EFF(27, '\n    '),
                  r.k0s(),
                  r.EFF(28, '\n    '),
                  r.j41(29, 'div', 7),
                  r.EFF(30, '\n      '),
                  r.nrm(31, 'div', 9),
                  r.EFF(32, '\n    '),
                  r.k0s(),
                  r.EFF(33, '\n  '),
                  r.k0s(),
                  r.EFF(34, '\n'),
                  r.k0s(),
                  r.EFF(35, '\n')),
                  2 & v &&
                    (r.R7$(12),
                    r.JRh(T.uniqueVisitors),
                    r.R7$(6),
                    r.Y8G('options', T.chartOptionBar),
                    r.R7$(8),
                    r.Y8G('options', T.chartOptionPieBrowsers),
                    r.R7$(5),
                    r.Y8G('options', T.chartOptionPieDevices));
              },
              dependencies: [E.$P],
              styles: [
                '*[_ngcontent-%COMP%]{color:var(--t41-text-color)}.analytics-wrapper[_ngcontent-%COMP%]{padding:2rem;display:flex;flex-direction:column;gap:2rem}.page-title[_ngcontent-%COMP%]{font-size:calc(2rem * var(--font-coef));font-weight:700}.stat-card[_ngcontent-%COMP%]{background-color:var(--t41-box-background);padding:1rem;border-radius:8px;text-align:center}.big-number[_ngcontent-%COMP%]{font-size:calc(2.5rem * var(--font-coef));font-weight:700;color:#007acc}.chart-container[_ngcontent-%COMP%]{background:#fff;border-radius:12px;box-shadow:0 2px 6px #0000000d;padding:1rem}.charts-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;gap:2rem}.chart-half[_ngcontent-%COMP%]{flex:1;background:#fff;border-radius:12px;box-shadow:0 2px 6px #0000000d;padding:1rem}.charts-row[_ngcontent-%COMP%]{display:flex;flex-direction:row;gap:2rem;flex-wrap:wrap}.chart-half[_ngcontent-%COMP%]{flex:1;min-width:300px;max-width:100%;background:#fff;border-radius:12px;box-shadow:0 2px 6px #0000000d;padding:1rem;box-sizing:border-box}.chart-half[_ngcontent-%COMP%] > div[echarts][_ngcontent-%COMP%]{width:100%;aspect-ratio:1/1;max-height:350px}@media (max-width: 768px){.charts-row[_ngcontent-%COMP%]{flex-direction:column}.chart-half[_ngcontent-%COMP%] > div[echarts][_ngcontent-%COMP%]{aspect-ratio:1.2/1;max-height:none}}',
              ],
            });
          }
        }
        return R;
      })();
    },
    8561: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { PageUpdateComponent: () => U });
      var t = i(4438),
        C = i(4937),
        M = i(980),
        S = i(6354),
        D = i(9543),
        s = i(9417),
        j = i(7522),
        k = i(9586);
      let m = (() => {
        class v {
          createPageFormGroup(p = { id: null }) {
            const _ = { ...this.getFormDefaults(), ...p };
            return new s.gE({
              id: new s.MJ({ value: _.id, disabled: !0 }, { nonNullable: !0, validators: [s.k0.required] }),
              pageURL: new s.MJ(_.pageURL, { validators: [s.k0.required] }),
              title: new s.MJ(_.title),
              society: new s.MJ(_.society),
            });
          }
          getPage(p) {
            return p.getRawValue();
          }
          resetForm(p, _) {
            const F = { ...this.getFormDefaults(), ..._ };
            p.reset({ ...F, id: { value: F.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null };
          }
          static {
            this.ɵfac = function (_) {
              return new (_ || v)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: v, factory: v.ɵfac, providedIn: 'root' });
          }
        }
        return v;
      })();
      var E = i(60),
        r = i(651);
      function A(v, T) {
        1 & v &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n            '),
          t.j41(3, 'label', 16),
          t.EFF(4, 'ID'),
          t.k0s(),
          t.EFF(5, '\n            '),
          t.nrm(6, 'input', 17),
          t.EFF(7, '\n          '),
          t.k0s(),
          t.EFF(8, '\n        ')),
          2 & v && (t.R7$(6), t.Y8G('readonly', !0));
      }
      function $(v, T) {
        1 & v &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 18),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function R(v, T) {
        if (
          (1 & v &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, $, 4, 0),
            t.k0s(),
            t.EFF(4, '\n          ')),
          2 & v)
        ) {
          let p;
          const _ = t.XpG();
          t.R7$(3), t.vxM(null != (p = _.editForm.get('pageURL')) && null != p.errors && p.errors.required ? 3 : -1);
        }
      }
      function O(v, T) {
        if ((1 & v && (t.EFF(0, '\n              '), t.j41(1, 'option', 11), t.EFF(2), t.k0s(), t.EFF(3, '\n            ')), 2 & v)) {
          const p = T.$implicit;
          t.R7$(), t.Y8G('ngValue', p), t.R7$(), t.JRh(p.id);
        }
      }
      let U = (() => {
        class v {
          constructor() {
            (this.isSaving = !1),
              (this.page = null),
              (this.societiesSharedCollection = []),
              (this.pageService = (0, t.WQX)(k.b)),
              (this.pageFormService = (0, t.WQX)(m)),
              (this.societyService = (0, t.WQX)(j.m)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.editForm = this.pageFormService.createPageFormGroup()),
              (this.compareSociety = (p, _) => this.societyService.compareSociety(p, _));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ page: p }) => {
              (this.page = p), p && this.updateForm(p), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const p = this.pageFormService.getPage(this.editForm);
            this.subscribeToSaveResponse(null !== p.id ? this.pageService.update(p) : this.pageService.create(p));
          }
          subscribeToSaveResponse(p) {
            p.pipe((0, M.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(p) {
            (this.page = p),
              this.pageFormService.resetForm(this.editForm, p),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                p.society,
              ));
          }
          loadRelationshipsOptions() {
            this.societyService
              .query()
              .pipe((0, S.T)(p => p.body ?? []))
              .pipe((0, S.T)(p => this.societyService.addSocietyToCollectionIfMissing(p, this.page?.society)))
              .subscribe(p => (this.societiesSharedCollection = p));
          }
          static {
            this.ɵfac = function (_) {
              return new (_ || v)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: v,
              selectors: [['jhi-page-update']],
              standalone: !0,
              features: [t.aNF],
              decls: 69,
              vars: 6,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-page-heading', 'data-cy', 'PageCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_pageURL', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'pageURL',
                  'id',
                  'field_pageURL',
                  'data-cy',
                  'pageURL',
                  'formControlName',
                  'pageURL',
                  1,
                  'form-control',
                ],
                ['for', 'field_title', 1, 'form-label'],
                ['type', 'text', 'name', 'title', 'id', 'field_title', 'data-cy', 'title', 'formControlName', 'title', 1, 'form-control'],
                ['for', 'field_society', 1, 'form-label'],
                [
                  'id',
                  'field_society',
                  'data-cy',
                  'society',
                  'name',
                  'society',
                  'formControlName',
                  'society',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                [3, 'ngValue'],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                ['for', 'field_id', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'id',
                  'id',
                  'field_id',
                  'data-cy',
                  'id',
                  'formControlName',
                  'id',
                  1,
                  'form-control',
                  3,
                  'readonly',
                ],
                [1, 'form-text', 'text-danger'],
              ],
              template: function (_, F) {
                if (1 & _) {
                  const a = t.RV6();
                  t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'form', 2),
                    t.bIt('ngSubmit', function () {
                      return t.eBV(a), t.Njj(F.save());
                    }),
                    t.EFF(5, '\n      '),
                    t.j41(6, 'h2', 3),
                    t.EFF(7, 'Create or edit a Page'),
                    t.k0s(),
                    t.EFF(8, '\n\n      '),
                    t.j41(9, 'div'),
                    t.EFF(10, '\n        '),
                    t.nrm(11, 'jhi-alert-error'),
                    t.EFF(12, '\n\n        '),
                    t.DNE(13, A, 9, 1),
                    t.SS7(14),
                    t.EFF(15, '\n        '),
                    t.j41(16, 'div', 4),
                    t.EFF(17, '\n          '),
                    t.j41(18, 'label', 5),
                    t.EFF(19, 'Page URL'),
                    t.k0s(),
                    t.EFF(20, '\n          '),
                    t.nrm(21, 'input', 6),
                    t.EFF(22, '\n          '),
                    t.DNE(23, R, 5, 1),
                    t.k0s(),
                    t.EFF(24, '\n\n        '),
                    t.j41(25, 'div', 4),
                    t.EFF(26, '\n          '),
                    t.j41(27, 'label', 7),
                    t.EFF(28, 'Title'),
                    t.k0s(),
                    t.EFF(29, '\n          '),
                    t.nrm(30, 'input', 8),
                    t.EFF(31, '\n        '),
                    t.k0s(),
                    t.EFF(32, '\n\n        '),
                    t.j41(33, 'div', 4),
                    t.EFF(34, '\n          '),
                    t.j41(35, 'label', 9),
                    t.EFF(36, 'Society'),
                    t.k0s(),
                    t.EFF(37, '\n          '),
                    t.j41(38, 'select', 10),
                    t.EFF(39, '\n            '),
                    t.nrm(40, 'option', 11),
                    t.EFF(41, '\n            '),
                    t.Z7z(42, O, 4, 2, null, null, t.Vm6),
                    t.k0s(),
                    t.EFF(44, '\n        '),
                    t.k0s(),
                    t.EFF(45, '\n      '),
                    t.k0s(),
                    t.EFF(46, '\n\n      '),
                    t.j41(47, 'div'),
                    t.EFF(48, '\n        '),
                    t.j41(49, 'button', 12),
                    t.bIt('click', function () {
                      return t.eBV(a), t.Njj(F.previousState());
                    }),
                    t.EFF(50, '\n          '),
                    t.nrm(51, 'fa-icon', 13),
                    t.EFF(52, '\xa0'),
                    t.j41(53, 'span'),
                    t.EFF(54, 'Cancel'),
                    t.k0s(),
                    t.EFF(55, '\n        '),
                    t.k0s(),
                    t.EFF(56, '\n\n        '),
                    t.j41(57, 'button', 14),
                    t.EFF(58, '\n          '),
                    t.nrm(59, 'fa-icon', 15),
                    t.EFF(60, '\xa0'),
                    t.j41(61, 'span'),
                    t.EFF(62, 'Save'),
                    t.k0s(),
                    t.EFF(63, '\n        '),
                    t.k0s(),
                    t.EFF(64, '\n      '),
                    t.k0s(),
                    t.EFF(65, '\n    '),
                    t.k0s(),
                    t.EFF(66, '\n  '),
                    t.k0s(),
                    t.EFF(67, '\n'),
                    t.k0s(),
                    t.EFF(68, '\n');
                }
                if (2 & _) {
                  t.R7$(4), t.Y8G('formGroup', F.editForm), t.R7$(9), t.vxM(null !== F.editForm.controls.id.value ? 13 : -1);
                  const a = F.editForm.get('pageURL');
                  t.R7$(10),
                    t.vxM(a.invalid && (a.dirty || a.touched) ? 23 : -1),
                    t.R7$(15),
                    t.Y8G('compareWith', F.compareSociety),
                    t.R7$(2),
                    t.Y8G('ngValue', null),
                    t.R7$(2),
                    t.Dyx(F.societiesSharedCollection),
                    t.R7$(15),
                    t.Y8G('disabled', F.editForm.invalid || F.isSaving);
                }
              },
              dependencies: [D.A, E.aY, r.U, s.YN, s.qT, s.xH, s.y7, s.me, s.Q0, s.wz, s.BC, s.cb, s.X1, s.j4, s.JD],
              encapsulation: 2,
            });
          }
        }
        return v;
      })();
    },
    3386: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { SocialMediaProfileUpdateComponent: () => F });
      var t = i(4438),
        C = i(4937),
        M = i(980),
        S = i(6354),
        D = i(9543),
        s = i(9417),
        j = i(7522),
        k = i(1076),
        m = i(9392);
      let E = (() => {
        class a {
          createSocialMediaProfileFormGroup(e = { id: null }) {
            const o = { ...this.getFormDefaults(), ...e };
            return new s.gE({
              id: new s.MJ({ value: o.id, disabled: !0 }, { nonNullable: !0, validators: [s.k0.required] }),
              type: new s.MJ(o.type, { validators: [s.k0.required] }),
              url: new s.MJ(o.url, { validators: [s.k0.required] }),
              society: new s.MJ(o.society),
            });
          }
          getSocialMediaProfile(e) {
            return e.getRawValue();
          }
          resetForm(e, o) {
            const c = { ...this.getFormDefaults(), ...o };
            e.reset({ ...c, id: { value: c.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null };
          }
          static {
            this.ɵfac = function (o) {
              return new (o || a)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: a, factory: a.ɵfac, providedIn: 'root' });
          }
        }
        return a;
      })();
      var r = i(60),
        A = i(651);
      const $ = () => ({
        null: '',
        DISCORD: 'DISCORD',
        INSTAGRAM: 'INSTAGRAM',
        FACEBOOK: 'FACEBOOK',
        TWITTER: 'TWITTER',
        WHATSAPP: 'WHATSAPP',
        YOUTUBE: 'YOUTUBE',
        OTHER: 'OTHER',
      });
      function R(a, n) {
        1 & a &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n            '),
          t.j41(3, 'label', 16),
          t.EFF(4, 'ID'),
          t.k0s(),
          t.EFF(5, '\n            '),
          t.nrm(6, 'input', 17),
          t.EFF(7, '\n          '),
          t.k0s(),
          t.EFF(8, '\n        ')),
          2 & a && (t.R7$(6), t.Y8G('readonly', !0));
      }
      function O(a, n) {
        if ((1 & a && (t.EFF(0, '\n              '), t.j41(1, 'option', 18), t.EFF(2), t.k0s(), t.EFF(3, '\n            ')), 2 & a)) {
          const e = n.$implicit;
          t.R7$(), t.Y8G('value', e), t.R7$(), t.SpI('\n                ', t.lJ4(2, $)[e], '\n              ');
        }
      }
      function U(a, n) {
        1 & a &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 19),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function v(a, n) {
        if (
          (1 & a &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, U, 4, 0),
            t.k0s(),
            t.EFF(4, '\n          ')),
          2 & a)
        ) {
          let e;
          const o = t.XpG();
          t.R7$(3), t.vxM(null != (e = o.editForm.get('type')) && null != e.errors && e.errors.required ? 3 : -1);
        }
      }
      function T(a, n) {
        1 & a &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 19),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function p(a, n) {
        if (
          (1 & a &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, T, 4, 0),
            t.k0s(),
            t.EFF(4, '\n          ')),
          2 & a)
        ) {
          let e;
          const o = t.XpG();
          t.R7$(3), t.vxM(null != (e = o.editForm.get('url')) && null != e.errors && e.errors.required ? 3 : -1);
        }
      }
      function _(a, n) {
        if ((1 & a && (t.EFF(0, '\n              '), t.j41(1, 'option', 7), t.EFF(2), t.k0s(), t.EFF(3, '\n            ')), 2 & a)) {
          const e = n.$implicit;
          t.R7$(), t.Y8G('ngValue', e), t.R7$(), t.JRh(e.id);
        }
      }
      let F = (() => {
        class a {
          constructor() {
            (this.isSaving = !1),
              (this.socialMediaProfile = null),
              (this.socialMediaPlatformValues = Object.keys(k.L)),
              (this.societiesSharedCollection = []),
              (this.socialMediaProfileService = (0, t.WQX)(m.m)),
              (this.socialMediaProfileFormService = (0, t.WQX)(E)),
              (this.societyService = (0, t.WQX)(j.m)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.editForm = this.socialMediaProfileFormService.createSocialMediaProfileFormGroup()),
              (this.compareSociety = (e, o) => this.societyService.compareSociety(e, o));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ socialMediaProfile: e }) => {
              (this.socialMediaProfile = e), e && this.updateForm(e), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const e = this.socialMediaProfileFormService.getSocialMediaProfile(this.editForm);
            this.subscribeToSaveResponse(
              null !== e.id ? this.socialMediaProfileService.update(e) : this.socialMediaProfileService.create(e),
            );
          }
          subscribeToSaveResponse(e) {
            e.pipe((0, M.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(e) {
            (this.socialMediaProfile = e),
              this.socialMediaProfileFormService.resetForm(this.editForm, e),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                e.society,
              ));
          }
          loadRelationshipsOptions() {
            this.societyService
              .query()
              .pipe((0, S.T)(e => e.body ?? []))
              .pipe((0, S.T)(e => this.societyService.addSocietyToCollectionIfMissing(e, this.socialMediaProfile?.society)))
              .subscribe(e => (this.societiesSharedCollection = e));
          }
          static {
            this.ɵfac = function (o) {
              return new (o || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-social-media-profile-update']],
              standalone: !0,
              features: [t.aNF],
              decls: 77,
              vars: 8,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-social-media-profile-heading', 'data-cy', 'SocialMediaProfileCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_type', 1, 'form-label'],
                ['name', 'type', 'formControlName', 'type', 'id', 'field_type', 'data-cy', 'type', 1, 'form-control'],
                [3, 'ngValue'],
                ['for', 'field_url', 1, 'form-label'],
                ['type', 'text', 'name', 'url', 'id', 'field_url', 'data-cy', 'url', 'formControlName', 'url', 1, 'form-control'],
                ['for', 'field_society', 1, 'form-label'],
                [
                  'id',
                  'field_society',
                  'data-cy',
                  'society',
                  'name',
                  'society',
                  'formControlName',
                  'society',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                ['for', 'field_id', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'id',
                  'id',
                  'field_id',
                  'data-cy',
                  'id',
                  'formControlName',
                  'id',
                  1,
                  'form-control',
                  3,
                  'readonly',
                ],
                [3, 'value'],
                [1, 'form-text', 'text-danger'],
              ],
              template: function (o, c) {
                if (1 & o) {
                  const l = t.RV6();
                  t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'form', 2),
                    t.bIt('ngSubmit', function () {
                      return t.eBV(l), t.Njj(c.save());
                    }),
                    t.EFF(5, '\n      '),
                    t.j41(6, 'h2', 3),
                    t.EFF(7, 'Create or edit a Social Media Profile'),
                    t.k0s(),
                    t.EFF(8, '\n\n      '),
                    t.j41(9, 'div'),
                    t.EFF(10, '\n        '),
                    t.nrm(11, 'jhi-alert-error'),
                    t.EFF(12, '\n\n        '),
                    t.DNE(13, R, 9, 1),
                    t.SS7(14),
                    t.EFF(15, '\n        '),
                    t.j41(16, 'div', 4),
                    t.EFF(17, '\n          '),
                    t.j41(18, 'label', 5),
                    t.EFF(19, 'Type'),
                    t.k0s(),
                    t.EFF(20, '\n          '),
                    t.j41(21, 'select', 6),
                    t.EFF(22, '\n            '),
                    t.nrm(23, 'option', 7),
                    t.EFF(24, '\n            '),
                    t.Z7z(25, O, 4, 3, null, null, t.Vm6),
                    t.k0s(),
                    t.EFF(27, '\n          '),
                    t.DNE(28, v, 5, 1),
                    t.k0s(),
                    t.EFF(29, '\n\n        '),
                    t.SS7(30),
                    t.EFF(31, '\n        '),
                    t.j41(32, 'div', 4),
                    t.EFF(33, '\n          '),
                    t.j41(34, 'label', 8),
                    t.EFF(35, 'Url'),
                    t.k0s(),
                    t.EFF(36, '\n          '),
                    t.nrm(37, 'input', 9),
                    t.EFF(38, '\n          '),
                    t.DNE(39, p, 5, 1),
                    t.k0s(),
                    t.EFF(40, '\n\n        '),
                    t.j41(41, 'div', 4),
                    t.EFF(42, '\n          '),
                    t.j41(43, 'label', 10),
                    t.EFF(44, 'Society'),
                    t.k0s(),
                    t.EFF(45, '\n          '),
                    t.j41(46, 'select', 11),
                    t.EFF(47, '\n            '),
                    t.nrm(48, 'option', 7),
                    t.EFF(49, '\n            '),
                    t.Z7z(50, _, 4, 2, null, null, t.Vm6),
                    t.k0s(),
                    t.EFF(52, '\n        '),
                    t.k0s(),
                    t.EFF(53, '\n      '),
                    t.k0s(),
                    t.EFF(54, '\n\n      '),
                    t.j41(55, 'div'),
                    t.EFF(56, '\n        '),
                    t.j41(57, 'button', 12),
                    t.bIt('click', function () {
                      return t.eBV(l), t.Njj(c.previousState());
                    }),
                    t.EFF(58, '\n          '),
                    t.nrm(59, 'fa-icon', 13),
                    t.EFF(60, '\xa0'),
                    t.j41(61, 'span'),
                    t.EFF(62, 'Cancel'),
                    t.k0s(),
                    t.EFF(63, '\n        '),
                    t.k0s(),
                    t.EFF(64, '\n\n        '),
                    t.j41(65, 'button', 14),
                    t.EFF(66, '\n          '),
                    t.nrm(67, 'fa-icon', 15),
                    t.EFF(68, '\xa0'),
                    t.j41(69, 'span'),
                    t.EFF(70, 'Save'),
                    t.k0s(),
                    t.EFF(71, '\n        '),
                    t.k0s(),
                    t.EFF(72, '\n      '),
                    t.k0s(),
                    t.EFF(73, '\n    '),
                    t.k0s(),
                    t.EFF(74, '\n  '),
                    t.k0s(),
                    t.EFF(75, '\n'),
                    t.k0s(),
                    t.EFF(76, '\n');
                }
                if (2 & o) {
                  t.R7$(4), t.Y8G('formGroup', c.editForm), t.R7$(9), t.vxM(null !== c.editForm.controls.id.value ? 13 : -1);
                  const l = c.editForm.get('type');
                  t.R7$(10),
                    t.Y8G('ngValue', null),
                    t.R7$(2),
                    t.Dyx(c.socialMediaPlatformValues),
                    t.R7$(3),
                    t.vxM(l.invalid && (l.dirty || l.touched) ? 28 : -1);
                  const d = c.editForm.get('url');
                  t.R7$(11),
                    t.vxM(d.invalid && (d.dirty || d.touched) ? 39 : -1),
                    t.R7$(7),
                    t.Y8G('compareWith', c.compareSociety),
                    t.R7$(2),
                    t.Y8G('ngValue', null),
                    t.R7$(2),
                    t.Dyx(c.societiesSharedCollection),
                    t.R7$(15),
                    t.Y8G('disabled', c.editForm.invalid || c.isSaving);
                }
              },
              dependencies: [D.A, r.aY, A.U, s.YN, s.qT, s.xH, s.y7, s.me, s.Q0, s.wz, s.BC, s.cb, s.X1, s.j4, s.JD],
              encapsulation: 2,
            });
          }
        }
        return a;
      })();
    },
    8610: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { SocietyFeedbackUpdateComponent: () => _ });
      var t = i(4438),
        C = i(4937),
        M = i(980),
        S = i(6354),
        D = i(9543),
        s = i(9417),
        j = i(5602),
        k = i(3403),
        m = i(7522),
        E = i(3596),
        r = i(1036),
        A = i(9702);
      let $ = (() => {
        class F {
          createSocietyFeedbackFormGroup(n = { id: null }) {
            const e = this.convertSocietyFeedbackToSocietyFeedbackRawValue({ ...this.getFormDefaults(), ...n });
            return new s.gE({
              id: new s.MJ({ value: e.id, disabled: !0 }, { nonNullable: !0, validators: [s.k0.required] }),
              comment: new s.MJ(e.comment),
              rating: new s.MJ(e.rating, { validators: [s.k0.required] }),
              createdDate: new s.MJ(e.createdDate),
              society: new s.MJ(e.society),
            });
          }
          getSocietyFeedback(n) {
            return this.convertSocietyFeedbackRawValueToSocietyFeedback(n.getRawValue());
          }
          resetForm(n, e) {
            const o = this.convertSocietyFeedbackToSocietyFeedbackRawValue({ ...this.getFormDefaults(), ...e });
            n.reset({ ...o, id: { value: o.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, createdDate: (0, r.A)() };
          }
          convertSocietyFeedbackRawValueToSocietyFeedback(n) {
            return { ...n, createdDate: (0, r.A)(n.createdDate, A.B) };
          }
          convertSocietyFeedbackToSocietyFeedbackRawValue(n) {
            return { ...n, createdDate: n.createdDate ? n.createdDate.format(A.B) : void 0 };
          }
          static {
            this.ɵfac = function (e) {
              return new (e || F)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: F, factory: F.ɵfac, providedIn: 'root' });
          }
        }
        return F;
      })();
      var R = i(60),
        O = i(651);
      function U(F, a) {
        1 & F &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n            '),
          t.j41(3, 'label', 19),
          t.EFF(4, 'ID'),
          t.k0s(),
          t.EFF(5, '\n            '),
          t.nrm(6, 'input', 20),
          t.EFF(7, '\n          '),
          t.k0s(),
          t.EFF(8, '\n        ')),
          2 & F && (t.R7$(6), t.Y8G('readonly', !0));
      }
      function v(F, a) {
        1 & F &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 22),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function T(F, a) {
        if (
          (1 & F &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, v, 4, 0),
            t.j41(4, 'small', 21),
            t.EFF(5, 'This field should be a number.'),
            t.k0s(),
            t.EFF(6, '\n            '),
            t.k0s(),
            t.EFF(7, '\n          ')),
          2 & F)
        ) {
          let n, e;
          const o = t.XpG();
          t.R7$(3),
            t.vxM(null != (n = o.editForm.get('rating')) && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.Y8G('hidden', !(null != (e = o.editForm.get('rating')) && null != e.errors && e.errors.number));
        }
      }
      function p(F, a) {
        if ((1 & F && (t.EFF(0, '\n              '), t.j41(1, 'option', 14), t.EFF(2), t.k0s(), t.EFF(3, '\n            ')), 2 & F)) {
          const n = a.$implicit;
          t.R7$(), t.Y8G('ngValue', n), t.R7$(), t.JRh(n.id);
        }
      }
      let _ = (() => {
        class F {
          constructor() {
            (this.isSaving = !1),
              (this.societyFeedback = null),
              (this.societiesSharedCollection = []),
              (this.dataUtils = (0, t.WQX)(k.G)),
              (this.eventManager = (0, t.WQX)(j.E)),
              (this.societyFeedbackService = (0, t.WQX)(E.$)),
              (this.societyFeedbackFormService = (0, t.WQX)($)),
              (this.societyService = (0, t.WQX)(m.m)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.compareSociety = (n, e) => this.societyService.compareSociety(n, e));
          }
          ngOnInit() {
            (this.editForm = this.societyFeedbackFormService.createSocietyFeedbackFormGroup()),
              this.activatedRoute.data.subscribe(({ societyFeedback: n }) => {
                (this.societyFeedback = n), n && this.updateForm(n), this.loadRelationshipsOptions();
              });
          }
          byteSize(n) {
            return this.dataUtils.byteSize(n);
          }
          openFile(n, e) {
            this.dataUtils.openFile(n, e);
          }
          setFileData(n, e, o) {
            this.dataUtils
              .loadFileToForm(n, this.editForm, e, o)
              .subscribe({ error: c => this.eventManager.broadcast(new j.S('teamproject24App.error', { message: c.message })) });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const n = this.societyFeedbackFormService.getSocietyFeedback(this.editForm);
            (null !== n.id ? this.societyFeedbackService.update(n) : this.societyFeedbackService.create(n))
              .pipe((0, M.j)(() => (this.isSaving = !1)))
              .subscribe({ next: () => this.previousState(), error() {} });
          }
          updateForm(n) {
            (this.societyFeedback = n),
              this.societyFeedbackFormService.resetForm(this.editForm, n),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                n.society,
              ));
          }
          loadRelationshipsOptions() {
            this.societyService
              .query({ page: 0, size: 1e3, sort: ['title,asc'] })
              .pipe(
                (0, S.T)(n => {
                  const e = n.body;
                  return Array.isArray(e) ? e : e && 'object' == typeof e && 'content' in e && Array.isArray(e.content) ? e.content : [];
                }),
                (0, S.T)(n => this.societyService.addSocietyToCollectionIfMissing(n, this.societyFeedback?.society)),
              )
              .subscribe(n => (this.societiesSharedCollection = n));
          }
          static {
            this.ɵfac = function (e) {
              return new (e || F)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: F,
              selectors: [['jhi-society-feedback-update']],
              standalone: !0,
              features: [t.aNF],
              decls: 80,
              vars: 6,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-society-feedback-heading', 'data-cy', 'SocietyFeedbackCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_comment', 1, 'form-label'],
                ['name', 'comment', 'id', 'field_comment', 'data-cy', 'comment', 'formControlName', 'comment', 1, 'form-control'],
                ['for', 'field_rating', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'rating',
                  'id',
                  'field_rating',
                  'data-cy',
                  'rating',
                  'formControlName',
                  'rating',
                  1,
                  'form-control',
                ],
                ['for', 'field_createdDate', 1, 'form-label'],
                [1, 'd-flex'],
                [
                  'id',
                  'field_createdDate',
                  'data-cy',
                  'createdDate',
                  'type',
                  'datetime-local',
                  'name',
                  'createdDate',
                  'formControlName',
                  'createdDate',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_society', 1, 'form-label'],
                [
                  'id',
                  'field_society',
                  'data-cy',
                  'society',
                  'name',
                  'society',
                  'formControlName',
                  'society',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                [3, 'ngValue'],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                ['for', 'field_id', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'id',
                  'id',
                  'field_id',
                  'data-cy',
                  'id',
                  'formControlName',
                  'id',
                  1,
                  'form-control',
                  3,
                  'readonly',
                ],
                [1, 'form-text', 'text-danger', 3, 'hidden'],
                [1, 'form-text', 'text-danger'],
              ],
              template: function (e, o) {
                if (1 & e) {
                  const c = t.RV6();
                  t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'form', 2),
                    t.bIt('ngSubmit', function () {
                      return t.eBV(c), t.Njj(o.save());
                    }),
                    t.EFF(5, '\n      '),
                    t.j41(6, 'h2', 3),
                    t.EFF(7, 'Create or edit a Society Feedback'),
                    t.k0s(),
                    t.EFF(8, '\n\n      '),
                    t.j41(9, 'div'),
                    t.EFF(10, '\n        '),
                    t.nrm(11, 'jhi-alert-error'),
                    t.EFF(12, '\n\n        '),
                    t.DNE(13, U, 9, 1),
                    t.j41(14, 'div', 4),
                    t.EFF(15, '\n          '),
                    t.j41(16, 'label', 5),
                    t.EFF(17, 'Comment'),
                    t.k0s(),
                    t.EFF(18, '\n          '),
                    t.nrm(19, 'textarea', 6),
                    t.EFF(20, '\n        '),
                    t.k0s(),
                    t.EFF(21, '\n\n        '),
                    t.SS7(22),
                    t.EFF(23, '\n        '),
                    t.j41(24, 'div', 4),
                    t.EFF(25, '\n          '),
                    t.j41(26, 'label', 7),
                    t.EFF(27, 'Rating'),
                    t.k0s(),
                    t.EFF(28, '\n          '),
                    t.nrm(29, 'input', 8),
                    t.EFF(30, '\n          '),
                    t.DNE(31, T, 8, 2),
                    t.k0s(),
                    t.EFF(32, '\n\n        '),
                    t.j41(33, 'div', 4),
                    t.EFF(34, '\n          '),
                    t.j41(35, 'label', 9),
                    t.EFF(36, 'Created Date'),
                    t.k0s(),
                    t.EFF(37, '\n          '),
                    t.j41(38, 'div', 10),
                    t.EFF(39, '\n            '),
                    t.nrm(40, 'input', 11),
                    t.EFF(41, '\n          '),
                    t.k0s(),
                    t.EFF(42, '\n        '),
                    t.k0s(),
                    t.EFF(43, '\n\n        '),
                    t.j41(44, 'div', 4),
                    t.EFF(45, '\n          '),
                    t.j41(46, 'label', 12),
                    t.EFF(47, 'Society'),
                    t.k0s(),
                    t.EFF(48, '\n          '),
                    t.j41(49, 'select', 13),
                    t.EFF(50, '\n            '),
                    t.nrm(51, 'option', 14),
                    t.EFF(52, '\n            '),
                    t.Z7z(53, p, 4, 2, null, null, t.Vm6),
                    t.k0s(),
                    t.EFF(55, '\n        '),
                    t.k0s(),
                    t.EFF(56, '\n      '),
                    t.k0s(),
                    t.EFF(57, '\n\n      '),
                    t.j41(58, 'div'),
                    t.EFF(59, '\n        '),
                    t.j41(60, 'button', 15),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(o.previousState());
                    }),
                    t.EFF(61, '\n          '),
                    t.nrm(62, 'fa-icon', 16),
                    t.EFF(63, '\xa0'),
                    t.j41(64, 'span'),
                    t.EFF(65, 'Cancel'),
                    t.k0s(),
                    t.EFF(66, '\n        '),
                    t.k0s(),
                    t.EFF(67, '\n\n        '),
                    t.j41(68, 'button', 17),
                    t.EFF(69, '\n          '),
                    t.nrm(70, 'fa-icon', 18),
                    t.EFF(71, '\xa0'),
                    t.j41(72, 'span'),
                    t.EFF(73, 'Save'),
                    t.k0s(),
                    t.EFF(74, '\n        '),
                    t.k0s(),
                    t.EFF(75, '\n      '),
                    t.k0s(),
                    t.EFF(76, '\n    '),
                    t.k0s(),
                    t.EFF(77, '\n  '),
                    t.k0s(),
                    t.EFF(78, '\n'),
                    t.k0s(),
                    t.EFF(79, '\n');
                }
                if (2 & e) {
                  t.R7$(4), t.Y8G('formGroup', o.editForm), t.R7$(9), t.vxM(null !== o.editForm.controls.id.value ? 13 : -1);
                  const c = o.editForm.get('rating');
                  t.R7$(18),
                    t.vxM(c.invalid && (c.dirty || c.touched) ? 31 : -1),
                    t.R7$(18),
                    t.Y8G('compareWith', o.compareSociety),
                    t.R7$(2),
                    t.Y8G('ngValue', null),
                    t.R7$(2),
                    t.Dyx(o.societiesSharedCollection),
                    t.R7$(15),
                    t.Y8G('disabled', o.editForm.invalid || o.isSaving);
                }
              },
              dependencies: [D.A, R.aY, O.U, s.YN, s.qT, s.xH, s.y7, s.me, s.Q0, s.wz, s.BC, s.cb, s.X1, s.j4, s.JD],
              encapsulation: 2,
            });
          }
        }
        return F;
      })();
    },
    9829: (L, b, i) => {
      'use strict';
      i.d(b, { L: () => E });
      var t = i(4438),
        C = i(9417),
        M = i(9149),
        S = i(9543),
        D = i(6160),
        s = i(7522),
        j = i(60),
        k = i(651);
      function m(r, A) {
        if (1 & r) {
          const $ = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'form', 0),
            t.bIt('ngSubmit', function () {
              t.eBV($);
              const O = t.XpG();
              return t.Njj(O.confirmDelete(O.society.id));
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
              t.eBV($);
              const O = t.XpG();
              return t.Njj(O.cancel());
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
        if (2 & r) {
          const $ = t.XpG();
          t.R7$(14), t.SpI('Are you sure you want to delete Society ', $.society.id, '?');
        }
      }
      let E = (() => {
        class r {
          constructor() {
            (this.societyService = (0, t.WQX)(s.m)), (this.activeModal = (0, t.WQX)(M.Lw));
          }
          cancel() {
            this.activeModal.dismiss();
          }
          confirmDelete($) {
            this.societyService.delete($).subscribe(() => {
              this.activeModal.close(D.zK);
            });
          }
          static {
            this.ɵfac = function (R) {
              return new (R || r)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: r,
              selectors: [['ng-component']],
              standalone: !0,
              features: [t.aNF],
              decls: 1,
              vars: 1,
              consts: [
                ['name', 'deleteForm', 3, 'ngSubmit'],
                [1, 'modal-header'],
                ['data-cy', 'societyDeleteDialogHeading', 1, 'modal-title'],
                [1, 'modal-body'],
                ['id', 'jhi-delete-society-heading'],
                [1, 'modal-footer'],
                ['type', 'button', 'data-dismiss', 'modal', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['id', 'jhi-confirm-delete-society', 'data-cy', 'entityConfirmDeleteButton', 'type', 'submit', 1, 'btn', 'btn-danger'],
                ['icon', 'times'],
              ],
              template: function (R, O) {
                1 & R && t.DNE(0, m, 37, 1), 2 & R && t.vxM(O.society ? 0 : -1);
              },
              dependencies: [S.A, j.aY, k.U, C.YN, C.qT, C.cb, C.cV],
              encapsulation: 2,
            });
          }
        }
        return r;
      })();
    },
    2093: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { SocietyComponent: () => F });
      var t = i(4438),
        C = i(4937),
        M = i(4572),
        S = i(8141),
        D = i(9149),
        s = i(9543),
        j = i(5535),
        k = i(9417),
        m = i(6160),
        E = i(3403),
        r = i(7522),
        A = i(9829),
        $ = i(177),
        R = i(60);
      const O = () => ['/society/new'],
        U = a => ['/society-admin', a],
        v = a => ['/society', a, 'edit'];
      function T(a, n) {
        1 & a && (t.qex(0), t.EFF(1, '\n  '), t.j41(2, 'div', 7), t.EFF(3, 'No societies found'), t.k0s(), t.EFF(4, '\n'), t.bVm());
      }
      function p(a, n) {
        if (1 & a) {
          const e = t.RV6();
          t.j41(0, 'tr'),
            t.EFF(1, '\n          '),
            t.j41(2, 'td'),
            t.EFF(3),
            t.k0s(),
            t.EFF(4, '\n          '),
            t.j41(5, 'td', 10),
            t.EFF(6),
            t.k0s(),
            t.EFF(7, '\n          '),
            t.j41(8, 'td', 10),
            t.EFF(9),
            t.k0s(),
            t.EFF(10, '\n          '),
            t.j41(11, 'td'),
            t.EFF(12),
            t.k0s(),
            t.EFF(13, '\n          '),
            t.j41(14, 'td', 11),
            t.EFF(15, '\n            '),
            t.j41(16, 'div', 13),
            t.EFF(17, '\n              '),
            t.j41(18, 'button', 14),
            t.EFF(19, 'SOCIETY ADMIN PAGE'),
            t.k0s(),
            t.EFF(20, '\n              '),
            t.j41(21, 'button', 14),
            t.EFF(22, 'EDIT'),
            t.k0s(),
            t.EFF(23, '\n              '),
            t.j41(24, 'button', 15),
            t.bIt('click', function () {
              const c = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.delete(c));
            }),
            t.EFF(25, 'DELETE'),
            t.k0s(),
            t.EFF(26, '\n            '),
            t.k0s(),
            t.EFF(27, '\n          '),
            t.k0s(),
            t.EFF(28, '\n        '),
            t.k0s();
        }
        if (2 & a) {
          const e = n.$implicit;
          t.R7$(3),
            t.JRh(e.title),
            t.R7$(3),
            t.JRh(e.email),
            t.R7$(3),
            t.JRh(e.active ? 'Yes' : 'No'),
            t.R7$(3),
            t.JRh(e.category),
            t.R7$(6),
            t.Y8G('routerLink', t.eq3(6, U, e.id)),
            t.R7$(3),
            t.Y8G('routerLink', t.eq3(8, v, e.id));
        }
      }
      function _(a, n) {
        if (
          (1 & a &&
            (t.qex(0),
            t.EFF(1, '\n  '),
            t.j41(2, 'div', 8),
            t.EFF(3, '\n    '),
            t.j41(4, 'table', 9),
            t.EFF(5, '\n      '),
            t.j41(6, 'thead'),
            t.EFF(7, '\n        '),
            t.j41(8, 'tr'),
            t.EFF(9, '\n          '),
            t.j41(10, 'th'),
            t.EFF(11, 'Title'),
            t.k0s(),
            t.EFF(12, '\n          '),
            t.j41(13, 'th', 10),
            t.EFF(14, 'Email'),
            t.k0s(),
            t.EFF(15, '\n          '),
            t.j41(16, 'th', 10),
            t.EFF(17, 'Active'),
            t.k0s(),
            t.EFF(18, '\n          '),
            t.j41(19, 'th'),
            t.EFF(20, 'Category'),
            t.k0s(),
            t.EFF(21, '\n          '),
            t.j41(22, 'th', 11),
            t.EFF(23, 'Actions'),
            t.k0s(),
            t.EFF(24, '\n        '),
            t.k0s(),
            t.EFF(25, '\n      '),
            t.k0s(),
            t.EFF(26, '\n      '),
            t.j41(27, 'tbody'),
            t.EFF(28, '\n        '),
            t.DNE(29, p, 29, 10, 'tr', 12),
            t.EFF(30, '\n      '),
            t.k0s(),
            t.EFF(31, '\n    '),
            t.k0s(),
            t.EFF(32, '\n  '),
            t.k0s(),
            t.EFF(33, '\n'),
            t.bVm()),
          2 & a)
        ) {
          const e = t.XpG();
          t.R7$(29), t.Y8G('ngForOf', e.societies)('ngForTrackBy', e.trackId);
        }
      }
      let F = (() => {
        class a {
          constructor() {
            (this.societies = []),
              (this.isLoading = !1),
              (this.sortState = (0, j.qb)({})),
              (this.router = (0, t.WQX)(C.Ix)),
              (this.societyService = (0, t.WQX)(r.m)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.sortService = (0, t.WQX)(j.ay)),
              (this.dataUtils = (0, t.WQX)(E.G)),
              (this.modalService = (0, t.WQX)(D.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = (e, o) => this.societyService.getSocietyIdentifier(o));
          }
          ngOnInit() {
            this.subscription = (0, M.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, S.M)(([e, o]) => {
                  const c = e.get(m.fv) ?? o[m.k7];
                  this.sortState.set(this.sortService.parseSortParam(c)), this.load();
                }),
              )
              .subscribe();
          }
          ngOnDestroy() {
            this.subscription.unsubscribe();
          }
          byteSize(e) {
            return this.dataUtils.byteSize(e);
          }
          openFile(e, o) {
            this.dataUtils.openFile(e, o);
          }
          delete(e) {
            const o = this.modalService.open(A.L, { size: 'lg', backdrop: 'static' });
            (o.componentInstance.society = e),
              o.closed
                .pipe(
                  (0, S.M)(c => {
                    c === m.zK && this.load();
                  }),
                )
                .subscribe();
          }
          load() {
            this.queryBackend().subscribe({ next: e => this.onResponseSuccess(e) });
          }
          navigateToWithComponentValues(e) {
            const o = { sort: this.sortService.buildSortParam(e) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: o });
            });
          }
          queryBackend() {
            this.isLoading = !0;
            const e = { page: 0, size: 1e3, sort: this.sortService.buildSortParam(this.sortState()) };
            return this.societyService.query(e).pipe((0, S.M)(() => (this.isLoading = !1)));
          }
          onResponseSuccess(e) {
            const o = e.body;
            let c = [];
            Array.isArray(o)
              ? (c = o)
              : Array.isArray(o.content)
                ? (c = o.content)
                : console.warn('Unexpected /api/societies response format', o);
            const { predicate: l, order: d } = this.sortState();
            this.societies = l && d ? c.sort(this.sortService.startSort({ predicate: l, order: d })) : c;
          }
          static {
            this.ɵfac = function (o) {
              return new (o || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-society']],
              standalone: !0,
              features: [t.aNF],
              decls: 20,
              vars: 6,
              consts: [
                [1, 'toolbar', 'd-flex', 'justify-content-between', 'align-items-center', 'mb-3'],
                [1, 'button-group'],
                [1, 'btn', 'btn-secondary', 3, 'click', 'disabled'],
                ['icon', 'sync', 3, 'animation'],
                [1, 'btn', 'btn-primary', 3, 'routerLink'],
                ['icon', 'plus'],
                [4, 'ngIf'],
                ['id', 'no-result', 1, 'alert', 'alert-warning'],
                [1, 'table-responsive'],
                [1, 'table', 'admin-table'],
                [1, 'd-none', 'd-md-table-cell'],
                [1, 'text-end'],
                [4, 'ngFor', 'ngForOf', 'ngForTrackBy'],
                [1, 'btn-group'],
                ['type', 'button', 1, 'btn', 'btn-edit', 3, 'routerLink'],
                ['type', 'button', 1, 'btn', 'btn-delete', 3, 'click'],
              ],
              template: function (o, c) {
                1 & o &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'div', 1),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'button', 2),
                  t.bIt('click', function () {
                    return c.load();
                  }),
                  t.EFF(5, '\n      '),
                  t.nrm(6, 'fa-icon', 3),
                  t.EFF(7, '\n      Refresh\n    '),
                  t.k0s(),
                  t.EFF(8, '\n    '),
                  t.j41(9, 'button', 4),
                  t.EFF(10, '\n      '),
                  t.nrm(11, 'fa-icon', 5),
                  t.EFF(12, '\n      Create New Society\n    '),
                  t.k0s(),
                  t.EFF(13, '\n  '),
                  t.k0s(),
                  t.EFF(14, '\n'),
                  t.k0s(),
                  t.EFF(15, '\n\n'),
                  t.DNE(16, T, 5, 0, 'ng-container', 6),
                  t.EFF(17, '\n\n'),
                  t.DNE(18, _, 34, 2, 'ng-container', 6),
                  t.EFF(19, '\n')),
                  2 & o &&
                    (t.R7$(4),
                    t.Y8G('disabled', c.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', c.isLoading ? 'spin' : void 0),
                    t.R7$(3),
                    t.Y8G('routerLink', t.lJ4(5, O)),
                    t.R7$(7),
                    t.Y8G('ngIf', 0 === c.societies.length),
                    t.R7$(2),
                    t.Y8G('ngIf', c.societies.length > 0));
              },
              dependencies: [C.iI, C.Wk, k.YN, s.A, $.Sq, $.bT, R.aY],
            });
          }
        }
        return a;
      })();
    },
    7522: (L, b, i) => {
      'use strict';
      i.d(b, { m: () => s });
      var t = i(4438),
        C = i(1626),
        M = i(8768),
        S = i(9601),
        D = i(6404);
      let s = (() => {
        class j {
          constructor() {
            (this.http = (0, t.WQX)(C.Qq)),
              (this.applicationConfigService = (0, t.WQX)(S.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/societies')),
              (this.teamProUserSearchUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users/search')),
              (this.societyMembershipAdminUrl = this.applicationConfigService.getEndpointFor('api/society-memberships/society'));
          }
          create(m) {
            return this.http.post(this.resourceUrl, m, { observe: 'response' });
          }
          update(m) {
            return this.http.put(`${this.resourceUrl}/${this.getSocietyIdentifier(m)}`, m, { observe: 'response' });
          }
          getRandomSociety() {
            return this.http.get(`${this.resourceUrl}/random`);
          }
          partialUpdate(m) {
            return this.http.patch(`${this.resourceUrl}/${this.getSocietyIdentifier(m)}`, m, { observe: 'response' });
          }
          find(m) {
            return this.http.get(`${this.resourceUrl}/${m}`, { observe: 'response' });
          }
          query(m) {
            const E = (0, D.$)(m);
            return this.http.get(this.resourceUrl, { params: E, observe: 'response' });
          }
          delete(m) {
            return this.http.delete(`${this.resourceUrl}/${m}`, { observe: 'response' });
          }
          getSocietyIdentifier(m) {
            return m.id;
          }
          compareSociety(m, E) {
            return m && E ? this.getSocietyIdentifier(m) === this.getSocietyIdentifier(E) : m === E;
          }
          addSocietyToCollectionIfMissing(m, ...E) {
            const r = E.filter(M.W);
            if (r.length > 0) {
              const A = m.map(R => this.getSocietyIdentifier(R));
              return [
                ...r.filter(R => {
                  const O = this.getSocietyIdentifier(R);
                  return !A.includes(O) && (A.push(O), !0);
                }),
                ...m,
              ];
            }
            return m;
          }
          searchUsers(m) {
            return this.http.get(`${this.teamProUserSearchUrl}/${m}`, { observe: 'response' });
          }
          getSocietyAdmins(m) {
            return this.http.get(`${this.societyMembershipAdminUrl}/${m}/admins`, { observe: 'response' });
          }
          addSocietyAdmin(m, E) {
            return this.http.post(`${this.societyMembershipAdminUrl}/${m}/admins/${E}`, {}, { observe: 'response' });
          }
          removeSocietyAdmin(m, E) {
            return this.http.delete(`${this.societyMembershipAdminUrl}/${m}/admins/${E}`, { observe: 'response' });
          }
          static {
            this.ɵfac = function (E) {
              return new (E || j)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: j, factory: j.ɵfac, providedIn: 'root' });
          }
        }
        return j;
      })();
    },
    2973: (L, b, i) => {
      'use strict';
      i.r(b), i.d(b, { TagUpdateComponent: () => _ });
      var t = i(4438),
        C = i(4937),
        M = i(980),
        S = i(6354),
        D = i(9543),
        s = i(9417),
        j = i(7522),
        k = i(8338),
        m = i(1036),
        E = i(9702);
      let r = (() => {
        class F {
          createTagFormGroup(n = { id: null }) {
            const e = this.convertTagToTagRawValue({ ...this.getFormDefaults(), ...n });
            return new s.gE({
              id: new s.MJ({ value: e.id, disabled: !0 }, { nonNullable: !0, validators: [s.k0.required] }),
              label: new s.MJ(e.label, { validators: [s.k0.required] }),
              createdAt: new s.MJ(e.createdAt, { validators: [s.k0.required] }),
              lastUpdatedAt: new s.MJ(e.lastUpdatedAt),
              question: new s.MJ(e.question),
              societies: new s.MJ(e.societies ?? []),
            });
          }
          getTag(n) {
            return this.convertTagRawValueToTag(n.getRawValue());
          }
          resetForm(n, e) {
            const o = this.convertTagToTagRawValue({ ...this.getFormDefaults(), ...e });
            n.reset({ ...o, id: { value: o.id, disabled: !0 } });
          }
          getFormDefaults() {
            const n = (0, m.A)();
            return { id: null, createdAt: n, lastUpdatedAt: n, societies: [] };
          }
          convertTagRawValueToTag(n) {
            return { ...n, createdAt: (0, m.A)(n.createdAt, E.B), lastUpdatedAt: (0, m.A)(n.lastUpdatedAt, E.B) };
          }
          convertTagToTagRawValue(n) {
            return {
              ...n,
              createdAt: n.createdAt ? n.createdAt.format(E.B) : void 0,
              lastUpdatedAt: n.lastUpdatedAt ? n.lastUpdatedAt.format(E.B) : void 0,
              societies: n.societies ?? [],
            };
          }
          static {
            this.ɵfac = function (e) {
              return new (e || F)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: F, factory: F.ɵfac, providedIn: 'root' });
          }
        }
        return F;
      })();
      var A = i(60),
        $ = i(651);
      function R(F, a) {
        1 & F &&
          (t.EFF(0, '\n          '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n            '),
          t.j41(3, 'label', 20),
          t.EFF(4, 'ID'),
          t.k0s(),
          t.EFF(5, '\n            '),
          t.nrm(6, 'input', 21),
          t.EFF(7, '\n          '),
          t.k0s(),
          t.EFF(8, '\n        ')),
          2 & F && (t.R7$(6), t.Y8G('readonly', !0));
      }
      function O(F, a) {
        1 & F &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 22),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function U(F, a) {
        if (
          (1 & F &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, O, 4, 0),
            t.k0s(),
            t.EFF(4, '\n          ')),
          2 & F)
        ) {
          let n;
          const e = t.XpG();
          t.R7$(3), t.vxM(null != (n = e.editForm.get('label')) && null != n.errors && n.errors.required ? 3 : -1);
        }
      }
      function v(F, a) {
        1 & F &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'small', 22),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n              '));
      }
      function T(F, a) {
        if (
          (1 & F &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'div'),
            t.EFF(2, '\n              '),
            t.DNE(3, v, 4, 0),
            t.j41(4, 'small', 23),
            t.EFF(5, 'This field should be a date and time.'),
            t.k0s(),
            t.EFF(6, '\n            '),
            t.k0s(),
            t.EFF(7, '\n          ')),
          2 & F)
        ) {
          let n, e;
          const o = t.XpG();
          t.R7$(3),
            t.vxM(null != (n = o.editForm.get('createdAt')) && null != n.errors && n.errors.required ? 3 : -1),
            t.R7$(),
            t.Y8G('hidden', !(null != (e = o.editForm.get('createdAt')) && null != e.errors && e.errors.datetimelocal));
        }
      }
      function p(F, a) {
        if ((1 & F && (t.EFF(0, '\n              '), t.j41(1, 'option', 24), t.EFF(2), t.k0s(), t.EFF(3, '\n            ')), 2 & F)) {
          const n = a.$implicit;
          t.R7$(), t.Y8G('ngValue', n), t.R7$(), t.JRh(n.id);
        }
      }
      let _ = (() => {
        class F {
          constructor() {
            (this.isSaving = !1),
              (this.tag = null),
              (this.societiesSharedCollection = []),
              (this.tagService = (0, t.WQX)(k.w)),
              (this.tagFormService = (0, t.WQX)(r)),
              (this.societyService = (0, t.WQX)(j.m)),
              (this.activatedRoute = (0, t.WQX)(C.nX)),
              (this.editForm = this.tagFormService.createTagFormGroup()),
              (this.compareSociety = (n, e) => this.societyService.compareSociety(n, e));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ tag: n }) => {
              (this.tag = n), n && this.updateForm(n), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const n = this.tagFormService.getTag(this.editForm);
            this.subscribeToSaveResponse(null !== n.id ? this.tagService.update(n) : this.tagService.create(n));
          }
          subscribeToSaveResponse(n) {
            n.pipe((0, M.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(n) {
            (this.tag = n),
              this.tagFormService.resetForm(this.editForm, n),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                ...(n.societies ?? []),
              ));
          }
          loadRelationshipsOptions() {
            this.societyService
              .query()
              .pipe((0, S.T)(n => n.body ?? []))
              .pipe((0, S.T)(n => this.societyService.addSocietyToCollectionIfMissing(n, ...(this.tag?.societies ?? []))))
              .subscribe(n => (this.societiesSharedCollection = n));
          }
          static {
            this.ɵfac = function (e) {
              return new (e || F)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: F,
              selectors: [['jhi-tag-update']],
              standalone: !0,
              features: [t.aNF],
              decls: 92,
              vars: 6,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-tag-heading', 'data-cy', 'TagCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_label', 1, 'form-label'],
                ['type', 'text', 'name', 'label', 'id', 'field_label', 'data-cy', 'label', 'formControlName', 'label', 1, 'form-control'],
                ['for', 'field_createdAt', 1, 'form-label'],
                [1, 'd-flex'],
                [
                  'id',
                  'field_createdAt',
                  'data-cy',
                  'createdAt',
                  'type',
                  'datetime-local',
                  'name',
                  'createdAt',
                  'formControlName',
                  'createdAt',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_lastUpdatedAt', 1, 'form-label'],
                [
                  'id',
                  'field_lastUpdatedAt',
                  'data-cy',
                  'lastUpdatedAt',
                  'type',
                  'datetime-local',
                  'name',
                  'lastUpdatedAt',
                  'formControlName',
                  'lastUpdatedAt',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_question', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'question',
                  'id',
                  'field_question',
                  'data-cy',
                  'question',
                  'formControlName',
                  'question',
                  1,
                  'form-control',
                ],
                ['for', 'field_societies'],
                [
                  'id',
                  'field_societies',
                  'data-cy',
                  'societies',
                  'multiple',
                  '',
                  'name',
                  'societies',
                  'formControlName',
                  'societies',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                ['for', 'field_id', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'id',
                  'id',
                  'field_id',
                  'data-cy',
                  'id',
                  'formControlName',
                  'id',
                  1,
                  'form-control',
                  3,
                  'readonly',
                ],
                [1, 'form-text', 'text-danger'],
                [1, 'form-text', 'text-danger', 3, 'hidden'],
                [3, 'ngValue'],
              ],
              template: function (e, o) {
                if (1 & e) {
                  const c = t.RV6();
                  t.j41(0, 'div', 0),
                    t.EFF(1, '\n  '),
                    t.j41(2, 'div', 1),
                    t.EFF(3, '\n    '),
                    t.j41(4, 'form', 2),
                    t.bIt('ngSubmit', function () {
                      return t.eBV(c), t.Njj(o.save());
                    }),
                    t.EFF(5, '\n      '),
                    t.j41(6, 'h2', 3),
                    t.EFF(7, 'Create or edit a Tag'),
                    t.k0s(),
                    t.EFF(8, '\n\n      '),
                    t.j41(9, 'div'),
                    t.EFF(10, '\n        '),
                    t.nrm(11, 'jhi-alert-error'),
                    t.EFF(12, '\n\n        '),
                    t.DNE(13, R, 9, 1),
                    t.SS7(14),
                    t.EFF(15, '\n        '),
                    t.j41(16, 'div', 4),
                    t.EFF(17, '\n          '),
                    t.j41(18, 'label', 5),
                    t.EFF(19, 'Label'),
                    t.k0s(),
                    t.EFF(20, '\n          '),
                    t.nrm(21, 'input', 6),
                    t.EFF(22, '\n          '),
                    t.DNE(23, U, 5, 1),
                    t.k0s(),
                    t.EFF(24, '\n\n        '),
                    t.SS7(25),
                    t.EFF(26, '\n        '),
                    t.j41(27, 'div', 4),
                    t.EFF(28, '\n          '),
                    t.j41(29, 'label', 7),
                    t.EFF(30, 'Created At'),
                    t.k0s(),
                    t.EFF(31, '\n          '),
                    t.j41(32, 'div', 8),
                    t.EFF(33, '\n            '),
                    t.nrm(34, 'input', 9),
                    t.EFF(35, '\n          '),
                    t.k0s(),
                    t.EFF(36, '\n          '),
                    t.DNE(37, T, 8, 2),
                    t.k0s(),
                    t.EFF(38, '\n\n        '),
                    t.j41(39, 'div', 4),
                    t.EFF(40, '\n          '),
                    t.j41(41, 'label', 10),
                    t.EFF(42, 'Last Updated At'),
                    t.k0s(),
                    t.EFF(43, '\n          '),
                    t.j41(44, 'div', 8),
                    t.EFF(45, '\n            '),
                    t.nrm(46, 'input', 11),
                    t.EFF(47, '\n          '),
                    t.k0s(),
                    t.EFF(48, '\n        '),
                    t.k0s(),
                    t.EFF(49, '\n\n        '),
                    t.j41(50, 'div', 4),
                    t.EFF(51, '\n          '),
                    t.j41(52, 'label', 12),
                    t.EFF(53, 'Question'),
                    t.k0s(),
                    t.EFF(54, '\n          '),
                    t.nrm(55, 'input', 13),
                    t.EFF(56, '\n        '),
                    t.k0s(),
                    t.EFF(57, '\n\n        '),
                    t.j41(58, 'div', 4),
                    t.EFF(59, '\n          '),
                    t.j41(60, 'label', 14),
                    t.EFF(61, 'Societies'),
                    t.k0s(),
                    t.EFF(62, '\n          '),
                    t.j41(63, 'select', 15),
                    t.EFF(64, '\n            '),
                    t.Z7z(65, p, 4, 2, null, null, t.Vm6),
                    t.k0s(),
                    t.EFF(67, '\n        '),
                    t.k0s(),
                    t.EFF(68, '\n      '),
                    t.k0s(),
                    t.EFF(69, '\n\n      '),
                    t.j41(70, 'div'),
                    t.EFF(71, '\n        '),
                    t.j41(72, 'button', 16),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(o.previousState());
                    }),
                    t.EFF(73, '\n          '),
                    t.nrm(74, 'fa-icon', 17),
                    t.EFF(75, '\xa0'),
                    t.j41(76, 'span'),
                    t.EFF(77, 'Cancel'),
                    t.k0s(),
                    t.EFF(78, '\n        '),
                    t.k0s(),
                    t.EFF(79, '\n\n        '),
                    t.j41(80, 'button', 18),
                    t.EFF(81, '\n          '),
                    t.nrm(82, 'fa-icon', 19),
                    t.EFF(83, '\xa0'),
                    t.j41(84, 'span'),
                    t.EFF(85, 'Save'),
                    t.k0s(),
                    t.EFF(86, '\n        '),
                    t.k0s(),
                    t.EFF(87, '\n      '),
                    t.k0s(),
                    t.EFF(88, '\n    '),
                    t.k0s(),
                    t.EFF(89, '\n  '),
                    t.k0s(),
                    t.EFF(90, '\n'),
                    t.k0s(),
                    t.EFF(91, '\n');
                }
                if (2 & e) {
                  t.R7$(4), t.Y8G('formGroup', o.editForm), t.R7$(9), t.vxM(null !== o.editForm.controls.id.value ? 13 : -1);
                  const c = o.editForm.get('label');
                  t.R7$(10), t.vxM(c.invalid && (c.dirty || c.touched) ? 23 : -1);
                  const l = o.editForm.get('createdAt');
                  t.R7$(14),
                    t.vxM(l.invalid && (l.dirty || l.touched) ? 37 : -1),
                    t.R7$(26),
                    t.Y8G('compareWith', o.compareSociety),
                    t.R7$(2),
                    t.Dyx(o.societiesSharedCollection),
                    t.R7$(15),
                    t.Y8G('disabled', o.editForm.invalid || o.isSaving);
                }
              },
              dependencies: [D.A, A.aY, $.U, s.YN, s.qT, s.xH, s.y7, s.me, s.Q0, s.W0, s.BC, s.cb, s.X1, s.j4, s.JD],
              encapsulation: 2,
            });
          }
        }
        return F;
      })();
    },
    7374: function (L) {
      L.exports = (function () {
        'use strict';
        var i = 6e4,
          t = 36e5,
          C = 'millisecond',
          M = 'second',
          S = 'minute',
          D = 'hour',
          s = 'day',
          j = 'week',
          k = 'month',
          m = 'quarter',
          E = 'year',
          r = 'date',
          A = 'Invalid Date',
          $ = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,
          R = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,
          O = {
            name: 'en',
            weekdays: 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'.split('_'),
            months: 'January_February_March_April_May_June_July_August_September_October_November_December'.split('_'),
            ordinal: function (l) {
              var d = ['th', 'st', 'nd', 'rd'],
                u = l % 100;
              return '[' + l + (d[(u - 20) % 10] || d[u] || d[0]) + ']';
            },
          },
          U = function (l, d, u) {
            var f = String(l);
            return !f || f.length >= d ? l : '' + Array(d + 1 - f.length).join(u) + l;
          },
          v = {
            s: U,
            z: function (l) {
              var d = -l.utcOffset(),
                u = Math.abs(d),
                f = Math.floor(u / 60),
                h = u % 60;
              return (d <= 0 ? '+' : '-') + U(f, 2, '0') + ':' + U(h, 2, '0');
            },
            m: function l(d, u) {
              if (d.date() < u.date()) return -l(u, d);
              var f = 12 * (u.year() - d.year()) + (u.month() - d.month()),
                h = d.clone().add(f, k),
                g = u - h < 0,
                y = d.clone().add(f + (g ? -1 : 1), k);
              return +(-(f + (u - h) / (g ? h - y : y - h)) || 0);
            },
            a: function (l) {
              return l < 0 ? Math.ceil(l) || 0 : Math.floor(l);
            },
            p: function (l) {
              return (
                { M: k, y: E, w: j, d: s, D: r, h: D, m: S, s: M, ms: C, Q: m }[l] ||
                String(l || '')
                  .toLowerCase()
                  .replace(/s$/, '')
              );
            },
            u: function (l) {
              return void 0 === l;
            },
          },
          T = 'en',
          p = {};
        p[T] = O;
        var _ = '$isDayjsObject',
          F = function (l) {
            return l instanceof o || !(!l || !l[_]);
          },
          a = function l(d, u, f) {
            var h;
            if (!d) return T;
            if ('string' == typeof d) {
              var g = d.toLowerCase();
              p[g] && (h = g), u && ((p[g] = u), (h = g));
              var y = d.split('-');
              if (!h && y.length > 1) return l(y[0]);
            } else {
              var P = d.name;
              (p[P] = d), (h = P);
            }
            return !f && h && (T = h), h || (!f && T);
          },
          n = function (l, d) {
            if (F(l)) return l.clone();
            var u = 'object' == typeof d ? d : {};
            return (u.date = l), (u.args = arguments), new o(u);
          },
          e = v;
        (e.l = a),
          (e.i = F),
          (e.w = function (l, d) {
            return n(l, { locale: d.$L, utc: d.$u, x: d.$x, $offset: d.$offset });
          });
        var o = (function () {
            function l(u) {
              (this.$L = a(u.locale, null, !0)), this.parse(u), (this.$x = this.$x || u.x || {}), (this[_] = !0);
            }
            var d = l.prototype;
            return (
              (d.parse = function (u) {
                (this.$d = (function (f) {
                  var h = f.date,
                    g = f.utc;
                  if (null === h) return new Date(NaN);
                  if (e.u(h)) return new Date();
                  if (h instanceof Date) return new Date(h);
                  if ('string' == typeof h && !/Z$/i.test(h)) {
                    var y = h.match($);
                    if (y) {
                      var P = y[2] - 1 || 0,
                        I = (y[7] || '0').substring(0, 3);
                      return g
                        ? new Date(Date.UTC(y[1], P, y[3] || 1, y[4] || 0, y[5] || 0, y[6] || 0, I))
                        : new Date(y[1], P, y[3] || 1, y[4] || 0, y[5] || 0, y[6] || 0, I);
                    }
                  }
                  return new Date(h);
                })(u)),
                  this.init();
              }),
              (d.init = function () {
                var u = this.$d;
                (this.$y = u.getFullYear()),
                  (this.$M = u.getMonth()),
                  (this.$D = u.getDate()),
                  (this.$W = u.getDay()),
                  (this.$H = u.getHours()),
                  (this.$m = u.getMinutes()),
                  (this.$s = u.getSeconds()),
                  (this.$ms = u.getMilliseconds());
              }),
              (d.$utils = function () {
                return e;
              }),
              (d.isValid = function () {
                return this.$d.toString() !== A;
              }),
              (d.isSame = function (u, f) {
                var h = n(u);
                return this.startOf(f) <= h && h <= this.endOf(f);
              }),
              (d.isAfter = function (u, f) {
                return n(u) < this.startOf(f);
              }),
              (d.isBefore = function (u, f) {
                return this.endOf(f) < n(u);
              }),
              (d.$g = function (u, f, h) {
                return e.u(u) ? this[f] : this.set(h, u);
              }),
              (d.unix = function () {
                return Math.floor(this.valueOf() / 1e3);
              }),
              (d.valueOf = function () {
                return this.$d.getTime();
              }),
              (d.startOf = function (u, f) {
                var h = this,
                  g = !!e.u(f) || f,
                  y = e.p(u),
                  P = function (G, B) {
                    var V = e.w(h.$u ? Date.UTC(h.$y, B, G) : new Date(h.$y, B, G), h);
                    return g ? V : V.endOf(s);
                  },
                  I = function (G, B) {
                    return e.w(h.toDate()[G].apply(h.toDate('s'), (g ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(B)), h);
                  },
                  x = this.$W,
                  W = this.$M,
                  N = this.$D,
                  X = 'set' + (this.$u ? 'UTC' : '');
                switch (y) {
                  case E:
                    return g ? P(1, 0) : P(31, 11);
                  case k:
                    return g ? P(1, W) : P(0, W + 1);
                  case j:
                    var Y = this.$locale().weekStart || 0,
                      w = (x < Y ? x + 7 : x) - Y;
                    return P(g ? N - w : N + (6 - w), W);
                  case s:
                  case r:
                    return I(X + 'Hours', 0);
                  case D:
                    return I(X + 'Minutes', 1);
                  case S:
                    return I(X + 'Seconds', 2);
                  case M:
                    return I(X + 'Milliseconds', 3);
                  default:
                    return this.clone();
                }
              }),
              (d.endOf = function (u) {
                return this.startOf(u, !1);
              }),
              (d.$set = function (u, f) {
                var h,
                  g = e.p(u),
                  y = 'set' + (this.$u ? 'UTC' : ''),
                  P = ((h = {}),
                  (h[s] = y + 'Date'),
                  (h[r] = y + 'Date'),
                  (h[k] = y + 'Month'),
                  (h[E] = y + 'FullYear'),
                  (h[D] = y + 'Hours'),
                  (h[S] = y + 'Minutes'),
                  (h[M] = y + 'Seconds'),
                  (h[C] = y + 'Milliseconds'),
                  h)[g],
                  I = g === s ? this.$D + (f - this.$W) : f;
                if (g === k || g === E) {
                  var x = this.clone().set(r, 1);
                  x.$d[P](I), x.init(), (this.$d = x.set(r, Math.min(this.$D, x.daysInMonth())).$d);
                } else P && this.$d[P](I);
                return this.init(), this;
              }),
              (d.set = function (u, f) {
                return this.clone().$set(u, f);
              }),
              (d.get = function (u) {
                return this[e.p(u)]();
              }),
              (d.add = function (u, f) {
                var h,
                  g = this;
                u = Number(u);
                var y = e.p(f),
                  P = function (W) {
                    var N = n(g);
                    return e.w(N.date(N.date() + Math.round(W * u)), g);
                  };
                if (y === k) return this.set(k, this.$M + u);
                if (y === E) return this.set(E, this.$y + u);
                if (y === s) return P(1);
                if (y === j) return P(7);
                var I = ((h = {}), (h[S] = i), (h[D] = t), (h[M] = 1e3), h)[y] || 1,
                  x = this.$d.getTime() + u * I;
                return e.w(x, this);
              }),
              (d.subtract = function (u, f) {
                return this.add(-1 * u, f);
              }),
              (d.format = function (u) {
                var f = this,
                  h = this.$locale();
                if (!this.isValid()) return h.invalidDate || A;
                var g = u || 'YYYY-MM-DDTHH:mm:ssZ',
                  y = e.z(this),
                  P = this.$H,
                  I = this.$m,
                  x = this.$M,
                  W = h.weekdays,
                  N = h.months,
                  Y = function (B, V, K, Q) {
                    return (B && (B[V] || B(f, g))) || K[V].slice(0, Q);
                  },
                  w = function (B) {
                    return e.s(P % 12 || 12, B, '0');
                  },
                  G =
                    h.meridiem ||
                    function (B, V, K) {
                      var Q = B < 12 ? 'AM' : 'PM';
                      return K ? Q.toLowerCase() : Q;
                    };
                return g.replace(R, function (B, V) {
                  return (
                    V ||
                    (function (K) {
                      switch (K) {
                        case 'YY':
                          return String(f.$y).slice(-2);
                        case 'YYYY':
                          return e.s(f.$y, 4, '0');
                        case 'M':
                          return x + 1;
                        case 'MM':
                          return e.s(x + 1, 2, '0');
                        case 'MMM':
                          return Y(h.monthsShort, x, N, 3);
                        case 'MMMM':
                          return Y(N, x);
                        case 'D':
                          return f.$D;
                        case 'DD':
                          return e.s(f.$D, 2, '0');
                        case 'd':
                          return String(f.$W);
                        case 'dd':
                          return Y(h.weekdaysMin, f.$W, W, 2);
                        case 'ddd':
                          return Y(h.weekdaysShort, f.$W, W, 3);
                        case 'dddd':
                          return W[f.$W];
                        case 'H':
                          return String(P);
                        case 'HH':
                          return e.s(P, 2, '0');
                        case 'h':
                          return w(1);
                        case 'hh':
                          return w(2);
                        case 'a':
                          return G(P, I, !0);
                        case 'A':
                          return G(P, I, !1);
                        case 'm':
                          return String(I);
                        case 'mm':
                          return e.s(I, 2, '0');
                        case 's':
                          return String(f.$s);
                        case 'ss':
                          return e.s(f.$s, 2, '0');
                        case 'SSS':
                          return e.s(f.$ms, 3, '0');
                        case 'Z':
                          return y;
                      }
                      return null;
                    })(B) ||
                    y.replace(':', '')
                  );
                });
              }),
              (d.utcOffset = function () {
                return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
              }),
              (d.diff = function (u, f, h) {
                var g,
                  y = this,
                  P = e.p(f),
                  I = n(u),
                  x = (I.utcOffset() - this.utcOffset()) * i,
                  W = this - I,
                  N = function () {
                    return e.m(y, I);
                  };
                switch (P) {
                  case E:
                    g = N() / 12;
                    break;
                  case k:
                    g = N();
                    break;
                  case m:
                    g = N() / 3;
                    break;
                  case j:
                    g = (W - x) / 6048e5;
                    break;
                  case s:
                    g = (W - x) / 864e5;
                    break;
                  case D:
                    g = W / t;
                    break;
                  case S:
                    g = W / i;
                    break;
                  case M:
                    g = W / 1e3;
                    break;
                  default:
                    g = W;
                }
                return h ? g : e.a(g);
              }),
              (d.daysInMonth = function () {
                return this.endOf(k).$D;
              }),
              (d.$locale = function () {
                return p[this.$L];
              }),
              (d.locale = function (u, f) {
                if (!u) return this.$L;
                var h = this.clone(),
                  g = a(u, f, !0);
                return g && (h.$L = g), h;
              }),
              (d.clone = function () {
                return e.w(this.$d, this);
              }),
              (d.toDate = function () {
                return new Date(this.valueOf());
              }),
              (d.toJSON = function () {
                return this.isValid() ? this.toISOString() : null;
              }),
              (d.toISOString = function () {
                return this.$d.toISOString();
              }),
              (d.toString = function () {
                return this.$d.toUTCString();
              }),
              l
            );
          })(),
          c = o.prototype;
        return (
          (n.prototype = c),
          [
            ['$ms', C],
            ['$s', M],
            ['$m', S],
            ['$H', D],
            ['$W', s],
            ['$M', k],
            ['$y', E],
            ['$D', r],
          ].forEach(function (l) {
            c[l[1]] = function (d) {
              return this.$g(d, l[0], l[1]);
            };
          }),
          (n.extend = function (l, d) {
            return l.$i || (l(d, o, n), (l.$i = !0)), n;
          }),
          (n.locale = a),
          (n.isDayjs = F),
          (n.unix = function (l) {
            return n(1e3 * l);
          }),
          (n.en = p[T]),
          (n.Ls = p),
          (n.p = {}),
          n
        );
      })();
    },
  },
]);
