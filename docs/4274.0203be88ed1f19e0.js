'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [4274],
  {
    4274: (A, E, o) => {
      o.r(E), o.d(E, { default: () => D });
      var e = o(4438),
        a = o(9417),
        f = o(4937),
        _ = o(9543),
        c = o(6192),
        p = o(60),
        h = o(651);
      function v(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '), e.j41(1, 'small', 25), e.EFF(2, 'This field is required.'), e.k0s(), e.EFF(3, '\n            '));
      }
      function g(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field cannot be longer than 50 characters.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function C(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field can only contain letters, digits and e-mail addresses.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function b(t, i) {
        if (
          (1 & t &&
            (e.EFF(0, '\n          '),
            e.j41(1, 'div'),
            e.EFF(2, '\n            '),
            e.DNE(3, v, 4, 0)(4, g, 4, 0)(5, C, 4, 0),
            e.k0s(),
            e.EFF(6, '\n        ')),
          2 & t)
        ) {
          e.XpG();
          const n = e.r8f(26);
          e.R7$(3),
            e.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            e.R7$(),
            e.vxM(null != n && null != n.errors && n.errors.maxlength ? 4 : -1),
            e.R7$(),
            e.vxM(null != n && null != n.errors && n.errors.pattern ? 5 : -1);
        }
      }
      function M(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field cannot be longer than 50 characters.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function k(t, i) {
        if (
          (1 & t &&
            (e.EFF(0, '\n          '), e.j41(1, 'div'), e.EFF(2, '\n            '), e.DNE(3, M, 4, 0), e.k0s(), e.EFF(4, '\n        ')),
          2 & t)
        ) {
          e.XpG();
          const n = e.r8f(37);
          e.R7$(3), e.vxM(null != n && null != n.errors && n.errors.maxlength ? 3 : -1);
        }
      }
      function j(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field cannot be longer than 50 characters.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function U(t, i) {
        if (
          (1 & t &&
            (e.EFF(0, '\n          '), e.j41(1, 'div'), e.EFF(2, '\n            '), e.DNE(3, j, 4, 0), e.k0s(), e.EFF(4, '\n        ')),
          2 & t)
        ) {
          e.XpG();
          const n = e.r8f(48);
          e.R7$(3), e.vxM(null != n && null != n.errors && n.errors.maxlength ? 3 : -1);
        }
      }
      function R(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '), e.j41(1, 'small', 25), e.EFF(2, 'This field is required.'), e.k0s(), e.EFF(3, '\n            '));
      }
      function N(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field cannot be longer than 100 characters.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function x(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'small', 25),
          e.EFF(2, 'This field is required to be at least 5 characters.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function T(t, i) {
        1 & t &&
          (e.EFF(0, '\n              '), e.j41(1, 'small', 25), e.EFF(2, 'Your email is invalid.'), e.k0s(), e.EFF(3, '\n            '));
      }
      function S(t, i) {
        if (
          (1 & t &&
            (e.EFF(0, '\n          '),
            e.j41(1, 'div'),
            e.EFF(2, '\n            '),
            e.DNE(3, R, 4, 0)(4, N, 4, 0)(5, x, 4, 0)(6, T, 4, 0),
            e.k0s(),
            e.EFF(7, '\n        ')),
          2 & t)
        ) {
          e.XpG();
          const n = e.r8f(59);
          e.R7$(3),
            e.vxM(null != n && null != n.errors && n.errors.required ? 3 : -1),
            e.R7$(),
            e.vxM(null != n && null != n.errors && n.errors.maxlength ? 4 : -1),
            e.R7$(),
            e.vxM(null != n && null != n.errors && n.errors.minlength ? 5 : -1),
            e.R7$(),
            e.vxM(null != n && null != n.errors && n.errors.email ? 6 : -1);
        }
      }
      function $(t, i) {
        if ((1 & t && (e.EFF(0, '\n            '), e.j41(1, 'option', 26), e.EFF(2), e.k0s(), e.EFF(3, '\n          ')), 2 & t)) {
          const n = i.$implicit;
          e.R7$(), e.Y8G('value', n), e.R7$(), e.JRh(n);
        }
      }
      const r = {},
        y = { activated: !0 };
      let D = (() => {
        class t {
          constructor() {
            (this.authorities = (0, e.vPA)([])),
              (this.isSaving = (0, e.vPA)(!1)),
              (this.editForm = new a.gE({
                id: new a.MJ(r.id),
                login: new a.MJ(r.login, {
                  nonNullable: !0,
                  validators: [
                    a.k0.required,
                    a.k0.minLength(1),
                    a.k0.maxLength(50),
                    a.k0.pattern('^[a-zA-Z0-9!$&*+=?^_`{|}~.-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$|^[_.@A-Za-z0-9-]+$'),
                  ],
                }),
                firstName: new a.MJ(r.firstName, { validators: [a.k0.maxLength(50)] }),
                lastName: new a.MJ(r.lastName, { validators: [a.k0.maxLength(50)] }),
                email: new a.MJ(r.email, { nonNullable: !0, validators: [a.k0.minLength(5), a.k0.maxLength(254), a.k0.email] }),
                activated: new a.MJ(r.activated, { nonNullable: !0 }),
                authorities: new a.MJ(r.authorities, { nonNullable: !0 }),
              })),
              (this.userService = (0, e.WQX)(c.G)),
              (this.route = (0, e.WQX)(f.nX));
          }
          ngOnInit() {
            this.route.data.subscribe(({ user: n }) => {
              this.editForm.reset(n || y);
            }),
              this.userService.authorities().subscribe(n => this.authorities.set(n));
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving.set(!0);
            const n = this.editForm.getRawValue();
            null !== n.id
              ? this.userService.update(n).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() })
              : this.userService.create(n).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.isSaving.set(!1), this.previousState();
          }
          onSaveError() {
            this.isSaving.set(!1);
          }
          static {
            this.ɵfac = function (m) {
              return new (m || t)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: t,
              selectors: [['jhi-user-mgmt-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 104,
              vars: 12,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'myUserLabel'],
                [1, 'mb-3', 3, 'hidden'],
                ['for', 'field_id', 1, 'form-label'],
                ['type', 'text', 'id', 'field_id', 'name', 'id', 'formControlName', 'id', 'readonly', '', 1, 'form-control'],
                [1, 'mb-3'],
                ['for', 'field_login', 1, 'form-label'],
                ['type', 'text', 'id', 'field_login', 'name', 'login', 'formControlName', 'login', 1, 'form-control'],
                ['for', 'field_firstName', 1, 'form-label'],
                ['type', 'text', 'id', 'field_firstName', 'name', 'firstName', 'formControlName', 'firstName', 1, 'form-control'],
                ['for', 'field_lastName', 1, 'form-label'],
                ['type', 'text', 'id', 'field_lastName', 'name', 'lastName', 'formControlName', 'lastName', 1, 'form-control'],
                ['for', 'field_email', 1, 'form-label'],
                ['type', 'email', 'id', 'field_email', 'name', 'email', 'formControlName', 'email', 1, 'form-control'],
                [1, 'form-check'],
                ['for', 'activated', 1, 'form-check-label'],
                ['type', 'checkbox', 'id', 'activated', 'name', 'activated', 'formControlName', 'activated', 1, 'form-check-input'],
                ['for', 'field_authority', 1, 'form-label'],
                ['id', 'field_authority', 'multiple', '', 'name', 'authority', 'formControlName', 'authorities', 1, 'form-control'],
                ['type', 'button', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                [1, 'form-text', 'text-danger'],
                [3, 'value'],
              ],
              template: function (m, l) {
                if (1 & m) {
                  const s = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(s), e.Njj(l.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a user'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.nrm(9, 'jhi-alert-error'),
                    e.EFF(10, '\n\n      '),
                    e.j41(11, 'div', 4),
                    e.EFF(12, '\n        '),
                    e.j41(13, 'label', 5),
                    e.EFF(14, 'ID'),
                    e.k0s(),
                    e.EFF(15, '\n        '),
                    e.nrm(16, 'input', 6),
                    e.EFF(17, '\n      '),
                    e.k0s(),
                    e.EFF(18, '\n\n      '),
                    e.j41(19, 'div', 7),
                    e.EFF(20, '\n        '),
                    e.j41(21, 'label', 8),
                    e.EFF(22, 'Login'),
                    e.k0s(),
                    e.EFF(23, '\n        '),
                    e.nrm(24, 'input', 9),
                    e.EFF(25, '\n\n        '),
                    e.SS7(26),
                    e.EFF(27, '\n        '),
                    e.DNE(28, b, 7, 3),
                    e.k0s(),
                    e.EFF(29, '\n\n      '),
                    e.j41(30, 'div', 7),
                    e.EFF(31, '\n        '),
                    e.j41(32, 'label', 10),
                    e.EFF(33, 'First name'),
                    e.k0s(),
                    e.EFF(34, '\n        '),
                    e.nrm(35, 'input', 11),
                    e.EFF(36, '\n\n        '),
                    e.SS7(37),
                    e.EFF(38, '\n        '),
                    e.DNE(39, k, 5, 1),
                    e.k0s(),
                    e.EFF(40, '\n\n      '),
                    e.j41(41, 'div', 7),
                    e.EFF(42, '\n        '),
                    e.j41(43, 'label', 12),
                    e.EFF(44, 'Last name'),
                    e.k0s(),
                    e.EFF(45, '\n        '),
                    e.nrm(46, 'input', 13),
                    e.EFF(47, '\n\n        '),
                    e.SS7(48),
                    e.EFF(49, '\n        '),
                    e.DNE(50, U, 5, 1),
                    e.k0s(),
                    e.EFF(51, '\n\n      '),
                    e.j41(52, 'div', 7),
                    e.EFF(53, '\n        '),
                    e.j41(54, 'label', 14),
                    e.EFF(55, 'Email'),
                    e.k0s(),
                    e.EFF(56, '\n        '),
                    e.nrm(57, 'input', 15),
                    e.EFF(58, '\n\n        '),
                    e.SS7(59),
                    e.EFF(60, '\n        '),
                    e.DNE(61, S, 8, 4),
                    e.k0s(),
                    e.EFF(62, '\n\n      '),
                    e.j41(63, 'div', 16),
                    e.EFF(64, '\n        '),
                    e.j41(65, 'label', 17),
                    e.EFF(66, '\n          '),
                    e.nrm(67, 'input', 18),
                    e.EFF(68, '\n          '),
                    e.j41(69, 'span'),
                    e.EFF(70, 'Activated'),
                    e.k0s(),
                    e.EFF(71, '\n        '),
                    e.k0s(),
                    e.EFF(72, '\n      '),
                    e.k0s(),
                    e.EFF(73, '\n\n      '),
                    e.j41(74, 'div', 7),
                    e.EFF(75, '\n        '),
                    e.j41(76, 'label', 19),
                    e.EFF(77, 'Profiles'),
                    e.k0s(),
                    e.EFF(78, '\n        '),
                    e.j41(79, 'select', 20),
                    e.EFF(80, '\n          '),
                    e.Z7z(81, $, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(83, '\n      '),
                    e.k0s(),
                    e.EFF(84, '\n      '),
                    e.j41(85, 'button', 21),
                    e.bIt('click', function () {
                      return e.eBV(s), e.Njj(l.previousState());
                    }),
                    e.EFF(86, '\n        '),
                    e.nrm(87, 'fa-icon', 22),
                    e.EFF(88, '\xa0'),
                    e.j41(89, 'span'),
                    e.EFF(90, 'Cancel'),
                    e.k0s(),
                    e.EFF(91, '\n      '),
                    e.k0s(),
                    e.EFF(92, '\n\n      '),
                    e.j41(93, 'button', 23),
                    e.EFF(94, '\n        '),
                    e.nrm(95, 'fa-icon', 24),
                    e.EFF(96, '\xa0'),
                    e.j41(97, 'span'),
                    e.EFF(98, 'Save'),
                    e.k0s(),
                    e.EFF(99, '\n      '),
                    e.k0s(),
                    e.EFF(100, '\n    '),
                    e.k0s(),
                    e.EFF(101, '\n  '),
                    e.k0s(),
                    e.EFF(102, '\n'),
                    e.k0s(),
                    e.EFF(103, '\n');
                }
                if (2 & m) {
                  e.R7$(4), e.Y8G('formGroup', l.editForm), e.R7$(7), e.Y8G('hidden', !l.editForm.value.id), e.R7$(15);
                  const s = e.bH3(l.editForm.get('login'));
                  e.R7$(2), e.vxM(s.invalid && (s.dirty || s.touched) ? 28 : -1), e.R7$(9);
                  const F = e.bH3(l.editForm.get('firstName'));
                  e.R7$(2), e.vxM(F.invalid && (F.dirty || F.touched) ? 39 : -1), e.R7$(9);
                  const d = e.bH3(l.editForm.get('lastName'));
                  e.R7$(2), e.vxM(d.invalid && (d.dirty || d.touched) ? 50 : -1), e.R7$(9);
                  const u = e.bH3(l.editForm.get('email'));
                  e.R7$(2),
                    e.vxM(u.invalid && (u.dirty || u.touched) ? 61 : -1),
                    e.R7$(6),
                    e.BMQ('disabled', void 0 === l.editForm.value.id ? 'disabled' : null),
                    e.R7$(14),
                    e.Dyx(l.authorities()),
                    e.R7$(12),
                    e.Y8G('disabled', l.editForm.invalid || l.isSaving());
                }
              },
              dependencies: [_.A, p.aY, h.U, a.YN, a.qT, a.xH, a.y7, a.me, a.Zm, a.W0, a.BC, a.cb, a.X1, a.j4, a.JD],
              encapsulation: 2,
            });
          }
        }
        return t;
      })();
    },
  },
]);
