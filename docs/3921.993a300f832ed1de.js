'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3921],
  {
    3921: (x, c, o) => {
      o.r(c), o.d(c, { default: () => R });
      var t = o(4438),
        r = o(9149),
        h = o(9543),
        d = o(1626),
        p = o(9601);
      let E = (() => {
        class n {
          constructor() {
            (this.http = (0, t.WQX)(d.Qq)), (this.applicationConfigService = (0, t.WQX)(p.a));
          }
          checkHealth() {
            return this.http.get(this.applicationConfigService.getEndpointFor('management/health'));
          }
          static {
            this.ɵfac = function (a) {
              return new (a || n)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: n, factory: n.ɵfac, providedIn: 'root' });
          }
        }
        return n;
      })();
      var F = o(177);
      const u = (n, i) => i.key,
        m = () => ({
          binders: 'Message broker',
          diskSpace: 'Disk space',
          mail: 'Email',
          livenessState: 'Liveness state',
          readinessState: 'Readiness state',
          ping: 'Application',
          db: 'Database',
        });
      function k(n, i) {
        if ((1 & n && (t.EFF(0, '\n    '), t.j41(1, 'h4', 6), t.EFF(2), t.k0s(), t.EFF(3, '\n  ')), 2 & n)) {
          const e = t.XpG();
          t.R7$(2), t.SpI('\n      ', t.lJ4(1, m)[e.health.key] || e.health.key, '\n    ');
        }
      }
      function f(n, i) {
        if (
          (1 & n &&
            (t.EFF(0, '\n              '),
            t.j41(1, 'tr'),
            t.EFF(2, '\n                '),
            t.j41(3, 'td', 10),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n                '),
            t.j41(6, 'td', 10),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n              '),
            t.k0s(),
            t.EFF(9, '\n            ')),
          2 & n)
        ) {
          const e = i.$implicit,
            a = t.XpG(2);
          t.R7$(4), t.JRh(e.key), t.R7$(3), t.JRh(a.readableValue(e.value));
        }
      }
      function b(n, i) {
        if (
          (1 & n &&
            (t.EFF(0, '\n    '),
            t.j41(1, 'div'),
            t.EFF(2, '\n      '),
            t.j41(3, 'h5'),
            t.EFF(4, 'Properties'),
            t.k0s(),
            t.EFF(5, '\n\n      '),
            t.j41(6, 'div', 7),
            t.EFF(7, '\n        '),
            t.j41(8, 'table', 8),
            t.EFF(9, '\n          '),
            t.j41(10, 'thead'),
            t.EFF(11, '\n            '),
            t.j41(12, 'tr'),
            t.EFF(13, '\n              '),
            t.j41(14, 'th', 9),
            t.EFF(15, 'Name'),
            t.k0s(),
            t.EFF(16, '\n              '),
            t.j41(17, 'th', 9),
            t.EFF(18, 'Value'),
            t.k0s(),
            t.EFF(19, '\n            '),
            t.k0s(),
            t.EFF(20, '\n          '),
            t.k0s(),
            t.EFF(21, '\n          '),
            t.j41(22, 'tbody'),
            t.EFF(23, '\n            '),
            t.Z7z(24, f, 10, 2, null, null, u),
            t.nI1(26, 'keyvalue'),
            t.k0s(),
            t.EFF(27, '\n        '),
            t.k0s(),
            t.EFF(28, '\n      '),
            t.k0s(),
            t.EFF(29, '\n    '),
            t.k0s(),
            t.EFF(30, '\n  ')),
          2 & n)
        ) {
          const e = t.XpG();
          t.R7$(24), t.Dyx(t.bMT(26, 0, e.health.value.details));
        }
      }
      let j = (() => {
        class n {
          constructor() {
            this.activeModal = (0, t.WQX)(r.Lw);
          }
          readableValue(e) {
            if ('diskSpace' === this.health?.key) {
              const a = e / 1073741824;
              return a > 1 ? `${a.toFixed(2)} GB` : `${(e / 1048576).toFixed(2)} MB`;
            }
            return 'object' == typeof e ? JSON.stringify(e) : String(e);
          }
          dismiss() {
            this.activeModal.dismiss();
          }
          static {
            this.ɵfac = function (a) {
              return new (a || n)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: n,
              selectors: [['jhi-health-modal']],
              standalone: !0,
              features: [t.aNF],
              decls: 20,
              vars: 2,
              consts: [
                [1, 'modal-header'],
                ['aria-label', 'Close', 'data-dismiss', 'modal', 'type', 'button', 1, 'btn-close', 3, 'click'],
                ['aria-hidden', 'true'],
                [1, 'modal-body', 'pad'],
                [1, 'modal-footer'],
                ['data-dismiss', 'modal', 'type', 'button', 1, 'btn', 'btn-secondary', 'float-start', 3, 'click'],
                ['id', 'showHealthLabel', 1, 'modal-title'],
                [1, 'table-responsive'],
                ['aria-describedby', 'showHealthLabel', 1, 'table', 'table-striped'],
                ['scope', 'col', 1, 'text-start'],
                [1, 'text-start'],
              ],
              template: function (a, s) {
                1 & a &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.DNE(2, k, 4, 2),
                  t.j41(3, 'button', 1),
                  t.bIt('click', function () {
                    return s.dismiss();
                  }),
                  t.EFF(4, '\n    '),
                  t.j41(5, 'span', 2),
                  t.EFF(6, '\xa0'),
                  t.k0s(),
                  t.EFF(7, '\n  '),
                  t.k0s(),
                  t.EFF(8, '\n'),
                  t.k0s(),
                  t.EFF(9, '\n\n'),
                  t.j41(10, 'div', 3),
                  t.EFF(11, '\n  '),
                  t.DNE(12, b, 31, 2),
                  t.k0s(),
                  t.EFF(13, '\n\n'),
                  t.j41(14, 'div', 4),
                  t.EFF(15, '\n  '),
                  t.j41(16, 'button', 5),
                  t.bIt('click', function () {
                    return s.dismiss();
                  }),
                  t.EFF(17, 'Done'),
                  t.k0s(),
                  t.EFF(18, '\n'),
                  t.k0s(),
                  t.EFF(19, '\n')),
                  2 & a && (t.R7$(2), t.vxM(s.health ? 2 : -1), t.R7$(10), t.vxM(s.health ? 12 : -1));
              },
              dependencies: [h.A, F.lG],
              encapsulation: 2,
            });
          }
        }
        return n;
      })();
      var v = o(60);
      const _ = (n, i) => i.key,
        C = () => ({
          binders: 'Message broker',
          diskSpace: 'Disk space',
          mail: 'Email',
          livenessState: 'Liveness state',
          readinessState: 'Readiness state',
          ping: 'Application',
          db: 'Database',
        }),
        y = () => ({ UNKNOWN: 'UNKNOWN', UP: 'UP', OUT_OF_SERVICE: 'OUT_OF_SERVICE', DOWN: 'DOWN' });
      function g(n, i) {
        if (1 & n) {
          const e = t.RV6();
          t.EFF(0, '\n                  '),
            t.j41(1, 'a', 9),
            t.bIt('click', function () {
              t.eBV(e);
              const s = t.XpG().$implicit,
                l = t.XpG(2);
              return t.Njj(l.showHealth({ key: s.key, value: s.value }));
            }),
            t.EFF(2, '\n                    '),
            t.nrm(3, 'fa-icon', 10),
            t.EFF(4, '\n                  '),
            t.k0s(),
            t.EFF(5, '\n                ');
        }
      }
      function H(n, i) {
        if (
          (1 & n &&
            (t.EFF(0, '\n            '),
            t.j41(1, 'tr'),
            t.EFF(2, '\n              '),
            t.j41(3, 'td'),
            t.EFF(4),
            t.k0s(),
            t.EFF(5, '\n              '),
            t.j41(6, 'td', 7),
            t.EFF(7, '\n                '),
            t.j41(8, 'span', 8),
            t.EFF(9),
            t.k0s(),
            t.EFF(10, '\n              '),
            t.k0s(),
            t.EFF(11, '\n              '),
            t.j41(12, 'td', 7),
            t.EFF(13, '\n                '),
            t.DNE(14, g, 6, 0),
            t.k0s(),
            t.EFF(15, '\n            '),
            t.k0s(),
            t.EFF(16, '\n          ')),
          2 & n)
        ) {
          let e;
          const a = i.$implicit,
            s = t.XpG(2);
          t.R7$(4),
            t.SpI('\n                ', t.lJ4(4, C)[a.key] || a.key, '\n              '),
            t.R7$(4),
            t.Y8G('ngClass', s.getBadgeClass(a.value.status)),
            t.R7$(),
            t.SpI(
              '\n                  ',
              t.lJ4(5, y)[null !== (e = null == a.value ? null : a.value.status) && void 0 !== e ? e : 'UNKNOWN'],
              '\n                ',
            ),
            t.R7$(5),
            t.vxM(a.value.details ? 14 : -1);
        }
      }
      function S(n, i) {
        if (
          (1 & n &&
            (t.EFF(0, '\n        '),
            t.j41(1, 'tbody'),
            t.EFF(2, '\n          '),
            t.Z7z(3, H, 17, 6, null, null, _),
            t.nI1(5, 'keyvalue'),
            t.k0s(),
            t.EFF(6, '\n      ')),
          2 & n)
        ) {
          const e = t.XpG();
          t.R7$(3), t.Dyx(t.bMT(5, 0, e.health.components));
        }
      }
      let R = (() => {
        class n {
          constructor() {
            (this.modalService = (0, t.WQX)(r.Bq)), (this.healthService = (0, t.WQX)(E));
          }
          ngOnInit() {
            this.refresh();
          }
          getBadgeClass(e) {
            return 'UP' === e ? 'bg-success' : 'bg-danger';
          }
          refresh() {
            this.healthService.checkHealth().subscribe({
              next: e => (this.health = e),
              error: e => {
                503 === e.status && (this.health = e.error);
              },
            });
          }
          showHealth(e) {
            this.modalService.open(j).componentInstance.health = e;
          }
          static {
            this.ɵfac = function (a) {
              return new (a || n)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: n,
              selectors: [['jhi-health']],
              standalone: !0,
              features: [t.aNF],
              decls: 37,
              vars: 1,
              consts: [
                ['id', 'health-page-heading', 'data-cy', 'healthPageHeading'],
                [1, 'btn', 'btn-primary', 'float-end', 3, 'click'],
                ['icon', 'sync'],
                [1, 'table-responsive'],
                ['id', 'healthCheck', 'aria-describedby', 'health-page-heading', 1, 'table', 'table-striped'],
                ['scope', 'col'],
                ['scope', 'col', 1, 'text-center'],
                [1, 'text-center'],
                [1, 'badge', 3, 'ngClass'],
                [1, 'hand', 3, 'click'],
                ['icon', 'eye'],
              ],
              template: function (a, s) {
                1 & a &&
                  (t.j41(0, 'div'),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2'),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'span', 0),
                  t.EFF(5, 'Health Checks'),
                  t.k0s(),
                  t.EFF(6, '\n\n    '),
                  t.j41(7, 'button', 1),
                  t.bIt('click', function () {
                    return s.refresh();
                  }),
                  t.nrm(8, 'fa-icon', 2),
                  t.EFF(9, ' '),
                  t.j41(10, 'span'),
                  t.EFF(11, 'Refresh'),
                  t.k0s()(),
                  t.EFF(12, '\n  '),
                  t.k0s(),
                  t.EFF(13, '\n\n  '),
                  t.j41(14, 'div', 3),
                  t.EFF(15, '\n    '),
                  t.j41(16, 'table', 4),
                  t.EFF(17, '\n      '),
                  t.j41(18, 'thead'),
                  t.EFF(19, '\n        '),
                  t.j41(20, 'tr'),
                  t.EFF(21, '\n          '),
                  t.j41(22, 'th', 5),
                  t.EFF(23, 'Service name'),
                  t.k0s(),
                  t.EFF(24, '\n          '),
                  t.j41(25, 'th', 6),
                  t.EFF(26, 'Status'),
                  t.k0s(),
                  t.EFF(27, '\n          '),
                  t.j41(28, 'th', 6),
                  t.EFF(29, 'Details'),
                  t.k0s(),
                  t.EFF(30, '\n        '),
                  t.k0s(),
                  t.EFF(31, '\n      '),
                  t.k0s(),
                  t.EFF(32, '\n      '),
                  t.DNE(33, S, 7, 2),
                  t.k0s(),
                  t.EFF(34, '\n  '),
                  t.k0s(),
                  t.EFF(35, '\n'),
                  t.k0s(),
                  t.EFF(36, '\n')),
                  2 & a && (t.R7$(33), t.vxM(s.health ? 33 : -1));
              },
              dependencies: [h.A, F.YU, v.aY, F.lG],
              encapsulation: 2,
            });
          }
        }
        return n;
      })();
    },
  },
]);
