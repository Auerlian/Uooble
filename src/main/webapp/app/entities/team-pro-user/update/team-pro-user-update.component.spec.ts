import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { IAccessibility } from 'app/entities/accessibility/accessibility.model';
import { AccessibilityService } from 'app/entities/accessibility/service/accessibility.service';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { ITeamProUser } from '../team-pro-user.model';
import { TeamProUserService } from '../service/team-pro-user.service';
import { TeamProUserFormService } from './team-pro-user-form.service';

import { TeamProUserUpdateComponent } from './team-pro-user-update.component';

describe('TeamProUser Management Update Component', () => {
  let comp: TeamProUserUpdateComponent;
  let fixture: ComponentFixture<TeamProUserUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let teamProUserFormService: TeamProUserFormService;
  let teamProUserService: TeamProUserService;
  let accessibilityService: AccessibilityService;
  let userPreferencesService: UserPreferencesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TeamProUserUpdateComponent],
      providers: [
        provideHttpClient(),
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(TeamProUserUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TeamProUserUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    teamProUserFormService = TestBed.inject(TeamProUserFormService);
    teamProUserService = TestBed.inject(TeamProUserService);
    accessibilityService = TestBed.inject(AccessibilityService);
    userPreferencesService = TestBed.inject(UserPreferencesService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call accessibility query and add missing value', () => {
      const teamProUser: ITeamProUser = { id: 456 };
      const accessibility: IAccessibility = { id: 22324 };
      teamProUser.accessibility = accessibility;

      const accessibilityCollection: IAccessibility[] = [{ id: 24496 }];
      jest.spyOn(accessibilityService, 'query').mockReturnValue(of(new HttpResponse({ body: accessibilityCollection })));
      const expectedCollection: IAccessibility[] = [accessibility, ...accessibilityCollection];
      jest.spyOn(accessibilityService, 'addAccessibilityToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      expect(accessibilityService.query).toHaveBeenCalled();
      expect(accessibilityService.addAccessibilityToCollectionIfMissing).toHaveBeenCalledWith(accessibilityCollection, accessibility);
      expect(comp.accessibilitiesCollection).toEqual(expectedCollection);
    });

    it('Should call preferences query and add missing value', () => {
      const teamProUser: ITeamProUser = { id: 456 };
      const preferences: IUserPreferences = { id: 13141 };
      teamProUser.preferences = preferences;

      const preferencesCollection: IUserPreferences[] = [{ id: 25993 }];
      jest.spyOn(userPreferencesService, 'query').mockReturnValue(of(new HttpResponse({ body: preferencesCollection })));
      const expectedCollection: IUserPreferences[] = [preferences, ...preferencesCollection];
      jest.spyOn(userPreferencesService, 'addUserPreferencesToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      expect(userPreferencesService.query).toHaveBeenCalled();
      expect(userPreferencesService.addUserPreferencesToCollectionIfMissing).toHaveBeenCalledWith(preferencesCollection, preferences);
      expect(comp.preferencesCollection).toEqual(expectedCollection);
    });

    it('Should call Accessibility query and add missing value', () => {
      const teamProUser: ITeamProUser = { id: 456 };
      const accessibility: IAccessibility = { id: 8584 };
      teamProUser.accessibility = accessibility;

      const accessibilityCollection: IAccessibility[] = [{ id: 15212 }];
      jest.spyOn(accessibilityService, 'query').mockReturnValue(of(new HttpResponse({ body: accessibilityCollection })));
      const additionalAccessibilities = [accessibility];
      const expectedCollection: IAccessibility[] = [...additionalAccessibilities, ...accessibilityCollection];
      jest.spyOn(accessibilityService, 'addAccessibilityToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      expect(accessibilityService.query).toHaveBeenCalled();
      expect(accessibilityService.addAccessibilityToCollectionIfMissing).toHaveBeenCalledWith(
        accessibilityCollection,
        ...additionalAccessibilities.map(expect.objectContaining),
      );
      expect(comp.accessibilitiesSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const teamProUser: ITeamProUser = { id: 456 };
      const preferences: IUserPreferences = { id: 17567 };
      teamProUser.preferences = preferences;
      const accessibility: IAccessibility = { id: 15986 };
      teamProUser.accessibility = accessibility;
      const preferences: IUserPreferences = { id: 12802 };
      teamProUser.preferences = preferences;

      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      expect(comp.accessibilitiesCollection).toContain(accessibility);
      expect(comp.preferencesCollection).toContain(preferences);
      expect(comp.teamProUser).toEqual(teamProUser);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamProUser>>();
      const teamProUser = { id: 123 };
      jest.spyOn(teamProUserFormService, 'getTeamProUser').mockReturnValue(teamProUser);
      jest.spyOn(teamProUserService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: teamProUser }));
      saveSubject.complete();

      // THEN
      expect(teamProUserFormService.getTeamProUser).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(teamProUserService.update).toHaveBeenCalledWith(expect.objectContaining(teamProUser));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamProUser>>();
      const teamProUser = { id: 123 };
      jest.spyOn(teamProUserFormService, 'getTeamProUser').mockReturnValue({ id: null });
      jest.spyOn(teamProUserService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamProUser: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: teamProUser }));
      saveSubject.complete();

      // THEN
      expect(teamProUserFormService.getTeamProUser).toHaveBeenCalled();
      expect(teamProUserService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamProUser>>();
      const teamProUser = { id: 123 };
      jest.spyOn(teamProUserService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamProUser });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(teamProUserService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareAccessibility', () => {
      it('Should forward to accessibilityService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(accessibilityService, 'compareAccessibility');
        comp.compareAccessibility(entity, entity2);
        expect(accessibilityService.compareAccessibility).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareUserPreferences', () => {
      it('Should forward to userPreferencesService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(userPreferencesService, 'compareUserPreferences');
        comp.compareUserPreferences(entity, entity2);
        expect(userPreferencesService.compareUserPreferences).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
