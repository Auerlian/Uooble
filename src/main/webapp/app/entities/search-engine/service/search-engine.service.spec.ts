import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ISearchEngine } from '../search-engine.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../search-engine.test-samples';

import { RestSearchEngine, SearchEngineService } from './search-engine.service';

const requireRestSample: RestSearchEngine = {
  ...sampleWithRequiredData,
  searchTime: sampleWithRequiredData.searchTime?.toJSON(),
};

describe('SearchEngine Service', () => {
  let service: SearchEngineService;
  let httpMock: HttpTestingController;
  let expectedResult: ISearchEngine | ISearchEngine[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(SearchEngineService);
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

    it('should create a SearchEngine', () => {
      const searchEngine = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(searchEngine).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a SearchEngine', () => {
      const searchEngine = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(searchEngine).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a SearchEngine', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of SearchEngine', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a SearchEngine', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addSearchEngineToCollectionIfMissing', () => {
      it('should add a SearchEngine to an empty array', () => {
        const searchEngine: ISearchEngine = sampleWithRequiredData;
        expectedResult = service.addSearchEngineToCollectionIfMissing([], searchEngine);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(searchEngine);
      });

      it('should not add a SearchEngine to an array that contains it', () => {
        const searchEngine: ISearchEngine = sampleWithRequiredData;
        const searchEngineCollection: ISearchEngine[] = [
          {
            ...searchEngine,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addSearchEngineToCollectionIfMissing(searchEngineCollection, searchEngine);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a SearchEngine to an array that doesn't contain it", () => {
        const searchEngine: ISearchEngine = sampleWithRequiredData;
        const searchEngineCollection: ISearchEngine[] = [sampleWithPartialData];
        expectedResult = service.addSearchEngineToCollectionIfMissing(searchEngineCollection, searchEngine);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(searchEngine);
      });

      it('should add only unique SearchEngine to an array', () => {
        const searchEngineArray: ISearchEngine[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const searchEngineCollection: ISearchEngine[] = [sampleWithRequiredData];
        expectedResult = service.addSearchEngineToCollectionIfMissing(searchEngineCollection, ...searchEngineArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const searchEngine: ISearchEngine = sampleWithRequiredData;
        const searchEngine2: ISearchEngine = sampleWithPartialData;
        expectedResult = service.addSearchEngineToCollectionIfMissing([], searchEngine, searchEngine2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(searchEngine);
        expect(expectedResult).toContain(searchEngine2);
      });

      it('should accept null and undefined values', () => {
        const searchEngine: ISearchEngine = sampleWithRequiredData;
        expectedResult = service.addSearchEngineToCollectionIfMissing([], null, searchEngine, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(searchEngine);
      });

      it('should return initial array if no SearchEngine is added', () => {
        const searchEngineCollection: ISearchEngine[] = [sampleWithRequiredData];
        expectedResult = service.addSearchEngineToCollectionIfMissing(searchEngineCollection, undefined, null);
        expect(expectedResult).toEqual(searchEngineCollection);
      });
    });

    describe('compareSearchEngine', () => {
      it('Should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareSearchEngine(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('Should return false if one entity is null', () => {
        const entity1 = { id: 123 };
        const entity2 = null;

        const compareResult1 = service.compareSearchEngine(entity1, entity2);
        const compareResult2 = service.compareSearchEngine(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey differs', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 456 };

        const compareResult1 = service.compareSearchEngine(entity1, entity2);
        const compareResult2 = service.compareSearchEngine(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('Should return false if primaryKey matches', () => {
        const entity1 = { id: 123 };
        const entity2 = { id: 123 };

        const compareResult1 = service.compareSearchEngine(entity1, entity2);
        const compareResult2 = service.compareSearchEngine(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
