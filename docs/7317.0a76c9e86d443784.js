'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7317, 2660],
  {
    7317: (k, u, a) => {
      a.r(u), a.d(u, { AccessibilityUpdateComponent: () => Y });
      var t = a(4438),
        E = a(4937),
        c = a(980),
        f = a(9543),
        o = a(9417),
        d = a(6663),
        h = a(9700),
        g = a(551),
        m = a(7142);
      let v = (() => {
        class n {
          createAccessibilityFormGroup(e = { id: null }) {
            const i = { ...this.getFormDefaults(), ...e };
            return new o.gE({
              id: new o.MJ({ value: i.id, disabled: !0 }, { nonNullable: !0, validators: [o.k0.required] }),
              darkMode: new o.MJ(i.darkMode, { validators: [o.k0.required] }),
              highContrast: new o.MJ(i.highContrast, { validators: [o.k0.required] }),
              reducedMotion: new o.MJ(i.reducedMotion, { validators: [o.k0.required] }),
              landingPage: new o.MJ(i.landingPage, { validators: [o.k0.required] }),
              language: new o.MJ(i.language, { validators: [o.k0.required] }),
              fontSize: new o.MJ(i.fontSize, { validators: [o.k0.required] }),
            });
          }
          getAccessibility(e) {
            return e.getRawValue();
          }
          resetForm(e, i) {
            const s = { ...this.getFormDefaults(), ...i };
            e.reset({ ...s, id: { value: s.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, darkMode: !1, highContrast: !1, reducedMotion: !1 };
          }
          static {
            this.ɵfac = function (i) {
              return new (i || n)();
            };
          }
          static {
            this.ɵprov = t.jDH({ token: n, factory: n.ɵfac, providedIn: 'root' });
          }
        }
        return n;
      })();
      var y = a(2660),
        C = a(177),
        b = a(60),
        j = a(651);
      const _ = () => ({ null: '', HOME: 'HOME', SOCIETIES: 'SOCIETIES', QUIZ: 'QUIZ', ADMIN: 'ADMIN', ANALYTICS: 'ANALYTICS' }),
        x = () => ({ null: '', SMALL: 'SMALL', DEFAULT: 'DEFAULT', LARGE: 'LARGE' });
      function w(n, r) {
        1 & n &&
          (t.EFF(0, '\n                '),
          t.j41(1, 'dt')(2, 'span'),
          t.EFF(3, 'ID'),
          t.k0s()(),
          t.EFF(4, '\n                '),
          t.j41(5, 'dd'),
          t.EFF(6, '\n                  '),
          t.nrm(7, 'input', 22),
          t.EFF(8, '\n                '),
          t.k0s(),
          t.EFF(9, '\n              ')),
          2 & n && (t.R7$(7), t.Y8G('readonly', !0));
      }
      function M(n, r) {
        1 & n &&
          (t.EFF(0, '\n                    '),
          t.j41(1, 'small', 23),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n                  '));
      }
      function S(n, r) {
        if (
          (1 & n &&
            (t.EFF(0, '\n                '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                  '),
            t.DNE(3, M, 4, 0),
            t.k0s(),
            t.EFF(4, '\n              ')),
          2 & n)
        ) {
          let e;
          const i = t.XpG(2);
          t.R7$(3), t.vxM(null != (e = i.editForm.get('darkMode')) && null != e.errors && e.errors.required ? 3 : -1);
        }
      }
      function T(n, r) {
        1 & n &&
          (t.EFF(0, '\n                    '),
          t.j41(1, 'small', 23),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n                  '));
      }
      function P(n, r) {
        if (
          (1 & n &&
            (t.EFF(0, '\n                '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                  '),
            t.DNE(3, T, 4, 0),
            t.k0s(),
            t.EFF(4, '\n              ')),
          2 & n)
        ) {
          let e;
          const i = t.XpG(2);
          t.R7$(3), t.vxM(null != (e = i.editForm.get('highContrast')) && null != e.errors && e.errors.required ? 3 : -1);
        }
      }
      function A(n, r) {
        1 & n &&
          (t.EFF(0, '\n                    '),
          t.j41(1, 'small', 23),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n                  '));
      }
      function R(n, r) {
        if (
          (1 & n &&
            (t.EFF(0, '\n                '),
            t.j41(1, 'div'),
            t.EFF(2, '\n                  '),
            t.DNE(3, A, 4, 0),
            t.k0s(),
            t.EFF(4, '\n              ')),
          2 & n)
        ) {
          let e;
          const i = t.XpG(2);
          t.R7$(3), t.vxM(null != (e = i.editForm.get('reducedMotion')) && null != e.errors && e.errors.required ? 3 : -1);
        }
      }
      function O(n, r) {
        if (
          (1 & n && (t.EFF(0, '\n                    '), t.j41(1, 'option', 24), t.EFF(2), t.k0s(), t.EFF(3, '\n                  ')),
          2 & n)
        ) {
          const e = r.$implicit;
          t.R7$(), t.Y8G('value', e), t.R7$(), t.SpI('\n                      ', t.lJ4(2, _)[e], '\n                    ');
        }
      }
      function U(n, r) {
        1 & n &&
          (t.EFF(0, '\n                    '),
          t.j41(1, 'small', 23),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n                  '));
      }
      function z(n, r) {
        if ((1 & n && (t.EFF(0, '\n                  '), t.DNE(1, U, 4, 0)), 2 & n)) {
          let e;
          const i = t.XpG(2);
          t.R7$(), t.vxM(null != (e = i.editForm.get('landingPage')) && null != e.errors && e.errors.required ? 1 : -1);
        }
      }
      function $(n, r) {
        if (
          (1 & n && (t.EFF(0, '\n                    '), t.j41(1, 'option', 24), t.EFF(2), t.k0s(), t.EFF(3, '\n                  ')),
          2 & n)
        ) {
          const e = r.$implicit;
          t.R7$(), t.Y8G('value', e), t.R7$(), t.JRh(t.lJ4(2, x)[e]);
        }
      }
      function D(n, r) {
        1 & n &&
          (t.EFF(0, '\n                    '),
          t.j41(1, 'small', 23),
          t.EFF(2, 'This field is required.'),
          t.k0s(),
          t.EFF(3, '\n                  '));
      }
      function I(n, r) {
        if ((1 & n && (t.EFF(0, '\n                  '), t.DNE(1, D, 4, 0)), 2 & n)) {
          let e;
          const i = t.XpG(2);
          t.R7$(), t.vxM(null != (e = i.editForm.get('fontSize')) && null != e.errors && e.errors.required ? 1 : -1);
        }
      }
      function N(n, r) {
        if (1 & n) {
          const e = t.RV6();
          t.j41(0, 'div'),
            t.EFF(1, '\n          '),
            t.j41(2, 'div', 8),
            t.EFF(3, '\n            '),
            t.nrm(4, 'jhi-alert-error'),
            t.EFF(5, '\n            '),
            t.j41(6, 'dl', 9),
            t.EFF(7, '\n              '),
            t.DNE(8, w, 10, 1),
            t.SS7(9),
            t.EFF(10, '\n              '),
            t.j41(11, 'dt')(12, 'span'),
            t.EFF(13, 'Dark Mode'),
            t.k0s()(),
            t.EFF(14, '\n              '),
            t.j41(15, 'dd'),
            t.EFF(16, '\n                '),
            t.j41(17, 'label', 10),
            t.EFF(18, '\n                  '),
            t.nrm(19, 'input', 11),
            t.EFF(20, '\n                  '),
            t.nrm(21, 'span', 12),
            t.EFF(22, '\n                '),
            t.k0s(),
            t.EFF(23, '\n              '),
            t.k0s(),
            t.EFF(24, '\n              '),
            t.DNE(25, S, 5, 1),
            t.SS7(26),
            t.EFF(27, '\n              '),
            t.j41(28, 'dt')(29, 'span'),
            t.EFF(30, 'High Contrast'),
            t.k0s()(),
            t.EFF(31, '\n              '),
            t.j41(32, 'dd'),
            t.EFF(33, '\n                '),
            t.j41(34, 'label', 10),
            t.EFF(35, '\n                  '),
            t.nrm(36, 'input', 13),
            t.EFF(37, '\n                  '),
            t.nrm(38, 'span', 12),
            t.EFF(39, '\n                '),
            t.k0s(),
            t.EFF(40, '\n              '),
            t.k0s(),
            t.EFF(41, '\n              '),
            t.DNE(42, P, 5, 1),
            t.SS7(43),
            t.EFF(44, '\n              '),
            t.j41(45, 'dt')(46, 'span'),
            t.EFF(47, 'Reduced Motion'),
            t.k0s()(),
            t.EFF(48, '\n              '),
            t.j41(49, 'dd'),
            t.EFF(50, '\n                '),
            t.j41(51, 'label', 10),
            t.EFF(52, '\n                  '),
            t.nrm(53, 'input', 14),
            t.EFF(54, '\n                  '),
            t.nrm(55, 'span', 12),
            t.EFF(56, '\n                '),
            t.k0s(),
            t.EFF(57, '\n              '),
            t.k0s(),
            t.EFF(58, '\n              '),
            t.DNE(59, R, 5, 1),
            t.SS7(60),
            t.EFF(61, '\n              '),
            t.j41(62, 'dt')(63, 'span'),
            t.EFF(64, 'Landing Page'),
            t.k0s()(),
            t.EFF(65, '\n              '),
            t.j41(66, 'dd'),
            t.EFF(67, '\n                '),
            t.j41(68, 'select', 15),
            t.EFF(69, '\n                  '),
            t.nrm(70, 'option', 16),
            t.EFF(71, '\n                  '),
            t.Z7z(72, O, 4, 3, null, null, t.Vm6),
            t.k0s(),
            t.EFF(74, '\n\n                '),
            t.DNE(75, z, 2, 1),
            t.k0s(),
            t.EFF(76, '\n\n              '),
            t.SS7(77),
            t.EFF(78, '\n              '),
            t.j41(79, 'dt')(80, 'span'),
            t.EFF(81, 'Font Size'),
            t.k0s()(),
            t.EFF(82, '\n              '),
            t.j41(83, 'dd'),
            t.EFF(84, '\n                '),
            t.j41(85, 'select', 17),
            t.EFF(86, '\n                  '),
            t.nrm(87, 'option', 16),
            t.EFF(88, '\n                  '),
            t.Z7z(89, $, 4, 3, null, null, t.Vm6),
            t.k0s(),
            t.EFF(91, '\n\n                '),
            t.DNE(92, I, 2, 1),
            t.k0s(),
            t.EFF(93, '\n            '),
            t.k0s(),
            t.EFF(94, '\n          '),
            t.k0s(),
            t.EFF(95, '\n\n          '),
            t.j41(96, 'div'),
            t.EFF(97, '\n            '),
            t.j41(98, 'button', 18),
            t.bIt('click', function () {
              t.eBV(e);
              const s = t.XpG();
              return t.Njj(s.resetFormChanges());
            }),
            t.EFF(99, '\n              '),
            t.nrm(100, 'fa-icon', 19),
            t.EFF(101, '\xa0'),
            t.j41(102, 'span'),
            t.EFF(103, 'Reset'),
            t.k0s(),
            t.EFF(104, '\n            '),
            t.k0s(),
            t.EFF(105, '\n\n            '),
            t.j41(106, 'button', 20),
            t.EFF(107, '\n              '),
            t.nrm(108, 'fa-icon', 21),
            t.EFF(109, '\xa0'),
            t.j41(110, 'span'),
            t.EFF(111, 'Save'),
            t.k0s(),
            t.EFF(112, '\n            '),
            t.k0s(),
            t.EFF(113, '\n          '),
            t.k0s(),
            t.EFF(114, '\n        '),
            t.k0s();
        }
        if (2 & n) {
          const e = t.XpG();
          t.R7$(8), t.vxM(null !== e.editForm.controls.id.value ? 8 : -1);
          const i = e.editForm.get('darkMode');
          t.R7$(17), t.vxM(i.invalid && (i.dirty || i.touched) ? 25 : -1);
          const s = e.editForm.get('highContrast');
          t.R7$(17), t.vxM(s.invalid && (s.dirty || s.touched) ? 42 : -1);
          const F = e.editForm.get('reducedMotion');
          t.R7$(17), t.vxM(F.invalid && (F.dirty || F.touched) ? 59 : -1);
          const l = e.editForm.get('landingPage');
          t.R7$(11),
            t.Y8G('ngValue', null),
            t.R7$(2),
            t.Dyx(e.landingPageValues),
            t.R7$(3),
            t.vxM(l.invalid && (l.dirty || l.touched) ? 75 : -1);
          const p = e.editForm.get('fontSize');
          t.R7$(12),
            t.Y8G('ngValue', null),
            t.R7$(2),
            t.Dyx(e.fontSizeValues),
            t.R7$(3),
            t.vxM(p.invalid && (p.dirty || p.touched) ? 92 : -1),
            t.R7$(14),
            t.Y8G('disabled', e.editForm.invalid || e.isSaving);
        }
      }
      function G(n, r) {
        1 & n &&
          (t.j41(0, 'div'),
          t.EFF(1, '\n          '),
          t.EFF(2, '\n          '),
          t.j41(3, 'div', 25),
          t.EFF(4, '\n            '),
          t.nrm(5, 'jhi-gdpr-policy'),
          t.EFF(6, '\n          '),
          t.k0s(),
          t.EFF(7, '\n        '),
          t.k0s());
      }
      function L(n, r) {
        1 & n &&
          (t.j41(0, 'div', 27),
          t.EFF(1, '\n            '),
          t.j41(2, 'strong'),
          t.EFF(3, 'Warning!'),
          t.k0s(),
          t.EFF(4, ' The accessibility settings have changed. Please save your changes.\n          '),
          t.k0s());
      }
      function V(n, r) {
        if ((1 & n && (t.EFF(0, '\n          '), t.DNE(1, L, 5, 0, 'div', 26), t.EFF(2, '\n        ')), 2 & n)) {
          const e = t.XpG();
          t.R7$(), t.Y8G('ngIf', e.isFormChanged());
        }
      }
      let Y = (() => {
        class n {
          constructor(e) {
            (this.themeService = e),
              (this.isSaving = !1),
              (this.accessibility = null),
              (this.landingPageValues = Object.keys(d.n)),
              (this.languageValues = Object.keys(h.T)),
              (this.fontSizeValues = Object.keys(g.Z)),
              (this.activeTab = 'accessibility'),
              (this.accessibilityService = (0, t.WQX)(m.s)),
              (this.accessibilityFormService = (0, t.WQX)(v)),
              (this.activatedRoute = (0, t.WQX)(E.nX)),
              (this.router = (0, t.WQX)(E.Ix)),
              (this.editForm = this.accessibilityFormService.createAccessibilityFormGroup());
          }
          gohome() {
            this.router.navigate(['/']);
          }
          setActiveTab(e) {
            this.activeTab = e;
          }
          loadCookies() {
            const e = Object.values(d.n),
              i = Object.values(h.T),
              s = Object.values(g.Z);
            this.accessibility = {
              id: -1,
              darkMode: 'true' === this.getCookie('darkMode'),
              highContrast: 'true' === this.getCookie('highContrast'),
              reducedMotion: 'true' === this.getCookie('reducedMotion'),
              landingPage: e.includes(this.getCookie('landingPage')) ? this.getCookie('landingPage') : 'HOME',
              language: i.includes(this.getCookie('language')) ? this.getCookie('language') : 'ENGLISH',
              fontSize: s.includes(this.getCookie('fontSize')?.toUpperCase()) ? this.getCookie('fontSize')?.toUpperCase() : 'DEFAULT',
            };
          }
          ngOnInit() {
            this.loadCookies(), this.accessibility && this.updateForm(this.accessibility);
          }
          previousState() {
            window.history.back();
          }
          isFormChanged() {
            const e = this.accessibilityFormService.getAccessibility(this.editForm);
            return JSON.stringify(this.omitUsers(this.accessibility)) !== JSON.stringify(this.omitUsers(e));
          }
          omitUsers(e) {
            if (!e) return null;
            const { user: i, ...s } = e;
            return s;
          }
          setCookie(e, i, s) {
            const F = new Date();
            F.setTime(F.getTime() + 24 * s * 60 * 60 * 1e3);
            const l = `expires=${F.toUTCString()}`;
            document.cookie = `${e}=${i};${l};path=/`;
          }
          getCookie(e) {
            const i = `${e}=`,
              s = document.cookie.split(';');
            for (const F of s) {
              const l = F.trim();
              if (0 === l.indexOf(i)) return l.substring(i.length, l.length);
            }
            return null;
          }
          deleteCookie(e) {
            document.cookie = `${e}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
          }
          applyCookies() {
            const e = 'true' === this.getCookie('darkMode'),
              i = 'true' === this.getCookie('highContrast');
            this.getCookie('reducedMotion'),
              this.getCookie('landingPage'),
              this.getCookie('language'),
              this.themeService.setTheme(i ? 'high-contrast' : e ? 'dark' : 'light');
            const p = this.getCookie('fontSize')?.toLowerCase() ?? 'default';
            this.themeService.setFontSize(p);
          }
          save() {
            this.isSaving = !0;
            const e = this.accessibilityFormService.getAccessibility(this.editForm);
            this.setCookie('darkMode', e.darkMode ? 'true' : 'false', 30),
              this.setCookie('highContrast', e.highContrast ? 'true' : 'false', 30),
              this.setCookie('reducedMotion', e.reducedMotion ? 'true' : 'false', 30),
              this.setCookie('landingPage', e.landingPage ?? '', 30),
              this.setCookie('language', e.language ?? '', 30),
              this.setCookie('fontSize', e.fontSize?.toLowerCase() ?? '', 30),
              this.applyCookies(),
              this.loadCookies(),
              this.onSaveFinalize(),
              this.onSaveSuccess();
          }
          subscribeToSaveResponse(e) {
            e.pipe((0, c.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {}
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(e) {
            (this.accessibility = e), this.accessibilityFormService.resetForm(this.editForm, e);
          }
          resetFormChanges() {
            null !== this.accessibility && this.accessibilityFormService.resetForm(this.editForm, this.accessibility);
          }
          static {
            this.ɵfac = function (i) {
              return new (i || n)(t.rXU(m.F));
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: n,
              selectors: [['jhi-accessibility-update']],
              standalone: !0,
              features: [t.aNF],
              decls: 33,
              vars: 8,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                [1, 'shadow-box'],
                [1, 'nav', 'nav-tabs'],
                [1, 'nav-item'],
                [1, 'nav-link', 3, 'click'],
                [4, 'ngIf'],
                [1, 'form-wrapper'],
                [1, 'row-md', 'jh-entity-details'],
                [1, 'switch'],
                ['type', 'checkbox', 'name', 'darkMode', 'id', 'field_darkMode', 'data-cy', 'darkMode', 'formControlName', 'darkMode'],
                [1, 'slider', 'round'],
                [
                  'type',
                  'checkbox',
                  'name',
                  'highContrast',
                  'id',
                  'field_highContrast',
                  'data-cy',
                  'highContrast',
                  'formControlName',
                  'highContrast',
                ],
                [
                  'type',
                  'checkbox',
                  'name',
                  'reducedMotion',
                  'id',
                  'field_reducedMotion',
                  'data-cy',
                  'reducedMotion',
                  'formControlName',
                  'reducedMotion',
                ],
                [
                  'name',
                  'landingPage',
                  'formControlName',
                  'landingPage',
                  'id',
                  'field_landingPage',
                  'data-cy',
                  'landingPage',
                  1,
                  'form-control',
                ],
                [3, 'ngValue'],
                ['name', 'fontSize', 'formControlName', 'fontSize', 'id', 'field_fontSize', 'data-cy', 'fontSize', 1, 'form-control'],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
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
                [3, 'value'],
                [1, 'gdpr-wrapper'],
                ['class', 'alert alert-warning', 4, 'ngIf'],
                [1, 'alert', 'alert-warning'],
              ],
              template: function (i, s) {
                1 & i &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'div', 1),
                  t.EFF(3, '\n    '),
                  t.j41(4, 'form', 2),
                  t.bIt('ngSubmit', function () {
                    return s.save();
                  }),
                  t.EFF(5, '\n      '),
                  t.j41(6, 'div', 3),
                  t.EFF(7, '\n        '),
                  t.EFF(8, '\n        '),
                  t.j41(9, 'ul', 4),
                  t.EFF(10, '\n          '),
                  t.j41(11, 'li', 5),
                  t.EFF(12, '\n            '),
                  t.j41(13, 'a', 6),
                  t.bIt('click', function () {
                    return s.setActiveTab('accessibility');
                  }),
                  t.EFF(14, 'Accessibility'),
                  t.k0s(),
                  t.EFF(15, '\n          '),
                  t.k0s(),
                  t.EFF(16, '\n          '),
                  t.j41(17, 'li', 5),
                  t.EFF(18, '\n            '),
                  t.j41(19, 'a', 6),
                  t.bIt('click', function () {
                    return s.setActiveTab('privacy');
                  }),
                  t.EFF(20, 'Privacy Policy'),
                  t.k0s(),
                  t.EFF(21, '\n          '),
                  t.k0s(),
                  t.EFF(22, '\n        '),
                  t.k0s(),
                  t.EFF(23, '\n        '),
                  t.DNE(24, N, 115, 9, 'div', 7),
                  t.EFF(25, '\n        '),
                  t.DNE(26, G, 8, 0, 'div', 7),
                  t.EFF(27, '\n        '),
                  t.DNE(28, V, 3, 1),
                  t.k0s(),
                  t.EFF(29, '\n    '),
                  t.k0s(),
                  t.EFF(30, '\n  '),
                  t.k0s(),
                  t.EFF(31, '\n'),
                  t.k0s(),
                  t.EFF(32, '\n')),
                  2 & i &&
                    (t.R7$(4),
                    t.Y8G('formGroup', s.editForm),
                    t.R7$(9),
                    t.AVh('active', 'accessibility' === s.activeTab),
                    t.R7$(6),
                    t.AVh('active', 'privacy' === s.activeTab),
                    t.R7$(5),
                    t.Y8G('ngIf', 'accessibility' === s.activeTab),
                    t.R7$(2),
                    t.Y8G('ngIf', 'privacy' === s.activeTab),
                    t.R7$(2),
                    t.vxM(s.editForm.dirty ? 28 : -1));
              },
              dependencies: [f.A, C.bT, b.aY, j.U, o.YN, o.qT, o.xH, o.y7, o.me, o.Q0, o.Zm, o.wz, o.BC, o.cb, o.X1, o.j4, o.JD, y.default],
              styles: [
                '.switch[_ngcontent-%COMP%]{position:relative;display:inline-block;width:68px;height:34px}.switch[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{opacity:0;width:0;height:0}.switch[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--t41-blue);outline-offset:2px}.slider[_ngcontent-%COMP%]{position:absolute;cursor:pointer;inset:0;background-color:var(--t41-background-color);transition:.4s;border-radius:34px;border:2px solid var(--t41-shadow-color)}.slider[_ngcontent-%COMP%]:before{position:absolute;content:"";height:28px;width:28px;left:3px;bottom:1px;background-color:var(--t41-text-color);transition:.4s;border-radius:50%;border:1px solid var(--t41-inverted-background)}input[_ngcontent-%COMP%]:checked + .slider[_ngcontent-%COMP%]{background-color:var(--t41-blue)}input[_ngcontent-%COMP%]:focus + .slider[_ngcontent-%COMP%]{box-shadow:0 0 1px var(--t41-blue)}input[_ngcontent-%COMP%]:checked + .slider[_ngcontent-%COMP%]:before{transform:translate(34px)}.slider.round[_ngcontent-%COMP%]{border-radius:34px}.slider.round[_ngcontent-%COMP%]:before{border-radius:50%}.form-label[_ngcontent-%COMP%]{font-weight:700;font-size:calc(24px * var(--font-coef))}select[_ngcontent-%COMP%]{width:max-content;max-height:fit-content!important;min-width:100px}.shadow-box[_ngcontent-%COMP%]{background-color:var(--t41-box-background);border-radius:15px;box-shadow:0 4px 8px var(--t41-shadow-color);padding:20px;margin:20px auto}.form-wrapper[_ngcontent-%COMP%]{width:100%;margin:29px auto 20px}.form-wrapper[_ngcontent-%COMP%]   .mb-3[_ngcontent-%COMP%]{margin-left:auto}.navtrail[_ngcontent-%COMP%]{font-weight:700;font-size:xx-large}.form-control[_ngcontent-%COMP%]{max-width:60px;max-height:30px}dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:30% 70%;align-items:center;margin:0 auto;width:fit-content;gap:10px 20px}dt[_ngcontent-%COMP%]{text-align:right;font-size:calc(24px * var(--font-coef));white-space:nowrap;width:fit-content}dd[_ngcontent-%COMP%]{text-align:left;margin:0;padding-left:100px;max-width:150px;align-items:center}.col-8[_ngcontent-%COMP%]{width:90%}.gdpr-wrapper[_ngcontent-%COMP%]{width:100%;height:70vh;overflow:auto;border:1px solid var(--t41-shadow-color);padding:10px;border-radius:10px;margin-top:10px;margin-left:auto;margin-right:auto}@media (min-width: 768px){.gdpr-wrapper[_ngcontent-%COMP%]{width:80%}}.text-danger[_ngcontent-%COMP%]{position:absolute;right:0;white-space:nowrap;bottom:-20px}@media (min-width: 768px){.text-danger[_ngcontent-%COMP%]{right:-150px;bottom:0}}',
              ],
            });
          }
        }
        return n;
      })();
    },
    2660: (k, u, a) => {
      a.r(u), a.d(u, { default: () => E });
      var t = a(4438);
      let E = (() => {
        class c {
          static {
            this.ɵfac = function (d) {
              return new (d || c)();
            };
          }
          static {
            this.ɵcmp = t.VBU({
              type: c,
              selectors: [['jhi-gdpr-policy']],
              standalone: !0,
              features: [t.aNF],
              decls: 218,
              vars: 0,
              consts: [
                [1, 'container'],
                ['href', 'https://ico.org.uk', 'target', '_blank'],
              ],
              template: function (d, h) {
                1 & d &&
                  (t.j41(0, 'div', 0),
                  t.EFF(1, '\n  '),
                  t.j41(2, 'h1'),
                  t.EFF(3, 'Team 41 Privacy Policy'),
                  t.k0s(),
                  t.EFF(4, '\n\n  '),
                  t.j41(5, 'p'),
                  t.EFF(
                    6,
                    '\n    Team 41, a student team working on a university project, is committed to protecting your privacy. This policy explains how we collect,\n    use, and store the personal data you provide while using our app or interacting with our team.\n  ',
                  ),
                  t.k0s(),
                  t.EFF(7, '\n\n  '),
                  t.j41(8, 'h2'),
                  t.EFF(9, 'Topics:'),
                  t.k0s(),
                  t.EFF(10, '\n  '),
                  t.j41(11, 'ul'),
                  t.EFF(12, '\n    '),
                  t.j41(13, 'li'),
                  t.EFF(14, 'What data do we collect?'),
                  t.k0s(),
                  t.EFF(15, '\n    '),
                  t.j41(16, 'li'),
                  t.EFF(17, 'How do we collect your data?'),
                  t.k0s(),
                  t.EFF(18, '\n    '),
                  t.j41(19, 'li'),
                  t.EFF(20, 'How will we use your data?'),
                  t.k0s(),
                  t.EFF(21, '\n    '),
                  t.j41(22, 'li'),
                  t.EFF(23, 'How do we store your data?'),
                  t.k0s(),
                  t.EFF(24, '\n    '),
                  t.j41(25, 'li'),
                  t.EFF(26, 'Your data protection rights'),
                  t.k0s(),
                  t.EFF(27, '\n    '),
                  t.j41(28, 'li'),
                  t.EFF(29, 'Changes to our privacy policy'),
                  t.k0s(),
                  t.EFF(30, '\n    '),
                  t.j41(31, 'li'),
                  t.EFF(32, 'How to contact us'),
                  t.k0s(),
                  t.EFF(33, '\n  '),
                  t.k0s(),
                  t.EFF(34, '\n\n  '),
                  t.j41(35, 'h2'),
                  t.EFF(36, 'What data do we collect?'),
                  t.k0s(),
                  t.EFF(37, '\n  '),
                  t.j41(38, 'p'),
                  t.EFF(39, 'Team 41 may collect the following data:'),
                  t.k0s(),
                  t.EFF(40, '\n  '),
                  t.j41(41, 'ul'),
                  t.EFF(42, '\n    '),
                  t.j41(43, 'li'),
                  t.EFF(44, 'Personal identification information (e.g. email address)'),
                  t.k0s(),
                  t.EFF(45, '\n    '),
                  t.j41(46, 'li'),
                  t.EFF(47, 'User interactions with our app (e.g., feature usage, preferences)'),
                  t.k0s(),
                  t.EFF(48, '\n    '),
                  t.j41(49, 'li'),
                  t.EFF(50, 'Technical data (e.g., device type, IP address)'),
                  t.k0s(),
                  t.EFF(51, '\n  '),
                  t.k0s(),
                  t.EFF(52, '\n\n  '),
                  t.j41(53, 'h2'),
                  t.EFF(54, 'How do we collect your data?'),
                  t.k0s(),
                  t.EFF(55, '\n  '),
                  t.j41(56, 'p'),
                  t.EFF(57, 'We collect data when you:'),
                  t.k0s(),
                  t.EFF(58, '\n  '),
                  t.j41(59, 'ul'),
                  t.EFF(60, '\n    '),
                  t.j41(61, 'li'),
                  t.EFF(62, 'Use or register within our app'),
                  t.k0s(),
                  t.EFF(63, '\n    '),
                  t.j41(64, 'li'),
                  t.EFF(65, 'Provide feedback or report issues via in-app forms or email'),
                  t.k0s(),
                  t.EFF(66, '\n    '),
                  t.j41(67, 'li'),
                  t.EFF(68, 'Interact with our app, which may use cookies or similar technologies'),
                  t.k0s(),
                  t.EFF(69, '\n  '),
                  t.k0s(),
                  t.EFF(70, '\n\n  '),
                  t.j41(71, 'h2'),
                  t.EFF(72, 'How will we use your data?'),
                  t.k0s(),
                  t.EFF(73, '\n  '),
                  t.j41(74, 'p'),
                  t.EFF(75, 'Team 41 collects your data to:'),
                  t.k0s(),
                  t.EFF(76, '\n  '),
                  t.j41(77, 'ul'),
                  t.EFF(78, '\n    '),
                  t.j41(79, 'li'),
                  t.EFF(80, 'Improve the functionality and user experience of the app'),
                  t.k0s(),
                  t.EFF(81, '\n    '),
                  t.j41(82, 'li'),
                  t.EFF(83, 'Communicate important updates or respond to feedback'),
                  t.k0s(),
                  t.EFF(84, '\n    '),
                  t.j41(85, 'li'),
                  t.EFF(86, 'Analyze app usage to enhance project development'),
                  t.k0s(),
                  t.EFF(87, '\n  '),
                  t.k0s(),
                  t.EFF(88, '\n  '),
                  t.j41(89, 'p'),
                  t.EFF(
                    90,
                    'We will not share your data with third parties outside our project unless required by the university for evaluation or compliance.',
                  ),
                  t.k0s(),
                  t.EFF(91, '\n\n  '),
                  t.j41(92, 'h2'),
                  t.EFF(93, 'How do we store your data?'),
                  t.k0s(),
                  t.EFF(94, '\n  '),
                  t.j41(95, 'p'),
                  t.EFF(96, 'Team 41 securely stores your data using university-approved tools and services, such as:'),
                  t.k0s(),
                  t.EFF(97, '\n  '),
                  t.j41(98, 'ul'),
                  t.EFF(99, '\n    '),
                  t.j41(100, 'li'),
                  t.EFF(101, 'Cloud-hosted cloud services with encrypted storage'),
                  t.k0s(),
                  t.EFF(102, '\n    '),
                  t.j41(103, 'li'),
                  t.EFF(104, 'Restricted access to project repositories and databases'),
                  t.k0s(),
                  t.EFF(105, '\n  '),
                  t.k0s(),
                  t.EFF(106, '\n  '),
                  t.j41(107, 'p'),
                  t.EFF(108, 'Data will be retained for the duration of the project module and deleted upon completion.'),
                  t.k0s(),
                  t.EFF(109, '\n\n  '),
                  t.j41(110, 'h2'),
                  t.EFF(111, 'Your data protection rights'),
                  t.k0s(),
                  t.EFF(112, '\n  '),
                  t.j41(113, 'p'),
                  t.EFF(114, 'As a user, you are entitled to the following rights:'),
                  t.k0s(),
                  t.EFF(115, '\n  '),
                  t.j41(116, 'ul'),
                  t.EFF(117, '\n    '),
                  t.j41(118, 'li')(119, 'strong'),
                  t.EFF(120, 'Right to access'),
                  t.k0s(),
                  t.EFF(121, ': Request a copy of your data'),
                  t.k0s(),
                  t.EFF(122, '\n    '),
                  t.j41(123, 'li')(124, 'strong'),
                  t.EFF(125, 'Right to rectification'),
                  t.k0s(),
                  t.EFF(126, ': Request corrections to inaccurate data'),
                  t.k0s(),
                  t.EFF(127, '\n    '),
                  t.j41(128, 'li')(129, 'strong'),
                  t.EFF(130, 'Right to erasure'),
                  t.k0s(),
                  t.EFF(131, ': Request deletion of your data under certain conditions'),
                  t.k0s(),
                  t.EFF(132, '\n    '),
                  t.j41(133, 'li')(134, 'strong'),
                  t.EFF(135, 'Right to restrict processing'),
                  t.k0s(),
                  t.EFF(136, ': Request limitations on how your data is used'),
                  t.k0s(),
                  t.EFF(137, '\n    '),
                  t.j41(138, 'li')(139, 'strong'),
                  t.EFF(140, 'Right to object'),
                  t.k0s(),
                  t.EFF(141, ': Object to specific uses of your data'),
                  t.k0s(),
                  t.EFF(142, '\n    '),
                  t.j41(143, 'li')(144, 'strong'),
                  t.EFF(145, 'Right to data portability'),
                  t.k0s(),
                  t.EFF(146, ': Request transfer of your data to another service'),
                  t.k0s(),
                  t.EFF(147, '\n  '),
                  t.k0s(),
                  t.EFF(148, '\n  '),
                  t.j41(149, 'p'),
                  t.EFF(150, 'To exercise any of these rights, contact us at the details provided below.'),
                  t.k0s(),
                  t.EFF(151, '\n\n  '),
                  t.j41(152, 'h2'),
                  t.EFF(153, 'Changes to our privacy policy'),
                  t.k0s(),
                  t.EFF(154, '\n  '),
                  t.j41(155, 'p'),
                  t.EFF(
                    156,
                    '\n    Team 41 regularly reviews this privacy policy to ensure compliance and accuracy. Updates will be shared in-app. This policy was last\n    updated on [date].\n  ',
                  ),
                  t.k0s(),
                  t.EFF(157, '\n\n  '),
                  t.j41(158, 'h2'),
                  t.EFF(159, 'How to contact us'),
                  t.k0s(),
                  t.EFF(160, '\n  '),
                  t.j41(161, 'p'),
                  t.EFF(162, 'If you have questions about this privacy policy or your data, contact us via:'),
                  t.k0s(),
                  t.EFF(163, '\n  '),
                  t.j41(164, 'ul'),
                  t.EFF(165, '\n    '),
                  t.j41(166, 'li'),
                  t.EFF(167, 'Team Members:'),
                  t.k0s(),
                  t.EFF(168, '\n    '),
                  t.j41(169, 'ul'),
                  t.EFF(170, '\n      '),
                  t.j41(171, 'li'),
                  t.EFF(172, 'Ethan W. : exw358@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(173, '\n      '),
                  t.j41(174, 'li'),
                  t.EFF(175, 'Shize Deng : sxd371@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(176, '\n      '),
                  t.j41(177, 'li'),
                  t.EFF(178, 'Alex B. : agb194@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(179, '\n      '),
                  t.j41(180, 'li'),
                  t.EFF(181, 'Xiangyu K : xxk410@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(182, '\n      '),
                  t.j41(183, 'li'),
                  t.EFF(184, 'Yu L : yxl1963@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(185, '\n      '),
                  t.j41(186, 'li'),
                  t.EFF(187, 'James Lapslie : jxl1774@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(188, '\n      '),
                  t.j41(189, 'li'),
                  t.EFF(190, 'Yuchen Zhu : yxz1514@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(191, '\n      '),
                  t.j41(192, 'li'),
                  t.EFF(193, 'Erica Martin-Shepherd : exm362@student.bham.ac.uk'),
                  t.k0s(),
                  t.EFF(194, '\n    '),
                  t.k0s(),
                  t.EFF(195, '\n  '),
                  t.k0s(),
                  t.EFF(196, '\n\n  '),
                  t.j41(197, 'h2'),
                  t.EFF(198, 'Contact the appropriate authority'),
                  t.k0s(),
                  t.EFF(199, '\n  '),
                  t.j41(200, 'p'),
                  t.EFF(
                    201,
                    '\n    If you wish to report a complaint or feel that Team 41 has not addressed your concern satisfactorily, you may contact the Information\n    Commissioner\u2019s Office (ICO):\n  ',
                  ),
                  t.k0s(),
                  t.EFF(202, '\n  '),
                  t.j41(203, 'ul'),
                  t.EFF(204, '\n    '),
                  t.j41(205, 'li'),
                  t.EFF(206, 'Website: '),
                  t.j41(207, 'a', 1),
                  t.EFF(208, 'https://ico.org.uk'),
                  t.k0s()(),
                  t.EFF(209, '\n    '),
                  t.j41(210, 'li'),
                  t.EFF(211, 'Phone: 0303 123 1113'),
                  t.k0s(),
                  t.EFF(212, '\n    '),
                  t.j41(213, 'li'),
                  t.EFF(214, 'Address: Information Commissioner\u2019s Office, Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF'),
                  t.k0s(),
                  t.EFF(215, '\n  '),
                  t.k0s(),
                  t.EFF(216, '\n'),
                  t.k0s(),
                  t.EFF(217, '\n'));
              },
            });
          }
        }
        return c;
      })();
    },
  },
]);
