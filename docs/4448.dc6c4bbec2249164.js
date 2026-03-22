'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [4448],
  {
    4448: (h, l, i) => {
      i.r(l), i.d(l, { AdminPageComponent: () => f });
      var s = i(177),
        d = i(3208),
        g = i(2093),
        _ = i(4584),
        m = i(4845),
        t = i(4438);
      const P = ['tabButton'],
        C = ['tabPanel'];
      function M(a, b) {
        1 & a && (t.j41(0, 'div', 12, 1), t.EFF(2, '\n    '), t.EFF(3, '\n    '), t.nrm(4, 'jhi-user-mgmt'), t.EFF(5, '\n  '), t.k0s()),
          2 & a && t.BMQ('aria-labelledby', 'tab-user');
      }
      function p(a, b) {
        1 & a && (t.j41(0, 'div', 13, 1), t.EFF(2, '\n    '), t.EFF(3, '\n    '), t.nrm(4, 'jhi-society'), t.EFF(5, '\n  '), t.k0s()),
          2 & a && t.BMQ('aria-labelledby', 'tab-society');
      }
      function O(a, b) {
        1 & a && (t.j41(0, 'div', 14, 1), t.EFF(2, '\n    '), t.EFF(3, '\n    '), t.nrm(4, 'jhi-event'), t.EFF(5, '\n  '), t.k0s()),
          2 & a && t.BMQ('aria-labelledby', 'tab-events');
      }
      function u(a, b) {
        1 & a &&
          (t.j41(0, 'div', 15, 1), t.EFF(2, '\n    '), t.EFF(3, '\n    '), t.nrm(4, 'jhi-sitewide-analytics'), t.EFF(5, '\n  '), t.k0s()),
          2 & a && t.BMQ('aria-labelledby', 'tab-analytics');
      }
      let f = (() => {
        class a {
          constructor() {
            (this.tabs = ['user', 'society', 'events', 'analytics']), (this.activeTab = 'user'), (this.activeTabIndex = 0);
          }
          ngAfterViewInit() {
            this.updateTabIndices();
          }
          setTab(o, e) {
            (this.activeTab = o), (this.activeTabIndex = e), this.updateTabIndices();
          }
          onKeydown(o) {
            let e = null;
            switch (o.key) {
              case 'ArrowRight':
                e = (this.activeTabIndex + 1) % this.tabs.length;
                break;
              case 'ArrowLeft':
                e = (this.activeTabIndex - 1 + this.tabs.length) % this.tabs.length;
                break;
              case 'Home':
                e = 0;
                break;
              case 'End':
                e = this.tabs.length - 1;
            }
            null !== e &&
              e !== this.activeTabIndex &&
              (o.preventDefault(), this.setTab(this.tabs[e], e), this.tabButtons.toArray()[e].nativeElement.focus());
          }
          updateTabIndices() {
            setTimeout(() => {
              this.tabButtons.forEach((o, e) => {
                o.nativeElement.setAttribute('tabindex', e === this.activeTabIndex ? '0' : '-1');
              }),
                this.tabPanels.forEach((o, e) => {
                  o.nativeElement.setAttribute('tabindex', e === this.activeTabIndex ? '0' : '-1');
                });
            });
          }
          static {
            this.ɵfac = function (e) {
              return new (e || a)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: a,
              selectors: [['jhi-team-admin-page']],
              viewQuery: function (e, n) {
                if ((1 & e && (t.GBs(P, 5), t.GBs(C, 5)), 2 & e)) {
                  let c;
                  t.mGM((c = t.lsd())) && (n.tabButtons = c), t.mGM((c = t.lsd())) && (n.tabPanels = c);
                }
              },
              standalone: !0,
              features: [t.aNF],
              decls: 32,
              vars: 24,
              consts: [
                ['tabButton', ''],
                ['tabPanel', ''],
                ['role', 'tablist', 'aria-label', 'Admin Sections', 1, 'tabs', 3, 'keydown'],
                ['role', 'tab', 'id', 'tab-user', 1, 'btn-light', 3, 'click', 'tabindex'],
                ['role', 'tab', 'id', 'tab-society', 1, 'btn-light', 3, 'click', 'tabindex'],
                ['role', 'tab', 'id', 'tab-events', 1, 'btn-light', 3, 'click', 'tabindex'],
                ['role', 'tab', 'id', 'tab-analytics', 1, 'btn-light', 3, 'click', 'tabindex'],
                [1, 'tab-content'],
                ['role', 'tabpanel', 'id', 'panel-user', 'tabindex', '0', 4, 'ngIf'],
                ['role', 'tabpanel', 'id', 'panel-society', 'tabindex', '0', 4, 'ngIf'],
                ['role', 'tabpanel', 'id', 'panel-events', 'tabindex', '0', 4, 'ngIf'],
                ['role', 'tabpanel', 'id', 'panel-analytics', 'tabindex', '0', 4, 'ngIf'],
                ['role', 'tabpanel', 'id', 'panel-user', 'tabindex', '0'],
                ['role', 'tabpanel', 'id', 'panel-society', 'tabindex', '0'],
                ['role', 'tabpanel', 'id', 'panel-events', 'tabindex', '0'],
                ['role', 'tabpanel', 'id', 'panel-analytics', 'tabindex', '0'],
              ],
              template: function (e, n) {
                if (1 & e) {
                  const c = t.RV6();
                  t.EFF(0, '\n'),
                    t.j41(1, 'div', 2),
                    t.bIt('keydown', function (v) {
                      return t.eBV(c), t.Njj(n.onKeydown(v));
                    }),
                    t.EFF(2, '\n  '),
                    t.j41(3, 'button', 3, 0),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(n.setTab('user', 0));
                    }),
                    t.EFF(5, '\n    User\n  '),
                    t.k0s(),
                    t.EFF(6, '\n  '),
                    t.j41(7, 'button', 4, 0),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(n.setTab('society', 1));
                    }),
                    t.EFF(9, '\n    Society\n  '),
                    t.k0s(),
                    t.EFF(10, '\n  '),
                    t.j41(11, 'button', 5, 0),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(n.setTab('events', 2));
                    }),
                    t.EFF(13, '\n    Events\n  '),
                    t.k0s(),
                    t.EFF(14, '\n  '),
                    t.j41(15, 'button', 6, 0),
                    t.bIt('click', function () {
                      return t.eBV(c), t.Njj(n.setTab('analytics', 3));
                    }),
                    t.EFF(17, '\n    Analytics\n  '),
                    t.k0s(),
                    t.EFF(18, '\n'),
                    t.k0s(),
                    t.EFF(19, '\n\n'),
                    t.EFF(20, '\n'),
                    t.j41(21, 'div', 7),
                    t.EFF(22, '\n  '),
                    t.DNE(23, M, 6, 1, 'div', 8),
                    t.EFF(24, '\n  '),
                    t.DNE(25, p, 6, 1, 'div', 9),
                    t.EFF(26, '\n  '),
                    t.DNE(27, O, 6, 1, 'div', 10),
                    t.EFF(28, '\n  '),
                    t.DNE(29, u, 6, 1, 'div', 11),
                    t.EFF(30, '\n'),
                    t.k0s(),
                    t.EFF(31, '\n');
                }
                2 & e &&
                  (t.R7$(3),
                  t.AVh('active', 'user' === n.activeTab),
                  t.Y8G('tabindex', 'user' === n.activeTab ? 0 : -1),
                  t.BMQ('aria-selected', 'user' === n.activeTab)('aria-controls', 'panel-user'),
                  t.R7$(4),
                  t.AVh('active', 'society' === n.activeTab),
                  t.Y8G('tabindex', 'society' === n.activeTab ? 0 : -1),
                  t.BMQ('aria-selected', 'society' === n.activeTab)('aria-controls', 'panel-society'),
                  t.R7$(4),
                  t.AVh('active', 'events' === n.activeTab),
                  t.Y8G('tabindex', 'events' === n.activeTab ? 0 : -1),
                  t.BMQ('aria-selected', 'events' === n.activeTab)('aria-controls', 'panel-events'),
                  t.R7$(4),
                  t.AVh('active', 'analytics' === n.activeTab),
                  t.Y8G('tabindex', 'analytics' === n.activeTab ? 0 : -1),
                  t.BMQ('aria-selected', 'analytics' === n.activeTab)('aria-controls', 'panel-analytics'),
                  t.R7$(8),
                  t.Y8G('ngIf', 'user' === n.activeTab),
                  t.R7$(2),
                  t.Y8G('ngIf', 'society' === n.activeTab),
                  t.R7$(2),
                  t.Y8G('ngIf', 'events' === n.activeTab),
                  t.R7$(2),
                  t.Y8G('ngIf', 'analytics' === n.activeTab));
              },
              dependencies: [s.bT, d.default, g.SocietyComponent, _.EventComponent, m.SitewideAnalyticsComponent],
              styles: [
                '.tabs[_ngcontent-%COMP%]{margin-top:4px;margin-bottom:20px;display:flex;justify-content:flex-start;gap:1rem;margin-bottom:1.5rem}.tabs[_ngcontent-%COMP%]   button[role=tab][_ngcontent-%COMP%]{background:none;border:none;padding:10px 15px;margin:0;font-size:calc(1rem * var(--font-coef));font-weight:600;color:#555;cursor:pointer;position:relative;border-bottom:3px solid transparent;transition:color .2s ease,border-color .2s ease}.tabs[_ngcontent-%COMP%]   button[role=tab].active[_ngcontent-%COMP%]{color:#007bff;border-bottom-color:#007bff;font-weight:700}.tabs[_ngcontent-%COMP%]   button[role=tab][_ngcontent-%COMP%]:hover:not(.active){color:#000;border-bottom-color:#ccc}.tab-content[_ngcontent-%COMP%]{padding:20px;border:1px solid #ddd;border-radius:5px;background:#f9f9f9}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]{margin-bottom:1rem}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]{display:flex;gap:.75rem}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem;padding:.4rem 1rem;border:none;border-radius:6px;font-weight:600;font-size:calc(.95rem * var(--font-coef));text-transform:uppercase;transition:background-color .2s ease,transform .2s ease}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-primary[_ngcontent-%COMP%]{background-color:#4169e1;color:#fff}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-primary[_ngcontent-%COMP%]:hover{background-color:#355ad1;transform:scale(1.03)}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-primary[_ngcontent-%COMP%]:active{background-color:#2c4dbf}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%]{background-color:#f1f1f1;color:#333}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%]:hover{background-color:#e1e1e1;transform:scale(1.03)}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn.btn-secondary[_ngcontent-%COMP%]:active{background-color:#d0d0d0}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{font-weight:600;background-color:#fafafa}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:1rem;vertical-align:middle}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]{display:flex;gap:.5rem;justify-content:flex-end}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%], .tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]{padding:.3rem .8rem;font-weight:600;font-size:calc(.9rem * var(--font-coef));border-radius:6px;border:none;transition:background-color .2s ease,transform .2s ease}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%]{background-color:#3b82f6;color:#fff}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%]:hover{background-color:#2563eb;transform:scale(1.05)}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%]:active{background-color:#1d4ed8}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]{background-color:#ef4444;color:#fff}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]:hover{background-color:#dc2626;transform:scale(1.05)}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]:active{background-color:#b91c1c}@media (max-width: 767.98px){.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:.5rem}.tab-content[_ngcontent-%COMP%]   .toolbar[_ngcontent-%COMP%]   .button-group[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{width:auto;padding:.5rem .9rem;font-size:calc(.85rem * var(--font-coef))}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:.6rem .5rem;font-size:calc(.85rem * var(--font-coef))}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-group[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-end;gap:.4rem}.tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-edit[_ngcontent-%COMP%], .tab-content[_ngcontent-%COMP%]   .admin-table[_ngcontent-%COMP%]   .btn-delete[_ngcontent-%COMP%]{width:100%;text-align:right;font-size:calc(.85rem * var(--font-coef));padding:.4rem .6rem}}.tab-content[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_fadeIn .3s ease}@keyframes _ngcontent-%COMP%_fadeIn{0%{opacity:.2}to{opacity:1}}',
              ],
            });
          }
        }
        return a;
      })();
    },
  },
]);
