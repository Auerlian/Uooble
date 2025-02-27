import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../search-engine.test-samples';

import { SearchEngineFormService } from './search-engine-form.service';

describe('SearchEngine Form Service', () => {
  let service: SearchEngineFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SearchEngineFormService);
  });

  describe('Service methods', () => {
    describe('createSearchEngineFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSearchEngineFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            query: expect.any(Object),
            searchTime: expect.any(Object),
            matchedSociety: expect.any(Object),
            matchedEvents: expect.any(Object),
            user: expect.any(Object),
          }),
        );
      });

      it('passing ISearchEngine should create a new form with FormGroup', () => {
        const formGroup = service.createSearchEngineFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            query: expect.any(Object),
            searchTime: expect.any(Object),
            matchedSociety: expect.any(Object),
            matchedEvents: expect.any(Object),
            user: expect.any(Object),
          }),
        );
      });
    });

    describe('getSearchEngine', () => {
      it('should return NewSearchEngine for default SearchEngine initial value', () => {
        const formGroup = service.createSearchEngineFormGroup(sampleWithNewData);

        const searchEngine = service.getSearchEngine(formGroup) as any;

        expect(searchEngine).toMatchObject(sampleWithNewData);
      });

      it('should return NewSearchEngine for empty SearchEngine initial value', () => {
        const formGroup = service.createSearchEngineFormGroup();

        const searchEngine = service.getSearchEngine(formGroup) as any;

        expect(searchEngine).toMatchObject({});
      });

      it('should return ISearchEngine', () => {
        const formGroup = service.createSearchEngineFormGroup(sampleWithRequiredData);

        const searchEngine = service.getSearchEngine(formGroup) as any;

        expect(searchEngine).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISearchEngine should not enable id FormControl', () => {
        const formGroup = service.createSearchEngineFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSearchEngine should disable id FormControl', () => {
        const formGroup = service.createSearchEngineFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
