import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ISearchEngine, NewSearchEngine } from '../search-engine.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISearchEngine for edit and NewSearchEngineFormGroupInput for create.
 */
type SearchEngineFormGroupInput = ISearchEngine | PartialWithRequiredKeyOf<NewSearchEngine>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ISearchEngine | NewSearchEngine> = Omit<T, 'searchTime'> & {
  searchTime?: string | null;
};

type SearchEngineFormRawValue = FormValueOf<ISearchEngine>;

type NewSearchEngineFormRawValue = FormValueOf<NewSearchEngine>;

type SearchEngineFormDefaults = Pick<NewSearchEngine, 'id' | 'searchTime'>;

type SearchEngineFormGroupContent = {
  id: FormControl<SearchEngineFormRawValue['id'] | NewSearchEngine['id']>;
  query: FormControl<SearchEngineFormRawValue['query']>;
  searchTime: FormControl<SearchEngineFormRawValue['searchTime']>;
  matchedSociety: FormControl<SearchEngineFormRawValue['matchedSociety']>;
  matchedEvents: FormControl<SearchEngineFormRawValue['matchedEvents']>;
  user: FormControl<SearchEngineFormRawValue['user']>;
};

export type SearchEngineFormGroup = FormGroup<SearchEngineFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SearchEngineFormService {
  createSearchEngineFormGroup(searchEngine: SearchEngineFormGroupInput = { id: null }): SearchEngineFormGroup {
    const searchEngineRawValue = this.convertSearchEngineToSearchEngineRawValue({
      ...this.getFormDefaults(),
      ...searchEngine,
    });
    return new FormGroup<SearchEngineFormGroupContent>({
      id: new FormControl(
        { value: searchEngineRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      query: new FormControl(searchEngineRawValue.query, {
        validators: [Validators.required],
      }),
      searchTime: new FormControl(searchEngineRawValue.searchTime, {
        validators: [Validators.required],
      }),
      matchedSociety: new FormControl(searchEngineRawValue.matchedSociety),
      matchedEvents: new FormControl(searchEngineRawValue.matchedEvents),
      user: new FormControl(searchEngineRawValue.user),
    });
  }

  getSearchEngine(form: SearchEngineFormGroup): ISearchEngine | NewSearchEngine {
    return this.convertSearchEngineRawValueToSearchEngine(form.getRawValue() as SearchEngineFormRawValue | NewSearchEngineFormRawValue);
  }

  resetForm(form: SearchEngineFormGroup, searchEngine: SearchEngineFormGroupInput): void {
    const searchEngineRawValue = this.convertSearchEngineToSearchEngineRawValue({ ...this.getFormDefaults(), ...searchEngine });
    form.reset(
      {
        ...searchEngineRawValue,
        id: { value: searchEngineRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SearchEngineFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      searchTime: currentTime,
    };
  }

  private convertSearchEngineRawValueToSearchEngine(
    rawSearchEngine: SearchEngineFormRawValue | NewSearchEngineFormRawValue,
  ): ISearchEngine | NewSearchEngine {
    return {
      ...rawSearchEngine,
      searchTime: dayjs(rawSearchEngine.searchTime, DATE_TIME_FORMAT),
    };
  }

  private convertSearchEngineToSearchEngineRawValue(
    searchEngine: ISearchEngine | (Partial<NewSearchEngine> & SearchEngineFormDefaults),
  ): SearchEngineFormRawValue | PartialWithRequiredKeyOf<NewSearchEngineFormRawValue> {
    return {
      ...searchEngine,
      searchTime: searchEngine.searchTime ? searchEngine.searchTime.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
