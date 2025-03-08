import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { SocietyFeedbackService } from '../service/society-feedback.service';
import { ISocietyFeedback } from '../society-feedback.model';
import { SocietyFeedbackFormService } from './society-feedback-form.service';

import { SocietyFeedbackUpdateComponent } from './society-feedback-update.component';

describe('SocietyFeedback Management Update Component', () => {
  let comp: SocietyFeedbackUpdateComponent;
  let fixture: ComponentFixture<SocietyFeedbackUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let societyFeedbackFormService: SocietyFeedbackFormService;
  let societyFeedbackService: SocietyFeedbackService;
  let societyService: SocietyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SocietyFeedbackUpdateComponent],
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
      .overrideTemplate(SocietyFeedbackUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(SocietyFeedbackUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    societyFeedbackFormService = TestBed.inject(SocietyFeedbackFormService);
    societyFeedbackService = TestBed.inject(SocietyFeedbackService);
    societyService = TestBed.inject(SocietyService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Society query and add missing value', () => {
      const societyFeedback: ISocietyFeedback = { id: 456 };
      const society: ISociety = { id: 25276 };
      societyFeedback.society = society;

      const societyCollection: ISociety[] = [{ id: 20036 }];
      jest.spyOn(societyService, 'query').mockReturnValue(of(new HttpResponse({ body: societyCollection })));
      const additionalSocieties = [society];
      const expectedCollection: ISociety[] = [...additionalSocieties, ...societyCollection];
      jest.spyOn(societyService, 'addSocietyToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ societyFeedback });
      comp.ngOnInit();

      expect(societyService.query).toHaveBeenCalled();
      expect(societyService.addSocietyToCollectionIfMissing).toHaveBeenCalledWith(
        societyCollection,
        ...additionalSocieties.map(expect.objectContaining),
      );
      expect(comp.societiesSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const societyFeedback: ISocietyFeedback = { id: 456 };
      const society: ISociety = { id: 27987 };
      societyFeedback.society = society;

      activatedRoute.data = of({ societyFeedback });
      comp.ngOnInit();

      expect(comp.societiesSharedCollection).toContain(society);
      expect(comp.societyFeedback).toEqual(societyFeedback);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyFeedback>>();
      const societyFeedback = { id: 123 };
      jest.spyOn(societyFeedbackFormService, 'getSocietyFeedback').mockReturnValue(societyFeedback);
      jest.spyOn(societyFeedbackService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyFeedback });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: societyFeedback }));
      saveSubject.complete();

      // THEN
      expect(societyFeedbackFormService.getSocietyFeedback).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(societyFeedbackService.update).toHaveBeenCalledWith(expect.objectContaining(societyFeedback));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyFeedback>>();
      const societyFeedback = { id: 123 };
      jest.spyOn(societyFeedbackFormService, 'getSocietyFeedback').mockReturnValue({ id: null });
      jest.spyOn(societyFeedbackService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyFeedback: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: societyFeedback }));
      saveSubject.complete();

      // THEN
      expect(societyFeedbackFormService.getSocietyFeedback).toHaveBeenCalled();
      expect(societyFeedbackService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocietyFeedback>>();
      const societyFeedback = { id: 123 };
      jest.spyOn(societyFeedbackService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ societyFeedback });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(societyFeedbackService.update).toHaveBeenCalled();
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
  });
});
