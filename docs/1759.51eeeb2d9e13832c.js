'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [1759],
  {
    1759: (O, m, a) => {
      a.r(m), a.d(m, { SearchEngineComponent: () => L });
      var t = a(4438),
        f = a(4937),
        h = a(7673),
        F = a(6354),
        b = a(4668),
        c = a(9437),
        P = a(9149),
        l = a(1036),
        d = a(9543),
        x = a(2564),
        v = a(9417),
        k = a(3403),
        D = a(4434),
        E = a(2346),
        T = a(1626),
        C = a(177);
      function I(r, s) {
        if (1 & r) {
          const e = t.RV6();
          t.j41(0, 'button', 22),
            t.bIt('click', function () {
              t.eBV(e);
              const n = t.XpG(2);
              return t.Njj(n.clearDates());
            }),
            t.EFF(1, '\n        \xd7\n        '),
            t.EFF(2, '\n      '),
            t.k0s();
        }
      }
      function w(r, s) {
        if (1 & r) {
          const e = t.RV6();
          t.j41(0, 'div', 16),
            t.EFF(1, '\n      '),
            t.j41(2, 'label', 17),
            t.EFF(3, 'From:'),
            t.k0s(),
            t.EFF(4, '\n      '),
            t.j41(5, 'input', 18),
            t.bIt('ngModelChange', function (n) {
              t.eBV(e);
              const i = t.XpG();
              return t.Njj(i.setStartDate(n));
            }),
            t.k0s(),
            t.EFF(6, '\n      '),
            t.j41(7, 'label', 19),
            t.EFF(8, 'To:'),
            t.k0s(),
            t.EFF(9, '\n      '),
            t.j41(10, 'input', 20),
            t.bIt('ngModelChange', function (n) {
              t.eBV(e);
              const i = t.XpG();
              return t.Njj(i.setEndDate(n));
            }),
            t.k0s(),
            t.EFF(11, '\n      '),
            t.EFF(12, '\n      '),
            t.DNE(13, I, 3, 0, 'button', 21),
            t.EFF(14, '\n    '),
            t.k0s();
        }
        if (2 & r) {
          let e;
          const o = t.XpG();
          t.R7$(5),
            t.Y8G('ngModel', o.startDate()),
            t.R7$(5),
            t.Y8G('ngModel', o.endDate())('min', null !== (e = o.startDate()) && void 0 !== e ? e : ''),
            t.R7$(3),
            t.Y8G('ngIf', o.startDate() || o.endDate());
        }
      }
      function S(r, s) {
        1 & r && (t.j41(0, 'div', 23), t.EFF(1, 'Loading...'), t.k0s());
      }
      function j(r, s) {
        if ((1 & r && (t.j41(0, 'div', 24), t.EFF(1), t.k0s()), 2 & r)) {
          const e = t.XpG();
          t.R7$(), t.SpI('\n  No results found', 'all' !== e.currentFilter() ? ' for the selected filter' : '', '.\n');
        }
      }
      function R(r, s) {
        if ((1 & r && (t.j41(0, 'p', 0), t.EFF(1), t.k0s()), 2 & r)) {
          const e = t.XpG();
          t.R7$(), t.Lme('', e.totalItems(), ' results found in ', e.elapsedMs(), ' ms');
        }
      }
      function G(r, s) {
        if ((1 & r && t.nrm(0, 'img', 33), 2 & r)) {
          const e = t.XpG(2).$implicit;
          t.Y8G('src', 'data:' + e.imageContentType + ';base64,' + e.image, t.B4B);
        }
      }
      function $(r, s) {
        if ((1 & r && (t.j41(0, 'p', 34), t.EFF(1), t.nI1(2, 'number'), t.k0s()), 2 & r)) {
          const e = t.XpG(2).$implicit;
          t.R7$(), t.SpI('', t.i5U(2, 1, 100 * e.score, '1.0-0'), '% Match');
        }
      }
      function z(r, s) {
        if (1 & r) {
          const e = t.RV6();
          t.j41(0, 'div', 29),
            t.bIt('click', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToSociety(n.id));
            })('keydown.enter', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToSociety(n.id));
            })('keydown.space', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToSociety(n.id));
            }),
            t.EFF(1, '\n      '),
            t.DNE(2, G, 1, 1, 'img', 30),
            t.EFF(3, '\n      '),
            t.j41(4, 'div', 31),
            t.EFF(5, '\n        '),
            t.j41(6, 'h4'),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n        '),
            t.j41(9, 'p'),
            t.EFF(10),
            t.k0s(),
            t.EFF(11, '\n        '),
            t.DNE(12, $, 3, 4, 'p', 32),
            t.EFF(13, '\n      '),
            t.k0s(),
            t.EFF(14, '\n    '),
            t.k0s();
        }
        if (2 & r) {
          const e = t.XpG().$implicit;
          t.R7$(2),
            t.Y8G('ngIf', e.image && e.imageContentType),
            t.R7$(5),
            t.JRh(e.title),
            t.R7$(3),
            t.JRh(e.subtitle),
            t.R7$(2),
            t.Y8G('ngIf', e.score && e.score > 0.01);
        }
      }
      function A(r, s) {
        if ((1 & r && t.nrm(0, 'img', 40), 2 & r)) {
          const e = t.XpG(2).$implicit;
          t.Y8G('src', 'data:' + e.imageContentType + ';base64,' + e.image, t.B4B);
        }
      }
      function B(r, s) {
        if ((1 & r && (t.j41(0, 'p', 34), t.EFF(1), t.nI1(2, 'number'), t.k0s()), 2 & r)) {
          const e = t.XpG(2).$implicit;
          t.R7$(), t.SpI('', t.i5U(2, 1, 100 * e.score, '1.0-0'), '% Match');
        }
      }
      function Y(r, s) {
        if (1 & r) {
          const e = t.RV6();
          t.j41(0, 'div', 35),
            t.bIt('click', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToEvent(n.id));
            })('keydown.enter', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToEvent(n.id));
            })('keydown.space', function () {
              t.eBV(e);
              const n = t.XpG().$implicit,
                i = t.XpG(2);
              return t.Njj(i.goToEvent(n.id));
            }),
            t.EFF(1, '\n      '),
            t.DNE(2, A, 1, 1, 'img', 36),
            t.EFF(3, '\n      '),
            t.j41(4, 'div', 37),
            t.EFF(5, '\n        '),
            t.j41(6, 'h4'),
            t.EFF(7),
            t.k0s(),
            t.EFF(8, '\n        '),
            t.j41(9, 'p', 38),
            t.EFF(10),
            t.k0s(),
            t.EFF(11, '\n        '),
            t.j41(12, 'p', 39),
            t.EFF(13),
            t.nI1(14, 'formatMediumDate'),
            t.k0s(),
            t.EFF(15, '\n        '),
            t.DNE(16, B, 3, 4, 'p', 32),
            t.EFF(17, '\n      '),
            t.k0s(),
            t.EFF(18, '\n    '),
            t.k0s();
        }
        if (2 & r) {
          const e = t.XpG().$implicit,
            o = t.XpG(2);
          t.R7$(2),
            t.Y8G('ngIf', e.image && e.imageContentType),
            t.R7$(5),
            t.JRh(e.title),
            t.R7$(3),
            t.SpI('Hosted by ', e.societyTitle, ''),
            t.R7$(3),
            t.SpI('\u{1f4c5} ', t.bMT(14, 5, o.parseDate(e.date)), ''),
            t.R7$(3),
            t.Y8G('ngIf', e.score && e.score > 0.01);
        }
      }
      function X(r, s) {
        if (
          (1 & r &&
            (t.qex(0),
            t.EFF(1, '\n    '),
            t.EFF(2, '\n    '),
            t.DNE(3, z, 15, 4, 'div', 27),
            t.EFF(4, '\n\n    '),
            t.EFF(5, '\n    '),
            t.DNE(6, Y, 19, 7, 'div', 28),
            t.EFF(7, '\n  '),
            t.bVm()),
          2 & r)
        ) {
          const e = s.$implicit;
          t.R7$(3), t.Y8G('ngIf', 'SOCIETY' === e.type), t.R7$(3), t.Y8G('ngIf', 'EVENT' === e.type);
        }
      }
      function N(r, s) {
        if (
          (1 & r &&
            (t.j41(0, 'div', 25), t.EFF(1, '\n  '), t.EFF(2, '\n  '), t.DNE(3, X, 8, 2, 'ng-container', 26), t.EFF(4, '\n'), t.k0s()),
          2 & r)
        ) {
          const e = t.XpG();
          t.R7$(3), t.Y8G('ngForOf', e.results());
        }
      }
      let L = (() => {
        class r {
          constructor(e) {
            (this.http = e),
              (this.searchTerm = (0, t.vPA)('')),
              (this.results = (0, t.vPA)([])),
              (this.isLoading = (0, t.vPA)(!1)),
              (this.elapsedMs = (0, t.vPA)(0)),
              (this.currentFilter = (0, t.vPA)('all')),
              (this.currentSort = (0, t.vPA)('similarity')),
              (this.quizTagIds = (0, t.vPA)([])),
              (this.startDate = (0, t.vPA)(null)),
              (this.endDate = (0, t.vPA)(null)),
              (this.page = (0, t.vPA)(1)),
              (this.itemsPerPage = (0, t.vPA)(E.re)),
              (this.totalItems = (0, t.vPA)(0)),
              (this.totalPages = (0, t.EWP)(() => {
                const o = this.totalItems(),
                  n = this.itemsPerPage();
                return n > 0 ? Math.ceil(o / n) : 0;
              })),
              (this.resultCount = (0, t.EWP)(() => this.results().length)),
              (this.feedbacks = []),
              (this.ceil = Math.ceil),
              (this.router = (0, t.WQX)(f.Ix)),
              (this.searchEngineService = (0, t.WQX)(D.y)),
              (this.activatedRoute = (0, t.WQX)(f.nX)),
              (this.dataUtils = (0, t.WQX)(k.G)),
              (this.modalService = (0, t.WQX)(P.Bq)),
              (this.ngZone = (0, t.WQX)(t.SKi)),
              (this.tagCache = new Map());
          }
          ngOnInit() {
            this.activatedRoute.queryParamMap.subscribe(e => {
              const o = e.get('page'),
                n = o ? parseInt(o, 10) : 1;
              this.page.set(n);
              const i = e.get('filterType'),
                g = e.getAll('filter'),
                p = e.get('q'),
                _ = e.get('sortBy'),
                U = e.get('startDate'),
                W = e.get('endDate'),
                V = p ?? '',
                M = 'quizResults' === i && g.length > 0 ? g.map(Number).filter(q => !isNaN(q)) : [];
              let u = 'all';
              M.length > 0 ? (u = 'society') : 'event' === i ? (u = 'event') : 'society' === i && (u = 'society');
              let y = 'similarity';
              'date' === _ && 'society' !== u && (y = 'date');
              const K = U ?? null,
                Q = W ?? null;
              this.searchTerm.set(V),
                this.currentFilter.set(u),
                this.currentSort.set(y),
                this.quizTagIds.set(M),
                this.startDate.set(K),
                this.endDate.set(Q),
                this.fetchResults();
            });
          }
          getTags(e) {
            if (!this.tagCache.has(e)) {
              const o = this.http.get(`/api/societies/${e}`).pipe(
                (0, F.T)(n => n.tags ?? []),
                (0, b.t)({ bufferSize: 1, refCount: !1 }),
                (0, c.W)(() => (0, h.of)([])),
              );
              this.tagCache.set(e, o);
            }
            return this.tagCache.get(e);
          }
          fetchResults() {
            this.isLoading.set(!0);
            const e = performance.now(),
              o = { filterType: this.currentFilter(), sortBy: this.currentSort(), page: this.page() - 1, size: this.itemsPerPage() };
            this.searchTerm() && (o.q = this.searchTerm()),
              this.quizTagIds().length > 0 && ((o.tagIds = this.quizTagIds()), this.currentFilter.set('society')),
              this.startDate() && (o.startDate = this.startDate()),
              this.endDate() && (o.endDate = this.endDate()),
              this.searchEngineService.executeQuery(o).subscribe({
                next: n => {
                  const i = performance.now();
                  this.totalItems.set(Number(n.headers.get(E.DI))),
                    this.results.set(n.body ?? []),
                    this.elapsedMs.set(Math.round(i - e)),
                    this.isLoading.set(!1);
                },
                error: n => {
                  console.error('\u274c Failed to fetch results:', n),
                    this.results.set([]),
                    this.totalItems.set(0),
                    this.elapsedMs.set(0),
                    this.isLoading.set(!1);
                },
              });
          }
          setFilter(e) {
            if (this.quizTagIds().length > 0) return;
            const o = {};
            (o.filterType = 'all' === e ? null : e),
              'society' === e && 'date' === this.currentSort() && (o.sortBy = null),
              'event' !== e && ((o.startDate = null), (o.endDate = null)),
              this.updateUrl(!0, o);
          }
          setSort(e) {
            if ('date' === e && ('society' === this.currentFilter() || this.quizTagIds().length > 0)) return;
            const o = {};
            (o.sortBy = 'similarity' === e ? null : e), this.updateUrl(!0, o);
          }
          setStartDate(e) {
            this.updateDateParams(e, this.endDate(), !0);
          }
          setEndDate(e) {
            const o = this.startDate();
            this.updateDateParams(o, o && e && e < o ? null : e, !0);
          }
          clearDates() {
            this.updateDateParams(null, null, !0);
          }
          loadPage(e) {
            e !== this.page() && this.updateUrl(!1, { page: e });
          }
          goToSociety(e) {
            e && this.router.navigate([`/society/${e}/view`]);
          }
          goToEvent(e) {
            e && this.router.navigate([`/event/${e}/view`]);
          }
          memberCountFor(e) {
            return e.memberCount;
          }
          eventCountFor(e) {
            return e.eventCount;
          }
          ownFeedbacks(e) {
            return this.feedbacks.filter(o => o.society?.id === e);
          }
          reviewCountFor(e) {
            return this.ownFeedbacks(e).length;
          }
          ratingAverageFor(e) {
            const o = this.ownFeedbacks(e);
            return o.length ? o.reduce((n, i) => n + (i.rating ?? 0), 0) / o.length : 0;
          }
          trackByResult(e, o) {
            return o.id;
          }
          parseDate(e) {
            return e ? (0, l.A)(e) : null;
          }
          toggleFavourite(e) {
            (e.isFaved = !e.isFaved),
              this.searchEngineService.toggleFavourite(e.id, e.isFaved).subscribe({ error: () => (e.isFaved = !e.isFaved) });
          }
          toggleMembership(e) {
            (e.isMember = !e.isMember),
              this.searchEngineService.toggleMembership(e.id).subscribe({ error: () => (e.isMember = !e.isMember) });
          }
          updateDateParams(e, o, n) {
            const i = {};
            (i.startDate = e), (i.endDate = o), this.updateUrl(n, i);
          }
          updateUrl(e, o) {
            const n = {},
              i = this.activatedRoute.snapshot.queryParams,
              g = { ...i, ...o };
            e
              ? (g.page = 1)
              : !Object.prototype.hasOwnProperty.call(o, 'page') && i.page
                ? (g.page = i.page)
                : !Object.prototype.hasOwnProperty.call(o, 'page') && !i.page && (g.page = 1);
            for (const p in g)
              if (Object.prototype.hasOwnProperty.call(g, p)) {
                const _ = g[p];
                null != _ && (n[p] = _);
              }
            ((void 0 !== n.page && n.page < 1) || void 0 === n.page) && (n.page = 1),
              this.router.navigate([], { relativeTo: this.activatedRoute, queryParams: n, onSameUrlNavigation: 'reload' });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || r)(t.rXU(T.Qq));
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: r,
              selectors: [['jhi-search-engine']],
              standalone: !0,
              features: [t.aNF],
              decls: 69,
              vars: 31,
              consts: [
                [1, 'search-info-text'],
                [1, 'controls-container'],
                [1, 'filter-controls'],
                ['type', 'button', 1, 'btn', 'btn-sm', 'btn-light', 3, 'click', 'title'],
                ['type', 'button', 1, 'btn', 'btn-sm', 'btn-light', 3, 'click', 'disabled', 'title'],
                ['class', 'date-range-filter', 4, 'ngIf'],
                [1, 'sort-controls'],
                ['type', 'button', 'title', 'Sort by similarity score', 1, 'btn', 'btn-sm', 'btn-light', 3, 'click'],
                ['class', 'loading-indicator', 4, 'ngIf'],
                ['class', 'no-result-warning', 4, 'ngIf'],
                ['class', 'search-info-text', 4, 'ngIf'],
                ['class', 'search-results', 4, 'ngIf'],
                ['aria-label', 'Pagination navigation'],
                [1, 'pagination-container'],
                [3, 'pageChange', 'collectionSize', 'page', 'pageSize', 'maxSize', 'rotate', 'boundaryLinks'],
                ['role', 'status', 'aria-live', 'polite', 1, 'page-indicator'],
                [1, 'date-range-filter'],
                ['for', 'startDate'],
                ['type', 'date', 'id', 'startDate', 1, 'date-input', 3, 'ngModelChange', 'ngModel'],
                ['for', 'endDate'],
                ['type', 'date', 'id', 'endDate', 1, 'date-input', 3, 'ngModelChange', 'ngModel', 'min'],
                ['type', 'button', 'class', 'clear-dates-btn', 'title', 'Clear date range', 3, 'click', 4, 'ngIf'],
                ['type', 'button', 'title', 'Clear date range', 1, 'clear-dates-btn', 3, 'click'],
                [1, 'loading-indicator'],
                [1, 'no-result-warning'],
                [1, 'search-results'],
                [4, 'ngFor', 'ngForOf'],
                [
                  'class',
                  'society-card soc-card',
                  'title',
                  'Click to view society',
                  'tabindex',
                  '0',
                  'role',
                  'button',
                  3,
                  'click',
                  'keydown.enter',
                  'keydown.space',
                  4,
                  'ngIf',
                ],
                [
                  'class',
                  'event-card',
                  'title',
                  'Click to view event',
                  'tabindex',
                  '0',
                  'role',
                  'button',
                  3,
                  'click',
                  'keydown.enter',
                  'keydown.space',
                  4,
                  'ngIf',
                ],
                [
                  'title',
                  'Click to view society',
                  'tabindex',
                  '0',
                  'role',
                  'button',
                  1,
                  'society-card',
                  'soc-card',
                  3,
                  'click',
                  'keydown.enter',
                  'keydown.space',
                ],
                ['alt', 'Society Logo', 'class', 'society-logo', 3, 'src', 4, 'ngIf'],
                [1, 'society-info'],
                ['class', 'similarity-score', 4, 'ngIf'],
                ['alt', 'Society Logo', 1, 'society-logo', 3, 'src'],
                [1, 'similarity-score'],
                [
                  'title',
                  'Click to view event',
                  'tabindex',
                  '0',
                  'role',
                  'button',
                  1,
                  'event-card',
                  3,
                  'click',
                  'keydown.enter',
                  'keydown.space',
                ],
                ['alt', 'Event Poster', 'class', 'event-poster', 3, 'src', 4, 'ngIf'],
                [1, 'event-info'],
                [1, 'event-society'],
                [1, 'event-date'],
                ['alt', 'Event Poster', 1, 'event-poster', 3, 'src'],
              ],
              template: function (o, n) {
                1 & o &&
                  (t.EFF(0, '\n\n'),
                  t.j41(1, 'h2'),
                  t.EFF(2, 'Search Results'),
                  t.k0s(),
                  t.EFF(3, '\n\n'),
                  t.EFF(4, '\n\n'),
                  t.j41(5, 'p', 0),
                  t.EFF(6),
                  t.k0s(),
                  t.EFF(7, '\n\n'),
                  t.EFF(8, '\n'),
                  t.j41(9, 'div', 1),
                  t.EFF(10, '\n  '),
                  t.j41(11, 'div', 2),
                  t.EFF(12, '\n    '),
                  t.j41(13, 'span'),
                  t.EFF(14, 'Filter by:'),
                  t.k0s(),
                  t.EFF(15, '\n    '),
                  t.j41(16, 'button', 3),
                  t.bIt('click', function () {
                    return n.setFilter('all');
                  }),
                  t.EFF(17, '\n      All\n    '),
                  t.k0s(),
                  t.EFF(18, '\n    '),
                  t.j41(19, 'button', 4),
                  t.bIt('click', function () {
                    return n.setFilter('society');
                  }),
                  t.EFF(20, '\n      Societies\n    '),
                  t.k0s(),
                  t.EFF(21, '\n    '),
                  t.j41(22, 'button', 4),
                  t.bIt('click', function () {
                    return n.setFilter('event');
                  }),
                  t.EFF(23, '\n      Events\n    '),
                  t.k0s(),
                  t.EFF(24, '\n\n    '),
                  t.EFF(25, '\n    '),
                  t.DNE(26, w, 15, 4, 'div', 5),
                  t.EFF(27, '\n  '),
                  t.k0s(),
                  t.EFF(28, '\n\n  '),
                  t.j41(29, 'div', 6),
                  t.EFF(30, '\n    '),
                  t.j41(31, 'span'),
                  t.EFF(32, 'Sort by:'),
                  t.k0s(),
                  t.EFF(33, '\n    '),
                  t.j41(34, 'button', 7),
                  t.bIt('click', function () {
                    return n.setSort('similarity');
                  }),
                  t.EFF(35, '\n      Similarity\n    '),
                  t.k0s(),
                  t.EFF(36, '\n    '),
                  t.j41(37, 'button', 4),
                  t.bIt('click', function () {
                    return n.setSort('date');
                  }),
                  t.EFF(38, '\n      Date\n    '),
                  t.k0s(),
                  t.EFF(39, '\n  '),
                  t.k0s(),
                  t.EFF(40, '\n'),
                  t.k0s(),
                  t.EFF(41, '\n\n'),
                  t.DNE(42, S, 2, 0, 'div', 8),
                  t.EFF(43, '\n\n'),
                  t.DNE(44, j, 2, 1, 'div', 9),
                  t.EFF(45, '\n\n'),
                  t.DNE(46, R, 2, 2, 'p', 10),
                  t.EFF(47, '\n\n'),
                  t.DNE(48, N, 5, 1, 'div', 11),
                  t.EFF(49, '\n\n'),
                  t.EFF(50, '\n'),
                  t.EFF(51, '\n'),
                  t.j41(52, 'nav', 12),
                  t.EFF(53, '\n  '),
                  t.j41(54, 'div', 13),
                  t.EFF(55, '\n    '),
                  t.EFF(56, '\n    '),
                  t.j41(57, 'ngb-pagination', 14),
                  t.bIt('pageChange', function (g) {
                    return n.loadPage(g);
                  }),
                  t.k0s(),
                  t.EFF(58, '\n  '),
                  t.k0s(),
                  t.EFF(59, '\n  '),
                  t.EFF(60, '\n  '),
                  t.j41(61, 'div', 15),
                  t.EFF(62, '\n    '),
                  t.j41(63, 'span'),
                  t.EFF(64),
                  t.k0s(),
                  t.EFF(65, '\n  '),
                  t.k0s(),
                  t.EFF(66, '\n'),
                  t.k0s(),
                  t.EFF(67, '\n'),
                  t.EFF(68, '\n')),
                  2 & o &&
                    (t.R7$(6),
                    t.SpI('\n  ', n.searchTerm() ? 'Searching for: ' + n.searchTerm() : '', '\n'),
                    t.R7$(10),
                    t.AVh('active', 'all' === n.currentFilter()),
                    t.FS9('title', n.quizTagIds().length > 0 ? 'Filter locked for quiz results' : 'Show all results'),
                    t.R7$(3),
                    t.AVh('active', 'society' === n.currentFilter()),
                    t.FS9('title', n.quizTagIds().length > 0 ? 'Filter locked for quiz results' : 'Show only societies'),
                    t.Y8G('disabled', n.quizTagIds().length > 0),
                    t.R7$(3),
                    t.AVh('active', 'event' === n.currentFilter()),
                    t.FS9('title', n.quizTagIds().length > 0 ? 'Filter locked for quiz results' : 'Show only events'),
                    t.Y8G('disabled', n.quizTagIds().length > 0),
                    t.R7$(4),
                    t.Y8G('ngIf', 'event' === n.currentFilter()),
                    t.R7$(8),
                    t.AVh('active', 'similarity' === n.currentSort()),
                    t.R7$(3),
                    t.AVh('active', 'date' === n.currentSort()),
                    t.FS9(
                      'title',
                      'society' === n.currentFilter() || n.quizTagIds().length > 0
                        ? 'Date sort only available for events'
                        : 'Sort by event date (newest first)',
                    ),
                    t.Y8G('disabled', 'society' === n.currentFilter() || n.quizTagIds().length > 0),
                    t.R7$(5),
                    t.Y8G('ngIf', n.isLoading()),
                    t.R7$(2),
                    t.Y8G('ngIf', !n.isLoading() && 0 === n.results().length),
                    t.R7$(2),
                    t.Y8G('ngIf', !n.isLoading() && n.results().length > 0),
                    t.R7$(2),
                    t.Y8G('ngIf', n.results().length > 0),
                    t.R7$(9),
                    t.Y8G('collectionSize', n.totalItems())('page', n.page())('pageSize', n.itemsPerPage())('maxSize', 5)('rotate', !0)(
                      'boundaryLinks',
                      !0,
                    ),
                    t.R7$(7),
                    t.Lme('Page ', n.page(), ' of ', n.totalPages(), ''));
              },
              dependencies: [f.iI, v.YN, v.me, v.BC, v.vS, d.A, C.Sq, C.bT, P.s5, C.QX, x.hA],
              styles: [
                '@charset "UTF-8";.search-results[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;margin-top:24px;justify-content:center}.society-card[_ngcontent-%COMP%], .event-card[_ngcontent-%COMP%]{display:flex;align-items:center;background:var(--t41-box-background);border:1px solid var(--t41-border-color);padding:16px;border-radius:12px;cursor:pointer;box-shadow:0 2px 6px var(--t41-shadow-color);transition:background .3s ease,border-color .3s ease,box-shadow .3s ease,transform .25s ease}.society-card[_ngcontent-%COMP%]:hover, .event-card[_ngcontent-%COMP%]:hover{transform:translateY(-4px);border-color:var(--t41-blue);box-shadow:0 6px 12px var(--t41-shadow-color)}.society-card[_ngcontent-%COMP%]:active, .event-card[_ngcontent-%COMP%]:active{transform:scale(.97);box-shadow:none!important}.society-logo[_ngcontent-%COMP%]{width:100px;height:100px;object-fit:cover;margin-right:16px;border-radius:10px;border:1px solid var(--t41-border-color);background-color:var(--t41-background-hover);flex-shrink:0}.society-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:1.1rem;font-weight:600;color:var(--t41-text-color)}.society-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .similarity-score[_ngcontent-%COMP%]{margin:6px 0 0;font-size:.95rem;color:var(--t41-text-color)}.similarity-score[_ngcontent-%COMP%]{font-size:.85rem;opacity:.75}.event-card[_ngcontent-%COMP%]{display:flex;align-items:center;padding:12px;border-radius:8px;cursor:pointer;box-shadow:0 1px 3px #0000001a}.event-poster[_ngcontent-%COMP%]{width:60px;height:60px;object-fit:cover;margin-right:16px;border-radius:8px;border:1px solid var(--t41-border-color)}.event-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin:0;font-size:calc(1.2rem * var(--font-coef));font-weight:600}.event-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:4px 0 0;color:var(--t41-text-color)}.event-date[_ngcontent-%COMP%], .event-location[_ngcontent-%COMP%], .event-description[_ngcontent-%COMP%], .event-society[_ngcontent-%COMP%]{font-size:calc(.9rem * var(--font-coef));color:var(--t41-text-color)}.controls-container[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding:8px;background-color:var(--t41-background-color);border:1px solid var(--t41-border-color);border-radius:4px;flex-wrap:wrap;gap:12px}.filter-controls[_ngcontent-%COMP%], .sort-controls[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px}.filter-controls[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], .sort-controls[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-weight:500;margin-right:4px}.controls-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{cursor:pointer;transition:all .2s ease-in-out}.controls-container[_ngcontent-%COMP%]   .btn-sm[_ngcontent-%COMP%]{padding:.25rem .6rem;font-size:calc(.875rem * var(--font-coef))}.controls-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{cursor:not-allowed;opacity:.65}.date-range-filter[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;margin-left:16px;flex-wrap:wrap;gap:6px}.date-range-filter[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-weight:500;font-size:calc(.9em * var(--font-coef));margin-bottom:0}.date-range-filter[_ngcontent-%COMP%]   .date-input[_ngcontent-%COMP%]{padding:.25rem .5rem;max-width:150px;border:1px solid var(--t41-border-color);border-radius:4px;font-size:calc(.9em * var(--font-coef))}.date-range-filter[_ngcontent-%COMP%]   .clear-dates-btn[_ngcontent-%COMP%]{padding:.1rem .4rem;font-size:calc(1.1rem * var(--font-coef));line-height:1;margin-left:4px;background-color:var(--t41-border-color);color:var(--t41-text-color);border:1px solid var(--t41-border-color)}.date-range-filter[_ngcontent-%COMP%]   .clear-dates-btn[_ngcontent-%COMP%]:hover{background-color:var(--t41-border-color);color:var(--t41-blue)}@media (max-width: 767.98px){.controls-container[_ngcontent-%COMP%]{flex-direction:column;align-items:stretch;gap:16px}.filter-controls[_ngcontent-%COMP%], .sort-controls[_ngcontent-%COMP%]{flex-wrap:wrap;justify-content:center;gap:6px 8px}.date-range-filter[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto;gap:8px 6px;margin-left:0;width:100%;align-items:center;margin-top:16px}.date-range-filter[_ngcontent-%COMP%]   label[for=startDate][_ngcontent-%COMP%]{grid-column:1;grid-row:1;justify-self:end}.date-range-filter[_ngcontent-%COMP%]   input#startDate[_ngcontent-%COMP%]{grid-column:2;grid-row:1;width:100%;max-width:none}.date-range-filter[_ngcontent-%COMP%]   label[for=endDate][_ngcontent-%COMP%]{grid-column:1;grid-row:2;justify-self:end}.date-range-filter[_ngcontent-%COMP%]   input#endDate[_ngcontent-%COMP%]{grid-column:2;grid-row:2;width:100%;max-width:none}.date-range-filter[_ngcontent-%COMP%]   .clear-dates-btn[_ngcontent-%COMP%]{grid-column:3;grid-row:1/span 2;align-self:center;flex-shrink:0;margin-left:0}}@media (max-width: 575.98px){.society-card[_ngcontent-%COMP%], .event-card[_ngcontent-%COMP%]{padding:0;gap:10px}.society-card[_ngcontent-%COMP%]:hover, .event-card[_ngcontent-%COMP%]:hover{padding:0}.society-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .event-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{font-size:calc(1.1rem * var(--font-coef))}.society-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .event-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{font-size:calc(.9rem * var(--font-coef));margin-top:2px}.similarity-score[_ngcontent-%COMP%]{font-size:calc(.8rem * var(--font-coef))}.event-date[_ngcontent-%COMP%], .event-location[_ngcontent-%COMP%], .event-description[_ngcontent-%COMP%], .event-society[_ngcontent-%COMP%], .event-duration[_ngcontent-%COMP%], .event-price[_ngcontent-%COMP%]{font-size:calc(.85rem * var(--font-coef))}}.pagination-container[_ngcontent-%COMP%]{display:flex;justify-content:center;margin-top:20px}.pagination-container[_ngcontent-%COMP%]     .page-item .page-link{padding:.25rem .6rem;font-size:.875rem;color:var(--t41-text-color);background-color:var(--t41-background-color);border:1px solid var(--t41-border-color);transition:all .2s ease-in-out;margin:0 2px;border-radius:.2rem}.pagination-container[_ngcontent-%COMP%]     .page-item .page-link:hover{color:var(--t41-text-color);background-color:var(--t41-background-color);border-color:var(--t41-blue)}.pagination-container[_ngcontent-%COMP%]     .page-item.active .page-link{z-index:3;color:var(--t41-background-color);background-color:var(--t41-blue);border-color:var(--t41-blue);font-weight:700}.pagination-container[_ngcontent-%COMP%]     .page-item.disabled .page-link{color:var(--t41-border-color);pointer-events:none;background-color:var(--t41-inverted-background);border-color:var(--t41-border-color);opacity:.65}@media (max-width: 575.98px){.pagination-container[_ngcontent-%COMP%]     .page-item{display:none}.pagination-container[_ngcontent-%COMP%]     .page-item:nth-child(2), .pagination-container[_ngcontent-%COMP%]     .page-item:nth-last-child(2){display:list-item}.pagination-container[_ngcontent-%COMP%]     .page-item:nth-child(2) .page-link, .pagination-container[_ngcontent-%COMP%]     .page-item:nth-last-child(2) .page-link{padding:.5rem 1rem;font-size:1rem}.pagination-container[_ngcontent-%COMP%]{justify-content:center;gap:10px}.page-indicator[_ngcontent-%COMP%]{display:block!important}}.no-result-warning[_ngcontent-%COMP%], .loading-indicator[_ngcontent-%COMP%]{padding:1rem;margin-top:1rem;border:1px solid transparent;border-radius:.25rem}.no-result-warning[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;gap:10px;width:fit-content;max-width:80%;margin:12px auto;padding:10px 18px;border-radius:12px;font-weight:500;color:var(--t41-red);background-color:#ff00000d;border:2px solid var(--t41-red);animation:_ngcontent-%COMP%_slideFadeIn .6s ease-out;font-size:1rem}.no-result-warning[_ngcontent-%COMP%]:before{content:"\\26a0\\fe0f";font-size:1.2em}@keyframes _ngcontent-%COMP%_slideFadeIn{0%{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}.loading-indicator[_ngcontent-%COMP%]{display:flex;justify-content:center;align-items:center;gap:8px;font-weight:400;font-size:1rem;color:var(--t41-green);background-color:#0080000d;border:1px solid var(--t41-green);width:max-content;max-width:80%;padding:8px 16px;margin:12px auto;border-radius:12px;animation:_ngcontent-%COMP%_pulseGlow 1.5s infinite ease-in-out}.loading-indicator[_ngcontent-%COMP%]:before{content:"";width:1em;height:1em;border:2px solid var(--t41-green);border-top:2px solid transparent;border-radius:50%;animation:_ngcontent-%COMP%_spin 1s linear infinite}@keyframes _ngcontent-%COMP%_spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes _ngcontent-%COMP%_pulseGlow{0%,to{box-shadow:0 0 0 var(--t41-green)}50%{box-shadow:0 0 10px var(--t41-green)}}.search-info-text[_ngcontent-%COMP%]{margin-bottom:16px;color:var(--t41-text-color)}.page-indicator[_ngcontent-%COMP%]{display:none;text-align:center;margin-top:8px;font-size:.9rem;color:var(--t41-text-color)}.controls-container[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:12px 16px;margin:16px auto;border:1px solid var(--t41-border-color);border-radius:12px;background-color:var(--t41-box-background);box-shadow:0 2px 6px var(--t41-shadow-color);animation:_ngcontent-%COMP%_controlsEntrance .5s ease-out;color:var(--t41-text-color)}.controls-container[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font-weight:500;margin-right:8px;color:var(--t41-text-color)}.controls-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:1px solid var(--t41-border-color);background-color:var(--t41-box-background);color:var(--t41-text-color);padding:6px 14px;border-radius:8px;font-weight:500;cursor:pointer;transition:all .2s ease-in-out}.controls-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background-color:var(--t41-background-hover);border-color:var(--t41-blue)}.controls-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--t41-blue);outline-offset:1px;border-color:var(--t41-blue);box-shadow:0 0 0 3px var(--t41-focus-shadow-color, rgba(0, 123, 255, .25))}.controls-container[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{background-color:var(--t41-blue);color:#fff;border-color:var(--t41-blue-dark);box-shadow:0 2px 8px var(--t41-shadow-color)}@keyframes _ngcontent-%COMP%_controlsEntrance{0%{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.society-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .event-card[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin-top:0;margin-bottom:.5rem;color:var(--t41-text-heading-color, #333);font-size:1.1em;font-weight:700}.society-card[_ngcontent-%COMP%]:focus-visible, .event-card[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--t41-blue, #007bff);outline-offset:2px;box-shadow:0 0 0 4px var(--t41-focus-shadow-color, rgba(0, 123, 255, .25));border-radius:4px}',
              ],
            });
          }
        }
        return r;
      })();
    },
    2564: (O, m, a) => {
      a.d(m, { hA: () => F, kP: () => b }), a(1036);
      var h = a(4438);
      let F = (() => {
          class c {
            transform(l) {
              return l ? l.format('D MMM YYYY') : '';
            }
            static {
              this.ɵfac = function (d) {
                return new (d || c)();
              };
            }
            static {
              this.ɵpipe = h.EJ8({ name: 'formatMediumDate', type: c, pure: !0, standalone: !0 });
            }
          }
          return c;
        })(),
        b = (() => {
          class c {
            transform(l) {
              return l ? l.format('D MMM YYYY HH:mm:ss') : '';
            }
            static {
              this.ɵfac = function (d) {
                return new (d || c)();
              };
            }
            static {
              this.ɵpipe = h.EJ8({ name: 'formatMediumDatetime', type: c, pure: !0, standalone: !0 });
            }
          }
          return c;
        })();
    },
  },
]);
