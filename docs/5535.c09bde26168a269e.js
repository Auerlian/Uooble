'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5535],
  {
    5535: (D, m, i) => {
      i.d(m, { b5: () => v, _1: () => d, ay: () => g, qb: () => B });
      var n = i(4438),
        h = i(60),
        u = i(5383);
      let d = (() => {
          class s {
            constructor() {
              this.sortChange = new n.bkB();
            }
            sort(t) {
              const { predicate: o, order: r } = this.sortState();
              this.sortChange.emit({ predicate: t, order: t !== o ? 'asc' : 'asc' === r ? 'desc' : 'asc' });
            }
            static {
              this.ɵfac = function (o) {
                return new (o || s)();
              };
            }
            static {
              this.ɵdir = n.FsC({
                type: s,
                selectors: [['', 'jhiSort', '']],
                inputs: { sortState: 'sortState' },
                outputs: { sortChange: 'sortChange' },
                standalone: !0,
              });
            }
          }
          return s;
        })(),
        v = (() => {
          class s {
            constructor() {
              (this.iconComponent = (0, n.sbv)(h.aY)),
                (this.sortIcon = u.OM7),
                (this.sortAscIcon = u.Dvs),
                (this.sortDescIcon = u.Ync),
                (this.sort = (0, n.WQX)(d, { host: !0 })),
                (0, n.QZP)(() => {
                  if (this.iconComponent()) {
                    let t = this.sortIcon;
                    const { predicate: o, order: r } = this.sort.sortState();
                    o === this.jhiSortBy && void 0 !== r && (t = 'asc' === r ? this.sortAscIcon : this.sortDescIcon),
                      (this.iconComponent().icon = t.iconName),
                      this.iconComponent().render();
                  }
                });
            }
            onClick() {
              this.iconComponent() && this.sort.sort(this.jhiSortBy);
            }
            static {
              this.ɵfac = function (o) {
                return new (o || s)();
              };
            }
            static {
              this.ɵdir = n.FsC({
                type: s,
                selectors: [['', 'jhiSortBy', '']],
                contentQueries: function (o, r, e) {
                  1 & o && n.C6U(e, r.iconComponent, h.aY, 5), 2 & o && n.NyB();
                },
                hostBindings: function (o, r) {
                  1 & o &&
                    n.bIt('click', function () {
                      return r.onClick();
                    });
                },
                inputs: { jhiSortBy: 'jhiSortBy' },
                standalone: !0,
              });
            }
          }
          return s;
        })();
      const B = s => (0, n.vPA)(s, { equal: (f, t) => f.predicate === t.predicate && f.order === t.order });
      var l = i(1036);
      let g = (() => {
        class s {
          constructor() {
            this.collator = new Intl.Collator(void 0, { numeric: !0, sensitivity: 'base' });
          }
          startSort({ predicate: t, order: o }, r) {
            const e = 'desc' === o ? -1 : 1;
            return (c, a) => {
              if ('date' === t) {
                const S = (0, l.A)(c[t]),
                  y = (0, l.A)(a[t]),
                  C = S.isBefore(y) ? -1 : S.isAfter(y) ? 1 : 0;
                return 0 === C && r ? this.startSort(r)(c, a) : C * e;
              }
              const p = this.collator.compare(c[t], a[t]);
              return 0 === p && r ? this.startSort(r)(c, a) : p * e;
            };
          }
          parseSortParam(t) {
            if (t?.includes(',')) {
              const o = t.split(',');
              if (o[0]) return { predicate: o[0], order: o[1] };
            }
            return { predicate: t?.length ? t : void 0 };
          }
          buildSortParam({ predicate: t, order: o }, r) {
            const e = t && o ? [`${t},${o}`] : [];
            return r && t !== r && e.push(`${r},asc`), e;
          }
          static {
            this.ɵfac = function (o) {
              return new (o || s)();
            };
          }
          static {
            this.ɵprov = n.jDH({ token: s, factory: s.ɵfac, providedIn: 'root' });
          }
        }
        return s;
      })();
    },
  },
]);
