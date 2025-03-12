import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ITeamAdmin } from '../team-admin.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../team-admin.test-samples';

import { RestTeamAdmin, TeamAdminService } from './team-admin.service';

const requireRestSample: RestTeamAdmin = {
  ...sampleWithRequiredData,
  createdAt: sampleWithRequiredData.createdAt?.toJSON(),
};

describe('TeamAdmin Service', () => {
  let service: TeamAdminService;
  let httpMock: HttpTestingController;
  let expectedResult: ITeamAdmin | ITeamAdmin[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(TeamAdminService);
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

    it('should create a TeamAdmin', () => {
      const teamAdmin = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(teamAdmin).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TeamAdmin', () => {
      const teamAdmin = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(teamAdmin).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TeamAdmin', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TeamAdmin', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a TeamAdmin', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addTeamAdminToCollectionIfMissing', () => {
      it('should add a TeamAdmin to an empty array', () => {
        const teamAdmin: ITeamAdmin = sampleWithRequiredData;
        expectedResult = service.addTeamAdminToCollectionIfMissing([], teamAdmin);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(teamAdmin);
      });

      it('should not add a TeamAdmin to an array that contains it', () => {
        const teamAdmin: ITeamAdmin = sampleWithRequiredData;
        const teamAdminCollection: ITeamAdmin[] = [
          {
            ...teamAdmin,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addTeamAdminToCollectionIfMissing(teamAdminCollection, teamAdmin);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TeamAdmin to an array that doesn't contain it", () => {
        const teamAdmin: ITeamAdmin = sampleWithRequiredData;
        const teamAdminCollection: ITeamAdmin[] = [sampleWithPartialData];
        expectedResult = service.addTeamAdminToCollectionIfMissing(teamAdminCollection, teamAdmin);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(teamAdmin);
      });

      it('should add only unique TeamAdmin to an array', () => {
        const teamAdminArray: ITeamAdmin[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const teamAdminCollection: ITeamAdmin[] = [sampleWithRequiredData];
        expectedResult = service.addTeamAdminToCollectionIfMissing(teamAdminCollection, ...teamAdminArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const teamAdmin: ITeamAdmin = sampleWithRequiredData;
        const teamAdmin2: ITeamAdmin = sampleWithPartialData;
        expectedResult = service.addTeamAdminToCollectionIfMissing([], teamAdmin, teamAdmin2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(teamAdmin);
        expect(expectedResult).toContain(teamAdmin2);
      });

      it('should accept null and undefined values', () => {
        const teamAdmin: ITeamAdmin = sampleWithRequiredData;
        expectedResult = service.addTeamAdminToCollectionIfMissing([], null, teamAdmin, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(teamAdmin);
      });

      it('should return initial array if no TeamAdmin is added', () => {
        const teamAdminCollection: ITeamAdmin[] = [sampleWithRequiredData];
        expectedResult = service.addTeamAdminToCollectionIfMissing(teamAdminCollection, undefined, null);
        expect(expectedResult).toEqual(teamAdminCollection);
      });
    });

    describe('compareTeamAdmin', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareTeamAdmin(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareTeamAdmin(entity1, entity2);
        const compareResult2 = service.compareTeamAdmin(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareTeamAdmin(entity1, entity2);
        const compareResult2 = service.compareTeamAdmin(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareTeamAdmin(entity1, entity2);
        const compareResult2 = service.compareTeamAdmin(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
