'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6101, 5535],
  {
    6101: (B, _, e) => {
      e.r(_), e.d(_, { AnalyticsComponent: () => S });
      var t = e(4438),
        h = e(4937),
        m = e(4572),
        u = e(8141),
        j = e(9543),
        E = e(5535),
        f = e(9417),
        v = e(6160),
        o = e(882),
        C = e(60),
        s = e(8372),
        i = e(651);
      function r(a, d) {
        return this.trackId(d);
      }
      const l = a => ['/analytics', a, 'view'];
      function p(a, d) {
        1 & a &&
          (t.EFF(0, '\n    '),
          t.j41(1, 'div', 4),
          t.EFF(2, '\n      '),
          t.j41(3, 'span'),
          t.EFF(4, 'No Analytics found'),
          t.k0s(),
          t.EFF(5, '\n    '),
          t.k0s(),
          t.EFF(6, '\n  '));
      }
      function y(a, d) {
        if (
          (1 & a &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'tr', 12),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4, '\n                '),
            t.j41(5, 'a', 13),
            t.EFF(6),
            t.k0s(),
            t.EFF(7, '\n              '),
            t.k0s(),
            t.EFF(8, '\n              '),
            t.j41(9, 'td', 14),
            t.EFF(10, '\n                '),
            t.j41(11, 'div', 15),
            t.EFF(12, '\n                  '),
            t.j41(13, 'a', 16),
            t.EFF(14, '\n                    '),
            t.nrm(15, 'fa-icon', 17),
            t.EFF(16, '\n                    '),
            t.j41(17, 'span', 18),
            t.EFF(18, 'View'),
            t.k0s(),
            t.EFF(19, '\n                  '),
            t.k0s(),
            t.EFF(20, '\n                '),
            t.k0s(),
            t.EFF(21, '\n              '),
            t.k0s(),
            t.EFF(22, '\n            '),
            t.k0s(),
            t.EFF(23, '\n          ')),
          2 & a)
        ) {
          const n = d.$implicit;
          t.R7$(5), t.Y8G('routerLink', t.eq3(3, l, n.id)), t.R7$(), t.JRh(n.id), t.R7$(7), t.Y8G('routerLink', t.eq3(5, l, n.id));
        }
      }
      function g(a, d) {
        if (1 & a) {
          const n = t.RV6();
          t.EFF(0, '\n    '),
            t.j41(1, 'div', 5),
            t.EFF(2, '\n      '),
            t.j41(3, 'table', 6),
            t.EFF(4, '\n        '),
            t.j41(5, 'thead'),
            t.EFF(6, '\n          '),
            t.j41(7, 'tr', 7),
            t.bIt('sortChange', function (F) {
              t.eBV(n);
              const D = t.XpG();
              return t.Njj(D.navigateToWithComponentValues(F));
            }),
            t.EFF(8, '\n            '),
            t.j41(9, 'th', 8),
            t.EFF(10, '\n              '),
            t.j41(11, 'div', 9),
            t.EFF(12, '\n                '),
            t.j41(13, 'span'),
            t.EFF(14, 'ID'),
            t.k0s(),
            t.EFF(15, '\n\n                '),
            t.nrm(16, 'fa-icon', 10),
            t.EFF(17, '\n              '),
            t.k0s(),
            t.EFF(18, '\n            '),
            t.k0s(),
            t.EFF(19, '\n            '),
            t.nrm(20, 'th', 11),
            t.EFF(21, '\n          '),
            t.k0s(),
            t.EFF(22, '\n        '),
            t.k0s(),
            t.EFF(23, '\n        '),
            t.j41(24, 'tbody'),
            t.EFF(25, '\n          '),
            t.Z7z(26, y, 24, 7, null, null, r, !0),
            t.k0s(),
            t.EFF(28, '\n      '),
            t.k0s(),
            t.EFF(29, '\n    '),
            t.k0s(),
            t.EFF(30, '\n  ');
        }
        if (2 & a) {
          const n = t.XpG();
          t.R7$(7), t.Y8G('sortState', n.sortState), t.R7$(19), t.Dyx(n.analytics);
        }
      }
      let S = (() => {
        class a {
          constructor() {
            (this.subscription = null),
              (this.isLoading = !1),
              (this.sortState = (0, E.qb)({})),
              (this.router = (0, t.WQX)(h.Ix)),
              (this.analyticsService = (0, t.WQX)(o.c)),
              (this.activatedRoute = (0, t.WQX)(h.nX)),
              (this.sortService = (0, t.WQX)(E.ay)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.trackId = n => this.analyticsService.getAnalyticsIdentifier(n));
          }
          ngOnInit() {
            this.subscription = (0, m.z)([this.activatedRoute.queryParamMap, this.activatedRoute.data])
              .pipe(
                (0, u.M)(([n, c]) => this.fillComponentAttributeFromRoute(n, c)),
                (0, u.M)(() => {
                  (!this.analytics || 0 === this.analytics.length) && this.load();
                }),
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
          fillComponentAttributeFromRoute(n, c) {
            this.sortState.set(this.sortService.parseSortParam(n.get(v.fv) ?? c[v.k7]));
          }
          onResponseSuccess(n) {
            const c = this.fillComponentAttributesFromResponseBody(n.body);
            this.analytics = this.refineData(c);
          }
          refineData(n) {
            const { predicate: c, order: F } = this.sortState();
            return c && F ? n.sort(this.sortService.startSort({ predicate: c, order: F })) : n;
          }
          fillComponentAttributesFromResponseBody(n) {
            return n ?? [];
          }
          queryBackend() {
            this.isLoading = !0;
            const n = { sort: this.sortService.buildSortParam(this.sortState()) };
            return this.analyticsService.query(n).pipe((0, u.M)(() => (this.isLoading = !1)));
          }
          handleNavigation(n) {
            const c = { sort: this.sortService.buildSortParam(n) };
            this.ngZone.run(() => {
              this.router.navigate(['./'], { relativeTo: this.activatedRoute, queryParams: c });
            });
          }
          static {
            this.ɵfac = function (c) {
              return new (c || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-analytics']],
              standalone: !0,
              features: [t.aNF],
              decls: 26,
              vars: 4,
              consts: [
                ['id', 'page-heading', 'data-cy', 'AnalyticsHeading'],
                [1, 'd-flex', 'justify-content-end'],
                [1, 'btn', 'btn-info', 'me-2', 3, 'click', 'disabled'],
                ['icon', 'sync', 3, 'animation'],
                ['id', 'no-result', 1, 'alert', 'alert-warning'],
                ['id', 'entities', 1, 'table-responsive', 'table-entities'],
                ['aria-describedby', 'page-heading', 1, 'table', 'table-striped'],
                ['jhiSort', '', 3, 'sortChange', 'sortState'],
                ['scope', 'col', 'jhiSortBy', 'id'],
                [1, 'd-flex'],
                ['icon', 'sort', 1, 'p-1'],
                ['scope', 'col'],
                ['data-cy', 'entityTable'],
                [3, 'routerLink'],
                [1, 'text-end'],
                [1, 'btn-group'],
                ['data-cy', 'entityDetailsButton', 1, 'btn', 'btn-info', 'btn-sm', 3, 'routerLink'],
                ['icon', 'eye'],
                [1, 'd-none', 'd-md-inline'],
              ],
              template: function (c, F) {
                1 & c &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2', 0),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span'),
                  t.EFF(5, 'Analytics'),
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
                  t.EFF(16, '\n    '),
                  t.k0s(),
                  t.EFF(17, '\n  '),
                  t.k0s(),
                  t.EFF(18, '\n\n  '),
                  t.nrm(19, 'jhi-alert-error'),
                  t.EFF(20, '\n\n  '),
                  t.nrm(21, 'jhi-alert'),
                  t.EFF(22, '\n\n  '),
                  t.DNE(23, p, 7, 0)(24, g, 31, 1),
                  t.k0s(),
                  t.EFF(25, '\n')),
                  2 & c &&
                    (t.R7$(9),
                    t.Y8G('disabled', F.isLoading),
                    t.R7$(2),
                    t.Y8G('animation', F.isLoading ? 'spin' : void 0),
                    t.R7$(12),
                    t.vxM(0 === (null == F.analytics ? null : F.analytics.length) ? 23 : -1),
                    t.R7$(),
                    t.vxM(F.analytics && F.analytics.length > 0 ? 24 : -1));
              },
              dependencies: [h.iI, h.Wk, f.YN, j.A, C.aY, s.C, i.U, E._1, E.b5],
              encapsulation: 2,
            });
          }
        }
        return a;
      })();
    },
    5535: (B, _, e) => {
      e.d(_, { b5: () => j, _1: () => u, ay: () => v, qb: () => E });
      var t = e(4438),
        h = e(60),
        m = e(5383);
      let u = (() => {
          class o {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(s) {
              const { predicate: i, order: r } = this.sortState();
              this.sortChange.emit({ predicate: s, order: s !== i ? 'asc' : 'asc' === r ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (i) {
                return new (i || o)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: o,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return o;
        })(),
        j = (() => {
          class o {
            constructor() {
              (this.iconComponent = (0, t.sbv)(h.aY)),
                (this.sortIcon = m.OM7),
                (this.sortAscIcon = m.Dvs),
                (this.sortDescIcon = m.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let s = this.sortIcon;
                    const { predicate: i, order: r } = this.sort.sortState();
                    i === this.jhiSortBy && void 0 !== r && (s = 'asc' === r ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = s.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (i) {
                return new (i || o)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: o,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (i, r, l) {
                  1 & i && t.C6U(l, r.iconComponent, h.aY, 5), 2 & i && t.NyB();
                },
                hostBindings: function (i, r) {
                  1 & i &&
                    t.bIt('click', function () {
                      return r.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return o;
        })();
      const E = o => (0, t.vPA)(o, { equal: (C, s) => C.predicate === s.predicate && C.order === s.order });
      var f = e(1036);
      let v = (() => {
        class o {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: s, order: i }, r) {
            const l = 'desc' === i ? -1 : 1;
            return (p, y) => {
              if ('date' === s) {
                const S = (0, f.A)(p[s]),
                  a = (0, f.A)(y[s]),
                  d = S.isBefore(a) ? -1 : S.isAfter(a) ? 1 : 0;
                return 0 === d && r ? this.startSort(r)(p, y) : d * l;
              }
              const g = this.collator.compare(p[s], y[s]);
              return 0 === g && r ? this.startSort(r)(p, y) : g * l;
            };
          }
          parseSortParam(s) {
            if (s?.includes(',')) {
              const i = s.split(',');
              if (i[0]) return { predicate: i[0], order: i[1] };
            }
            return { predicate: s?.length ? s : void 0 };
          }
          buildSortParam({ predicate: s, order: i }, r) {
            const l = s && i ? [`${s},${i}`] : [];
            return r && s !== r && l.push(`${r},asc`), l;
          }
          static {
            this.ɵfac = function (i) {
              return new (i || o)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: o, factory: o.ɵfac, providedIn: 'root' });
          }
        }
        return o;
      })();
    },
  },
]);
