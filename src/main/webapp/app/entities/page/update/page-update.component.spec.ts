import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { PageService } from '../service/page.service';
import { IPage } from '../page.model';
import { PageFormService } from './page-form.service';

import { PageUpdateComponent } from './page-update.component';

describe('Page Management Update Component', () => {
  let comp: PageUpdateComponent;
  let fixture: ComponentFixture<PageUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let pageFormService: PageFormService;
  let pageService: PageService;
  let societyService: SocietyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PageUpdateComponent],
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
      .overrideTemplate(PageUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(PageUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    pageFormService = TestBed.inject(PageFormService);
    pageService = TestBed.inject(PageService);
    societyService = TestBed.inject(SocietyService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Society query and add missing value', () => {
      const page: IPage = { id: 456 };
      const society: ISociety = { id: 13529 };
      page.society = society;

      const societyCollection: ISociety[] = [{ id: 11891 }];
      jest.spyOn(societyService, 'query').mockReturnValue(of(new HttpResponse({ body: societyCollection })));
      const additionalSocieties = [society];
      const expectedCollection: ISociety[] = [...additionalSocieties, ...societyCollection];
      jest.spyOn(societyService, 'addSocietyToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ page });
      comp.ngOnInit();

      expect(societyService.query).toHaveBeenCalled();
      expect(societyService.addSocietyToCollectionIfMissing).toHaveBeenCalledWith(
        societyCollection,
        ...additionalSocieties.map(expect.objectContaining),
      );
      expect(comp.societiesSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const page: IPage = { id: 456 };
      const society: ISociety = { id: 32345 };
      page.society = society;

      activatedRoute.data = of({ page });
      comp.ngOnInit();

      expect(comp.societiesSharedCollection).toContain(society);
      expect(comp.page).toEqual(page);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPage>>();
      const page = { id: 123 };
      jest.spyOn(pageFormService, 'getPage').mockReturnValue(page);
      jest.spyOn(pageService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ page });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: page }));
      saveSubject.complete();

      // THEN
      expect(pageFormService.getPage).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(pageService.update).toHaveBeenCalledWith(expect.objectContaining(page));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPage>>();
      const page = { id: 123 };
      jest.spyOn(pageFormService, 'getPage').mockReturnValue({ id: null });
      jest.spyOn(pageService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ page: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: page }));
      saveSubject.complete();

      // THEN
      expect(pageFormService.getPage).toHaveBeenCalled();
      expect(pageService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IPage>>();
      const page = { id: 123 };
      jest.spyOn(pageService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ page });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(pageService.update).toHaveBeenCalled();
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
