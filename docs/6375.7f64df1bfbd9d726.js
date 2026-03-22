'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6375, 9702],
  {
    9702: (b, F, i) => {
      i.d(F, { B: () => E });
      const E = 'YYYY-MM-DDTHH:mm';
    },
    6375: (b, F, i) => {
      i.r(F), i.d(F, { TeamProUserUpdateComponent: () => O });
      var e = i(4438),
        E = i(4937),
        v = i(980),
        u = i(6354),
        y = i(9543),
        n = i(9417),
        m = i(5602),
        P = i(3403),
        a = i(7142),
        p = i(7460),
        r = i(2374),
        c = i(7522),
        d = (function (o) {
          return (o.NORMAL = 'NORMAL'), (o.ADMIN = 'ADMIN'), (o.DEVELOPER = 'DEVELOPER'), o;
        })(d || {}),
        f = i(1346),
        T = i(1036),
        U = i(9702);
      let C = (() => {
        class o {
          createTeamProUserFormGroup(t = { id: null }) {
            const s = this.convertTeamProUserToTeamProUserRawValue({ ...this.getFormDefaults(), ...t });
            return new n.gE({
              id: new n.MJ({ value: s.id, disabled: !0 }, { nonNullable: !0, validators: [n.k0.required] }),
              userID: new n.MJ(s.userID, { validators: [n.k0.required] }),
              username: new n.MJ(s.username, { validators: [n.k0.required] }),
              email: new n.MJ(s.email, { validators: [n.k0.required] }),
              password: new n.MJ(s.password, { validators: [n.k0.required] }),
              avatar: new n.MJ(s.avatar),
              avatarContentType: new n.MJ(s.avatarContentType),
              creationtime: new n.MJ(s.creationtime),
              activated: new n.MJ(s.activated, { validators: [n.k0.required] }),
              authority: new n.MJ(s.authority, { validators: [n.k0.required] }),
              accessibility: new n.MJ(s.accessibility),
              preferences: new n.MJ(s.preferences),
              sysuser: new n.MJ(s.sysuser),
              favoriteds: new n.MJ(s.favoriteds ?? []),
            });
          }
          getTeamProUser(t) {
            return this.convertTeamProUserRawValueToTeamProUser(t.getRawValue());
          }
          resetForm(t, s) {
            const l = this.convertTeamProUserToTeamProUserRawValue({ ...this.getFormDefaults(), ...s });
            t.reset({ ...l, id: { value: l.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, creationtime: (0, T.A)(), activated: !1, favoriteds: [] };
          }
          convertTeamProUserRawValueToTeamProUser(t) {
            return { ...t, creationtime: (0, T.A)(t.creationtime, U.B) };
          }
          convertTeamProUserToTeamProUserRawValue(t) {
            return { ...t, creationtime: t.creationtime ? t.creationtime.format(U.B) : void 0, favoriteds: t.favoriteds ?? [] };
          }
          static {
            this.ɵfac = function (s) {
              return new (s || o)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: o, factory: o.ɵfac, providedIn: 'root' });
          }
        }
        return o;
      })();
      var M = i(60),
        R = i(651);
      function D(o, g) {
        1 & o &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 18),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function _(o, g) {
        if (
          (1 & o &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, D, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & o)
        ) {
          let t;
          const s = e.XpG();
          e.R7$(3), e.vxM(null != (t = s.editForm.get('password')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function I(o, g) {
        if ((1 & o && (e.EFF(0, '\n              '), e.nrm(1, 'img', 19), e.EFF(2, '\n            ')), 2 & o)) {
          const t = e.XpG(),
            s = e.r8f(24);
          e.R7$(), e.Y8G('src', 'data:' + t.editForm.get('avatarContentType').value + ';base64,' + s.value, e.B4B);
        }
      }
      function j(o, g) {
        if (1 & o) {
          const t = e.RV6();
          e.EFF(0, '\n              '),
            e.j41(1, 'div', 20),
            e.EFF(2, '\n                '),
            e.j41(3, 'span', 21),
            e.EFF(4),
            e.k0s(),
            e.EFF(5, '\n                '),
            e.j41(6, 'button', 22),
            e.bIt('click', function () {
              e.eBV(t);
              const l = e.XpG();
              return e.Njj(l.clearInputImage('avatar', 'avatarContentType', 'file_avatar'));
            }),
            e.EFF(7, '\n                  '),
            e.nrm(8, 'fa-icon', 23),
            e.EFF(9, '\n                '),
            e.k0s(),
            e.EFF(10, '\n              '),
            e.k0s(),
            e.EFF(11, '\n            ');
        }
        if (2 & o) {
          const t = e.XpG(),
            s = e.r8f(24);
          e.R7$(4), e.Lme('', t.editForm.get('avatarContentType').value, ', ', t.byteSize(s.value), '');
        }
      }
      function A(o, g) {
        if ((1 & o && (e.EFF(0, '\n              '), e.j41(1, 'option', 13), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & o)) {
          const t = g.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      let O = (() => {
        class o {
          constructor() {
            (this.isSaving = !1),
              (this.teamProUser = null),
              (this.userAuthorityTypeValues = Object.keys(d)),
              (this.accessibilitiesCollection = []),
              (this.preferencesCollection = []),
              (this.usersSharedCollection = []),
              (this.societiesSharedCollection = []),
              (this.dataUtils = (0, e.WQX)(P.G)),
              (this.eventManager = (0, e.WQX)(m.E)),
              (this.teamProUserService = (0, e.WQX)(f.r)),
              (this.teamProUserFormService = (0, e.WQX)(C)),
              (this.accessibilityService = (0, e.WQX)(a.s)),
              (this.userPreferencesService = (0, e.WQX)(p.H)),
              (this.userService = (0, e.WQX)(r.D)),
              (this.societyService = (0, e.WQX)(c.m)),
              (this.elementRef = (0, e.WQX)(e.aKT)),
              (this.activatedRoute = (0, e.WQX)(E.nX)),
              (this.editForm = this.teamProUserFormService.createTeamProUserFormGroup()),
              (this.compareAccessibility = (t, s) => this.accessibilityService.compareAccessibility(t, s)),
              (this.compareUserPreferences = (t, s) => this.userPreferencesService.compareUserPreferences(t, s)),
              (this.compareUser = (t, s) => this.userService.compareUser(t, s)),
              (this.compareSociety = (t, s) => this.societyService.compareSociety(t, s));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ teamProUser: t }) => {
              (this.teamProUser = t), t && this.updateForm(t), this.loadRelationshipsOptions();
            });
          }
          byteSize(t) {
            return this.dataUtils.byteSize(t);
          }
          openFile(t, s) {
            this.dataUtils.openFile(t, s);
          }
          setFileData(t, s, l) {
            this.dataUtils
              .loadFileToForm(t, this.editForm, s, l)
              .subscribe({ error: h => this.eventManager.broadcast(new m.S('teamproject24App.error', { message: h.message })) });
          }
          clearInputImage(t, s, l) {
            this.editForm.patchValue({ [t]: null, [s]: null }),
              l &&
                this.elementRef.nativeElement.querySelector(`#${l}`) &&
                (this.elementRef.nativeElement.querySelector(`#${l}`).value = null);
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.teamProUserFormService.getTeamProUser(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.teamProUserService.update(t) : this.teamProUserService.create(t));
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, v.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(t) {
            (this.teamProUser = t),
              this.teamProUserFormService.resetForm(this.editForm, t),
              (this.accessibilitiesCollection = this.accessibilityService.addAccessibilityToCollectionIfMissing(
                this.accessibilitiesCollection,
                t.accessibility,
              )),
              (this.preferencesCollection = this.userPreferencesService.addUserPreferencesToCollectionIfMissing(
                this.preferencesCollection,
                t.preferences,
              )),
              (this.usersSharedCollection = this.userService.addUserToCollectionIfMissing(this.usersSharedCollection, t.sysuser)),
              (this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
                this.societiesSharedCollection,
                ...(t.favoriteds ?? []),
              ));
          }
          loadRelationshipsOptions() {
            this.accessibilityService
              .query({ filter: 'user-is-null' })
              .pipe((0, u.T)(t => t.body ?? []))
              .pipe((0, u.T)(t => this.accessibilityService.addAccessibilityToCollectionIfMissing(t, this.teamProUser?.accessibility)))
              .subscribe(t => (this.accessibilitiesCollection = t)),
              this.userPreferencesService
                .query({ filter: 'user-is-null' })
                .pipe((0, u.T)(t => t.body ?? []))
                .pipe((0, u.T)(t => this.userPreferencesService.addUserPreferencesToCollectionIfMissing(t, this.teamProUser?.preferences)))
                .subscribe(t => (this.preferencesCollection = t)),
              this.userService
                .query()
                .pipe((0, u.T)(t => t.body ?? []))
                .pipe((0, u.T)(t => this.userService.addUserToCollectionIfMissing(t, this.teamProUser?.sysuser)))
                .subscribe(t => (this.usersSharedCollection = t)),
              this.societyService
                .query()
                .pipe((0, u.T)(t => t.body ?? []))
                .pipe((0, u.T)(t => this.societyService.addSocietyToCollectionIfMissing(t, ...(this.teamProUser?.favoriteds ?? []))))
                .subscribe(t => (this.societiesSharedCollection = t));
          }
          static {
            this.ɵfac = function (s) {
              return new (s || o)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: o,
              selectors: [['jhi-team-pro-user-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 79,
              vars: 8,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-team-pro-user-heading', 'data-cy', 'TeamProUserCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_password', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'password',
                  'id',
                  'field_password',
                  'data-cy',
                  'password',
                  'formControlName',
                  'password',
                  1,
                  'form-control',
                ],
                ['for', 'field_avatar', 1, 'form-label'],
                ['type', 'file', 'id', 'file_avatar', 'data-cy', 'avatar', 'accept', 'image/*', 3, 'change'],
                [
                  'type',
                  'hidden',
                  'name',
                  'avatar',
                  'id',
                  'field_avatar',
                  'data-cy',
                  'avatar',
                  'formControlName',
                  'avatar',
                  1,
                  'form-control',
                ],
                [
                  'type',
                  'hidden',
                  'name',
                  'avatarContentType',
                  'id',
                  'field_avatarContentType',
                  'formControlName',
                  'avatarContentType',
                  1,
                  'form-control',
                ],
                ['for', 'field_preferences', 1, 'form-label'],
                [
                  'id',
                  'field_preferences',
                  'data-cy',
                  'preferences',
                  'name',
                  'preferences',
                  'formControlName',
                  'preferences',
                  1,
                  'form-control',
                  3,
                  'compareWith',
                ],
                [3, 'ngValue'],
                ['type', 'button', 'id', 'cancel-save', 'data-cy', 'entityCreateCancelButton', 1, 'btn', 'btn-secondary', 3, 'click'],
                ['icon', 'ban'],
                ['type', 'submit', 'id', 'save-entity', 'data-cy', 'entityCreateSaveButton', 1, 'btn', 'btn-primary', 3, 'disabled'],
                ['icon', 'save'],
                [1, 'form-text', 'text-danger'],
                ['alt', 'teamProUser', 2, 'max-height', '100px', 3, 'src'],
                [1, 'form-text', 'text-danger', 'clearfix'],
                [1, 'pull-start'],
                ['type', 'button', 1, 'btn', 'btn-secondary', 'btn-xs', 'pull-end', 3, 'click'],
                ['icon', 'times'],
              ],
              template: function (s, l) {
                if (1 & s) {
                  const h = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(h), e.Njj(l.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Want to Edit some info?'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.SS7(13),
                    e.EFF(14, '\n        '),
                    e.j41(15, 'div', 4),
                    e.EFF(16, '\n          '),
                    e.j41(17, 'label', 5),
                    e.EFF(18, 'Password'),
                    e.k0s(),
                    e.EFF(19, '\n          '),
                    e.nrm(20, 'input', 6),
                    e.EFF(21, '\n          '),
                    e.DNE(22, _, 5, 1),
                    e.k0s(),
                    e.EFF(23, '\n\n        '),
                    e.SS7(24),
                    e.EFF(25, '\n        '),
                    e.j41(26, 'div', 4),
                    e.EFF(27, '\n          '),
                    e.j41(28, 'label', 7),
                    e.EFF(29, 'Avatar'),
                    e.k0s(),
                    e.EFF(30, '\n          '),
                    e.j41(31, 'div'),
                    e.EFF(32, '\n            '),
                    e.DNE(33, I, 3, 1)(34, j, 12, 2),
                    e.j41(35, 'input', 8),
                    e.bIt('change', function ($) {
                      return e.eBV(h), e.Njj(l.setFileData($, 'avatar', !0));
                    }),
                    e.k0s(),
                    e.EFF(36, '\n          '),
                    e.k0s(),
                    e.EFF(37, '\n          '),
                    e.nrm(38, 'input', 9),
                    e.EFF(39, '\n          '),
                    e.nrm(40, 'input', 10),
                    e.EFF(41, '\n        '),
                    e.k0s(),
                    e.EFF(42, '\n\n        '),
                    e.j41(43, 'div', 4),
                    e.EFF(44, '\n          '),
                    e.j41(45, 'label', 11),
                    e.EFF(46, 'Preferences'),
                    e.k0s(),
                    e.EFF(47, '\n          '),
                    e.j41(48, 'select', 12),
                    e.EFF(49, '\n            '),
                    e.nrm(50, 'option', 13),
                    e.EFF(51, '\n            '),
                    e.Z7z(52, A, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(54, '\n        '),
                    e.k0s(),
                    e.EFF(55, '\n      '),
                    e.k0s(),
                    e.EFF(56, '\n\n      '),
                    e.j41(57, 'div'),
                    e.EFF(58, '\n        '),
                    e.j41(59, 'button', 14),
                    e.bIt('click', function () {
                      return e.eBV(h), e.Njj(l.previousState());
                    }),
                    e.EFF(60, '\n          '),
                    e.nrm(61, 'fa-icon', 15),
                    e.EFF(62, '\xa0'),
                    e.j41(63, 'span'),
                    e.EFF(64, 'Cancel'),
                    e.k0s(),
                    e.EFF(65, '\n        '),
                    e.k0s(),
                    e.EFF(66, '\n\n        '),
                    e.j41(67, 'button', 16),
                    e.EFF(68, '\n          '),
                    e.nrm(69, 'fa-icon', 17),
                    e.EFF(70, '\xa0'),
                    e.j41(71, 'span'),
                    e.EFF(72, 'Save'),
                    e.k0s(),
                    e.EFF(73, '\n        '),
                    e.k0s(),
                    e.EFF(74, '\n      '),
                    e.k0s(),
                    e.EFF(75, '\n    '),
                    e.k0s(),
                    e.EFF(76, '\n  '),
                    e.k0s(),
                    e.EFF(77, '\n'),
                    e.k0s(),
                    e.EFF(78, '\n');
                }
                if (2 & s) {
                  e.R7$(4), e.Y8G('formGroup', l.editForm);
                  const h = l.editForm.get('password');
                  e.R7$(18), e.vxM(h.invalid && (h.dirty || h.touched) ? 22 : -1), e.R7$(2);
                  const S = e.bH3(l.editForm.get('avatar'));
                  e.R7$(9),
                    e.vxM(S.value ? 33 : -1),
                    e.R7$(),
                    e.vxM(S.value ? 34 : -1),
                    e.R7$(14),
                    e.Y8G('compareWith', l.compareUserPreferences),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(l.preferencesCollection),
                    e.R7$(15),
                    e.Y8G('disabled', l.editForm.invalid || l.isSaving);
                }
              },
              dependencies: [y.A, M.aY, R.U, n.YN, n.qT, n.xH, n.y7, n.me, n.wz, n.BC, n.cb, n.X1, n.j4, n.JD],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
    },
    7460: (b, F, i) => {
      i.d(F, { H: () => P });
      var e = i(4438),
        E = i(1626),
        v = i(6354),
        u = i(1036),
        y = i(8768),
        n = i(9601),
        m = i(6404);
      let P = (() => {
        class a {
          constructor() {
            (this.http = (0, e.WQX)(E.Qq)),
              (this.applicationConfigService = (0, e.WQX)(n.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/user-preferences'));
          }
          create(r) {
            const c = this.convertDateFromClient(r);
            return this.http.post(this.resourceUrl, c, { observe: 'response' }).pipe((0, v.T)(d => this.convertResponseFromServer(d)));
          }
          update(r) {
            const c = this.convertDateFromClient(r);
            return this.http
              .put(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(r)}`, c, { observe: 'response' })
              .pipe((0, v.T)(d => this.convertResponseFromServer(d)));
          }
          partialUpdate(r) {
            const c = this.convertDateFromClient(r);
            return this.http
              .patch(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(r)}`, c, { observe: 'response' })
              .pipe((0, v.T)(d => this.convertResponseFromServer(d)));
          }
          find(r) {
            return this.http
              .get(`${this.resourceUrl}/${r}`, { observe: 'response' })
              .pipe((0, v.T)(c => this.convertResponseFromServer(c)));
          }
          query(r) {
            const c = (0, m.$)(r);
            return this.http
              .get(this.resourceUrl, { params: c, observe: 'response' })
              .pipe((0, v.T)(d => this.convertResponseArrayFromServer(d)));
          }
          delete(r) {
            return this.http.delete(`${this.resourceUrl}/${r}`, { observe: 'response' });
          }
          getUserPreferencesIdentifier(r) {
            return r.id;
          }
          compareUserPreferences(r, c) {
            return r && c ? this.getUserPreferencesIdentifier(r) === this.getUserPreferencesIdentifier(c) : r === c;
          }
          addUserPreferencesToCollectionIfMissing(r, ...c) {
            const d = c.filter(y.W);
            if (d.length > 0) {
              const f = r.map(U => this.getUserPreferencesIdentifier(U));
              return [
                ...d.filter(U => {
                  const C = this.getUserPreferencesIdentifier(U);
                  return !f.includes(C) && (f.push(C), !0);
                }),
                ...r,
              ];
            }
            return r;
          }
          getRecommendations() {
            return this.http.get(`${this.resourceUrl}/recommendations`);
          }
          getQuizTagsGroupedByQuestion() {
            return this.http.get('/api/tags/by-question');
          }
          convertDateFromClient(r) {
            return { ...r, createdAt: r.createdAt?.toJSON() ?? null, lastUpdatedAt: r.lastUpdatedAt?.toJSON() ?? null };
          }
          convertDateFromServer(r) {
            return {
              ...r,
              createdAt: r.createdAt ? (0, u.A)(r.createdAt) : void 0,
              lastUpdatedAt: r.lastUpdatedAt ? (0, u.A)(r.lastUpdatedAt) : void 0,
            };
          }
          convertResponseFromServer(r) {
            return r.clone({ body: r.body ? this.convertDateFromServer(r.body) : null });
          }
          convertResponseArrayFromServer(r) {
            return r.clone({ body: r.body ? r.body.map(c => this.convertDateFromServer(c)) : null });
          }
          static {
            this.ɵfac = function (c) {
              return new (c || a)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: a, factory: a.ɵfac, providedIn: 'root' });
          }
        }
        return a;
      })();
    },
    2374: (b, F, i) => {
      i.d(F, { D: () => n });
      var e = i(4438),
        E = i(1626),
        v = i(8768),
        u = i(9601),
        y = i(6404);
      let n = (() => {
        class m {
          constructor() {
            (this.http = (0, e.WQX)(E.Qq)),
              (this.applicationConfigService = (0, e.WQX)(u.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/users'));
          }
          find(a) {
            return this.http.get(`${this.resourceUrl}/${a}`, { observe: 'response' });
          }
          findByLogin(a) {
            return this.http.get(`${this.resourceUrl}/by-login/${a}`, { observe: 'response' });
          }
          query(a) {
            const p = (0, y.$)(a);
            return this.http.get(this.resourceUrl, { params: p, observe: 'response' });
          }
          getUserIdentifier(a) {
            return a.id;
          }
          compareUser(a, p) {
            return a && p ? this.getUserIdentifier(a) === this.getUserIdentifier(p) : a === p;
          }
          addUserToCollectionIfMissing(a, ...p) {
            const r = p.filter(v.W);
            if (r.length > 0) {
              const c = a.map(f => this.getUserIdentifier(f));
              return [
                ...r.filter(f => {
                  const T = this.getUserIdentifier(f);
                  return !c.includes(T) && (c.push(T), !0);
                }),
                ...a,
              ];
            }
            return a;
          }
          static {
            this.ɵfac = function (p) {
              return new (p || m)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: m, factory: m.ɵfac, providedIn: 'root' });
          }
        }
        return m;
      })();
    },
  },
]);
