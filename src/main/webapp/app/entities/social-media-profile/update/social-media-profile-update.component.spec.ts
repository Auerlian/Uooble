import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse, provideHttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subject, from, of } from 'rxjs';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { SocialMediaProfileService } from '../service/social-media-profile.service';
import { ISocialMediaProfile } from '../social-media-profile.model';
import { SocialMediaProfileFormService } from './social-media-profile-form.service';

import { SocialMediaProfileUpdateComponent } from './social-media-profile-update.component';

describe('SocialMediaProfile Management Update Component', () => {
  let comp: SocialMediaProfileUpdateComponent;
  let fixture: ComponentFixture<SocialMediaProfileUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let socialMediaProfileFormService: SocialMediaProfileFormService;
  let socialMediaProfileService: SocialMediaProfileService;
  let societyService: SocietyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SocialMediaProfileUpdateComponent],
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
      .overrideTemplate(SocialMediaProfileUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(SocialMediaProfileUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    socialMediaProfileFormService = TestBed.inject(SocialMediaProfileFormService);
    socialMediaProfileService = TestBed.inject(SocialMediaProfileService);
    societyService = TestBed.inject(SocietyService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Society query and add missing value', () => {
      const socialMediaProfile: ISocialMediaProfile = { id: 456 };
      const society: ISociety = { id: 30972 };
      socialMediaProfile.society = society;

      const societyCollection: ISociety[] = [{ id: 15639 }];
      jest.spyOn(societyService, 'query').mockReturnValue(of(new HttpResponse({ body: societyCollection })));
      const additionalSocieties = [society];
      const expectedCollection: ISociety[] = [...additionalSocieties, ...societyCollection];
      jest.spyOn(societyService, 'addSocietyToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ socialMediaProfile });
      comp.ngOnInit();

      expect(societyService.query).toHaveBeenCalled();
      expect(societyService.addSocietyToCollectionIfMissing).toHaveBeenCalledWith(
        societyCollection,
        ...additionalSocieties.map(expect.objectContaining),
      );
      expect(comp.societiesSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const socialMediaProfile: ISocialMediaProfile = { id: 456 };
      const society: ISociety = { id: 26062 };
      socialMediaProfile.society = society;

      activatedRoute.data = of({ socialMediaProfile });
      comp.ngOnInit();

      expect(comp.societiesSharedCollection).toContain(society);
      expect(comp.socialMediaProfile).toEqual(socialMediaProfile);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocialMediaProfile>>();
      const socialMediaProfile = { id: 123 };
      jest.spyOn(socialMediaProfileFormService, 'getSocialMediaProfile').mockReturnValue(socialMediaProfile);
      jest.spyOn(socialMediaProfileService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ socialMediaProfile });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: socialMediaProfile }));
      saveSubject.complete();

      // THEN
      expect(socialMediaProfileFormService.getSocialMediaProfile).toHaveBeenCalled();
      expect(comp.previousState).toHaveBeenCalled();
      expect(socialMediaProfileService.update).toHaveBeenCalledWith(expect.objectContaining(socialMediaProfile));
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocialMediaProfile>>();
      const socialMediaProfile = { id: 123 };
      jest.spyOn(socialMediaProfileFormService, 'getSocialMediaProfile').mockReturnValue({ id: null });
      jest.spyOn(socialMediaProfileService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ socialMediaProfile: null });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: socialMediaProfile }));
      saveSubject.complete();

      // THEN
      expect(socialMediaProfileFormService.getSocialMediaProfile).toHaveBeenCalled();
      expect(socialMediaProfileService.create).toHaveBeenCalled();
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<ISocialMediaProfile>>();
      const socialMediaProfile = { id: 123 };
      jest.spyOn(socialMediaProfileService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ socialMediaProfile });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(socialMediaProfileService.update).toHaveBeenCalled();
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
