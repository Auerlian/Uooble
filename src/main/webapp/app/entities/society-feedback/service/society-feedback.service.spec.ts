import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ISocietyFeedback } from '../society-feedback.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../society-feedback.test-samples';

import { RestSocietyFeedback, SocietyFeedbackService } from './society-feedback.service';

const requireRestSample: RestSocietyFeedback = {
  ...sampleWithRequiredData,
  createdDate: sampleWithRequiredData.createdDate?.toJSON(),
};

describe('SocietyFeedback Service', () => {
  let service: SocietyFeedbackService;
  let httpMock: HttpTestingController;
  let expectedResult: ISocietyFeedback | ISocietyFeedback[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(SocietyFeedbackService);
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

    it('should create a SocietyFeedback', () => {
      const societyFeedback = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(societyFeedback).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a SocietyFeedback', () => {
      const societyFeedback = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(societyFeedback).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a SocietyFeedback', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of SocietyFeedback', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a SocietyFeedback', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addSocietyFeedbackToCollectionIfMissing', () => {
      it('should add a SocietyFeedback to an empty array', () => {
        const societyFeedback: ISocietyFeedback = sampleWithRequiredData;
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing([], societyFeedback);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(societyFeedback);
      });

      it('should not add a SocietyFeedback to an array that contains it', () => {
        const societyFeedback: ISocietyFeedback = sampleWithRequiredData;
        const societyFeedbackCollection: ISocietyFeedback[] = [
          {
            ...societyFeedback,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing(societyFeedbackCollection, societyFeedback);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a SocietyFeedback to an array that doesn't contain it", () => {
        const societyFeedback: ISocietyFeedback = sampleWithRequiredData;
        const societyFeedbackCollection: ISocietyFeedback[] = [sampleWithPartialData];
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing(societyFeedbackCollection, societyFeedback);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(societyFeedback);
      });

      it('should add only unique SocietyFeedback to an array', () => {
        const societyFeedbackArray: ISocietyFeedback[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const societyFeedbackCollection: ISocietyFeedback[] = [sampleWithRequiredData];
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing(societyFeedbackCollection, ...societyFeedbackArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const societyFeedback: ISocietyFeedback = sampleWithRequiredData;
        const societyFeedback2: ISocietyFeedback = sampleWithPartialData;
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing([], societyFeedback, societyFeedback2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(societyFeedback);
        expect(expectedResult).toContain(societyFeedback2);
      });

      it('should accept null and undefined values', () => {
        const societyFeedback: ISocietyFeedback = sampleWithRequiredData;
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing([], null, societyFeedback, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(societyFeedback);
      });

      it('should return initial array if no SocietyFeedback is added', () => {
        const societyFeedbackCollection: ISocietyFeedback[] = [sampleWithRequiredData];
        expectedResult = service.addSocietyFeedbackToCollectionIfMissing(societyFeedbackCollection, undefined, null);
        expect(expectedResult).toEqual(societyFeedbackCollection);
      });
    });

    describe('compareSocietyFeedback', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareSocietyFeedback(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareSocietyFeedback(entity1, entity2);
        const compareResult2 = service.compareSocietyFeedback(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareSocietyFeedback(entity1, entity2);
        const compareResult2 = service.compareSocietyFeedback(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareSocietyFeedback(entity1, entity2);
        const compareResult2 = service.compareSocietyFeedback(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
