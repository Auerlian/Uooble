'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [307, 9702],
  {
    9702: (C, h, n) => {
      n.d(h, { B: () => E });
      const E = 'YYYY-MM-DDTHH:mm';
    },
    307: (C, h, n) => {
      n.r(h), n.d(h, { SearchEngineUpdateComponent: () => _ });
      var e = n(4438),
        E = n(4937),
        d = n(980),
        f = n(6354),
        y = n(9543),
        s = n(9417),
        S = n(5602),
        U = n(3403),
        F = n(1346),
        R = n(4434),
        r = n(1036),
        a = n(9702);
      let l = (() => {
        class o {
          createSearchEngineFormGroup(t = { id: null }) {
            const i = this.convertSearchEngineToSearchEngineRawValue({ ...this.getFormDefaults(), ...t });
            return new s.gE({
              id: new s.MJ({ value: i.id, disabled: !0 }, { nonNullable: !0, validators: [s.k0.required] }),
              query: new s.MJ(i.query, { validators: [s.k0.required] }),
              searchTime: new s.MJ(i.searchTime, { validators: [s.k0.required] }),
              matchedSociety: new s.MJ(i.matchedSociety),
              matchedEvents: new s.MJ(i.matchedEvents),
              user: new s.MJ(i.user),
            });
          }
          getSearchEngine(t) {
            return this.convertSearchEngineRawValueToSearchEngine(t.getRawValue());
          }
          resetForm(t, i) {
            const c = this.convertSearchEngineToSearchEngineRawValue({ ...this.getFormDefaults(), ...i });
            t.reset({ ...c, id: { value: c.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, searchTime: (0, r.A)() };
          }
          convertSearchEngineRawValueToSearchEngine(t) {
            return { ...t, searchTime: (0, r.A)(t.searchTime, a.B) };
          }
          convertSearchEngineToSearchEngineRawValue(t) {
            return { ...t, searchTime: t.searchTime ? t.searchTime.format(a.B) : void 0 };
          }
          static {
            this.ɵfac = function (i) {
              return new (i || o)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: o, factory: o.ɵfac, providedIn: 'root' });
          }
        }
        return o;
      })();
      var g = n(60),
        b = n(651);
      function p(o, u) {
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
      function T(o, u) {
        1 & o &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function j(o, u) {
        if (
          (1 & o &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, T, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & o)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('query')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function D(o, u) {
        1 & o &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 23),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function M(o, u) {
        if (
          (1 & o &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, D, 4, 0),
            e.j41(4, 'small', 24),
            e.EFF(5, 'This field should be a date and time.'),
            e.k0s(),
            e.EFF(6, '\n            '),
            e.k0s(),
            e.EFF(7, '\n          ')),
          2 & o)
        ) {
          let t, i;
          const c = e.XpG();
          e.R7$(3),
            e.vxM(null != (t = c.editForm.get('searchTime')) && null != t.errors && t.errors.required ? 3 : -1),
            e.R7$(),
            e.Y8G('hidden', !(null != (i = c.editForm.get('searchTime')) && null != i.errors && i.errors.datetimelocal));
        }
      }
      function P(o, u) {
        if ((1 & o && (e.EFF(0, '\n              '), e.j41(1, 'option', 16), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & o)) {
          const t = u.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      let _ = (() => {
        class o {
          constructor() {
            (this.isSaving = !1),
              (this.searchEngine = null),
              (this.teamProUsersSharedCollection = []),
              (this.dataUtils = (0, e.WQX)(U.G)),
              (this.eventManager = (0, e.WQX)(S.E)),
              (this.searchEngineService = (0, e.WQX)(R.y)),
              (this.searchEngineFormService = (0, e.WQX)(l)),
              (this.teamProUserService = (0, e.WQX)(F.r)),
              (this.activatedRoute = (0, e.WQX)(E.nX)),
              (this.editForm = this.searchEngineFormService.createSearchEngineFormGroup()),
              (this.compareTeamProUser = (t, i) => this.teamProUserService.compareTeamProUser(t, i));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ searchEngine: t }) => {
              (this.searchEngine = t), t && this.updateForm(t), this.loadRelationshipsOptions();
            });
          }
          byteSize(t) {
            return this.dataUtils.byteSize(t);
          }
          openFile(t, i) {
            this.dataUtils.openFile(t, i);
          }
          setFileData(t, i, c) {
            this.dataUtils
              .loadFileToForm(t, this.editForm, i, c)
              .subscribe({ error: m => this.eventManager.broadcast(new S.S('teamproject24App.error', { message: m.message })) });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.searchEngineFormService.getSearchEngine(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.searchEngineService.update(t) : this.searchEngineService.create(t));
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, d.j)(() => this.onSaveFinalize())).subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
          }
          onSaveSuccess() {
            this.previousState();
          }
          onSaveError() {}
          onSaveFinalize() {
            this.isSaving = !1;
          }
          updateForm(t) {
            (this.searchEngine = t),
              this.searchEngineFormService.resetForm(this.editForm, t),
              (this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing(
                this.teamProUsersSharedCollection,
                t.user,
              ));
          }
          loadRelationshipsOptions() {
            this.teamProUserService
              .query()
              .pipe((0, f.T)(t => t.body ?? []))
              .pipe((0, f.T)(t => this.teamProUserService.addTeamProUserToCollectionIfMissing(t, this.searchEngine?.user)))
              .subscribe(t => (this.teamProUsersSharedCollection = t));
          }
          static {
            this.ɵfac = function (i) {
              return new (i || o)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: o,
              selectors: [['jhi-search-engine-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 91,
              vars: 7,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-search-engine-heading', 'data-cy', 'SearchEngineCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_query', 1, 'form-label'],
                ['name', 'query', 'id', 'field_query', 'data-cy', 'query', 'formControlName', 'query', 1, 'form-control'],
                ['for', 'field_searchTime', 1, 'form-label'],
                [1, 'd-flex'],
                [
                  'id',
                  'field_searchTime',
                  'data-cy',
                  'searchTime',
                  'type',
                  'datetime-local',
                  'name',
                  'searchTime',
                  'formControlName',
                  'searchTime',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_matchedSociety', 1, 'form-label'],
                [
                  'name',
                  'matchedSociety',
                  'id',
                  'field_matchedSociety',
                  'data-cy',
                  'matchedSociety',
                  'formControlName',
                  'matchedSociety',
                  1,
                  'form-control',
                ],
                ['for', 'field_matchedEvents', 1, 'form-label'],
                [
                  'name',
                  'matchedEvents',
                  'id',
                  'field_matchedEvents',
                  'data-cy',
                  'matchedEvents',
                  'formControlName',
                  'matchedEvents',
                  1,
                  'form-control',
                ],
                ['for', 'field_user', 1, 'form-label'],
                ['id', 'field_user', 'data-cy', 'user', 'name', 'user', 'formControlName', 'user', 1, 'form-control', 3, 'compareWith'],
                [3, 'ngValue'],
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
              template: function (i, c) {
                if (1 & i) {
                  const m = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(m), e.Njj(c.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a Search Engine'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, p, 9, 1),
                    e.SS7(14),
                    e.EFF(15, '\n        '),
                    e.j41(16, 'div', 4),
                    e.EFF(17, '\n          '),
                    e.j41(18, 'label', 5),
                    e.EFF(19, 'Query'),
                    e.k0s(),
                    e.EFF(20, '\n          '),
                    e.nrm(21, 'textarea', 6),
                    e.EFF(22, '\n          '),
                    e.DNE(23, j, 5, 1),
                    e.k0s(),
                    e.EFF(24, '\n\n        '),
                    e.SS7(25),
                    e.EFF(26, '\n        '),
                    e.j41(27, 'div', 4),
                    e.EFF(28, '\n          '),
                    e.j41(29, 'label', 7),
                    e.EFF(30, 'Search Time'),
                    e.k0s(),
                    e.EFF(31, '\n          '),
                    e.j41(32, 'div', 8),
                    e.EFF(33, '\n            '),
                    e.nrm(34, 'input', 9),
                    e.EFF(35, '\n          '),
                    e.k0s(),
                    e.EFF(36, '\n          '),
                    e.DNE(37, M, 8, 2),
                    e.k0s(),
                    e.EFF(38, '\n\n        '),
                    e.j41(39, 'div', 4),
                    e.EFF(40, '\n          '),
                    e.j41(41, 'label', 10),
                    e.EFF(42, 'Matched Society'),
                    e.k0s(),
                    e.EFF(43, '\n          '),
                    e.nrm(44, 'textarea', 11),
                    e.EFF(45, '\n        '),
                    e.k0s(),
                    e.EFF(46, '\n\n        '),
                    e.j41(47, 'div', 4),
                    e.EFF(48, '\n          '),
                    e.j41(49, 'label', 12),
                    e.EFF(50, 'Matched Events'),
                    e.k0s(),
                    e.EFF(51, '\n          '),
                    e.nrm(52, 'textarea', 13),
                    e.EFF(53, '\n        '),
                    e.k0s(),
                    e.EFF(54, '\n\n        '),
                    e.j41(55, 'div', 4),
                    e.EFF(56, '\n          '),
                    e.j41(57, 'label', 14),
                    e.EFF(58, 'User'),
                    e.k0s(),
                    e.EFF(59, '\n          '),
                    e.j41(60, 'select', 15),
                    e.EFF(61, '\n            '),
                    e.nrm(62, 'option', 16),
                    e.EFF(63, '\n            '),
                    e.Z7z(64, P, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(66, '\n        '),
                    e.k0s(),
                    e.EFF(67, '\n      '),
                    e.k0s(),
                    e.EFF(68, '\n\n      '),
                    e.j41(69, 'div'),
                    e.EFF(70, '\n        '),
                    e.j41(71, 'button', 17),
                    e.bIt('click', function () {
                      return e.eBV(m), e.Njj(c.previousState());
                    }),
                    e.EFF(72, '\n          '),
                    e.nrm(73, 'fa-icon', 18),
                    e.EFF(74, '\xa0'),
                    e.j41(75, 'span'),
                    e.EFF(76, 'Cancel'),
                    e.k0s(),
                    e.EFF(77, '\n        '),
                    e.k0s(),
                    e.EFF(78, '\n\n        '),
                    e.j41(79, 'button', 19),
                    e.EFF(80, '\n          '),
                    e.nrm(81, 'fa-icon', 20),
                    e.EFF(82, '\xa0'),
                    e.j41(83, 'span'),
                    e.EFF(84, 'Save'),
                    e.k0s(),
                    e.EFF(85, '\n        '),
                    e.k0s(),
                    e.EFF(86, '\n      '),
                    e.k0s(),
                    e.EFF(87, '\n    '),
                    e.k0s(),
                    e.EFF(88, '\n  '),
                    e.k0s(),
                    e.EFF(89, '\n'),
                    e.k0s(),
                    e.EFF(90, '\n');
                }
                if (2 & i) {
                  e.R7$(4), e.Y8G('formGroup', c.editForm), e.R7$(9), e.vxM(null !== c.editForm.controls.id.value ? 13 : -1);
                  const m = c.editForm.get('query');
                  e.R7$(10), e.vxM(m.invalid && (m.dirty || m.touched) ? 23 : -1);
                  const v = c.editForm.get('searchTime');
                  e.R7$(14),
                    e.vxM(v.invalid && (v.dirty || v.touched) ? 37 : -1),
                    e.R7$(23),
                    e.Y8G('compareWith', c.compareTeamProUser),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(c.teamProUsersSharedCollection),
                    e.R7$(15),
                    e.Y8G('disabled', c.editForm.invalid || c.isSaving);
                }
              },
              dependencies: [y.A, g.aY, b.U, s.YN, s.qT, s.xH, s.y7, s.me, s.Q0, s.wz, s.BC, s.cb, s.X1, s.j4, s.JD],
              encapsulation: 2,
            });
          }
        }
        return o;
      })();
    },
    1346: (C, h, n) => {
      n.d(h, { r: () => U });
      var e = n(4438),
        E = n(1626),
        d = n(6354),
        f = n(1036),
        y = n(8768),
        s = n(9601),
        S = n(6404);
      let U = (() => {
        class F {
          constructor() {
            (this.http = (0, e.WQX)(E.Qq)),
              (this.applicationConfigService = (0, e.WQX)(s.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(r) {
            const a = this.convertDateFromClient(r);
            return this.http.post(this.resourceUrl, a, { observe: 'response' }).pipe((0, d.T)(l => this.convertResponseFromServer(l)));
          }
          update(r) {
            const a = this.convertDateFromClient(r);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(r)}`, a, { observe: 'response' })
              .pipe((0, d.T)(l => this.convertResponseFromServer(l)));
          }
          partialUpdate(r) {
            const a = this.convertDateFromClient(r);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(r)}`, a, { observe: 'response' })
              .pipe((0, d.T)(l => this.convertResponseFromServer(l)));
          }
          find(r) {
            return this.http
              .get(`${this.resourceUrl}/${r}`, { observe: 'response' })
              .pipe((0, d.T)(a => this.convertResponseFromServer(a)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, d.T)(r => this.convertResponseFromServer(r)));
          }
          query(r) {
            const a = (0, S.$)(r);
            return this.http
              .get(this.resourceUrl, { params: a, observe: 'response' })
              .pipe((0, d.T)(l => this.convertResponseArrayFromServer(l)));
          }
          delete(r) {
            return this.http.delete(`${this.resourceUrl}/${r}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(r) {
            return r.id;
          }
          compareTeamProUser(r, a) {
            return r && a ? this.getTeamProUserIdentifier(r) === this.getTeamProUserIdentifier(a) : r === a;
          }
          addTeamProUserToCollectionIfMissing(r, ...a) {
            const l = a.filter(y.W);
            if (l.length > 0) {
              const g = r.map(p => this.getTeamProUserIdentifier(p));
              return [
                ...l.filter(p => {
                  const T = this.getTeamProUserIdentifier(p);
                  return !g.includes(T) && (g.push(T), !0);
                }),
                ...r,
              ];
            }
            return r;
          }
          convertDateFromClient(r) {
            return { ...r, creationtime: r.creationtime?.toJSON() ?? null };
          }
          convertDateFromServer(r) {
            return { ...r, creationtime: r.creationtime ? (0, f.A)(r.creationtime) : void 0 };
          }
          convertResponseFromServer(r) {
            return r.clone({ body: r.body ? this.convertDateFromServer(r.body) : null });
          }
          convertResponseArrayFromServer(r) {
            return r.clone({ body: r.body ? r.body.map(a => this.convertDateFromServer(a)) : null });
          }
          static {
            this.ɵfac = function (a) {
              return new (a || F)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: F, factory: F.ɵfac, providedIn: 'root' });
          }
        }
        return F;
      })();
    },
  },
]);
