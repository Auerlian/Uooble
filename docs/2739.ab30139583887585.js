'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2739],
  {
    2739: (d, r, i) => {
      i.r(r), i.d(r, { QuizResultComponent: () => u });
      var a = i(177),
        t = i(4438),
        l = i(4937);
      function c(e, p) {
        if ((1 & e && (t.j41(0, 'li'), t.EFF(1), t.k0s()), 2 & e)) {
          const s = p.$implicit;
          t.R7$(), t.SpI('Tag ID: ', s, '');
        }
      }
      let u = (() => {
        class e {
          constructor() {
            (this.tagIds = []), (this.filterType = null), (this.route = (0, t.WQX)(l.nX));
          }
          ngOnInit() {
            this.route.queryParamMap.subscribe(s => {
              const o = s.getAll('filter');
              (this.filterType = s.get('filterType')),
                (this.tagIds = o
                  .flatMap(n => n.split(','))
                  .map(n => Number(n))
                  .filter(n => !isNaN(n)));
            });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || e)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: e,
              selectors: [['jhi-quiz-result']],
              standalone: !0,
              features: [t.aNF],
              decls: 14,
              vars: 2,
              consts: [
                [1, 'result-container'],
                [4, 'ngFor', 'ngForOf'],
              ],
              template: function (o, n) {
                1 & o &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h2'),
                  t.EFF(3, 'Selected Tag IDs'),
                  t.k0s(),
                  t.EFF(4, '\n  '),
                  t.j41(5, 'p'),
                  t.EFF(6),
                  t.k0s(),
                  t.EFF(7, '\n  '),
                  t.j41(8, 'ul'),
                  t.EFF(9, '\n    '),
                  t.DNE(10, c, 2, 1, 'li', 1),
                  t.EFF(11, '\n  '),
                  t.k0s(),
                  t.EFF(12, '\n'),
                  t.k0s(),
                  t.EFF(13, '\n')),
                  2 & o && (t.R7$(6), t.SpI('Filter type: ', n.filterType, ''), t.R7$(4), t.Y8G('ngForOf', n.tagIds));
              },
              dependencies: [a.MD, a.Sq],
              styles: [
                '.society-card[_ngcontent-%COMP%]{border:1px solid #ddd;padding:16px;border-radius:10px;background-color:#fff;margin-bottom:20px;box-shadow:0 2px 6px #0000001a;transition:transform .2s ease-in-out}.society-card[_ngcontent-%COMP%]:hover{transform:scale(1.02);box-shadow:0 4px 10px #00000026}.society-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{color:#ff5733;margin-bottom:8px}.society-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0}',
              ],
            });
          }
        }
        return e;
      })();
    },
  },
]);
