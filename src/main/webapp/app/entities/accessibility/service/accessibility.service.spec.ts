import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IAccessibility } from '../accessibility.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../accessibility.test-samples';

import { AccessibilityService } from './accessibility.service';

const requireRestSample: IAccessibility = {
  ...sampleWithRequiredData,
};

describe('Accessibility Service', () => {
  let service: AccessibilityService;
  let httpMock: HttpTestingController;
  let expectedResult: IAccessibility | IAccessibility[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(AccessibilityService);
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

    it('should create a Accessibility', () => {
      const accessibility = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(accessibility).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Accessibility', () => {
      const accessibility = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(accessibility).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Accessibility', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Accessibility', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Accessibility', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addAccessibilityToCollectionIfMissing', () => {
      it('should add a Accessibility to an empty array', () => {
        const accessibility: IAccessibility = sampleWithRequiredData;
        expectedResult = service.addAccessibilityToCollectionIfMissing([], accessibility);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(accessibility);
      });

      it('should not add a Accessibility to an array that contains it', () => {
        const accessibility: IAccessibility = sampleWithRequiredData;
        const accessibilityCollection: IAccessibility[] = [
          {
            ...accessibility,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addAccessibilityToCollectionIfMissing(accessibilityCollection, accessibility);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Accessibility to an array that doesn't contain it", () => {
        const accessibility: IAccessibility = sampleWithRequiredData;
        const accessibilityCollection: IAccessibility[] = [sampleWithPartialData];
        expectedResult = service.addAccessibilityToCollectionIfMissing(accessibilityCollection, accessibility);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(accessibility);
      });

      it('should add only unique Accessibility to an array', () => {
        const accessibilityArray: IAccessibility[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const accessibilityCollection: IAccessibility[] = [sampleWithRequiredData];
        expectedResult = service.addAccessibilityToCollectionIfMissing(accessibilityCollection, ...accessibilityArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const accessibility: IAccessibility = sampleWithRequiredData;
        const accessibility2: IAccessibility = sampleWithPartialData;
        expectedResult = service.addAccessibilityToCollectionIfMissing([], accessibility, accessibility2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(accessibility);
        expect(expectedResult).toContain(accessibility2);
      });

      it('should accept null and undefined values', () => {
        const accessibility: IAccessibility = sampleWithRequiredData;
        expectedResult = service.addAccessibilityToCollectionIfMissing([], null, accessibility, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(accessibility);
      });

      it('should return initial array if no Accessibility is added', () => {
        const accessibilityCollection: IAccessibility[] = [sampleWithRequiredData];
        expectedResult = service.addAccessibilityToCollectionIfMissing(accessibilityCollection, undefined, null);
        expect(expectedResult).toEqual(accessibilityCollection);
      });
    });

    describe('compareAccessibility', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareAccessibility(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareAccessibility(entity1, entity2);
        const compareResult2 = service.compareAccessibility(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareAccessibility(entity1, entity2);
        const compareResult2 = service.compareAccessibility(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareAccessibility(entity1, entity2);
        const compareResult2 = service.compareAccessibility(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
