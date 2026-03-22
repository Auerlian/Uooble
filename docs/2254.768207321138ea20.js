'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2254, 5535],
  {
    2254: (b, E, g) => {
      g.r(E), g.d(E, { default: () => f });
      var t = g(4438),
        j = g(980),
        m = g(9543),
        u = g(9417),
        d = g(5535);
      class _ {
        constructor(h, e) {
          (this.name = h), (this.level = e);
        }
      }
      var C = g(1626),
        S = g(9601);
      let c = (() => {
        class i {
          constructor() {
            (this.http = (0, t.WQX)(C.Qq)), (this.applicationConfigService = (0, t.WQX)(S.a));
          }
          changeLevel(e, n) {
            return this.http.post(this.applicationConfigService.getEndpointFor(`management/loggers/${e}`), { configuredLevel: n });
          }
          findAll() {
            return this.http.get(this.applicationConfigService.getEndpointFor('management/loggers'));
          }
          static {
            this.ɵfac = function (n) {
              return new (n || i)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: i, factory: i.ɵfac, providedIn: 'root' });
          }
        }
        return i;
      })();
      var v = g(177),
        s = g(60);
      const o = () => [v.YU, s.aY, v.P9, u.me, u.BC, u.vS, d._1, d.b5];
      function a(i, h) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n          '),
            t.j41(1, 'tr'),
            t.EFF(2, '\n            '),
            t.j41(3, 'td'),
            t.EFF(4, '\n              '),
            t.j41(5, 'small'),
            t.EFF(6),
            t.nI1(7, 'slice'),
            t.k0s(),
            t.EFF(8, '\n            '),
            t.k0s(),
            t.EFF(9, '\n            '),
            t.j41(10, 'td'),
            t.EFF(11, '\n              '),
            t.j41(12, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'TRACE'));
            }),
            t.EFF(13, '\n                TRACE\n              '),
            t.k0s(),
            t.EFF(14, '\n\n              '),
            t.j41(15, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'DEBUG'));
            }),
            t.EFF(16, '\n                DEBUG\n              '),
            t.k0s(),
            t.EFF(17, '\n\n              '),
            t.j41(18, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'INFO'));
            }),
            t.EFF(19, '\n                INFO\n              '),
            t.k0s(),
            t.EFF(20, '\n\n              '),
            t.j41(21, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'WARN'));
            }),
            t.EFF(22, '\n                WARN\n              '),
            t.k0s(),
            t.EFF(23, '\n\n              '),
            t.j41(24, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'ERROR'));
            }),
            t.EFF(25, '\n                ERROR\n              '),
            t.k0s(),
            t.EFF(26, '\n\n              '),
            t.j41(27, 'button', 8),
            t.bIt('click', function () {
              const r = t.eBV(e).$implicit,
                l = t.XpG(2);
              return t.Njj(l.changeLevel(r.name, 'OFF'));
            }),
            t.EFF(28, '\n                OFF\n              '),
            t.k0s(),
            t.EFF(29, '\n            '),
            t.k0s(),
            t.EFF(30, '\n          '),
            t.k0s(),
            t.EFF(31, '\n        ');
        }
        if (2 & i) {
          const e = h.$implicit;
          t.R7$(6),
            t.JRh(t.brH(7, 7, e.name, 0, 140)),
            t.R7$(6),
            t.Y8G('ngClass', 'TRACE' === e.level ? 'btn-primary' : 'btn-light'),
            t.R7$(3),
            t.Y8G('ngClass', 'DEBUG' === e.level ? 'btn-success' : 'btn-light'),
            t.R7$(3),
            t.Y8G('ngClass', 'INFO' === e.level ? 'btn-info' : 'btn-light'),
            t.R7$(3),
            t.Y8G('ngClass', 'WARN' === e.level ? 'btn-warning' : 'btn-light'),
            t.R7$(3),
            t.Y8G('ngClass', 'ERROR' === e.level ? 'btn-danger' : 'btn-light'),
            t.R7$(3),
            t.Y8G('ngClass', 'OFF' === e.level ? 'btn-secondary' : 'btn-light');
        }
      }
      function F(i, h) {
        if (1 & i) {
          const e = t.RV6();
          t.EFF(0, '\n  '),
            t.j41(1, 'div', 0),
            t.EFF(2, '\n    '),
            t.j41(3, 'h2', 1),
            t.EFF(4, 'Logs'),
            t.k0s(),
            t.EFF(5, '\n\n    '),
            t.j41(6, 'p'),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n\n    '),
            t.j41(9, 'span'),
            t.EFF(10, 'Filter'),
            t.k0s(),
            t.EFF(11, '\n    '),
            t.j41(12, 'input', 2),
            t.bIt('ngModelChange', function (r) {
              t.eBV(e);
              const l = t.XpG();
              return t.Njj(l.filter.set(r));
            }),
            t.k0s(),
            t.EFF(13, '\n\n    '),
            t.j41(14, 'table', 3),
            t.EFF(15, '\n      '),
            t.j41(16, 'thead'),
            t.EFF(17, '\n        '),
            t.j41(18, 'tr', 4),
            t.bIt('sortChange', function (r) {
              t.eBV(e);
              const l = t.XpG();
              return t.Njj(l.sortState.set(r));
            }),
            t.EFF(19, '\n          '),
            t.j41(20, 'th', 5)(21, 'span'),
            t.EFF(22, 'Name'),
            t.k0s(),
            t.EFF(23, ' '),
            t.nrm(24, 'fa-icon', 6),
            t.k0s(),
            t.EFF(25, '\n          '),
            t.j41(26, 'th', 7)(27, 'span'),
            t.EFF(28, 'Level'),
            t.k0s(),
            t.EFF(29, ' '),
            t.nrm(30, 'fa-icon', 6),
            t.k0s(),
            t.EFF(31, '\n        '),
            t.k0s(),
            t.EFF(32, '\n      '),
            t.k0s(),
            t.EFF(33, '\n\n      '),
            t.j41(34, 'tbody'),
            t.EFF(35, '\n        '),
            t.Z7z(36, a, 32, 11, null, null, t.Vm6),
            t.k0s(),
            t.EFF(38, '\n    '),
            t.k0s(),
            t.EFF(39, '\n  '),
            t.k0s(),
            t.EFF(40, '\n');
        }
        if (2 & i) {
          let e;
          const n = t.XpG();
          t.R7$(7),
            t.SpI('There are ', null == (e = n.loggers()) ? null : e.length, ' loggers.'),
            t.R7$(5),
            t.Y8G('ngModel', n.filter()),
            t.R7$(6),
            t.Y8G('sortState', n.sortState),
            t.R7$(18),
            t.Dyx(n.filteredAndOrderedLoggers());
        }
      }
      function p(i, h) {
        1 & i && (t.EFF(0, '\n  '), t.j41(1, 'div', 9), t.EFF(2, '\n    '), t.nrm(3, 'div', 10), t.EFF(4, '\n  '), t.k0s(), t.EFF(5, '\n'));
      }
      let f = (() => {
        class i {
          constructor() {
            (this.loggers = (0, t.vPA)(void 0)),
              (this.isLoading = (0, t.vPA)(!1)),
              (this.filter = (0, t.vPA)('')),
              (this.sortState = (0, d.qb)({ predicate: 'name', order: 'asc' })),
              (this.filteredAndOrderedLoggers = (0, t.EWP)(() => {
                let e = this.loggers() ?? [];
                const n = this.filter();
                n && (e = e.filter(L => L.name.toLowerCase().includes(n.toLowerCase())));
                const { order: r, predicate: l } = this.sortState();
                return (
                  r && l && (e = e.sort(this.sortService.startSort({ order: r, predicate: l }, { predicate: 'name', order: 'asc' }))), e
                );
              })),
              (this.logsService = (0, t.WQX)(c)),
              (this.sortService = (0, t.WQX)(d.ay));
          }
          ngOnInit() {
            this.findAndExtractLoggers();
          }
          changeLevel(e, n) {
            this.logsService.changeLevel(e, n).subscribe(() => this.findAndExtractLoggers());
          }
          findAndExtractLoggers() {
            this.isLoading.set(!0),
              this.logsService
                .findAll()
                .pipe(
                  (0, j.j)(() => {
                    this.isLoading.set(!1);
                  }),
                )
                .subscribe({
                  next: e => this.loggers.set(Object.entries(e.loggers).map(([n, r]) => new _(n, r.effectiveLevel))),
                  error: () => this.loggers.set([]),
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
              selectors: [['jhi-logs']],
              standalone: !0,
              features: [t.aNF],
              decls: 4,
              vars: 1,
              consts: [
                [1, 'table-responsive'],
                ['id', 'logs-page-heading', 'data-cy', 'logsPageHeading'],
                ['type', 'text', 1, 'form-control', 3, 'ngModelChange', 'ngModel'],
                ['aria-describedby', 'logs-page-heading', 1, 'table', 'table-sm', 'table-striped', 'table-bordered'],
                ['jhiSort', '', 3, 'sortChange', 'sortState'],
                ['jhiSortBy', 'name', 'scope', 'col'],
                ['icon', 'sort'],
                ['jhiSortBy', 'level', 'scope', 'col'],
                [1, 'btn', 'btn-sm', 3, 'click', 'ngClass'],
                [1, 'd-flex', 'justify-content-center', 'me-3'],
                [1, 'spinner-border'],
              ],
              template: function (n, r) {
                1 & n && (t.DNE(0, F, 41, 3)(1, p, 6, 0), t.nv$(2, 0, o, 1)), 2 & n && (t.R7$(2), t.LVR(r.loggers() && !r.isLoading()));
              },
              dependencies: [m.A, u.YN],
              encapsulation: 2,
            });
          }
        }
        return i;
      })();
    },
    5535: (b, E, g) => {
      g.d(E, { b5: () => d, _1: () => u, ay: () => S, qb: () => _ });
      var t = g(4438),
        j = g(60),
        m = g(5383);
      let u = (() => {
          class c {
            constructor() {
              this.sortChange = new t.bkB();
            }
            sort(s) {
              const { predicate: o, order: a } = this.sortState();
              this.sortChange.emit({ predicate: s, order: s !== o ? 'asc' : 'asc' === a ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || c)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: c,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return c;
        })(),
        d = (() => {
          class c {
            constructor() {
              (this.iconComponent = (0, t.sbv)(j.aY)),
                (this.sortIcon = m.OM7),
                (this.sortAscIcon = m.Dvs),
                (this.sortDescIcon = m.Ync),
                (this.sort = (0, t.WQX)(u, { host: !0 })),
                (0, t.QZP)(() => {
                  if (this.iconComponent()) {
                    let s = this.sortIcon;
                    const { predicate: o, order: a } = this.sort.sortState();
                    o === this.jhiSortBy && void 0 !== a && (s = 'asc' === a ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = s.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (o) {
                return new (o || c)();
              };
            }
            static {
              this.ɵdir = t.FsC({
                type: c,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (o, a, F) {
                  1 & o && t.C6U(F, a.iconComponent, j.aY, 5), 2 & o && t.NyB();
                },
                hostBindings: function (o, a) {
                  1 & o &&
                    t.bIt('click', function () {
                      return a.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return c;
        })();
      const _ = c => (0, t.vPA)(c, { equal: (v, s) => v.predicate === s.predicate && v.order === s.order });
      var C = g(1036);
      let S = (() => {
        class c {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: s, order: o }, a) {
            const F = 'desc' === o ? -1 : 1;
            return (p, f) => {
              if ('date' === s) {
                const h = (0, C.A)(p[s]),
                  e = (0, C.A)(f[s]),
                  n = h.isBefore(e) ? -1 : h.isAfter(e) ? 1 : 0;
                return 0 === n && a ? this.startSort(a)(p, f) : n * F;
              }
              const i = this.collator.compare(p[s], f[s]);
              return 0 === i && a ? this.startSort(a)(p, f) : i * F;
            };
          }
          parseSortParam(s) {
            if (s?.includes(',')) {
              const o = s.split(',');
              if (o[0]) return { predicate: o[0], order: o[1] };
            }
            return { predicate: s?.length ? s : void 0 };
          }
          buildSortParam({ predicate: s, order: o }, a) {
            const F = s && o ? [`${s},${o}`] : [];
            return a && s !== a && F.push(`${a},asc`), F;
          }
          static {
            this.ɵfac = function (o) {
              return new (o || c)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: c, factory: c.ɵfac, providedIn: 'root' });
          }
        }
        return c;
      })();
    },
  },
]);
