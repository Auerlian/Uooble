'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [8344, 9702],
  {
    9702: (T, d, r) => {
      r.d(d, { B: () => v });
      const v = 'YYYY-MM-DDTHH:mm';
    },
    8344: (T, d, r) => {
      r.r(d), r.d(d, { SocietyMembershipUpdateComponent: () => P });
      var e = r(4438),
        v = r(4937),
        l = r(980),
        h = r(6354),
        S = r(9543),
        n = r(9417),
        b = r(7522),
        M = r(1346),
        p = (function (o) {
          return (o.NORMAL = 'NORMAL'), (o.ADMIN = 'ADMIN'), (o.OWNER = 'OWNER'), o;
        })(p || {}),
        R = r(4198),
        i = r(1036),
        s = r(9702);
      let m = (() => {
        class o {
          createSocietyMembershipFormGroup(t = { id: null }) {
            const a = this.convertSocietyMembershipToSocietyMembershipRawValue({ ...this.getFormDefaults(), ...t });
            return new n.gE({
              id: new n.MJ({ value: a.id, disabled: !0 }, { nonNullable: !0, validators: [n.k0.required] }),
              joiningTime: new n.MJ(a.joiningTime),
              membership: new n.MJ(a.membership),
              societyrank: new n.MJ(a.societyrank, { validators: [n.k0.required] }),
              society: new n.MJ(a.society),
              user: new n.MJ(a.user),
            });
          }
          getSocietyMembership(t) {
            return this.convertSocietyMembershipRawValueToSocietyMembership(t.getRawValue());
          }
          resetForm(t, a) {
            const c = this.convertSocietyMembershipToSocietyMembershipRawValue({ ...this.getFormDefaults(), ...a });
            t.reset({ ...c, id: { value: c.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, joiningTime: (0, i.A)(), membership: !1 };
          }
          convertSocietyMembershipRawValueToSocietyMembership(t) {
            return { ...t, joiningTime: (0, i.A)(t.joiningTime, s.B) };
          }
          convertSocietyMembershipToSocietyMembershipRawValue(t) {
            return { ...t, joiningTime: t.joiningTime ? t.joiningTime.format(s.B) : void 0 };
          }
          static {
            this.ɵfac = function (a) {
              return new (a || o)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: o, factory: o.ɵfac, providedIn: 'root' });
          }
        }
        return o;
      })();
      var f = r(60),
        g = r(651);
      const y = () => ({ null: '', NORMAL: 'NORMAL', ADMIN: 'ADMIN', OWNER: 'OWNER' });
      function E(o, F) {
        1 & o &&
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
          2 & o && (e.R7$(6), e.Y8G('readonly', !0));
      }
      function j(o, F) {
        if ((1 & o && (e.EFF(0, '\n              '), e.j41(1, 'option', 23), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & o)) {
          const t = F.$implicit;
          e.R7$(), e.Y8G('value', t), e.R7$(), e.SpI('\n                ', e.lJ4(2, y)[t], '\n              ');
        }
      }
      function C(o, F) {
        1 & o &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 24),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function U(o, F) {
        if (
          (1 & o &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, C, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & o)
        ) {
          let t;
          const a = e.XpG();
          e.R7$(3), e.vxM(null != (t = a.editForm.get('societyrank')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function D(o, F) {
        if ((1 & o && (e.EFF(0, '\n              '), e.j41(1, 'option', 12), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & o)) {
          const t = F.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      function k(o, F) {
        if ((1 & o && (e.EFF(0, '\n              '), e.j41(1, 'option', 12), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & o)) {
          const t = F.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      let P = (() => {
        class o {
          constructor() {
            (this.isSaving = !1),
              (this.societyMembership = null),
              (this.userSocietyAuthorityTypeValues = Object.keys(p)),
              (this.societiesSharedCollection = []),
              (this.teamProUsersSharedCollection = []),
              (this.societyMembershipService = (0, e.WQX)(R.s)),
              (this.societyMembershipFormService = (0, e.WQX)(m)),
              (this.societyService = (0, e.WQX)(b.m)),
              (this.teamProUserService = (0, e.WQX)(M.r)),
              (this.activatedRoute = (0, e.WQX)(v.nX)),
              (this.editForm = this.societyMembershipFormService.createSocietyMembershipFormGroup()),
              (this.compareSociety = (t, a) => this.societyService.compareSociety(t, a)),
              (this.compareTeamProUser = (t, a) => this.teamProUserService.compareTeamProUser(t, a));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ societyMembership: t }) => {
              (this.societyMembership = t), t && this.updateForm(t), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.societyMembershipFormService.getSocietyMembership(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.societyMembershipService.update(t) : this.societyMembershipService.create(t));
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, l.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(t) {
            (this.societyMembership = t),
              this.societyMembershipFormService.resetForm(this.editForm, t),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                t.society,
              )),
              (this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing(
                this.teamProUsersSharedCollection,
                t.user,
              ));
          }
          loadRelationshipsOptions() {
            this.societyService
              .query()
              .pipe((0, h.T)(t => t.body ?? []))
              .pipe((0, h.T)(t => this.societyService.addSocietyToCollectionIfMissing(t, this.societyMembership?.society)))
              .subscribe(t => (this.societiesSharedCollection = t)),
              this.teamProUserService
                .query()
                .pipe((0, h.T)(t => t.body ?? []))
                .pipe((0, h.T)(t => this.teamProUserService.addTeamProUserToCollectionIfMissing(t, this.societyMembership?.user)))
                .subscribe(t => (this.teamProUsersSharedCollection = t));
          }
          static {
            this.ɵfac = function (a) {
              return new (a || o)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: o,
              selectors: [['jhi-society-membership-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 98,
              vars: 9,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-society-membership-heading', 'data-cy', 'SocietyMembershipCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_joiningTime', 1, 'form-label'],
                [1, 'd-flex'],
                [
                  'id',
                  'field_joiningTime',
                  'data-cy',
                  'joiningTime',
                  'type',
                  'datetime-local',
                  'name',
                  'joiningTime',
                  'formControlName',
                  'joiningTime',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_membership', 1, 'form-label'],
                [
                  'type',
                  'checkbox',
                  'name',
                  'membership',
                  'id',
                  'field_membership',
                  'data-cy',
                  'membership',
                  'formControlName',
                  'membership',
                  1,
                  'form-check',
                ],
                ['for', 'field_societyrank', 1, 'form-label'],
                [
                  'name',
                  'societyrank',
                  'formControlName',
                  'societyrank',
                  'id',
                  'field_societyrank',
                  'data-cy',
                  'societyrank',
                  1,
                  'form-control',
                ],
                [3, 'ngValue'],
                ['for', 'field_society', 1, 'form-label'],
                [
                  'id',
                  'field_society',
                  'data-cy',
                  'society',
                  'name',
                  'society',
                  'formControlName',
                  'society',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                ['for', 'field_user', 1, 'form-label'],
                ['id', 'field_user', 'data-cy', 'user', 'name', 'user', 'formControlName', 'user', 1, 'form-control', 3, 'compareWith'],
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
                [3, 'value'],
                [1, 'form-text', 'text-danger'],
              ],
              template: function (a, c) {
                if (1 & a) {
                  const u = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(u), e.Njj(c.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a Society Membership'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, E, 9, 1),
                    e.j41(14, 'div', 4),
                    e.EFF(15, '\n          '),
                    e.j41(16, 'label', 5),
                    e.EFF(17, 'Joining Time'),
                    e.k0s(),
                    e.EFF(18, '\n          '),
                    e.j41(19, 'div', 6),
                    e.EFF(20, '\n            '),
                    e.nrm(21, 'input', 7),
                    e.EFF(22, '\n          '),
                    e.k0s(),
                    e.EFF(23, '\n        '),
                    e.k0s(),
                    e.EFF(24, '\n\n        '),
                    e.j41(25, 'div', 4),
                    e.EFF(26, '\n          '),
                    e.j41(27, 'label', 8),
                    e.EFF(28, 'Membership'),
                    e.k0s(),
                    e.EFF(29, '\n          '),
                    e.nrm(30, 'input', 9),
                    e.EFF(31, '\n        '),
                    e.k0s(),
                    e.EFF(32, '\n\n        '),
                    e.SS7(33),
                    e.EFF(34, '\n        '),
                    e.j41(35, 'div', 4),
                    e.EFF(36, '\n          '),
                    e.j41(37, 'label', 10),
                    e.EFF(38, 'Societyrank'),
                    e.k0s(),
                    e.EFF(39, '\n          '),
                    e.j41(40, 'select', 11),
                    e.EFF(41, '\n            '),
                    e.nrm(42, 'option', 12),
                    e.EFF(43, '\n            '),
                    e.Z7z(44, j, 4, 3, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(46, '\n          '),
                    e.DNE(47, U, 5, 1),
                    e.k0s(),
                    e.EFF(48, '\n\n        '),
                    e.j41(49, 'div', 4),
                    e.EFF(50, '\n          '),
                    e.j41(51, 'label', 13),
                    e.EFF(52, 'Society'),
                    e.k0s(),
                    e.EFF(53, '\n          '),
                    e.j41(54, 'select', 14),
                    e.EFF(55, '\n            '),
                    e.nrm(56, 'option', 12),
                    e.EFF(57, '\n            '),
                    e.Z7z(58, D, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(60, '\n        '),
                    e.k0s(),
                    e.EFF(61, '\n\n        '),
                    e.j41(62, 'div', 4),
                    e.EFF(63, '\n          '),
                    e.j41(64, 'label', 15),
                    e.EFF(65, 'User'),
                    e.k0s(),
                    e.EFF(66, '\n          '),
                    e.j41(67, 'select', 16),
                    e.EFF(68, '\n            '),
                    e.nrm(69, 'option', 12),
                    e.EFF(70, '\n            '),
                    e.Z7z(71, k, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(73, '\n        '),
                    e.k0s(),
                    e.EFF(74, '\n      '),
                    e.k0s(),
                    e.EFF(75, '\n\n      '),
                    e.j41(76, 'div'),
                    e.EFF(77, '\n        '),
                    e.j41(78, 'button', 17),
                    e.bIt('click', function () {
                      return e.eBV(u), e.Njj(c.previousState());
                    }),
                    e.EFF(79, '\n          '),
                    e.nrm(80, 'fa-icon', 18),
                    e.EFF(81, '\xa0'),
                    e.j41(82, 'span'),
                    e.EFF(83, 'Cancel'),
                    e.k0s(),
                    e.EFF(84, '\n        '),
                    e.k0s(),
                    e.EFF(85, '\n\n        '),
                    e.j41(86, 'button', 19),
                    e.EFF(87, '\n          '),
                    e.nrm(88, 'fa-icon', 20),
                    e.EFF(89, '\xa0'),
                    e.j41(90, 'span'),
                    e.EFF(91, 'Save'),
                    e.k0s(),
                    e.EFF(92, '\n        '),
                    e.k0s(),
                    e.EFF(93, '\n      '),
                    e.k0s(),
                    e.EFF(94, '\n    '),
                    e.k0s(),
                    e.EFF(95, '\n  '),
                    e.k0s(),
                    e.EFF(96, '\n'),
                    e.k0s(),
                    e.EFF(97, '\n');
                }
                if (2 & a) {
                  e.R7$(4), e.Y8G('formGroup', c.editForm), e.R7$(9), e.vxM(null !== c.editForm.controls.id.value ? 13 : -1);
                  const u = c.editForm.get('societyrank');
                  e.R7$(29),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(c.userSocietyAuthorityTypeValues),
                    e.R7$(3),
                    e.vxM(u.invalid && (u.dirty || u.touched) ? 47 : -1),
                    e.R7$(7),
                    e.Y8G('compareWith', c.compareSociety),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(c.societiesSharedCollection),
                    e.R7$(9),
                    e.Y8G('compareWith', c.compareTeamProUser),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(c.teamProUsersSharedCollection),
                    e.R7$(15),
                    e.Y8G('disabled', c.editForm.invalid || c.isSaving);
                }
              },
              dependencies: [S.A, f.aY, g.U, n.YN, n.qT, n.xH, n.y7, n.me, n.Q0, n.Zm, n.wz, n.BC, n.cb, n.X1, n.j4, n.JD],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
    },
    1346: (T, d, r) => {
      r.d(d, { r: () => M });
      var e = r(4438),
        v = r(1626),
        l = r(6354),
        h = r(1036),
        S = r(8768),
        n = r(9601),
        b = r(6404);
      let M = (() => {
        class p {
          constructor() {
            (this.http = (0, e.WQX)(v.Qq)),
              (this.applicationConfigService = (0, e.WQX)(n.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(i) {
            const s = this.convertDateFromClient(i);
            return this.http.post(this.resourceUrl, s, { observe: 'response' }).pipe((0, l.T)(m => this.convertResponseFromServer(m)));
          }
          update(i) {
            const s = this.convertDateFromClient(i);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(i)}`, s, { observe: 'response' })
              .pipe((0, l.T)(m => this.convertResponseFromServer(m)));
          }
          partialUpdate(i) {
            const s = this.convertDateFromClient(i);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(i)}`, s, { observe: 'response' })
              .pipe((0, l.T)(m => this.convertResponseFromServer(m)));
          }
          find(i) {
            return this.http
              .get(`${this.resourceUrl}/${i}`, { observe: 'response' })
              .pipe((0, l.T)(s => this.convertResponseFromServer(s)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, l.T)(i => this.convertResponseFromServer(i)));
          }
          query(i) {
            const s = (0, b.$)(i);
            return this.http
              .get(this.resourceUrl, { params: s, observe: 'response' })
              .pipe((0, l.T)(m => this.convertResponseArrayFromServer(m)));
          }
          delete(i) {
            return this.http.delete(`${this.resourceUrl}/${i}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(i) {
            return i.id;
          }
          compareTeamProUser(i, s) {
            return i && s ? this.getTeamProUserIdentifier(i) === this.getTeamProUserIdentifier(s) : i === s;
          }
          addTeamProUserToCollectionIfMissing(i, ...s) {
            const m = s.filter(S.W);
            if (m.length > 0) {
              const f = i.map(y => this.getTeamProUserIdentifier(y));
              return [
                ...m.filter(y => {
                  const E = this.getTeamProUserIdentifier(y);
                  return !f.includes(E) && (f.push(E), !0);
                }),
                ...i,
              ];
            }
            return i;
          }
          convertDateFromClient(i) {
            return { ...i, creationtime: i.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(i) {
            return { ...i, creationtime: i.creationtime ? (0, h.A)(i.creationtime) : void 0 };
          }
          convertResponseFromServer(i) {
            return i.clone({ body: i.body ? this.convertDateFromServer(i.body) : null });
          }
          convertResponseArrayFromServer(i) {
            return i.clone({ body: i.body ? i.body.map(s => this.convertDateFromServer(s)) : null });
          }
          static {
            this.ɵfac = function (s) {
              return new (s || p)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: p, factory: p.ɵfac, providedIn: 'root' });
          }
        }
        return p;
      })();
    },
  },
]);
