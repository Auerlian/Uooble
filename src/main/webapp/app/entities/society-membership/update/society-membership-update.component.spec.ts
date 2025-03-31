import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { ISocietyMembership } from '../society-membership.model';
import { SocietyMembershipService } from '../service/society-membership.service';
import { SocietyMembershipFormService } from './society-membership-form.service';

import { SocietyMembershipUpdateComponent } from './society-membership-update.component';

describe('SocietyMembership Management Update Component', () => {
  let comp: SocietyMembershipUpdateComponent;
  let fixture: ComponentFixture<SocietyMembershipUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let societyMembershipFormService: SocietyMembershipFormService;
  let societyMembershipService: SocietyMembershipService;
  let societyService: SocietyService;
  let teamProUserService: TeamProUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SocietyMembershipUpdateComponent],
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
      .overrideTemplate(SocietyMembershipUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(SocietyMembershipUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    societyMembershipFormService = TestBed.inject(SocietyMembershipFormService);
    societyMembershipService = TestBed.inject(SocietyMembershipService);
    societyService = TestBed.inject(SocietyService);
    teamProUserService = TestBed.inject(TeamProUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Society query and add missing value', () => {
      const societyMembership: ISocietyMembership = { id: 456 };
      const society: ISociety = { id: 18898 };
      societyMembership.society = society;

      const societyCollection: ISociety[] = [{ id: 30637 }];
      jest.spyOn(societyService, 'query').mockReturnValue(of(new HttpResponse({ body: societyCollection })));
      const additionalSocieties = [society];
      const expectedCollection: ISociety[] = [...additionalSocieties, ...societyCollection];
      jest.spyOn(societyService, 'addSocietyToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ societyMembership });
      comp.ngOnInit();

      expect(societyService.query).toHaveBeenCalled();
      expect(societyService.addSocietyToCollectionIfMissing).toHaveBeenCalledWith(
        societyCollection,
        ...additionalSocieties.map(expect.objectContaining),
      );
      expect(comp.societiesSharedCollection).toEqual(expectedCollection);
    });

    it('Should call TeamProUser query and add missing value', () => {
      const societyMembership: ISocietyMembership = { id: 456 };
      const user: ITeamProUser = { id: 20481 };
      societyMembership.user = user;

      const teamProUserCollection: ITeamProUser[] = [{ id: 12821 }];
      jest.spyOn(teamProUserService, 'query').mockReturnValue(of(new HttpResponse({ body: teamProUserCollection })));
      const additionalTeamProUsers = [user];
      const expectedCollection: ITeamProUser[] = [...additionalTeamProUsers, ...teamProUserCollection];
      jest.spyOn(teamProUserService, 'addTeamProUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ societyMembership });
      comp.ngOnInit();

      expect(teamProUserService.query).toHaveBeenCalled();
      expect(teamProUserService.addTeamProUserToCollectionIfMissing).toHaveBeenCalledWith(
        teamProUserCollection,
        ...additionalTeamProUsers.map(expect.objectContaining),
      );
      expect(comp.teamProUsersSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const societyMembership: ISocietyMembership = { id: 456 };
      const society: ISociety = { id: 29079 };
      societyMembership.society = society;
      const user: ITeamProUser = { id: 29197 };
      societyMembership.user = user;

      activatedRoute.data = of({ societyMembership });
      comp.ngOnInit();

      expect(comp.societiesSharedCollection).toContain(society);
      expect(comp.teamProUsersSharedCollection).toContain(user);
      expect(comp.societyMembership).toEqual(societyMembership);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyMembership>>();
      const societyMembership = { id: 123 };
      jest.spyOn(societyMembershipFormService, 'getSocietyMembership').mockReturnValue(societyMembership);
      jest.spyOn(societyMembershipService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyMembership });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: societyMembership }));
      saveSubject.complete();

      // THEN
      expect(societyMembershipFormService.getSocietyMembership).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(societyMembershipService.update).toHaveBeenCalledWith(expect.objectContaining(societyMembership));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyMembership>>();
      const societyMembership = { id: 123 };
      jest.spyOn(societyMembershipFormService, 'getSocietyMembership').mockReturnValue({ id: null });
      jest.spyOn(societyMembershipService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyMembership: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: societyMembership }));
      saveSubject.complete();

      // THEN
      expect(societyMembershipFormService.getSocietyMembership).toHaveBeenCalled();
      expect(societyMembershipService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyMembership>>();
      const societyMembership = { id: 123 };
      jest.spyOn(societyMembershipService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyMembership });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(societyMembershipService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
    describe('compareSociety', () => {
      it('Should forward to societyService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(societyService, 'compareSociety');
        comp.compareSociety(entity, entity2);
        expect(societyService.compareSociety).toHaveBeenCalledWith(entity, entity2);
      });
    });

    describe('compareTeamProUser', () => {
      it('Should forward to teamProUserService', () => {
        const entity = { id: 123 };
        const entity2 = { id: 456 };
        jest.spyOn(teamProUserService, 'compareTeamProUser');
        comp.compareTeamProUser(entity, entity2);
        expect(teamProUserService.compareTeamProUser).toHaveBeenCalledWith(entity, entity2);
      });
    });
  });
});
