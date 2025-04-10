import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { AccessibilityService } from '../service/accessibility.service';
import { IAccessibility } from '../accessibility.model';
import { AccessibilityFormService } from './dummy-accessibility-form.service';

import { AccessibilityUpdateComponent } from './dummy-accessibility-update.component';

describe('Accessibility Management Update Component', () => {
  let comp: AccessibilityUpdateComponent;
  let fixture: ComponentFixture<AccessibilityUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let accessibilityFormService: AccessibilityFormService;
  let accessibilityService: AccessibilityService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AccessibilityUpdateComponent],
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
      .overrideTemplate(AccessibilityUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(AccessibilityUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    accessibilityFormService = TestBed.inject(AccessibilityFormService);
    accessibilityService = TestBed.inject(AccessibilityService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should update editForm', () => {
      const accessibility: IAccessibility = { id: 456 };

      activatedRoute.data = of({ accessibility });
      comp.ngOnInit();

      expect(comp.accessibility).toEqual(accessibility);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IAccessibility>>();
      const accessibility = { id: 123 };
      jest.spyOn(accessibilityFormService, 'getAccessibility').mockReturnValue(accessibility);
      jest.spyOn(accessibilityService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ accessibility });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: accessibility }));
      saveSubject.complete();

      // THEN
      expect(accessibilityFormService.getAccessibility).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(accessibilityService.update).toHaveBeenCalledWith(expect.objectContaining(accessibility));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IAccessibility>>();
      const accessibility = { id: 123 };
      jest.spyOn(accessibilityFormService, 'getAccessibility').mockReturnValue({ id: null });
      jest.spyOn(accessibilityService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ accessibility: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: accessibility }));
      saveSubject.complete();

      // THEN
      expect(accessibilityFormService.getAccessibility).toHaveBeenCalled();
      expect(accessibilityService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<IAccessibility>>();
      const accessibility = { id: 123 };
      jest.spyOn(accessibilityService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ accessibility });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(accessibilityService.update).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });
});
