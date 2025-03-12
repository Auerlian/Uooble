import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ITeamProUser } from '../team-pro-user.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../team-pro-user.test-samples';

import { RestTeamProUser, TeamProUserService } from './team-pro-user.service';

const requireRestSample: RestTeamProUser = {
  ...sampleWithRequiredData,
  creationtime: sampleWithRequiredData.creationtime?.toJSON(),
};

describe('TeamProUser Service', () => {
  let service: TeamProUserService;
  let httpMock: HttpTestingController;
  let expectedResult: ITeamProUser | ITeamProUser[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(TeamProUserService);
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

    it('should create a TeamProUser', () => {
      const teamProUser = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(teamProUser).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TeamProUser', () => {
      const teamProUser = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(teamProUser).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TeamProUser', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TeamProUser', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a TeamProUser', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addTeamProUserToCollectionIfMissing', () => {
      it('should add a TeamProUser to an empty array', () => {
        const teamProUser: ITeamProUser = sampleWithRequiredData;
        expectedResult = service.addTeamProUserToCollectionIfMissing([], teamProUser);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(teamProUser);
      });

      it('should not add a TeamProUser to an array that contains it', () => {
        const teamProUser: ITeamProUser = sampleWithRequiredData;
        const teamProUserCollection: ITeamProUser[] = [
          {
            ...teamProUser,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addTeamProUserToCollectionIfMissing(teamProUserCollection, teamProUser);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TeamProUser to an array that doesn't contain it", () => {
        const teamProUser: ITeamProUser = sampleWithRequiredData;
        const teamProUserCollection: ITeamProUser[] = [sampleWithPartialData];
        expectedResult = service.addTeamProUserToCollectionIfMissing(teamProUserCollection, teamProUser);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(teamProUser);
      });

      it('should add only unique TeamProUser to an array', () => {
        const teamProUserArray: ITeamProUser[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const teamProUserCollection: ITeamProUser[] = [sampleWithRequiredData];
        expectedResult = service.addTeamProUserToCollectionIfMissing(teamProUserCollection, ...teamProUserArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const teamProUser: ITeamProUser = sampleWithRequiredData;
        const teamProUser2: ITeamProUser = sampleWithPartialData;
        expectedResult = service.addTeamProUserToCollectionIfMissing([], teamProUser, teamProUser2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(teamProUser);
        expect(expectedResult).toContain(teamProUser2);
      });

      it('should accept null and undefined values', () => {
        const teamProUser: ITeamProUser = sampleWithRequiredData;
        expectedResult = service.addTeamProUserToCollectionIfMissing([], null, teamProUser, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(teamProUser);
      });

      it('should return initial array if no TeamProUser is added', () => {
        const teamProUserCollection: ITeamProUser[] = [sampleWithRequiredData];
        expectedResult = service.addTeamProUserToCollectionIfMissing(teamProUserCollection, undefined, null);
        expect(expectedResult).toEqual(teamProUserCollection);
      });
    });

    describe('compareTeamProUser', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareTeamProUser(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareTeamProUser(entity1, entity2);
        const compareResult2 = service.compareTeamProUser(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareTeamProUser(entity1, entity2);
        const compareResult2 = service.compareTeamProUser(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareTeamProUser(entity1, entity2);
        const compareResult2 = service.compareTeamProUser(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
