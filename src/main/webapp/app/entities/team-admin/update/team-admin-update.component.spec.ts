import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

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

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should update editForm', () => {
      const teamAdmin: ITeamAdmin = { id: 456 };

      activatedRoute.data = of({ teamAdmin });
      comp.ngOnInit();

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
});
