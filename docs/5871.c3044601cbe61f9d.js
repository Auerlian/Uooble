'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5871],
  {
    5871: (O, d, c) => {
      c.r(d), c.d(d, { QuizComponent: () => y });
      const b = [
        { id: 0, title: 'Social Club', description: 'What category of society are you looking to join?' },
        { id: 1, title: 'Events', description: 'What type of events would you enjoy attending?' },
        { id: 2, title: 'Interests', description: 'What are your main personal or academic interests?' },
        { id: 3, title: 'Meeting Type', description: 'Do you prefer to meet online or in person?' },
        { id: 4, title: 'Availability', description: 'Which days of the week are you typically available?' },
        { id: 5, title: 'Factors', description: 'What factors are most important when choosing a society?' },
      ];
      var l = c(177),
        t = c(4438);
      function g(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'button', 6),
            t.bIt('click', function () {
              const e = t.eBV(n).$implicit,
                i = t.XpG();
              return t.Njj(i.onToggle(e));
            })('keydown', function (e) {
              const i = t.eBV(n).$implicit,
                u = t.XpG();
              return t.Njj(u.onKeydown(e, i));
            }),
            t.EFF(1),
            t.k0s();
        }
        if (2 & s) {
          const n = r.$implicit,
            o = r.index,
            e = t.XpG();
          t.AVh('selected', e.isSelected(n))('full-width', e.isFullWidth(o)),
            t.BMQ('tabindex', e.isActive ? 0 : -1)('aria-pressed', e.isSelected(n)),
            t.R7$(),
            t.SpI('\n      ', n.label, '\n    ');
        }
      }
      let p = (() => {
        class s {
          constructor() {
            (this.isLastQuestion = !1),
              (this.isActive = !1),
              (this.toggleOption = new t.bkB()),
              (this.next = new t.bkB()),
              (this.enterPressed = new t.bkB());
          }
          onToggle(n) {
            this.toggleOption.emit({ index: this.questionIndex, tag: n });
          }
          isSelected(n) {
            return this.selectedOptions.has(n.id);
          }
          isFullWidth(n) {
            const o = this.question.options.length;
            return o % 2 == 1 && n === o - 1;
          }
          onKeydown(n, o) {
            'Space' === n.code || ' ' === n.key
              ? (n.preventDefault(), this.onToggle(o))
              : ('Enter' === n.code || 'Enter' === n.key) && (n.preventDefault(), this.enterPressed.emit());
          }
          focusFirstOption() {
            setTimeout(() => {
              document.querySelector(`jhi-quiz-question:nth-of-type(${this.questionIndex + 1}) .option-btn[tabindex='0']`)?.focus();
            }, 0);
          }
          static {
            this.ɵfac = function (o) {
              return new (o || s)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: s,
              selectors: [['jhi-quiz-question']],
              inputs: {
                question: 'question',
                questionIndex: 'questionIndex',
                selectedOptions: 'selectedOptions',
                isLastQuestion: 'isLastQuestion',
                isActive: 'isActive',
              },
              outputs: { toggleOption: 'toggleOption', next: 'next', enterPressed: 'enterPressed' },
              standalone: !0,
              features: [t.aNF],
              decls: 17,
              vars: 8,
              consts: [
                [1, 'question-container'],
                [1, 'text-center'],
                [1, 'question-title', 3, 'id'],
                [1, 'question-description', 3, 'id'],
                ['role', 'group', 1, 'options-grid'],
                ['class', 'option-btn', 'role', 'button', 3, 'selected', 'full-width', 'click', 'keydown', 4, 'ngFor', 'ngForOf'],
                ['role', 'button', 1, 'option-btn', 3, 'click', 'keydown'],
              ],
              template: function (o, e) {
                1 & o &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'div', 1),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'h2', 2),
                  t.EFF(5),
                  t.k0s(),
                  t.EFF(6, '\n    '),
                  t.j41(7, 'p', 3),
                  t.EFF(8),
                  t.k0s(),
                  t.EFF(9, '\n  '),
                  t.k0s(),
                  t.EFF(10, '\n\n  '),
                  t.j41(11, 'div', 4),
                  t.EFF(12, '\n    '),
                  t.DNE(13, g, 2, 7, 'button', 5),
                  t.EFF(14, '\n  '),
                  t.k0s(),
                  t.EFF(15, '\n'),
                  t.k0s(),
                  t.EFF(16, '\n')),
                  2 & o &&
                    (t.R7$(4),
                    t.Y8G('id', 'question-title-' + e.questionIndex),
                    t.BMQ('tabindex', e.isActive ? 0 : -1)('aria-label', e.question.title + '. ' + e.question.description),
                    t.R7$(),
                    t.SpI('\n      ', e.question.title, '\n    '),
                    t.R7$(2),
                    t.Y8G('id', 'question-desc-' + e.questionIndex),
                    t.R7$(),
                    t.JRh(e.question.description),
                    t.R7$(3),
                    t.BMQ('aria-labelledby', 'question-title-' + e.questionIndex),
                    t.R7$(2),
                    t.Y8G('ngForOf', e.question.options));
              },
              dependencies: [l.MD, l.Sq],
              styles: [
                '.question-container[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center}.text-center[_ngcontent-%COMP%]{text-align:center;margin-bottom:1.5rem}.question-title[_ngcontent-%COMP%]{font-size:calc(1.6rem * var(--font-coef));margin-bottom:.5rem;color:var(--t41-text-color)}.question-description[_ngcontent-%COMP%]{font-size:calc(1rem * var(--font-coef));color:var(--t41-text-color);opacity:.7;max-width:500px;margin:0 auto}.options-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:1rem;width:100%;max-width:500px;margin-top:1rem}.option-btn[_ngcontent-%COMP%]{padding:.75rem 1rem;border:1px solid var(--t41-border-color);border-radius:6px;background-color:var(--t41-box-background);color:var(--t41-text-color);cursor:pointer;font-weight:500;transition:all .2s ease}.option-btn.selected[_ngcontent-%COMP%]{background-color:var(--t41-blue);color:var(--t41-box-background);border-color:var(--t41-blue)}.option-btn[_ngcontent-%COMP%]:hover{background-color:var(--t41-background-hover)}.option-btn.selected[_ngcontent-%COMP%]:hover{background-color:var(--t41-blue-dark)}.option-btn.full-width[_ngcontent-%COMP%]{grid-column:span 2;justify-self:center}.option-btn.full-width[_ngcontent-%COMP%]{grid-column:span 2;width:100%;justify-self:center}.option-btn[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--t41-blue);outline-offset:2px}.option-btn.selected[_ngcontent-%COMP%]:focus-visible{outline:3px solid var(--t41-box-background);outline-offset:-4px;background-color:var(--t41-blue);border-color:var(--t41-blue);box-shadow:0 0 8px var(--t41-blue)}.option-btn.selected[_ngcontent-%COMP%]{background-color:#007bff;color:#fff;border:3px solid #007bff;font-weight:700;box-shadow:0 0 5px #007bff}',
              ],
            });
          }
        }
        return s;
      })();
      var _ = c(5964),
        f = c(6697),
        m = c(7460),
        h = c(4937);
      function x(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'button', 10),
            t.bIt('click', function () {
              const e = t.eBV(n).index,
                i = t.XpG();
              return t.Njj(i.goToQuestion(e));
            })('keydown.enter', function () {
              const e = t.eBV(n).index,
                i = t.XpG();
              return t.Njj(i.goToQuestion(e));
            })('keydown.space', function () {
              const e = t.eBV(n).index,
                i = t.XpG();
              return t.Njj(i.goToQuestion(e));
            }),
            t.EFF(1),
            t.k0s();
        }
        if (2 & s) {
          const n = r.$implicit,
            o = r.index,
            e = t.XpG();
          t.AVh('active', o === e.currentQuestionIndex),
            t.Y8G('disabled', !e.canNavigateTo(o)),
            t.BMQ('tabindex', e.canNavigateTo(o) ? 0 : -1),
            t.R7$(),
            t.SpI('\n      ', n.title, '\n    ');
        }
      }
      function v(s, r) {
        if (
          (1 & s &&
            (t.j41(0, 'div', 11),
            t.EFF(1, '\n    '),
            t.j41(2, 'div', 12),
            t.EFF(3, '\n      '),
            t.nrm(4, 'div', 13),
            t.EFF(5, '\n    '),
            t.k0s(),
            t.EFF(6, '\n    '),
            t.j41(7, 'div', 14),
            t.EFF(8),
            t.k0s(),
            t.EFF(9, '\n  '),
            t.k0s()),
          2 & s)
        ) {
          const n = t.XpG();
          t.R7$(4),
            t.xc7('width', ((n.currentQuestionIndex + 1) / n.questions.length) * 100, '%'),
            t.R7$(4),
            t.Lme('Question ', n.currentQuestionIndex + 1, ' of ', n.questions.length, '');
        }
      }
      function F(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'div', 15),
            t.EFF(1, '\n        '),
            t.j41(2, 'jhi-quiz-question', 16),
            t.bIt('toggleOption', function (e) {
              t.eBV(n);
              const i = t.XpG();
              return t.Njj(i.onOptionToggled(e));
            })('enterPressed', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.goToQuestion(e.currentQuestionIndex + 1));
            }),
            t.k0s(),
            t.EFF(3, '\n      '),
            t.k0s();
        }
        if (2 & s) {
          const n = r.$implicit,
            o = r.index,
            e = t.XpG();
          t.xc7('width', 100 / e.questions.length, '%'),
            t.R7$(2),
            t.Y8G('question', n)('questionIndex', o)('selectedOptions', e.getSelectedOptions(o))(
              'isLastQuestion',
              o === e.questions.length - 1,
            )('isActive', o === e.currentQuestionIndex);
        }
      }
      function k(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'button', 17),
            t.bIt('click', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.goToQuestion(e.currentQuestionIndex - 1));
            })('keydown.enter', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.goToQuestion(e.currentQuestionIndex - 1));
            })('keydown.space', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.goToQuestion(e.currentQuestionIndex - 1));
            }),
            t.EFF(1, '\n        Previous\n      '),
            t.k0s();
        }
        if (2 & s) {
          const n = t.XpG();
          t.BMQ('tabindex', n.currentQuestionIndex > 0 ? 0 : -1);
        }
      }
      function Q(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'button', 10),
            t.bIt('click', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.goToQuestion(e.currentQuestionIndex + 1));
            })('keydown.enter', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.hasSelection(e.currentQuestionIndex) && e.goToQuestion(e.currentQuestionIndex + 1));
            })('keydown.space', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.hasSelection(e.currentQuestionIndex) && e.goToQuestion(e.currentQuestionIndex + 1));
            }),
            t.EFF(1, '\n        Next\n      '),
            t.k0s();
        }
        if (2 & s) {
          const n = t.XpG();
          t.Y8G('disabled', !n.hasSelection(n.currentQuestionIndex)),
            t.BMQ('tabindex', n.currentQuestionIndex < n.questions.length - 1 ? 0 : -1);
        }
      }
      function C(s, r) {
        if (1 & s) {
          const n = t.RV6();
          t.j41(0, 'button', 10),
            t.bIt('click', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.submitPreferences());
            })('keydown.enter', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.hasSelection(e.currentQuestionIndex) && e.submitPreferences());
            })('keydown.space', function () {
              t.eBV(n);
              const e = t.XpG();
              return t.Njj(e.hasSelection(e.currentQuestionIndex) && e.submitPreferences());
            }),
            t.EFF(1, '\n        Finish\n      '),
            t.k0s();
        }
        if (2 & s) {
          const n = t.XpG();
          t.Y8G('disabled', !n.hasSelection(n.currentQuestionIndex)),
            t.BMQ('tabindex', n.currentQuestionIndex === n.questions.length - 1 ? 0 : -1);
        }
      }
      let y = (() => {
        class s {
          constructor(n, o, e) {
            (this.userPreferencesService = n),
              (this.router = o),
              (this.ngZone = e),
              (this.questions = []),
              (this.currentQuestionIndex = 0),
              (this.userResponses = {}),
              (this.isMobile = !1),
              (this.getSelectedOptions = i => this.userResponses[i] ?? new Set()),
              (this.onOptionToggled = ({ index: i, tag: u }) => {
                this.userResponses[i] || (this.userResponses[i] = new Set());
                const a = this.userResponses[i];
                a.has(u.id) ? a.delete(u.id) : a.add(u.id);
              }),
              (this.isSelected = (i, u) => this.userResponses[i]?.has(u.id) ?? !1),
              (this.hasSelection = i => (this.userResponses[i]?.size ?? 0) > 0),
              (this.goToQuestion = i => {
                if (i >= 0 && i < this.questions.length) {
                  const u = this.currentQuestionIndex;
                  (this.currentQuestionIndex = i),
                    u !== i &&
                      this.ngZone.onStable
                        .pipe(
                          (0, _.p)(a => a),
                          (0, f.s)(1),
                        )
                        .subscribe(() => {
                          this.questionComponents?.find(w => w.questionIndex === this.currentQuestionIndex)?.focusFirstOption();
                        });
                }
              }),
              (this.getAnswer = i => Array.from(this.userResponses[i] ?? []).join(', ')),
              (this.canNavigateTo = i => i === this.currentQuestionIndex || this.hasSelection(i)),
              (this.submitPreferences = () => {
                const i = Object.values(this.userResponses)
                  .flatMap(u => Array.from(u ?? []))
                  .filter(Boolean);
                this.router.navigate(['/search-engine'], { queryParams: { filter: i, filterType: 'quizResults' } });
              });
          }
          ngOnInit() {
            (this.isMobile = window.innerWidth <= 768),
              window.addEventListener('resize', () => {
                this.isMobile = window.innerWidth <= 768;
              }),
              this.userPreferencesService.getQuizTagsGroupedByQuestion().subscribe({
                next: n => {
                  this.questions = b.map(o => {
                    const e = n[o.id] ?? [];
                    return { ...o, options: e };
                  });
                },
                error(n) {
                  console.error('Failed to load tag options:', n), alert('Failed to load quiz questions.');
                },
              });
          }
          static {
            this.ɵfac = function (o) {
              return new (o || s)(t.rXU(m.H), t.rXU(h.Ix), t.rXU(t.SKi));
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: s,
              selectors: [['jhi-quiz']],
              viewQuery: function (o, e) {
                if ((1 & o && t.GBs(p, 5), 2 & o)) {
                  let i;
                  t.mGM((i = t.lsd())) && (e.questionComponents = i);
                }
              },
              standalone: !0,
              features: [t.aNF],
              decls: 34,
              vars: 10,
              consts: [
                [1, 'quiz-container'],
                [1, 'question-list'],
                ['type', 'button', 3, 'disabled', 'active', 'click', 'keydown.enter', 'keydown.space', 4, 'ngFor', 'ngForOf'],
                ['class', 'progress-bar-wrapper', 4, 'ngIf'],
                [1, 'question-wrapper'],
                [1, 'question-slide'],
                ['class', 'question-panel', 3, 'width', 4, 'ngFor', 'ngForOf'],
                [1, 'nav-buttons'],
                ['type', 'button', 3, 'click', 'keydown.enter', 'keydown.space', 4, 'ngIf'],
                ['type', 'button', 3, 'disabled', 'click', 'keydown.enter', 'keydown.space', 4, 'ngIf'],
                ['type', 'button', 3, 'click', 'keydown.enter', 'keydown.space', 'disabled'],
                [1, 'progress-bar-wrapper'],
                [1, 'progress-bar-track'],
                [1, 'progress-bar-fill'],
                [1, 'progress-bar-label'],
                [1, 'question-panel'],
                [3, 'toggleOption', 'enterPressed', 'question', 'questionIndex', 'selectedOptions', 'isLastQuestion', 'isActive'],
                ['type', 'button', 3, 'click', 'keydown.enter', 'keydown.space'],
              ],
              template: function (o, e) {
                1 & o &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.EFF(2, '\n  '),
                  t.j41(3, 'div', 1),
                  t.EFF(4, '\n    '),
                  t.j41(5, 'h3'),
                  t.EFF(6, 'Questions'),
                  t.k0s(),
                  t.EFF(7, '\n    '),
                  t.DNE(8, x, 2, 5, 'button', 2),
                  t.EFF(9, '\n  '),
                  t.k0s(),
                  t.EFF(10, '\n\n  '),
                  t.EFF(11, '\n  '),
                  t.DNE(12, v, 10, 4, 'div', 3),
                  t.EFF(13, '\n\n  '),
                  t.EFF(14, '\n  '),
                  t.j41(15, 'div', 4),
                  t.EFF(16, '\n    '),
                  t.j41(17, 'div', 5),
                  t.EFF(18, '\n      '),
                  t.DNE(19, F, 4, 7, 'div', 6),
                  t.EFF(20, '\n    '),
                  t.k0s(),
                  t.EFF(21, '\n\n    '),
                  t.EFF(22, '\n    '),
                  t.j41(23, 'div', 7),
                  t.EFF(24, '\n      '),
                  t.DNE(25, k, 2, 1, 'button', 8),
                  t.EFF(26, '\n\n      '),
                  t.DNE(27, Q, 2, 2, 'button', 9),
                  t.EFF(28, '\n\n      '),
                  t.DNE(29, C, 2, 2, 'button', 9),
                  t.EFF(30, '\n    '),
                  t.k0s(),
                  t.EFF(31, '\n  '),
                  t.k0s(),
                  t.EFF(32, '\n'),
                  t.k0s(),
                  t.EFF(33, '\n')),
                  2 & o &&
                    (t.R7$(8),
                    t.Y8G('ngForOf', e.questions),
                    t.R7$(4),
                    t.Y8G('ngIf', e.isMobile),
                    t.R7$(5),
                    t.xc7('transform', 'translateX(-' + (100 / e.questions.length) * e.currentQuestionIndex + '%)')(
                      'width',
                      100 * e.questions.length,
                      '%',
                    ),
                    t.R7$(2),
                    t.Y8G('ngForOf', e.questions),
                    t.R7$(6),
                    t.Y8G('ngIf', e.currentQuestionIndex > 0),
                    t.R7$(2),
                    t.Y8G('ngIf', e.currentQuestionIndex < e.questions.length - 1),
                    t.R7$(2),
                    t.Y8G('ngIf', e.currentQuestionIndex === e.questions.length - 1));
              },
              dependencies: [p, l.MD, l.Sq, l.bT],
              styles: [
                '.quiz-container[_ngcontent-%COMP%]{display:flex;gap:2rem;padding:2rem;font-family:Segoe UI,sans-serif}@media (max-width: 768px){.quiz-container[_ngcontent-%COMP%]{flex-direction:column}}.question-list[_ngcontent-%COMP%]{max-width:220px;background:var(--t41-box-background);padding:1rem;border-radius:8px;border:1px solid var(--t41-border-color)}.question-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{width:100%;padding:.5rem 1rem;margin-bottom:.5rem;border:1px solid transparent;border-radius:5px;background:var(--t41-background-color);color:var(--t41-text-color);cursor:pointer;transition:background .2s}.question-list[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{background:var(--t41-blue);color:var(--t41-box-background)}.question-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{color:var(--t41-blue);background:var(--t41-background-color);border-color:var(--t41-blue)}.question-list[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{background-color:var(--t41-disabled-bg);color:var(--t41-disabled-text);border:none;cursor:not-allowed}@media (max-width: 768px){.question-list[_ngcontent-%COMP%]{display:none}}.question-wrapper[_ngcontent-%COMP%]{flex:1;overflow:hidden;position:relative;border:1px solid var(--t41-border-color);border-radius:8px}.question-slide[_ngcontent-%COMP%]{display:flex;transition:transform .4s ease}.question-panel[_ngcontent-%COMP%]{flex-shrink:0;padding:1rem;color:var(--t41-text-color)}.nav-buttons[_ngcontent-%COMP%]{margin-top:1rem;display:flex;gap:1rem;justify-content:flex-end}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:.6rem 1.2rem;border:none;border-radius:6px;cursor:pointer}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{background-color:var(--t41-disabled-bg);color:var(--t41-disabled-text);cursor:not-allowed}.nav-buttons[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:1rem;margin-bottom:2rem}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:.6rem 1.2rem;border:none;border-radius:6px;background-color:var(--t41-blue);color:var(--t41-box-background);font-weight:500;cursor:pointer;border:3px solid transparent;transition:all .2s ease-in-out}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled){background-color:var(--t41-blue-dark);border-color:var(--t41-blue-dark);transform:translateY(-1px)}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:not(:disabled){outline:none;border-color:var(--t41-blue-dark);box-shadow:0 0 0 3px var(--t41-focus-shadow-color, rgba(0, 123, 255, .3))}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible:disabled{outline:none;border:3px solid var(--t41-disabled-text, #888);box-shadow:none;background-color:var(--t41-disabled-bg);color:var(--t41-disabled-text)}.nav-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled{background-color:var(--t41-disabled-bg);color:var(--t41-disabled-text);cursor:not-allowed;transform:none;border:3px solid transparent;box-shadow:none}.progress-bar-wrapper[_ngcontent-%COMP%]{margin-bottom:1rem;padding-inline:1rem;display:none}@media (max-width: 768px){.progress-bar-wrapper[_ngcontent-%COMP%]{display:block}}.progress-bar-track[_ngcontent-%COMP%]{background-color:var(--t41-background-hover);border-radius:5px;height:8px;overflow:hidden;margin-bottom:.5rem}.progress-bar-fill[_ngcontent-%COMP%]{height:100%;background-color:var(--t41-blue);transition:width .3s ease}.progress-bar-label[_ngcontent-%COMP%]{font-size:calc(.9rem * var(--font-coef));text-align:center;color:var(--t41-text-color)}',
              ],
            });
          }
        }
        return s;
      })();
    },
  },
]);
