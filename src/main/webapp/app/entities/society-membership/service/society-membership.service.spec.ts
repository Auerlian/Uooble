import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ISocietyMembership } from '../society-membership.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../society-membership.test-samples';

import { RestSocietyMembership, SocietyMembershipService } from './society-membership.service';

const requireRestSample: RestSocietyMembership = {
  ...sampleWithRequiredData,
  joiningTime: sampleWithRequiredData.joiningTime?.toJSON(),
};

describe('SocietyMembership Service', () => {
  let service: SocietyMembershipService;
  let httpMock: HttpTestingController;
  let expectedResult: ISocietyMembership | ISocietyMembership[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(SocietyMembershipService);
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

    it('should create a SocietyMembership', () => {
      const societyMembership = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(societyMembership).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a SocietyMembership', () => {
      const societyMembership = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(societyMembership).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a SocietyMembership', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of SocietyMembership', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a SocietyMembership', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addSocietyMembershipToCollectionIfMissing', () => {
      it('should add a SocietyMembership to an empty array', () => {
        const societyMembership: ISocietyMembership = sampleWithRequiredData;
        expectedResult = service.addSocietyMembershipToCollectionIfMissing([], societyMembership);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(societyMembership);
      });

      it('should not add a SocietyMembership to an array that contains it', () => {
        const societyMembership: ISocietyMembership = sampleWithRequiredData;
        const societyMembershipCollection: ISocietyMembership[] = [
          {
            ...societyMembership,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addSocietyMembershipToCollectionIfMissing(societyMembershipCollection, societyMembership);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a SocietyMembership to an array that doesn't contain it", () => {
        const societyMembership: ISocietyMembership = sampleWithRequiredData;
        const societyMembershipCollection: ISocietyMembership[] = [sampleWithPartialData];
        expectedResult = service.addSocietyMembershipToCollectionIfMissing(societyMembershipCollection, societyMembership);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(societyMembership);
      });

      it('should add only unique SocietyMembership to an array', () => {
        const societyMembershipArray: ISocietyMembership[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const societyMembershipCollection: ISocietyMembership[] = [sampleWithRequiredData];
        expectedResult = service.addSocietyMembershipToCollectionIfMissing(societyMembershipCollection, ...societyMembershipArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const societyMembership: ISocietyMembership = sampleWithRequiredData;
        const societyMembership2: ISocietyMembership = sampleWithPartialData;
        expectedResult = service.addSocietyMembershipToCollectionIfMissing([], societyMembership, societyMembership2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(societyMembership);
        expect(expectedResult).toContain(societyMembership2);
      });

      it('should accept null and undefined values', () => {
        const societyMembership: ISocietyMembership = sampleWithRequiredData;
        expectedResult = service.addSocietyMembershipToCollectionIfMissing([], null, societyMembership, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(societyMembership);
      });

      it('should return initial array if no SocietyMembership is added', () => {
        const societyMembershipCollection: ISocietyMembership[] = [sampleWithRequiredData];
        expectedResult = service.addSocietyMembershipToCollectionIfMissing(societyMembershipCollection, undefined, null);
        expect(expectedResult).toEqual(societyMembershipCollection);
      });
    });

    describe('compareSocietyMembership', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareSocietyMembership(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareSocietyMembership(entity1, entity2);
        const compareResult2 = service.compareSocietyMembership(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareSocietyMembership(entity1, entity2);
        const compareResult2 = service.compareSocietyMembership(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareSocietyMembership(entity1, entity2);
        const compareResult2 = service.compareSocietyMembership(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
