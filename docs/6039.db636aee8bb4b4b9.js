'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6039, 9702],
  {
    9702: (D, u, a) => {
      a.d(u, { B: () => v });
      const v = 'YYYY-MM-DDTHH:mm';
    },
    6039: (D, u, a) => {
      a.r(u), a.d(u, { TeamAdminUpdateComponent: () => x });
      var e = a(4438),
        v = a(4937),
        F = a(980),
        h = a(6354),
        _ = a(9543),
        o = a(9417),
        C = a(1346),
        T = (function (r) {
          return (r.STUDENT = 'STUDENT'), (r.ADMIN = 'ADMIN'), (r.SUPER_ADMIN = 'SUPER_ADMIN'), r;
        })(T || {}),
        c = a(2298),
        g = a(1036),
        n = a(9702);
      let s = (() => {
        class r {
          createTeamAdminFormGroup(t = { id: null }) {
            const i = this.convertTeamAdminToTeamAdminRawValue({ ...this.getFormDefaults(), ...t });
            return new o.gE({
              id: new o.MJ({ value: i.id, disabled: !0 }, { nonNullable: !0, validators: [o.k0.required] }),
              adminName: new o.MJ(i.adminName, { validators: [o.k0.required] }),
              role: new o.MJ(i.role, { validators: [o.k0.required] }),
              email: new o.MJ(i.email, { validators: [o.k0.required] }),
              createdAt: new o.MJ(i.createdAt, { validators: [o.k0.required] }),
              teamProUser: new o.MJ(i.teamProUser),
            });
          }
          getTeamAdmin(t) {
            return this.convertTeamAdminRawValueToTeamAdmin(t.getRawValue());
          }
          resetForm(t, i) {
            const m = this.convertTeamAdminToTeamAdminRawValue({ ...this.getFormDefaults(), ...i });
            t.reset({ ...m, id: { value: m.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, createdAt: (0, g.A)() };
          }
          convertTeamAdminRawValueToTeamAdmin(t) {
            return { ...t, createdAt: (0, g.A)(t.createdAt, n.B) };
          }
          convertTeamAdminToTeamAdminRawValue(t) {
            return { ...t, createdAt: t.createdAt ? t.createdAt.format(n.B) : void 0 };
          }
          static {
            this.ɵfac = function (i) {
              return new (i || r)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: r, factory: r.ɵfac, providedIn: 'root' });
          }
        }
        return r;
      })();
      var l = a(60),
        A = a(651);
      const j = () => ({ null: '', STUDENT: 'STUDENT', ADMIN: 'ADMIN', SUPER_ADMIN: 'SUPER_ADMIN' });
      function E(r, d) {
        1 & r &&
          (e.EFF(0, '\n          '),
          e.j41(1, 'div', 4),
          e.EFF(2, '\n            '),
          e.j41(3, 'label', 21),
          e.EFF(4, 'ID'),
          e.k0s(),
          e.EFF(5, '\n            '),
          e.nrm(6, 'input', 22),
          e.EFF(7, '\n          '),
          e.k0s(),
          e.EFF(8, '\n        ')),
          2 & r && (e.R7$(6), e.Y8G('readonly', !0));
      }
      function U(r, d) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function y(r, d) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, U, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('adminName')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function P(r, d) {
        if ((1 & r && (e.EFF(0, '\n              '), e.j41(1, 'option', 24), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & r)) {
          const t = d.$implicit;
          e.R7$(), e.Y8G('value', t), e.R7$(), e.SpI('\n                ', e.lJ4(2, j)[t], '\n              ');
        }
      }
      function M(r, d) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function b(r, d) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, M, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('role')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function N(r, d) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function I(r, d) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, N, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & r)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('email')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function k(r, d) {
        1 & r &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function $(r, d) {
        if (
          (1 & r &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, k, 4, 0),
            e.j41(4, 'small', 25),
            e.EFF(5, 'This field should be a date and time.'),
            e.k0s(),
            e.EFF(6, '\n            '),
            e.k0s(),
            e.EFF(7, '\n          ')),
          2 & r)
        ) {
          let t, i;
          const m = e.XpG();
          e.R7$(3),
            e.vxM(null != (t = m.editForm.get('createdAt')) && null != t.errors && t.errors.required ? 3 : -1),
            e.R7$(),
            e.Y8G('hidden', !(null != (i = m.editForm.get('createdAt')) && null != i.errors && i.errors.datetimelocal));
        }
      }
      function Y(r, d) {
        if ((1 & r && (e.EFF(0, '\n              '), e.j41(1, 'option', 9), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & r)) {
          const t = d.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      let x = (() => {
        class r {
          constructor() {
            (this.isSaving = !1),
              (this.teamAdmin = null),
              (this.userRoleValues = Object.keys(T)),
              (this.teamProUsersCollection = []),
              (this.teamAdminService = (0, e.WQX)(c.U)),
              (this.teamAdminFormService = (0, e.WQX)(s)),
              (this.teamProUserService = (0, e.WQX)(C.r)),
              (this.activatedRoute = (0, e.WQX)(v.nX)),
              (this.editForm = this.teamAdminFormService.createTeamAdminFormGroup()),
              (this.compareTeamProUser = (t, i) => this.teamProUserService.compareTeamProUser(t, i));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ teamAdmin: t }) => {
              (this.teamAdmin = t), t && this.updateForm(t), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.teamAdminFormService.getTeamAdmin(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.teamAdminService.update(t) : this.teamAdminService.create(t));
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, F.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(t) {
            (this.teamAdmin = t),
              this.teamAdminFormService.resetForm(this.editForm, t),
              (this.teamProUsersCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing(
                this.teamProUsersCollection,
                t.teamProUser,
              ));
          }
          loadRelationshipsOptions() {
            this.teamProUserService
              .query({ filter: 'teamadmin-is-null' })
              .pipe((0, h.T)(t => t.body ?? []))
              .pipe((0, h.T)(t => this.teamProUserService.addTeamProUserToCollectionIfMissing(t, this.teamAdmin?.teamProUser)))
              .subscribe(t => (this.teamProUsersCollection = t));
          }
          static {
            this.ɵfac = function (i) {
              return new (i || r)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: r,
              selectors: [['jhi-team-admin-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 102,
              vars: 10,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-team-admin-heading', 'data-cy', 'TeamAdminCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_adminName', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'adminName',
                  'id',
                  'field_adminName',
                  'data-cy',
                  'adminName',
                  'formControlName',
                  'adminName',
                  1,
                  'form-control',
                ],
                ['for', 'field_role', 1, 'form-label'],
                ['name', 'role', 'formControlName', 'role', 'id', 'field_role', 'data-cy', 'role', 1, 'form-control'],
                [3, 'ngValue'],
                ['for', 'field_email', 1, 'form-label'],
                ['type', 'text', 'name', 'email', 'id', 'field_email', 'data-cy', 'email', 'formControlName', 'email', 1, 'form-control'],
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
                ['for', 'field_teamProUser', 1, 'form-label'],
                [
                  'id',
                  'field_teamProUser',
                  'data-cy',
                  'teamProUser',
                  'name',
                  'teamProUser',
                  'formControlName',
                  'teamProUser',
                  1,
                  'form-control',
                  3,
                  'compareWith',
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
                [3, 'value'],
                [1, 'form-text', 'text-danger', 3, 'hidden'],
              ],
              template: function (i, m) {
                if (1 & i) {
                  const p = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(p), e.Njj(m.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a Team Admin'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, E, 9, 1),
                    e.SS7(14),
                    e.EFF(15, '\n        '),
                    e.j41(16, 'div', 4),
                    e.EFF(17, '\n          '),
                    e.j41(18, 'label', 5),
                    e.EFF(19, 'Admin Name'),
                    e.k0s(),
                    e.EFF(20, '\n          '),
                    e.nrm(21, 'input', 6),
                    e.EFF(22, '\n          '),
                    e.DNE(23, y, 5, 1),
                    e.k0s(),
                    e.EFF(24, '\n\n        '),
                    e.SS7(25),
                    e.EFF(26, '\n        '),
                    e.j41(27, 'div', 4),
                    e.EFF(28, '\n          '),
                    e.j41(29, 'label', 7),
                    e.EFF(30, 'Role'),
                    e.k0s(),
                    e.EFF(31, '\n          '),
                    e.j41(32, 'select', 8),
                    e.EFF(33, '\n            '),
                    e.nrm(34, 'option', 9),
                    e.EFF(35, '\n            '),
                    e.Z7z(36, P, 4, 3, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(38, '\n          '),
                    e.DNE(39, b, 5, 1),
                    e.k0s(),
                    e.EFF(40, '\n\n        '),
                    e.SS7(41),
                    e.EFF(42, '\n        '),
                    e.j41(43, 'div', 4),
                    e.EFF(44, '\n          '),
                    e.j41(45, 'label', 10),
                    e.EFF(46, 'Email'),
                    e.k0s(),
                    e.EFF(47, '\n          '),
                    e.nrm(48, 'input', 11),
                    e.EFF(49, '\n          '),
                    e.DNE(50, I, 5, 1),
                    e.k0s(),
                    e.EFF(51, '\n\n        '),
                    e.SS7(52),
                    e.EFF(53, '\n        '),
                    e.j41(54, 'div', 4),
                    e.EFF(55, '\n          '),
                    e.j41(56, 'label', 12),
                    e.EFF(57, 'Created At'),
                    e.k0s(),
                    e.EFF(58, '\n          '),
                    e.j41(59, 'div', 13),
                    e.EFF(60, '\n            '),
                    e.nrm(61, 'input', 14),
                    e.EFF(62, '\n          '),
                    e.k0s(),
                    e.EFF(63, '\n          '),
                    e.DNE(64, $, 8, 2),
                    e.k0s(),
                    e.EFF(65, '\n\n        '),
                    e.j41(66, 'div', 4),
                    e.EFF(67, '\n          '),
                    e.j41(68, 'label', 15),
                    e.EFF(69, 'Team Pro User'),
                    e.k0s(),
                    e.EFF(70, '\n          '),
                    e.j41(71, 'select', 16),
                    e.EFF(72, '\n            '),
                    e.nrm(73, 'option', 9),
                    e.EFF(74, '\n            '),
                    e.Z7z(75, Y, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(77, '\n        '),
                    e.k0s(),
                    e.EFF(78, '\n      '),
                    e.k0s(),
                    e.EFF(79, '\n\n      '),
                    e.j41(80, 'div'),
                    e.EFF(81, '\n        '),
                    e.j41(82, 'button', 17),
                    e.bIt('click', function () {
                      return e.eBV(p), e.Njj(m.previousState());
                    }),
                    e.EFF(83, '\n          '),
                    e.nrm(84, 'fa-icon', 18),
                    e.EFF(85, '\xa0'),
                    e.j41(86, 'span'),
                    e.EFF(87, 'Cancel'),
                    e.k0s(),
                    e.EFF(88, '\n        '),
                    e.k0s(),
                    e.EFF(89, '\n\n        '),
                    e.j41(90, 'button', 19),
                    e.EFF(91, '\n          '),
                    e.nrm(92, 'fa-icon', 20),
                    e.EFF(93, '\xa0'),
                    e.j41(94, 'span'),
                    e.EFF(95, 'Save'),
                    e.k0s(),
                    e.EFF(96, '\n        '),
                    e.k0s(),
                    e.EFF(97, '\n      '),
                    e.k0s(),
                    e.EFF(98, '\n    '),
                    e.k0s(),
                    e.EFF(99, '\n  '),
                    e.k0s(),
                    e.EFF(100, '\n'),
                    e.k0s(),
                    e.EFF(101, '\n');
                }
                if (2 & i) {
                  e.R7$(4), e.Y8G('formGroup', m.editForm), e.R7$(9), e.vxM(null !== m.editForm.controls.id.value ? 13 : -1);
                  const p = m.editForm.get('adminName');
                  e.R7$(10), e.vxM(p.invalid && (p.dirty || p.touched) ? 23 : -1);
                  const f = m.editForm.get('role');
                  e.R7$(11),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(m.userRoleValues),
                    e.R7$(3),
                    e.vxM(f.invalid && (f.dirty || f.touched) ? 39 : -1);
                  const R = m.editForm.get('email');
                  e.R7$(11), e.vxM(R.invalid && (R.dirty || R.touched) ? 50 : -1);
                  const S = m.editForm.get('createdAt');
                  e.R7$(14),
                    e.vxM(S.invalid && (S.dirty || S.touched) ? 64 : -1),
                    e.R7$(7),
                    e.Y8G('compareWith', m.compareTeamProUser),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(m.teamProUsersCollection),
                    e.R7$(15),
                    e.Y8G('disabled', m.editForm.invalid || m.isSaving);
                }
              },
              dependencies: [_.A, l.aY, A.U, o.YN, o.qT, o.xH, o.y7, o.me, o.Q0, o.wz, o.BC, o.cb, o.X1, o.j4, o.JD],
              encapsulation: 2,
            });
          }
        }
        return r;
      })();
    },
    1346: (D, u, a) => {
      a.d(u, { r: () => T });
      var e = a(4438),
        v = a(1626),
        F = a(6354),
        h = a(1036),
        _ = a(8768),
        o = a(9601),
        C = a(6404);
      let T = (() => {
        class c {
          constructor() {
            (this.http = (0, e.WQX)(v.Qq)),
              (this.applicationConfigService = (0, e.WQX)(o.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(n) {
            const s = this.convertDateFromClient(n);
            return this.http.post(this.resourceUrl, s, { observe: 'response' }).pipe((0, F.T)(l => this.convertResponseFromServer(l)));
          }
          update(n) {
            const s = this.convertDateFromClient(n);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(n)}`, s, { observe: 'response' })
              .pipe((0, F.T)(l => this.convertResponseFromServer(l)));
          }
          partialUpdate(n) {
            const s = this.convertDateFromClient(n);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(n)}`, s, { observe: 'response' })
              .pipe((0, F.T)(l => this.convertResponseFromServer(l)));
          }
          find(n) {
            return this.http
              .get(`${this.resourceUrl}/${n}`, { observe: 'response' })
              .pipe((0, F.T)(s => this.convertResponseFromServer(s)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, F.T)(n => this.convertResponseFromServer(n)));
          }
          query(n) {
            const s = (0, C.$)(n);
            return this.http
              .get(this.resourceUrl, { params: s, observe: 'response' })
              .pipe((0, F.T)(l => this.convertResponseArrayFromServer(l)));
          }
          delete(n) {
            return this.http.delete(`${this.resourceUrl}/${n}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(n) {
            return n.id;
          }
          compareTeamProUser(n, s) {
            return n && s ? this.getTeamProUserIdentifier(n) === this.getTeamProUserIdentifier(s) : n === s;
          }
          addTeamProUserToCollectionIfMissing(n, ...s) {
            const l = s.filter(_.W);
            if (l.length > 0) {
              const A = n.map(E => this.getTeamProUserIdentifier(E));
              return [
                ...l.filter(E => {
                  const U = this.getTeamProUserIdentifier(E);
                  return !A.includes(U) && (A.push(U), !0);
                }),
                ...n,
              ];
            }
            return n;
          }
          convertDateFromClient(n) {
            return { ...n, creationtime: n.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(n) {
            return { ...n, creationtime: n.creationtime ? (0, h.A)(n.creationtime) : void 0 };
          }
          convertResponseFromServer(n) {
            return n.clone({ body: n.body ? this.convertDateFromServer(n.body) : null });
          }
          convertResponseArrayFromServer(n) {
            return n.clone({ body: n.body ? n.body.map(s => this.convertDateFromServer(s)) : null });
          }
          static {
            this.ɵfac = function (s) {
              return new (s || c)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: c, factory: c.ɵfac, providedIn: 'root' });
          }
        }
        return c;
      })();
    },
  },
]);
