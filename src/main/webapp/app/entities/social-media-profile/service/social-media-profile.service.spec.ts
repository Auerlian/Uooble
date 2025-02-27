import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ISocialMediaProfile } from '../social-media-profile.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../social-media-profile.test-samples';

import { SocialMediaProfileService } from './social-media-profile.service';

const requireRestSample: ISocialMediaProfile = {
  ...sampleWithRequiredData,
};

describe('SocialMediaProfile Service', () => {
  let service: SocialMediaProfileService;
  let httpMock: HttpTestingController;
  let expectedResult: ISocialMediaProfile | ISocialMediaProfile[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(SocialMediaProfileService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a SocialMediaProfile', () => {
      const socialMediaProfile = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(socialMediaProfile).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a SocialMediaProfile', () => {
      const socialMediaProfile = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(socialMediaProfile).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a SocialMediaProfile', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of SocialMediaProfile', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a SocialMediaProfile', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addSocialMediaProfileToCollectionIfMissing', () => {
      it('should add a SocialMediaProfile to an empty array', () => {
        const socialMediaProfile: ISocialMediaProfile = sampleWithRequiredData;
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing([], socialMediaProfile);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(socialMediaProfile);
      });

      it('should not add a SocialMediaProfile to an array that contains it', () => {
        const socialMediaProfile: ISocialMediaProfile = sampleWithRequiredData;
        const socialMediaProfileCollection: ISocialMediaProfile[] = [
          {
            ...socialMediaProfile,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing(socialMediaProfileCollection, socialMediaProfile);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a SocialMediaProfile to an array that doesn't contain it", () => {
        const socialMediaProfile: ISocialMediaProfile = sampleWithRequiredData;
        const socialMediaProfileCollection: ISocialMediaProfile[] = [sampleWithPartialData];
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing(socialMediaProfileCollection, socialMediaProfile);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(socialMediaProfile);
      });

      it('should add only unique SocialMediaProfile to an array', () => {
        const socialMediaProfileArray: ISocialMediaProfile[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const socialMediaProfileCollection: ISocialMediaProfile[] = [sampleWithRequiredData];
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing(socialMediaProfileCollection, ...socialMediaProfileArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const socialMediaProfile: ISocialMediaProfile = sampleWithRequiredData;
        const socialMediaProfile2: ISocialMediaProfile = sampleWithPartialData;
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing([], socialMediaProfile, socialMediaProfile2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(socialMediaProfile);
        expect(expectedResult).toContain(socialMediaProfile2);
      });

      it('should accept null and undefined values', () => {
        const socialMediaProfile: ISocialMediaProfile = sampleWithRequiredData;
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing([], null, socialMediaProfile, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(socialMediaProfile);
      });

      it('should return initial array if no SocialMediaProfile is added', () => {
        const socialMediaProfileCollection: ISocialMediaProfile[] = [sampleWithRequiredData];
        expectedResult = service.addSocialMediaProfileToCollectionIfMissing(socialMediaProfileCollection, undefined, null);
        expect(expectedResult).toEqual(socialMediaProfileCollection);
      });
    });

    describe('compareSocialMediaProfile', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareSocialMediaProfile(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareSocialMediaProfile(entity1, entity2);
        const compareResult2 = service.compareSocialMediaProfile(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareSocialMediaProfile(entity1, entity2);
        const compareResult2 = service.compareSocialMediaProfile(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareSocialMediaProfile(entity1, entity2);
        const compareResult2 = service.compareSocialMediaProfile(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
