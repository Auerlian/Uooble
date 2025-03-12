import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { TeamAdminService } from '../service/team-admin.service';
import { ITeamAdmin } from '../team-admin.model';
import { TeamAdminFormService } from './team-admin-form.service';

import { TeamAdminUpdateComponent } from './team-admin-update.component';

describe('TeamAdmin Management Update Component', () => {
  let comp: TeamAdminUpdateComponent;
  let fixture: ComponentFixture<TeamAdminUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let teamAdminFormService: TeamAdminFormService;
  let teamAdminService: TeamAdminService;
  let teamProUserService: TeamProUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TeamAdminUpdateComponent],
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
      .overrideTemplate(TeamAdminUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TeamAdminUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    teamAdminFormService = TestBed.inject(TeamAdminFormService);
    teamAdminService = TestBed.inject(TeamAdminService);
    teamProUserService = TestBed.inject(TeamProUserService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call teamProUser query and add missing value', () => {
      const teamAdmin: ITeamAdmin = { id: 456 };
      const teamProUser: ITeamProUser = { id: 5906 };
      teamAdmin.teamProUser = teamProUser;

      const teamProUserCollection: ITeamProUser[] = [{ id: 15562 }];
      jest.spyOn(teamProUserService, 'query').mockReturnValue(of(new HttpResponse({ body: teamProUserCollection })));
      const expectedCollection: ITeamProUser[] = [teamProUser, ...teamProUserCollection];
      jest.spyOn(teamProUserService, 'addTeamProUserToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ teamAdmin });
      comp.ngOnInit();

      expect(teamProUserService.query).toHaveBeenCalled();
      expect(teamProUserService.addTeamProUserToCollectionIfMissing).toHaveBeenCalledWith(teamProUserCollection, teamProUser);
      expect(comp.teamProUsersCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const teamAdmin: ITeamAdmin = { id: 456 };
      const teamProUser: ITeamProUser = { id: 11608 };
      teamAdmin.teamProUser = teamProUser;

      activatedRoute.data = of({ teamAdmin });
      comp.ngOnInit();

      expect(comp.teamProUsersCollection).toContain(teamProUser);
      expect(comp.teamAdmin).toEqual(teamAdmin);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamAdmin>>();
      const teamAdmin = { id: 123 };
      jest.spyOn(teamAdminFormService, 'getTeamAdmin').mockReturnValue(teamAdmin);
      jest.spyOn(teamAdminService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamAdmin });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: teamAdmin }));
      saveSubject.complete();

      // THEN
      expect(teamAdminFormService.getTeamAdmin).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(teamAdminService.update).toHaveBeenCalledWith(expect.objectContaining(teamAdmin));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamAdmin>>();
      const teamAdmin = { id: 123 };
      jest.spyOn(teamAdminFormService, 'getTeamAdmin').mockReturnValue({ id: null });
      jest.spyOn(teamAdminService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamAdmin: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: teamAdmin }));
      saveSubject.complete();

      // THEN
      expect(teamAdminFormService.getTeamAdmin).toHaveBeenCalled();
      expect(teamAdminService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ITeamAdmin>>();
      const teamAdmin = { id: 123 };
      jest.spyOn(teamAdminService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ teamAdmin });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(teamAdminService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Compare relationships', () => {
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
