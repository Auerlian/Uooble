'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7495, 9702],
  {
    9702: (v, F, i) => {
      i.d(F, { B: () => f });
      const f = 'YYYY-MM-DDTHH:mm';
    },
    7495: (v, F, i) => {
      i.r(F), i.d(F, { UserPreferencesUpdateComponent: () => T });
      var e = i(4438),
        f = i(4937),
        E = i(980),
        U = i(9543),
        a = i(9417),
        h = i(7460),
        m = i(1036),
        c = i(9702);
      let C = (() => {
        class r {
          createUserPreferencesFormGroup(t = { id: null }) {
            const n = this.convertUserPreferencesToUserPreferencesRawValue({ ...this.getFormDefaults(), ...t });
            return new a.gE({
              id: new a.MJ({ value: n.id, disabled: !0 }, { nonNullable: !0, validators: [a.k0.required] }),
              preferredCategories: new a.MJ(n.preferredCategories, { validators: [a.k0.required] }),
              eventPreference: new a.MJ(n.eventPreference, { validators: [a.k0.required] }),
              availableDays: new a.MJ(n.availableDays, { validators: [a.k0.required] }),
              selectionFactors: new a.MJ(n.selectionFactors),
              createdAt: new a.MJ(n.createdAt, { validators: [a.k0.required] }),
              lastUpdatedAt: new a.MJ(n.lastUpdatedAt),
            });
          }
          getUserPreferences(t) {
            return this.convertUserPreferencesRawValueToUserPreferences(t.getRawValue());
          }
          resetForm(t, n) {
            const s = this.convertUserPreferencesToUserPreferencesRawValue({ ...this.getFormDefaults(), ...n });
            t.reset({ ...s, id: { value: s.id, disabled: !0 } });
          }
          getFormDefaults() {
            const t = (0, m.A)();
            return { id: null, createdAt: t, lastUpdatedAt: t };
          }
          convertUserPreferencesRawValueToUserPreferences(t) {
            return { ...t, createdAt: (0, m.A)(t.createdAt, c.B), lastUpdatedAt: (0, m.A)(t.lastUpdatedAt, c.B) };
          }
          convertUserPreferencesToUserPreferencesRawValue(t) {
            return {
              ...t,
              createdAt: t.createdAt ? t.createdAt.format(c.B) : void 0,
              lastUpdatedAt: t.lastUpdatedAt ? t.lastUpdatedAt.format(c.B) : void 0,
            };
          }
          static {
            this.ɵfac = function (n) {
              return new (n || r)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: r, factory: r.ɵfac, providedIn: 'root' });
          }
        }
        return r;
      })();
      var b = i(60),
        j = i(651);
      function y(r, o) {
        1 & r &&
          (e.EFF(0, '\n          '),
          e.j41(1, 'div', 4),
          e.EFF(2, '\n            '),
          e.j41(3, 'label', 22),
          e.EFF(4, 'ID'),
          e.k0s(),
          e.EFF(5, '\n            '),
          e.nrm(6, 'input', 23),
          e.EFF(7, '\n          '),
          e.k0s(),
          e.EFF(8, '\n        ')),
          2 & r && (e.R7$(6), e.Y8G('readonly', !0));
      }
      function P(r, o) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 24),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function A(r, o) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, P, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const n = e.XpG();
          e.R7$(3), e.vxM(null != (t = n.editForm.get('preferredCategories')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function g(r, o) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 24),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function k(r, o) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, g, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const n = e.XpG();
          e.R7$(3), e.vxM(null != (t = n.editForm.get('eventPreference')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function S(r, o) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 24),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function _(r, o) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, S, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const n = e.XpG();
          e.R7$(3), e.vxM(null != (t = n.editForm.get('availableDays')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function D(r, o) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 24),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function R(r, o) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, D, 4, 0),
            e.j41(4, 'small', 25),
            e.EFF(5, 'This field should be a date and time.'),
            e.k0s(),
            e.EFF(6, '\n            '),
            e.k0s(),
            e.EFF(7, '\n          ')),
          2 & r)
        ) {
          let t, n;
          const s = e.XpG();
          e.R7$(3),
            e.vxM(null != (t = s.editForm.get('createdAt')) && null != t.errors && t.errors.required ? 3 : -1),
            e.R7$(),
            e.Y8G('hidden', !(null != (n = s.editForm.get('createdAt')) && null != n.errors && n.errors.datetimelocal));
        }
      }
      let T = (() => {
        class r {
          constructor() {
            (this.isSaving = !1),
              (this.userPreferences = null),
              (this.userPreferencesService = (0, e.WQX)(h.H)),
              (this.userPreferencesFormService = (0, e.WQX)(C)),
              (this.activatedRoute = (0, e.WQX)(f.nX)),
              (this.editForm = this.userPreferencesFormService.createUserPreferencesFormGroup());
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ userPreferences: t }) => {
              (this.userPreferences = t), t && this.updateForm(t);
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.userPreferencesFormService.getUserPreferences(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.userPreferencesService.update(t) : this.userPreferencesService.create(t));
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, E.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(t) {
            (this.userPreferences = t), this.userPreferencesFormService.resetForm(this.editForm, t);
          }
          static {
            this.ɵfac = function (n) {
              return new (n || r)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: r,
              selectors: [['jhi-user-preferences-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 103,
              vars: 7,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-user-preferences-heading', 'data-cy', 'UserPreferencesCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_preferredCategories', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'preferredCategories',
                  'id',
                  'field_preferredCategories',
                  'data-cy',
                  'preferredCategories',
                  'formControlName',
                  'preferredCategories',
                  1,
                  'form-control',
                ],
                ['for', 'field_eventPreference', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'eventPreference',
                  'id',
                  'field_eventPreference',
                  'data-cy',
                  'eventPreference',
                  'formControlName',
                  'eventPreference',
                  1,
                  'form-control',
                ],
                ['for', 'field_availableDays', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'availableDays',
                  'id',
                  'field_availableDays',
                  'data-cy',
                  'availableDays',
                  'formControlName',
                  'availableDays',
                  1,
                  'form-control',
                ],
                ['for', 'field_selectionFactors', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'selectionFactors',
                  'id',
                  'field_selectionFactors',
                  'data-cy',
                  'selectionFactors',
                  'formControlName',
                  'selectionFactors',
                  1,
                  'form-control',
                ],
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
              ],
              template: function (n, s) {
                if (1 & n) {
                  const l = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(l), e.Njj(s.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a User Preferences'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, y, 9, 1),
                    e.SS7(14),
                    e.EFF(15, '\n        '),
                    e.j41(16, 'div', 4),
                    e.EFF(17, '\n          '),
                    e.j41(18, 'label', 5),
                    e.EFF(19, 'Preferred Categories'),
                    e.k0s(),
                    e.EFF(20, '\n          '),
                    e.nrm(21, 'input', 6),
                    e.EFF(22, '\n          '),
                    e.DNE(23, A, 5, 1),
                    e.k0s(),
                    e.EFF(24, '\n\n        '),
                    e.SS7(25),
                    e.EFF(26, '\n        '),
                    e.j41(27, 'div', 4),
                    e.EFF(28, '\n          '),
                    e.j41(29, 'label', 7),
                    e.EFF(30, 'Event Preference'),
                    e.k0s(),
                    e.EFF(31, '\n          '),
                    e.nrm(32, 'input', 8),
                    e.EFF(33, '\n          '),
                    e.DNE(34, k, 5, 1),
                    e.k0s(),
                    e.EFF(35, '\n\n        '),
                    e.SS7(36),
                    e.EFF(37, '\n        '),
                    e.j41(38, 'div', 4),
                    e.EFF(39, '\n          '),
                    e.j41(40, 'label', 9),
                    e.EFF(41, 'Available Days'),
                    e.k0s(),
                    e.EFF(42, '\n          '),
                    e.nrm(43, 'input', 10),
                    e.EFF(44, '\n          '),
                    e.DNE(45, _, 5, 1),
                    e.k0s(),
                    e.EFF(46, '\n\n        '),
                    e.j41(47, 'div', 4),
                    e.EFF(48, '\n          '),
                    e.j41(49, 'label', 11),
                    e.EFF(50, 'Selection Factors'),
                    e.k0s(),
                    e.EFF(51, '\n          '),
                    e.nrm(52, 'input', 12),
                    e.EFF(53, '\n        '),
                    e.k0s(),
                    e.EFF(54, '\n\n        '),
                    e.SS7(55),
                    e.EFF(56, '\n        '),
                    e.j41(57, 'div', 4),
                    e.EFF(58, '\n          '),
                    e.j41(59, 'label', 13),
                    e.EFF(60, 'Created At'),
                    e.k0s(),
                    e.EFF(61, '\n          '),
                    e.j41(62, 'div', 14),
                    e.EFF(63, '\n            '),
                    e.nrm(64, 'input', 15),
                    e.EFF(65, '\n          '),
                    e.k0s(),
                    e.EFF(66, '\n          '),
                    e.DNE(67, R, 8, 2),
                    e.k0s(),
                    e.EFF(68, '\n\n        '),
                    e.j41(69, 'div', 4),
                    e.EFF(70, '\n          '),
                    e.j41(71, 'label', 16),
                    e.EFF(72, 'Last Updated At'),
                    e.k0s(),
                    e.EFF(73, '\n          '),
                    e.j41(74, 'div', 14),
                    e.EFF(75, '\n            '),
                    e.nrm(76, 'input', 17),
                    e.EFF(77, '\n          '),
                    e.k0s(),
                    e.EFF(78, '\n        '),
                    e.k0s(),
                    e.EFF(79, '\n      '),
                    e.k0s(),
                    e.EFF(80, '\n\n      '),
                    e.j41(81, 'div'),
                    e.EFF(82, '\n        '),
                    e.j41(83, 'button', 18),
                    e.bIt('click', function () {
                      return e.eBV(l), e.Njj(s.previousState());
                    }),
                    e.EFF(84, '\n          '),
                    e.nrm(85, 'fa-icon', 19),
                    e.EFF(86, '\xa0'),
                    e.j41(87, 'span'),
                    e.EFF(88, 'Cancel'),
                    e.k0s(),
                    e.EFF(89, '\n        '),
                    e.k0s(),
                    e.EFF(90, '\n\n        '),
                    e.j41(91, 'button', 20),
                    e.EFF(92, '\n          '),
                    e.nrm(93, 'fa-icon', 21),
                    e.EFF(94, '\xa0'),
                    e.j41(95, 'span'),
                    e.EFF(96, 'Save'),
                    e.k0s(),
                    e.EFF(97, '\n        '),
                    e.k0s(),
                    e.EFF(98, '\n      '),
                    e.k0s(),
                    e.EFF(99, '\n    '),
                    e.k0s(),
                    e.EFF(100, '\n  '),
                    e.k0s(),
                    e.EFF(101, '\n'),
                    e.k0s(),
                    e.EFF(102, '\n');
                }
                if (2 & n) {
                  e.R7$(4), e.Y8G('formGroup', s.editForm), e.R7$(9), e.vxM(null !== s.editForm.controls.id.value ? 13 : -1);
                  const l = s.editForm.get('preferredCategories');
                  e.R7$(10), e.vxM(l.invalid && (l.dirty || l.touched) ? 23 : -1);
                  const d = s.editForm.get('eventPreference');
                  e.R7$(11), e.vxM(d.invalid && (d.dirty || d.touched) ? 34 : -1);
                  const u = s.editForm.get('availableDays');
                  e.R7$(11), e.vxM(u.invalid && (u.dirty || u.touched) ? 45 : -1);
                  const p = s.editForm.get('createdAt');
                  e.R7$(22),
                    e.vxM(p.invalid && (p.dirty || p.touched) ? 67 : -1),
                    e.R7$(24),
                    e.Y8G('disabled', s.editForm.invalid || s.isSaving);
                }
              },
              dependencies: [U.A, b.aY, j.U, a.YN, a.qT, a.me, a.Q0, a.BC, a.cb, a.X1, a.j4, a.JD],
              encapsulation: 2,
            });
          }
        }
        return r;
      })();
    },
  },
]);
