'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [6813, 9702],
  {
    9702: (U, h, i) => {
      i.d(h, { B: () => f });
      const f = 'YYYY-MM-DDTHH:mm';
    },
    9586: (U, h, i) => {
      i.d(h, { b: () => a });
      var e = i(4438),
        f = i(1626),
        F = i(8768),
        v = i(9601),
        g = i(6404);
      let a = (() => {
        class u {
          constructor() {
            (this.http = (0, e.WQX)(f.Qq)),
              (this.applicationConfigService = (0, e.WQX)(v.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/pages'));
          }
          create(s) {
            return this.http.post(this.resourceUrl, s, { observe: 'response' });
          }
          update(s) {
            return this.http.put(`${this.resourceUrl}/${this.getPageIdentifier(s)}`, s, { observe: 'response' });
          }
          partialUpdate(s) {
            return this.http.patch(`${this.resourceUrl}/${this.getPageIdentifier(s)}`, s, { observe: 'response' });
          }
          find(s) {
            return this.http.get(`${this.resourceUrl}/${s}`, { observe: 'response' });
          }
          query(s) {
            const m = (0, g.$)(s);
            return this.http.get(this.resourceUrl, { params: m, observe: 'response' });
          }
          delete(s) {
            return this.http.delete(`${this.resourceUrl}/${s}`, { observe: 'response' });
          }
          getPageIdentifier(s) {
            return s.id;
          }
          comparePage(s, m) {
            return s && m ? this.getPageIdentifier(s) === this.getPageIdentifier(m) : s === m;
          }
          addPageToCollectionIfMissing(s, ...m) {
            const r = m.filter(F.W);
            if (r.length > 0) {
              const l = s.map(E => this.getPageIdentifier(E));
              return [
                ...r.filter(E => {
                  const S = this.getPageIdentifier(E);
                  return !l.includes(S) && (l.push(S), !0);
                }),
                ...s,
              ];
            }
            return s;
          }
          getBySociety(s) {
            return this.http.get(`${this.resourceUrl}/by-society/${s}`, { observe: 'response' });
          }
          static {
            this.ɵfac = function (m) {
              return new (m || u)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: u, factory: u.ɵfac, providedIn: 'root' });
          }
        }
        return u;
      })();
    },
    6813: (U, h, i) => {
      i.r(h), i.d(h, { SessionUpdateComponent: () => O });
      var e = i(4438),
        f = i(4937),
        F = i(980),
        v = i(6354),
        g = i(9543),
        a = i(9417),
        u = i(9586),
        R = i(1346),
        s = (function (n) {
          return (n.MOBILE = 'MOBILE'), (n.DESKTOP = 'DESKTOP'), (n.TABLET = 'TABLET'), (n.OTHER = 'OTHER'), n;
        })(s || {}),
        m = i(5738),
        r = i(1036),
        l = i(9702);
      let c = (() => {
        class n {
          createSessionFormGroup(t = { id: null }) {
            const o = this.convertSessionToSessionRawValue({ ...this.getFormDefaults(), ...t });
            return new a.gE({
              id: new a.MJ({ value: o.id, disabled: !0 }, { nonNullable: !0, validators: [a.k0.required] }),
              startTime: new a.MJ(o.startTime, { validators: [a.k0.required] }),
              endTime: new a.MJ(o.endTime, { validators: [a.k0.required] }),
              browser: new a.MJ(o.browser),
              ipAddress: new a.MJ(o.ipAddress),
              deviceType: new a.MJ(o.deviceType),
              page: new a.MJ(o.page),
              user: new a.MJ(o.user),
            });
          }
          getSession(t) {
            return this.convertSessionRawValueToSession(t.getRawValue());
          }
          resetForm(t, o) {
            const d = this.convertSessionToSessionRawValue({ ...this.getFormDefaults(), ...o });
            t.reset({ ...d, id: { value: d.id, disabled: !0 } });
          }
          getFormDefaults() {
            const t = (0, r.A)();
            return { id: null, startTime: t, endTime: t };
          }
          convertSessionRawValueToSession(t) {
            return { ...t, startTime: (0, r.A)(t.startTime, l.B), endTime: (0, r.A)(t.endTime, l.B) };
          }
          convertSessionToSessionRawValue(t) {
            return { ...t, startTime: t.startTime ? t.startTime.format(l.B) : void 0, endTime: t.endTime ? t.endTime.format(l.B) : void 0 };
          }
          static {
            this.ɵfac = function (o) {
              return new (o || n)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: n, factory: n.ɵfac, providedIn: 'root' });
          }
        }
        return n;
      })();
      var E = i(60),
        S = i(651);
      const _ = () => ({ null: '', MOBILE: 'MOBILE', DESKTOP: 'DESKTOP', TABLET: 'TABLET', OTHER: 'OTHER' });
      function C(n, p) {
        1 & n &&
          (e.EFF(0, '\n          '),
          e.j41(1, 'div', 4),
          e.EFF(2, '\n            '),
          e.j41(3, 'label', 25),
          e.EFF(4, 'ID'),
          e.k0s(),
          e.EFF(5, '\n            '),
          e.nrm(6, 'input', 26),
          e.EFF(7, '\n          '),
          e.k0s(),
          e.EFF(8, '\n        ')),
          2 & n && (e.R7$(6), e.Y8G('readonly', !0));
      }
      function b(n, p) {
        1 & n &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 28),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function P(n, p) {
        if (
          (1 & n &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, b, 4, 0),
            e.j41(4, 'small', 27),
            e.EFF(5, 'This field should be a date and time.'),
            e.k0s(),
            e.EFF(6, '\n            '),
            e.k0s(),
            e.EFF(7, '\n          ')),
          2 & n)
        ) {
          let t, o;
          const d = e.XpG();
          e.R7$(3),
            e.vxM(null != (t = d.editForm.get('startTime')) && null != t.errors && t.errors.required ? 3 : -1),
            e.R7$(),
            e.Y8G('hidden', !(null != (o = d.editForm.get('startTime')) && null != o.errors && o.errors.datetimelocal));
        }
      }
      function D(n, p) {
        1 & n &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 28),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function j(n, p) {
        if (
          (1 & n &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, D, 4, 0),
            e.j41(4, 'small', 27),
            e.EFF(5, 'This field should be a date and time.'),
            e.k0s(),
            e.EFF(6, '\n            '),
            e.k0s(),
            e.EFF(7, '\n          ')),
          2 & n)
        ) {
          let t, o;
          const d = e.XpG();
          e.R7$(3),
            e.vxM(null != (t = d.editForm.get('endTime')) && null != t.errors && t.errors.required ? 3 : -1),
            e.R7$(),
            e.Y8G('hidden', !(null != (o = d.editForm.get('endTime')) && null != o.errors && o.errors.datetimelocal));
        }
      }
      function M(n, p) {
        if ((1 & n && (e.EFF(0, '\n              '), e.j41(1, 'option', 29), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & n)) {
          const t = p.$implicit;
          e.R7$(), e.Y8G('value', t), e.R7$(), e.SpI('\n                ', e.lJ4(2, _)[t], '\n              ');
        }
      }
      function I(n, p) {
        if ((1 & n && (e.EFF(0, '\n              '), e.j41(1, 'option', 16), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & n)) {
          const t = p.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      function $(n, p) {
        if ((1 & n && (e.EFF(0, '\n              '), e.j41(1, 'option', 16), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & n)) {
          const t = p.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.id);
        }
      }
      let O = (() => {
        class n {
          constructor() {
            (this.isSaving = !1),
              (this.session = null),
              (this.deviceTypeValues = Object.keys(s)),
              (this.pagesSharedCollection = []),
              (this.teamProUsersSharedCollection = []),
              (this.sessionService = (0, e.WQX)(m.Q)),
              (this.sessionFormService = (0, e.WQX)(c)),
              (this.pageService = (0, e.WQX)(u.b)),
              (this.teamProUserService = (0, e.WQX)(R.r)),
              (this.activatedRoute = (0, e.WQX)(f.nX)),
              (this.editForm = this.sessionFormService.createSessionFormGroup()),
              (this.comparePage = (t, o) => this.pageService.comparePage(t, o)),
              (this.compareTeamProUser = (t, o) => this.teamProUserService.compareTeamProUser(t, o));
          }
          ngOnInit() {
            this.activatedRoute.data.subscribe(({ session: t }) => {
              (this.session = t), t && this.updateForm(t), this.loadRelationshipsOptions();
            });
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.sessionFormService.getSession(this.editForm);
            this.subscribeToSaveResponse(null !== t.id ? this.sessionService.update(t) : this.sessionService.create(t));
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
            (this.session = t),
              this.sessionFormService.resetForm(this.editForm, t),
              (this.pagesSharedCollection = this.pageService.addPageToCollectionIfMissing(this.pagesSharedCollection, t.page)),
              (this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing(
                this.teamProUsersSharedCollection,
                t.user,
              ));
          }
          loadRelationshipsOptions() {
            this.pageService
              .query()
              .pipe((0, v.T)(t => t.body ?? []))
              .pipe((0, v.T)(t => this.pageService.addPageToCollectionIfMissing(t, this.session?.page)))
              .subscribe(t => (this.pagesSharedCollection = t)),
              this.teamProUserService
                .query()
                .pipe((0, v.T)(t => t.body ?? []))
                .pipe((0, v.T)(t => this.teamProUserService.addTeamProUserToCollectionIfMissing(t, this.session?.user)))
                .subscribe(t => (this.teamProUsersSharedCollection = t));
          }
          static {
            this.ɵfac = function (o) {
              return new (o || n)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: n,
              selectors: [['jhi-session-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 120,
              vars: 10,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-session-heading', 'data-cy', 'SessionCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_startTime', 1, 'form-label'],
                [1, 'd-flex'],
                [
                  'id',
                  'field_startTime',
                  'data-cy',
                  'startTime',
                  'type',
                  'datetime-local',
                  'name',
                  'startTime',
                  'formControlName',
                  'startTime',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_endTime', 1, 'form-label'],
                [
                  'id',
                  'field_endTime',
                  'data-cy',
                  'endTime',
                  'type',
                  'datetime-local',
                  'name',
                  'endTime',
                  'formControlName',
                  'endTime',
                  'placeholder',
                  'YYYY-MM-DD HH:mm',
                  1,
                  'form-control',
                ],
                ['for', 'field_browser', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'browser',
                  'id',
                  'field_browser',
                  'data-cy',
                  'browser',
                  'formControlName',
                  'browser',
                  1,
                  'form-control',
                ],
                ['for', 'field_ipAddress', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'ipAddress',
                  'id',
                  'field_ipAddress',
                  'data-cy',
                  'ipAddress',
                  'formControlName',
                  'ipAddress',
                  1,
                  'form-control',
                ],
                ['for', 'field_deviceType', 1, 'form-label'],
                [
                  'name',
                  'deviceType',
                  'formControlName',
                  'deviceType',
                  'id',
                  'field_deviceType',
                  'data-cy',
                  'deviceType',
                  1,
                  'form-control',
                ],
                [3, 'ngValue'],
                ['for', 'field_page', 1, 'form-label'],
                ['id', 'field_page', 'data-cy', 'page', 'name', 'page', 'formControlName', 'page', 1, 'form-control', 3, 'compareWith'],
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
                [1, 'form-text', 'text-danger', 3, 'hidden'],
                [1, 'form-text', 'text-danger'],
                [3, 'value'],
              ],
              template: function (o, d) {
                if (1 & o) {
                  const T = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(T), e.Njj(d.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a Session'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, C, 9, 1),
                    e.SS7(14),
                    e.EFF(15, '\n        '),
                    e.j41(16, 'div', 4),
                    e.EFF(17, '\n          '),
                    e.j41(18, 'label', 5),
                    e.EFF(19, 'Start Time'),
                    e.k0s(),
                    e.EFF(20, '\n          '),
                    e.j41(21, 'div', 6),
                    e.EFF(22, '\n            '),
                    e.nrm(23, 'input', 7),
                    e.EFF(24, '\n          '),
                    e.k0s(),
                    e.EFF(25, '\n          '),
                    e.DNE(26, P, 8, 2),
                    e.k0s(),
                    e.EFF(27, '\n\n        '),
                    e.SS7(28),
                    e.EFF(29, '\n        '),
                    e.j41(30, 'div', 4),
                    e.EFF(31, '\n          '),
                    e.j41(32, 'label', 8),
                    e.EFF(33, 'End Time'),
                    e.k0s(),
                    e.EFF(34, '\n          '),
                    e.j41(35, 'div', 6),
                    e.EFF(36, '\n            '),
                    e.nrm(37, 'input', 9),
                    e.EFF(38, '\n          '),
                    e.k0s(),
                    e.EFF(39, '\n          '),
                    e.DNE(40, j, 8, 2),
                    e.k0s(),
                    e.EFF(41, '\n\n        '),
                    e.j41(42, 'div', 4),
                    e.EFF(43, '\n          '),
                    e.j41(44, 'label', 10),
                    e.EFF(45, 'Browser'),
                    e.k0s(),
                    e.EFF(46, '\n          '),
                    e.nrm(47, 'input', 11),
                    e.EFF(48, '\n        '),
                    e.k0s(),
                    e.EFF(49, '\n\n        '),
                    e.j41(50, 'div', 4),
                    e.EFF(51, '\n          '),
                    e.j41(52, 'label', 12),
                    e.EFF(53, 'Ip Address'),
                    e.k0s(),
                    e.EFF(54, '\n          '),
                    e.nrm(55, 'input', 13),
                    e.EFF(56, '\n        '),
                    e.k0s(),
                    e.EFF(57, '\n\n        '),
                    e.j41(58, 'div', 4),
                    e.EFF(59, '\n          '),
                    e.j41(60, 'label', 14),
                    e.EFF(61, 'Device Type'),
                    e.k0s(),
                    e.EFF(62, '\n          '),
                    e.j41(63, 'select', 15),
                    e.EFF(64, '\n            '),
                    e.nrm(65, 'option', 16),
                    e.EFF(66, '\n            '),
                    e.Z7z(67, M, 4, 3, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(69, '\n        '),
                    e.k0s(),
                    e.EFF(70, '\n\n        '),
                    e.j41(71, 'div', 4),
                    e.EFF(72, '\n          '),
                    e.j41(73, 'label', 17),
                    e.EFF(74, 'Page'),
                    e.k0s(),
                    e.EFF(75, '\n          '),
                    e.j41(76, 'select', 18),
                    e.EFF(77, '\n            '),
                    e.nrm(78, 'option', 16),
                    e.EFF(79, '\n            '),
                    e.Z7z(80, I, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(82, '\n        '),
                    e.k0s(),
                    e.EFF(83, '\n\n        '),
                    e.j41(84, 'div', 4),
                    e.EFF(85, '\n          '),
                    e.j41(86, 'label', 19),
                    e.EFF(87, 'User'),
                    e.k0s(),
                    e.EFF(88, '\n          '),
                    e.j41(89, 'select', 20),
                    e.EFF(90, '\n            '),
                    e.nrm(91, 'option', 16),
                    e.EFF(92, '\n            '),
                    e.Z7z(93, $, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(95, '\n        '),
                    e.k0s(),
                    e.EFF(96, '\n      '),
                    e.k0s(),
                    e.EFF(97, '\n\n      '),
                    e.j41(98, 'div'),
                    e.EFF(99, '\n        '),
                    e.j41(100, 'button', 21),
                    e.bIt('click', function () {
                      return e.eBV(T), e.Njj(d.previousState());
                    }),
                    e.EFF(101, '\n          '),
                    e.nrm(102, 'fa-icon', 22),
                    e.EFF(103, '\xa0'),
                    e.j41(104, 'span'),
                    e.EFF(105, 'Cancel'),
                    e.k0s(),
                    e.EFF(106, '\n        '),
                    e.k0s(),
                    e.EFF(107, '\n\n        '),
                    e.j41(108, 'button', 23),
                    e.EFF(109, '\n          '),
                    e.nrm(110, 'fa-icon', 24),
                    e.EFF(111, '\xa0'),
                    e.j41(112, 'span'),
                    e.EFF(113, 'Save'),
                    e.k0s(),
                    e.EFF(114, '\n        '),
                    e.k0s(),
                    e.EFF(115, '\n      '),
                    e.k0s(),
                    e.EFF(116, '\n    '),
                    e.k0s(),
                    e.EFF(117, '\n  '),
                    e.k0s(),
                    e.EFF(118, '\n'),
                    e.k0s(),
                    e.EFF(119, '\n');
                }
                if (2 & o) {
                  e.R7$(4), e.Y8G('formGroup', d.editForm), e.R7$(9), e.vxM(null !== d.editForm.controls.id.value ? 13 : -1);
                  const T = d.editForm.get('startTime');
                  e.R7$(13), e.vxM(T.invalid && (T.dirty || T.touched) ? 26 : -1);
                  const y = d.editForm.get('endTime');
                  e.R7$(14),
                    e.vxM(y.invalid && (y.dirty || y.touched) ? 40 : -1),
                    e.R7$(25),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(d.deviceTypeValues),
                    e.R7$(9),
                    e.Y8G('compareWith', d.comparePage),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(d.pagesSharedCollection),
                    e.R7$(9),
                    e.Y8G('compareWith', d.compareTeamProUser),
                    e.R7$(2),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(d.teamProUsersSharedCollection),
                    e.R7$(15),
                    e.Y8G('disabled', d.editForm.invalid || d.isSaving);
                }
              },
              dependencies: [g.A, E.aY, S.U, a.YN, a.qT, a.xH, a.y7, a.me, a.Q0, a.wz, a.BC, a.cb, a.X1, a.j4, a.JD],
              encapsulation: 2,
            });
          }
        }
        return n;
      })();
    },
    1346: (U, h, i) => {
      i.d(h, { r: () => R });
      var e = i(4438),
        f = i(1626),
        F = i(6354),
        v = i(1036),
        g = i(8768),
        a = i(9601),
        u = i(6404);
      let R = (() => {
        class s {
          constructor() {
            (this.http = (0, e.WQX)(f.Qq)),
              (this.applicationConfigService = (0, e.WQX)(a.a)),
              (this.resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users'));
          }
          create(r) {
            const l = this.convertDateFromClient(r);
            return this.http.post(this.resourceUrl, l, { observe: 'response' }).pipe((0, F.T)(c => this.convertResponseFromServer(c)));
          }
          update(r) {
            const l = this.convertDateFromClient(r);
            return this.http
              .put(`${this.resourceUrl}/${this.getTeamProUserIdentifier(r)}`, l, { observe: 'response' })
              .pipe((0, F.T)(c => this.convertResponseFromServer(c)));
          }
          partialUpdate(r) {
            const l = this.convertDateFromClient(r);
            return this.http
              .patch(`${this.resourceUrl}/${this.getTeamProUserIdentifier(r)}`, l, { observe: 'response' })
              .pipe((0, F.T)(c => this.convertResponseFromServer(c)));
          }
          find(r) {
            return this.http
              .get(`${this.resourceUrl}/${r}`, { observe: 'response' })
              .pipe((0, F.T)(l => this.convertResponseFromServer(l)));
          }
          getCurrentUserTeamPro() {
            return this.http.get(`${this.resourceUrl}/me`, { observe: 'response' }).pipe((0, F.T)(r => this.convertResponseFromServer(r)));
          }
          query(r) {
            const l = (0, u.$)(r);
            return this.http
              .get(this.resourceUrl, { params: l, observe: 'response' })
              .pipe((0, F.T)(c => this.convertResponseArrayFromServer(c)));
          }
          delete(r) {
            return this.http.delete(`${this.resourceUrl}/${r}`, { observe: 'response' });
          }
          getTeamProUserIdentifier(r) {
            return r.id;
          }
          compareTeamProUser(r, l) {
            return r && l ? this.getTeamProUserIdentifier(r) === this.getTeamProUserIdentifier(l) : r === l;
          }
          addTeamProUserToCollectionIfMissing(r, ...l) {
            const c = l.filter(g.W);
            if (c.length > 0) {
              const E = r.map(_ => this.getTeamProUserIdentifier(_));
              return [
                ...c.filter(_ => {
                  const C = this.getTeamProUserIdentifier(_);
                  return !E.includes(C) && (E.push(C), !0);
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
            return { ...r, creationtime: r.creationtime ? (0, v.A)(r.creationtime) : void 0 };
          }
          convertResponseFromServer(r) {
            return r.clone({ body: r.body ? this.convertDateFromServer(r.body) : null });
          }
          convertResponseArrayFromServer(r) {
            return r.clone({ body: r.body ? r.body.map(l => this.convertDateFromServer(l)) : null });
          }
          static {
            this.ɵfac = function (l) {
              return new (l || s)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: s, factory: s.ɵfac, providedIn: 'root' });
          }
        }
        return s;
      })();
    },
  },
]);
