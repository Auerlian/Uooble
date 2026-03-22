'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5256],
  {
    5256: (q, p, l) => {
      l.r(p), l.d(p, { SocietyUpdateComponent: () => K });
      var e = l(4438),
        g = l(4937),
        _ = l(1413),
        u = l(6977),
        m = l(980),
        E = l(6354),
        v = l(9543),
        a = l(9417),
        F = l(5602),
        C = l(3403),
        S = l(8338),
        f = (function (n) {
          return (
            (n.ACADEMIC = 'ACADEMIC'),
            (n.SPORTS = 'SPORTS'),
            (n.HOBBY = 'HOBBY'),
            (n.POLITICAL = 'POLITICAL'),
            (n.CAREER = 'CAREER'),
            (n.IDENTITY = 'IDENTITY'),
            (n.OTHER = 'OTHER'),
            n
          );
        })(f || {}),
        b = l(7522);
      let j = (() => {
        class n {
          createSocietyFormGroup(t = { id: null }) {
            const i = { ...this.getFormDefaults(), ...t };
            return new a.gE({
              id: new a.MJ({ value: i.id, disabled: !0 }, { nonNullable: !0, validators: [a.k0.required] }),
              title: new a.MJ(i.title, { validators: [a.k0.required] }),
              tagline: new a.MJ(i.tagline),
              description: new a.MJ(i.description),
              email: new a.MJ(i.email, { validators: [a.k0.required] }),
              logo: new a.MJ(i.logo),
              logoContentType: new a.MJ(i.logoContentType),
              societyPicture: new a.MJ(i.societyPicture),
              societyPictureContentType: new a.MJ(i.societyPictureContentType),
              searchInfo: new a.MJ(i.searchInfo),
              website: new a.MJ(i.website),
              active: new a.MJ(i.active),
              ratingAverage: new a.MJ(i.ratingAverage),
              category: new a.MJ(i.category),
              keywords: new a.MJ(i.keywords),
              tags: new a.MJ(i.tags ?? []),
            });
          }
          getSociety(t) {
            return t.getRawValue();
          }
          resetForm(t, i) {
            const o = { ...this.getFormDefaults(), ...i };
            t.reset({ ...o, id: { value: o.id, disabled: !0 } });
          }
          getFormDefaults() {
            return { id: null, active: !1, tags: [] };
          }
          static {
            this.ɵfac = function (i) {
              return new (i || n)();
            };
          }
          static {
            this.ɵprov = e.jDH({ token: n, factory: n.ɵfac, providedIn: 'root' });
          }
        }
        return n;
      })();
      var k = l(60),
        R = l(651);
      const y = (n, s) => s.id,
        T = () => ({
          null: '',
          ACADEMIC: 'ACADEMIC',
          SPORTS: 'SPORTS',
          HOBBY: 'HOBBY',
          POLITICAL: 'POLITICAL',
          CAREER: 'CAREER',
          IDENTITY: 'IDENTITY',
          OTHER: 'OTHER',
        }),
        A = () => ({ standalone: !0 });
      function x(n, s) {
        1 & n &&
          (e.EFF(0, '\n          '),
          e.j41(1, 'div', 4),
          e.EFF(2, '\n            '),
          e.j41(3, 'label', 40),
          e.EFF(4, 'ID'),
          e.k0s(),
          e.EFF(5, '\n            '),
          e.nrm(6, 'input', 41),
          e.EFF(7, '\n          '),
          e.k0s(),
          e.EFF(8, '\n        ')),
          2 & n && (e.R7$(6), e.Y8G('readonly', !0));
      }
      function I(n, s) {
        1 & n &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 42),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function M(n, s) {
        if (
          (1 & n &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, I, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & n)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('title')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function $(n, s) {
        1 & n &&
          (e.EFF(0, '\n                '),
          e.j41(1, 'small', 42),
          e.EFF(2, 'This field is required.'),
          e.k0s(),
          e.EFF(3, '\n              '));
      }
      function N(n, s) {
        if (
          (1 & n &&
            (e.EFF(0, '\n            '),
            e.j41(1, 'div'),
            e.EFF(2, '\n              '),
            e.DNE(3, $, 4, 0),
            e.k0s(),
            e.EFF(4, '\n          ')),
          2 & n)
        ) {
          let t;
          const i = e.XpG();
          e.R7$(3), e.vxM(null != (t = i.editForm.get('email')) && null != t.errors && t.errors.required ? 3 : -1);
        }
      }
      function U(n, s) {
        if ((1 & n && (e.EFF(0, '\n              '), e.nrm(1, 'img', 43), e.EFF(2, '\n            ')), 2 & n)) {
          const t = e.XpG(),
            i = e.r8f(52);
          e.R7$(), e.Y8G('src', 'data:' + t.editForm.get('logoContentType').value + ';base64,' + i.value, e.B4B);
        }
      }
      function w(n, s) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n              '),
            e.j41(1, 'div', 44),
            e.EFF(2, '\n                '),
            e.j41(3, 'span', 45),
            e.EFF(4),
            e.k0s(),
            e.EFF(5, '\n                '),
            e.j41(6, 'button', 46),
            e.bIt('click', function () {
              e.eBV(t);
              const o = e.XpG();
              return e.Njj(o.clearInputImage('logo', 'logoContentType', 'file_logo'));
            }),
            e.EFF(7, '\n                  '),
            e.nrm(8, 'fa-icon', 47),
            e.EFF(9, '\n                '),
            e.k0s(),
            e.EFF(10, '\n              '),
            e.k0s(),
            e.EFF(11, '\n            ');
        }
        if (2 & n) {
          const t = e.XpG(),
            i = e.r8f(52);
          e.R7$(4), e.Lme('', t.editForm.get('logoContentType').value, ', ', t.byteSize(i.value), '');
        }
      }
      function D(n, s) {
        if ((1 & n && (e.EFF(0, '\n              '), e.nrm(1, 'img', 43), e.EFF(2, '\n            ')), 2 & n)) {
          const t = e.XpG(),
            i = e.r8f(71);
          e.R7$(), e.Y8G('src', 'data:' + t.editForm.get('societyPictureContentType').value + ';base64,' + i.value, e.B4B);
        }
      }
      function P(n, s) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n              '),
            e.j41(1, 'div', 44),
            e.EFF(2, '\n                '),
            e.j41(3, 'span', 45),
            e.EFF(4),
            e.k0s(),
            e.EFF(5, '\n                '),
            e.j41(6, 'button', 46),
            e.bIt('click', function () {
              e.eBV(t);
              const o = e.XpG();
              return e.Njj(o.clearInputImage('societyPicture', 'societyPictureContentType', 'file_societyPicture'));
            }),
            e.EFF(7, '\n                  '),
            e.nrm(8, 'fa-icon', 47),
            e.EFF(9, '\n                '),
            e.k0s(),
            e.EFF(10, '\n              '),
            e.k0s(),
            e.EFF(11, '\n            ');
        }
        if (2 & n) {
          const t = e.XpG(),
            i = e.r8f(71);
          e.R7$(4), e.Lme('', t.editForm.get('societyPictureContentType').value, ', ', t.byteSize(i.value), '');
        }
      }
      function G(n, s) {
        if ((1 & n && (e.EFF(0, '\n              '), e.j41(1, 'option', 48), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & n)) {
          const t = s.$implicit;
          e.R7$(), e.Y8G('value', t), e.R7$(), e.SpI('\n                ', e.lJ4(2, T)[t], '\n              ');
        }
      }
      function V(n, s) {
        if ((1 & n && (e.EFF(0, '\n              '), e.j41(1, 'option', 31), e.EFF(2), e.k0s(), e.EFF(3, '\n            ')), 2 & n)) {
          const t = s.$implicit;
          e.R7$(), e.Y8G('ngValue', t), e.R7$(), e.JRh(t.label);
        }
      }
      function B(n, s) {
        1 & n && (e.EFF(0, '\n              '), e.j41(1, 'p'), e.EFF(2, 'Loading admins...'), e.k0s(), e.EFF(3, '\n            '));
      }
      function O(n, s) {
        1 & n &&
          (e.EFF(0, '\n              '), e.j41(1, 'p'), e.EFF(2, 'No administrators assigned.'), e.k0s(), e.EFF(3, '\n            '));
      }
      function X(n, s) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n                  '),
            e.j41(1, 'li', 53),
            e.EFF(2),
            e.j41(3, 'button', 54),
            e.bIt('click', function () {
              const o = e.eBV(t).$implicit,
                r = e.XpG(3);
              return e.Njj(r.removeAdmin(o));
            }),
            e.EFF(4, '\n                      '),
            e.nrm(5, 'fa-icon', 47),
            e.EFF(6, '\n                    '),
            e.k0s(),
            e.EFF(7, '\n                  '),
            e.k0s(),
            e.EFF(8, '\n                ');
        }
        if (2 & n) {
          const t = s.$implicit;
          e.R7$(2), e.SpI('\n                    ', t.username, '\n                    ');
        }
      }
      function Y(n, s) {
        if (
          (1 & n &&
            (e.EFF(0, '\n              '),
            e.j41(1, 'ul', 52),
            e.EFF(2, '\n                '),
            e.Z7z(3, X, 9, 1, null, null, y),
            e.k0s(),
            e.EFF(5, '\n            ')),
          2 & n)
        ) {
          const t = e.XpG(2);
          e.R7$(3), e.Dyx(t.societyAdmins);
        }
      }
      function J(n, s) {
        1 & n && (e.EFF(0, '\n                  '), e.nrm(1, 'span', 55), e.EFF(2, '\n                  Searching...\n                '));
      }
      function L(n, s) {
        1 & n && (e.EFF(0, '\n                  '), e.nrm(1, 'fa-icon', 56), e.EFF(2, ' Search\n                '));
      }
      function Q(n, s) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n                  '),
            e.j41(1, 'li', 53),
            e.EFF(2),
            e.j41(3, 'button', 57),
            e.bIt('click', function () {
              const o = e.eBV(t).$implicit,
                r = e.XpG(3);
              return e.Njj(r.addAdmin(o));
            }),
            e.EFF(4, '\n                      '),
            e.nrm(5, 'fa-icon', 58),
            e.EFF(6, ' Add\n                    '),
            e.k0s(),
            e.EFF(7, '\n                  '),
            e.k0s(),
            e.EFF(8, '\n                ');
        }
        if (2 & n) {
          const t = s.$implicit;
          e.R7$(2), e.SpI('\n                    ', t.username, '\n                    ');
        }
      }
      function H(n, s) {
        if (
          (1 & n &&
            (e.EFF(0, '\n              '),
            e.j41(1, 'ul', 52),
            e.EFF(2, '\n                '),
            e.Z7z(3, Q, 9, 1, null, null, y),
            e.k0s(),
            e.EFF(5, '\n            ')),
          2 & n)
        ) {
          const t = e.XpG(2);
          e.R7$(3), e.Dyx(t.adminSearchResults);
        }
      }
      function W(n, s) {
        1 & n && (e.EFF(0, '\n              '), e.EFF(1, '\n            '));
      }
      function z(n, s) {
        1 & n &&
          (e.EFF(0, '\n              '),
          e.j41(1, 'p'),
          e.EFF(2, 'No matching users found or user is already an admin.'),
          e.k0s(),
          e.EFF(3, '\n            '));
      }
      function Z(n, s) {
        if (1 & n) {
          const t = e.RV6();
          e.EFF(0, '\n        '),
            e.nrm(1, 'hr'),
            e.EFF(2, '\n        '),
            e.j41(3, 'div', 4),
            e.EFF(4, '\n          '),
            e.j41(5, 'h4'),
            e.EFF(6, 'Manage Administrators'),
            e.k0s(),
            e.EFF(7, '\n\n          '),
            e.EFF(8, '\n          '),
            e.j41(9, 'div', 4),
            e.EFF(10, '\n            '),
            e.j41(11, 'h5'),
            e.EFF(12, 'Current Admins'),
            e.k0s(),
            e.EFF(13, '\n            '),
            e.DNE(14, B, 4, 0)(15, O, 4, 0)(16, Y, 6, 0),
            e.k0s(),
            e.EFF(17, '\n\n          '),
            e.EFF(18, '\n          '),
            e.j41(19, 'div', 4),
            e.EFF(20, '\n            '),
            e.j41(21, 'h5'),
            e.EFF(22, 'Add Administrator'),
            e.k0s(),
            e.EFF(23, '\n            '),
            e.j41(24, 'div', 49),
            e.EFF(25, '\n              '),
            e.j41(26, 'input', 50),
            e.mxI('ngModelChange', function (o) {
              e.eBV(t);
              const r = e.XpG();
              return e.DH7(r.adminSearchQuery, o) || (r.adminSearchQuery = o), e.Njj(o);
            }),
            e.bIt('keyup.enter', function () {
              e.eBV(t);
              const o = e.XpG();
              return e.Njj(o.searchAdmins());
            }),
            e.k0s(),
            e.EFF(27, '\n              '),
            e.j41(28, 'button', 51),
            e.bIt('click', function () {
              e.eBV(t);
              const o = e.XpG();
              return e.Njj(o.searchAdmins());
            }),
            e.EFF(29, '\n                '),
            e.DNE(30, J, 3, 0)(31, L, 3, 0),
            e.k0s(),
            e.EFF(32, '\n            '),
            e.k0s(),
            e.EFF(33, '\n\n            '),
            e.EFF(34, '\n            '),
            e.DNE(35, H, 6, 0)(36, W, 2, 0)(37, z, 4, 0),
            e.k0s(),
            e.EFF(38, '\n        '),
            e.k0s(),
            e.EFF(39, '\n      ');
        }
        if (2 & n) {
          const t = e.XpG();
          e.R7$(14),
            e.vxM(t.isLoadingAdmins ? 14 : -1),
            e.R7$(),
            e.vxM(t.isLoadingAdmins || 0 !== t.societyAdmins.length ? -1 : 15),
            e.R7$(),
            e.vxM(!t.isLoadingAdmins && t.societyAdmins.length > 0 ? 16 : -1),
            e.R7$(10),
            e.R50('ngModel', t.adminSearchQuery),
            e.Y8G('ngModelOptions', e.lJ4(8, A)),
            e.R7$(2),
            e.Y8G('disabled', t.isSearchingAdmins),
            e.R7$(2),
            e.vxM(t.isSearchingAdmins ? 30 : 31),
            e.R7$(5),
            e.vxM(
              t.adminSearchResults.length > 0 ? 35 : t.isSearchingAdmins ? 36 : t.adminSearchAttempted && !t.isSearchingAdmins ? 37 : -1,
            );
        }
      }
      let K = (() => {
        class n {
          constructor() {
            (this.isSaving = !1),
              (this.society = null),
              (this.societyCategoryValues = Object.keys(f)),
              (this.tagsSharedCollection = []),
              (this.societyAdmins = []),
              (this.adminSearchQuery = ''),
              (this.adminSearchResults = []),
              (this.isLoadingAdmins = !1),
              (this.isSearchingAdmins = !1),
              (this.adminSearchAttempted = !1),
              (this.societyFormService = (0, e.WQX)(j)),
              (this.editForm = this.societyFormService.createSocietyFormGroup()),
              (this.destroy$ = new _.B()),
              (this.dataUtils = (0, e.WQX)(C.G)),
              (this.eventManager = (0, e.WQX)(F.E)),
              (this.societyService = (0, e.WQX)(b.m)),
              (this.tagService = (0, e.WQX)(S.w)),
              (this.elementRef = (0, e.WQX)(e.aKT)),
              (this.activatedRoute = (0, e.WQX)(g.nX)),
              (this.compareTag = (t, i) => this.tagService.compareTag(t, i));
          }
          ngOnInit() {
            this.activatedRoute.data.pipe((0, u.Q)(this.destroy$)).subscribe(({ society: t }) => {
              (this.society = t), t && (this.updateForm(t), this.loadSocietyAdmins(t.id)), this.loadRelationshipsOptions();
            });
          }
          ngOnDestroy() {
            this.destroy$.next(), this.destroy$.complete();
          }
          byteSize(t) {
            return this.dataUtils.byteSize(t);
          }
          openFile(t, i) {
            this.dataUtils.openFile(t, i);
          }
          setFileData(t, i, o) {
            this.dataUtils
              .loadFileToForm(t, this.editForm, i, o)
              .subscribe({ error: r => this.eventManager.broadcast(new F.S('teamproject24App.error', { message: r.message })) });
          }
          clearInputImage(t, i, o) {
            this.editForm.patchValue({ [t]: null, [i]: null }), (this.elementRef.nativeElement.querySelector(`#${o}`).value = '');
          }
          previousState() {
            window.history.back();
          }
          save() {
            this.isSaving = !0;
            const t = this.societyFormService.getSociety(this.editForm),
              i = null !== t.id ? this.societyService.update(t) : this.societyService.create(t);
            this.subscribeToSaveResponse(i);
          }
          searchAdmins() {
            const t = this.adminSearchQuery.trim();
            if (t.length < 2) return (this.adminSearchResults = []), void (this.adminSearchAttempted = !1);
            (this.isSearchingAdmins = !0),
              (this.adminSearchAttempted = !0),
              (this.adminSearchResults = []),
              this.societyService
                .searchUsers(t)
                .pipe((0, m.j)(() => (this.isSearchingAdmins = !1)))
                .subscribe({
                  next: i => {
                    const o = this.societyAdmins.map(r => r.id);
                    this.adminSearchResults = (i.body ?? []).filter(r => !o.includes(r.id));
                  },
                  error: () => this.eventManager.broadcast(new F.S('teamproject24App.error', { message: 'Failed to search users.' })),
                });
          }
          addAdmin(t) {
            this.society?.id &&
              this.societyService.addSocietyAdmin(this.society.id, t.id).subscribe({
                next: () => {
                  (this.societyAdmins = [...this.societyAdmins, t]),
                    (this.adminSearchResults = this.adminSearchResults.filter(i => i.id !== t.id));
                },
                error: () => this.eventManager.broadcast(new F.S('teamproject24App.error', { message: 'Failed to add admin.' })),
              });
          }
          removeAdmin(t) {
            this.society?.id &&
              this.societyService.removeSocietyAdmin(this.society.id, t.id).subscribe({
                next: () => {
                  this.societyAdmins = this.societyAdmins.filter(i => i.id !== t.id);
                },
                error: () => this.eventManager.broadcast(new F.S('teamproject24App.error', { message: 'Failed to remove admin.' })),
              });
          }
          subscribeToSaveResponse(t) {
            t.pipe((0, m.j)(() => (this.isSaving = !1))).subscribe({ next: () => this.previousState(), error() {} });
          }
          updateForm(t) {
            (this.society = t),
              this.societyFormService.resetForm(this.editForm, t),
              (this.tagsSharedCollection = this.tagService.addTagToCollectionIfMissing(this.tagsSharedCollection, ...(t.tags ?? [])));
          }
          loadRelationshipsOptions() {
            this.tagService
              .query()
              .pipe((0, E.T)(t => t.body ?? []))
              .pipe((0, E.T)(t => this.tagService.addTagToCollectionIfMissing(t, ...(this.society?.tags ?? []))))
              .pipe((0, u.Q)(this.destroy$))
              .subscribe(t => (this.tagsSharedCollection = t));
          }
          loadSocietyAdmins(t) {
            (this.isLoadingAdmins = !0),
              this.societyService
                .getSocietyAdmins(t)
                .pipe((0, m.j)(() => (this.isLoadingAdmins = !1)))
                .subscribe({
                  next: i => {
                    this.societyAdmins = i.body ?? [];
                  },
                  error: () => this.eventManager.broadcast(new F.S('teamproject24App.error', { message: 'Failed to load admins.' })),
                });
          }
          static {
            this.ɵfac = function (i) {
              return new (i || n)();
            };
          }
          static {
            this.ɵcmp = e.VBU({
              type: n,
              selectors: [['jhi-society-update']],
              standalone: !0,
              features: [e.aNF],
              decls: 179,
              vars: 14,
              consts: [
                [1, 'd-flex', 'justify-content-center'],
                [1, 'col-8'],
                ['name', 'editForm', 'novalidate', '', 3, 'ngSubmit', 'formGroup'],
                ['id', 'jhi-society-heading', 'data-cy', 'SocietyCreateUpdateHeading'],
                [1, 'mb-3'],
                ['for', 'field_title', 1, 'form-label'],
                ['type', 'text', 'name', 'title', 'id', 'field_title', 'data-cy', 'title', 'formControlName', 'title', 1, 'form-control'],
                ['for', 'field_tagline', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'tagline',
                  'id',
                  'field_tagline',
                  'data-cy',
                  'tagline',
                  'formControlName',
                  'tagline',
                  1,
                  'form-control',
                ],
                ['for', 'field_description', 1, 'form-label'],
                [
                  'name',
                  'description',
                  'id',
                  'field_description',
                  'data-cy',
                  'description',
                  'formControlName',
                  'description',
                  1,
                  'form-control',
                ],
                ['for', 'field_email', 1, 'form-label'],
                ['type', 'text', 'name', 'email', 'id', 'field_email', 'data-cy', 'email', 'formControlName', 'email', 1, 'form-control'],
                ['for', 'field_logo', 1, 'form-label'],
                ['type', 'file', 'id', 'file_logo', 'data-cy', 'logo', 'accept', 'image/*', 3, 'change'],
                ['type', 'hidden', 'name', 'logo', 'id', 'field_logo', 'data-cy', 'logo', 'formControlName', 'logo', 1, 'form-control'],
                [
                  'type',
                  'hidden',
                  'name',
                  'logoContentType',
                  'id',
                  'field_logoContentType',
                  'formControlName',
                  'logoContentType',
                  1,
                  'form-control',
                ],
                ['for', 'field_societyPicture', 1, 'form-label'],
                ['type', 'file', 'id', 'file_societyPicture', 'data-cy', 'societyPicture', 'accept', 'image/*', 3, 'change'],
                [
                  'type',
                  'hidden',
                  'name',
                  'societyPicture',
                  'id',
                  'field_societyPicture',
                  'data-cy',
                  'societyPicture',
                  'formControlName',
                  'societyPicture',
                  1,
                  'form-control',
                ],
                [
                  'type',
                  'hidden',
                  'name',
                  'societyPictureContentType',
                  'id',
                  'field_societyPictureContentType',
                  'formControlName',
                  'societyPictureContentType',
                  1,
                  'form-control',
                ],
                ['for', 'field_searchInfo', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'searchInfo',
                  'id',
                  'field_searchInfo',
                  'data-cy',
                  'searchInfo',
                  'formControlName',
                  'searchInfo',
                  1,
                  'form-control',
                ],
                ['for', 'field_website', 1, 'form-label'],
                [
                  'type',
                  'text',
                  'name',
                  'website',
                  'id',
                  'field_website',
                  'data-cy',
                  'website',
                  'formControlName',
                  'website',
                  1,
                  'form-control',
                ],
                ['for', 'field_active', 1, 'form-label'],
                [
                  'type',
                  'checkbox',
                  'name',
                  'active',
                  'id',
                  'field_active',
                  'data-cy',
                  'active',
                  'formControlName',
                  'active',
                  1,
                  'form-check',
                ],
                ['for', 'field_ratingAverage', 1, 'form-label'],
                [
                  'type',
                  'number',
                  'name',
                  'ratingAverage',
                  'id',
                  'field_ratingAverage',
                  'data-cy',
                  'ratingAverage',
                  'formControlName',
                  'ratingAverage',
                  1,
                  'form-control',
                ],
                ['for', 'field_category', 1, 'form-label'],
                ['name', 'category', 'formControlName', 'category', 'id', 'field_category', 'data-cy', 'category', 1, 'form-control'],
                [3, 'ngValue'],
                ['for', 'field_keywords', 1, 'form-label'],
                ['name', 'keywords', 'id', 'field_keywords', 'data-cy', 'keywords', 'formControlName', 'keywords', 1, 'form-control'],
                ['for', 'field_tags'],
                [
                  'id',
                  'field_tags',
                  'data-cy',
                  'tags',
                  'multiple',
                  '',
                  'name',
                  'tags',
                  'formControlName',
                  'tags',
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
                ['alt', 'society', 2, 'max-height', '100px', 3, 'src'],
                [1, 'form-text', 'text-danger', 'clearfix'],
                [1, 'pull-start'],
                ['type', 'button', 1, 'btn', 'btn-secondary', 'btn-xs', 'pull-end', 3, 'click'],
                ['icon', 'times'],
                [3, 'value'],
                [1, 'input-group', 'mb-3'],
                [
                  'type',
                  'text',
                  'placeholder',
                  'Search username...',
                  1,
                  'form-control',
                  3,
                  'ngModelChange',
                  'keyup.enter',
                  'ngModel',
                  'ngModelOptions',
                ],
                ['type', 'button', 1, 'btn', 'btn-outline-secondary', 3, 'click', 'disabled'],
                [1, 'list-group'],
                [1, 'list-group-item', 'd-flex', 'justify-content-between', 'align-items-center'],
                ['type', 'button', 'title', 'Remove Admin', 1, 'btn', 'btn-danger', 'btn-sm', 3, 'click'],
                ['role', 'status', 'aria-hidden', 'true', 1, 'spinner-border', 'spinner-border-sm'],
                ['icon', 'search'],
                ['type', 'button', 'title', 'Make Admin', 1, 'btn', 'btn-success', 'btn-sm', 3, 'click'],
                ['icon', 'plus'],
              ],
              template: function (i, o) {
                if (1 & i) {
                  const r = e.RV6();
                  e.j41(0, 'div', 0),
                    e.EFF(1, '\n  '),
                    e.j41(2, 'div', 1),
                    e.EFF(3, '\n    '),
                    e.j41(4, 'form', 2),
                    e.bIt('ngSubmit', function () {
                      return e.eBV(r), e.Njj(o.save());
                    }),
                    e.EFF(5, '\n      '),
                    e.j41(6, 'h2', 3),
                    e.EFF(7, 'Create or edit a Society'),
                    e.k0s(),
                    e.EFF(8, '\n\n      '),
                    e.j41(9, 'div'),
                    e.EFF(10, '\n        '),
                    e.nrm(11, 'jhi-alert-error'),
                    e.EFF(12, '\n\n        '),
                    e.DNE(13, x, 9, 1),
                    e.SS7(14),
                    e.EFF(15, '\n        '),
                    e.j41(16, 'div', 4),
                    e.EFF(17, '\n          '),
                    e.j41(18, 'label', 5),
                    e.EFF(19, 'Title'),
                    e.k0s(),
                    e.EFF(20, '\n          '),
                    e.nrm(21, 'input', 6),
                    e.EFF(22, '\n          '),
                    e.DNE(23, M, 5, 1),
                    e.k0s(),
                    e.EFF(24, '\n\n        '),
                    e.j41(25, 'div', 4),
                    e.EFF(26, '\n          '),
                    e.j41(27, 'label', 7),
                    e.EFF(28, 'Tagline'),
                    e.k0s(),
                    e.EFF(29, '\n          '),
                    e.nrm(30, 'input', 8),
                    e.EFF(31, '\n        '),
                    e.k0s(),
                    e.EFF(32, '\n\n        '),
                    e.j41(33, 'div', 4),
                    e.EFF(34, '\n          '),
                    e.j41(35, 'label', 9),
                    e.EFF(36, 'Description'),
                    e.k0s(),
                    e.EFF(37, '\n          '),
                    e.nrm(38, 'textarea', 10),
                    e.EFF(39, '\n        '),
                    e.k0s(),
                    e.EFF(40, '\n\n        '),
                    e.SS7(41),
                    e.EFF(42, '\n        '),
                    e.j41(43, 'div', 4),
                    e.EFF(44, '\n          '),
                    e.j41(45, 'label', 11),
                    e.EFF(46, 'Email'),
                    e.k0s(),
                    e.EFF(47, '\n          '),
                    e.nrm(48, 'input', 12),
                    e.EFF(49, '\n          '),
                    e.DNE(50, N, 5, 1),
                    e.k0s(),
                    e.EFF(51, '\n\n        '),
                    e.SS7(52),
                    e.EFF(53, '\n        '),
                    e.j41(54, 'div', 4),
                    e.EFF(55, '\n          '),
                    e.j41(56, 'label', 13),
                    e.EFF(57, 'Logo'),
                    e.k0s(),
                    e.EFF(58, '\n          '),
                    e.j41(59, 'div'),
                    e.EFF(60, '\n            '),
                    e.DNE(61, U, 3, 1)(62, w, 12, 2),
                    e.j41(63, 'input', 14),
                    e.bIt('change', function (d) {
                      return e.eBV(r), e.Njj(o.setFileData(d, 'logo', !0));
                    }),
                    e.k0s(),
                    e.EFF(64, '\n          '),
                    e.k0s(),
                    e.EFF(65, '\n          '),
                    e.nrm(66, 'input', 15),
                    e.EFF(67, '\n          '),
                    e.nrm(68, 'input', 16),
                    e.EFF(69, '\n        '),
                    e.k0s(),
                    e.EFF(70, '\n\n        '),
                    e.SS7(71),
                    e.EFF(72, '\n        '),
                    e.j41(73, 'div', 4),
                    e.EFF(74, '\n          '),
                    e.j41(75, 'label', 17),
                    e.EFF(76, 'Society Picture'),
                    e.k0s(),
                    e.EFF(77, '\n          '),
                    e.j41(78, 'div'),
                    e.EFF(79, '\n            '),
                    e.DNE(80, D, 3, 1)(81, P, 12, 2),
                    e.j41(82, 'input', 18),
                    e.bIt('change', function (d) {
                      return e.eBV(r), e.Njj(o.setFileData(d, 'societyPicture', !0));
                    }),
                    e.k0s(),
                    e.EFF(83, '\n          '),
                    e.k0s(),
                    e.EFF(84, '\n          '),
                    e.nrm(85, 'input', 19),
                    e.EFF(86, '\n          '),
                    e.nrm(87, 'input', 20),
                    e.EFF(88, '\n        '),
                    e.k0s(),
                    e.EFF(89, '\n\n        '),
                    e.j41(90, 'div', 4),
                    e.EFF(91, '\n          '),
                    e.j41(92, 'label', 21),
                    e.EFF(93, 'Search Info'),
                    e.k0s(),
                    e.EFF(94, '\n          '),
                    e.nrm(95, 'input', 22),
                    e.EFF(96, '\n        '),
                    e.k0s(),
                    e.EFF(97, '\n\n        '),
                    e.j41(98, 'div', 4),
                    e.EFF(99, '\n          '),
                    e.j41(100, 'label', 23),
                    e.EFF(101, 'Website'),
                    e.k0s(),
                    e.EFF(102, '\n          '),
                    e.nrm(103, 'input', 24),
                    e.EFF(104, '\n        '),
                    e.k0s(),
                    e.EFF(105, '\n\n        '),
                    e.j41(106, 'div', 4),
                    e.EFF(107, '\n          '),
                    e.j41(108, 'label', 25),
                    e.EFF(109, 'Active'),
                    e.k0s(),
                    e.EFF(110, '\n          '),
                    e.nrm(111, 'input', 26),
                    e.EFF(112, '\n        '),
                    e.k0s(),
                    e.EFF(113, '\n\n        '),
                    e.j41(114, 'div', 4),
                    e.EFF(115, '\n          '),
                    e.j41(116, 'label', 27),
                    e.EFF(117, 'Rating Average'),
                    e.k0s(),
                    e.EFF(118, '\n          '),
                    e.nrm(119, 'input', 28),
                    e.EFF(120, '\n        '),
                    e.k0s(),
                    e.EFF(121, '\n\n        '),
                    e.j41(122, 'div', 4),
                    e.EFF(123, '\n          '),
                    e.j41(124, 'label', 29),
                    e.EFF(125, 'Category'),
                    e.k0s(),
                    e.EFF(126, '\n          '),
                    e.j41(127, 'select', 30),
                    e.EFF(128, '\n            '),
                    e.nrm(129, 'option', 31),
                    e.EFF(130, '\n            '),
                    e.Z7z(131, G, 4, 3, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(133, '\n        '),
                    e.k0s(),
                    e.EFF(134, '\n\n        '),
                    e.j41(135, 'div', 4),
                    e.EFF(136, '\n          '),
                    e.j41(137, 'label', 32),
                    e.EFF(138, 'Keywords'),
                    e.k0s(),
                    e.EFF(139, '\n          '),
                    e.nrm(140, 'textarea', 33),
                    e.EFF(141, '\n        '),
                    e.k0s(),
                    e.EFF(142, '\n\n        '),
                    e.j41(143, 'div', 4),
                    e.EFF(144, '\n          '),
                    e.j41(145, 'label', 34),
                    e.EFF(146, 'Tags'),
                    e.k0s(),
                    e.EFF(147, '\n          '),
                    e.j41(148, 'select', 35),
                    e.EFF(149, '\n            '),
                    e.Z7z(150, V, 4, 2, null, null, e.Vm6),
                    e.k0s(),
                    e.EFF(152, '\n        '),
                    e.k0s(),
                    e.EFF(153, '\n      '),
                    e.k0s(),
                    e.EFF(154, '\n\n      '),
                    e.EFF(155, '\n      '),
                    e.DNE(156, Z, 40, 9),
                    e.j41(157, 'div'),
                    e.EFF(158, '\n        '),
                    e.j41(159, 'button', 36),
                    e.bIt('click', function () {
                      return e.eBV(r), e.Njj(o.previousState());
                    }),
                    e.EFF(160, '\n          '),
                    e.nrm(161, 'fa-icon', 37),
                    e.EFF(162, '\xa0'),
                    e.j41(163, 'span'),
                    e.EFF(164, 'Cancel'),
                    e.k0s(),
                    e.EFF(165, '\n        '),
                    e.k0s(),
                    e.EFF(166, '\n\n        '),
                    e.j41(167, 'button', 38),
                    e.EFF(168, '\n          '),
                    e.nrm(169, 'fa-icon', 39),
                    e.EFF(170, '\xa0'),
                    e.j41(171, 'span'),
                    e.EFF(172, 'Save'),
                    e.k0s(),
                    e.EFF(173, '\n        '),
                    e.k0s(),
                    e.EFF(174, '\n      '),
                    e.k0s(),
                    e.EFF(175, '\n    '),
                    e.k0s(),
                    e.EFF(176, '\n  '),
                    e.k0s(),
                    e.EFF(177, '\n'),
                    e.k0s(),
                    e.EFF(178, '\n');
                }
                if (2 & i) {
                  e.R7$(4), e.Y8G('formGroup', o.editForm), e.R7$(9), e.vxM(null !== o.editForm.controls.id.value ? 13 : -1);
                  const r = o.editForm.get('title');
                  e.R7$(10), e.vxM(r.invalid && (r.dirty || r.touched) ? 23 : -1);
                  const c = o.editForm.get('email');
                  e.R7$(27), e.vxM(c.invalid && (c.dirty || c.touched) ? 50 : -1), e.R7$(2);
                  const d = e.bH3(o.editForm.get('logo'));
                  e.R7$(9), e.vxM(d.value ? 61 : -1), e.R7$(), e.vxM(d.value ? 62 : -1), e.R7$(9);
                  const h = e.bH3(o.editForm.get('societyPicture'));
                  e.R7$(9),
                    e.vxM(h.value ? 80 : -1),
                    e.R7$(),
                    e.vxM(h.value ? 81 : -1),
                    e.R7$(48),
                    e.Y8G('ngValue', null),
                    e.R7$(2),
                    e.Dyx(o.societyCategoryValues),
                    e.R7$(17),
                    e.Y8G('compareWith', o.compareTag),
                    e.R7$(2),
                    e.Dyx(o.tagsSharedCollection),
                    e.R7$(6),
                    e.vxM(null !== o.editForm.controls.id.value ? 156 : -1),
                    e.R7$(11),
                    e.Y8G('disabled', o.editForm.invalid || o.isSaving);
                }
              },
              dependencies: [v.A, k.aY, R.U, a.YN, a.qT, a.xH, a.y7, a.me, a.Q0, a.Zm, a.wz, a.W0, a.BC, a.cb, a.vS, a.X1, a.j4, a.JD],
              encapsulation: 2,
              changeDetection: 0,
            });
          }
        }
        return n;
      })();
    },
  },
]);
