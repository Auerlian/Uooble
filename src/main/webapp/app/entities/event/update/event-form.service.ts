import { Injectable } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IEvent, NewEvent } from '../event.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IEvent for edit and NewEventFormGroupInput for create.
 */
type EventFormGroupInput = IEvent | PartialWithRequiredKeyOf<NewEvent>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IEvent | NewEvent> = Omit<T, 'date'> & {
  date?: string | null;
};

type EventFormRawValue = FormValueOf<IEvent>;

type NewEventFormRawValue = FormValueOf<NewEvent>;

type EventFormDefaults = Pick<NewEvent, 'id' | 'date'>;

type EventFormGroupContent = {
  id: FormControl<EventFormRawValue['id'] | NewEvent['id']>;
  title: FormControl<EventFormRawValue['title']>;
  description: FormControl<EventFormRawValue['description']>;
  location: FormControl<EventFormRawValue['location']>;
  date: FormControl<EventFormRawValue['date']>;
  duration: FormControl<EventFormRawValue['duration']>;
  ticketPrice: FormControl<EventFormRawValue['ticketPrice']>;
  eventPoster: FormControl<EventFormRawValue['eventPoster']>;
  eventPosterContentType: FormControl<EventFormRawValue['eventPosterContentType']>;
  society: FormControl<EventFormRawValue['society']>;
};

export type EventFormGroup = FormGroup<EventFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class EventFormService {
  createEventFormGroup(event: EventFormGroupInput = { id: null }): EventFormGroup {
    const eventRawValue = this.convertEventToEventRawValue({
      ...this.getFormDefaults(),
      ...event,
    });
    return new FormGroup<EventFormGroupContent>({
      id: new FormControl(
        { value: eventRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      title: new FormControl(eventRawValue.title, {
        validators: [Validators.required],
      }),
      description: new FormControl(eventRawValue.description),
      location: new FormControl(eventRawValue.location, {
        validators: [Validators.required],
      }),
      date: new FormControl(eventRawValue.date, {
        validators: [Validators.required],
      }),
      duration: new FormControl(eventRawValue.duration, {
        validators: [Validators.required, Validators.min(1), Validators.max(24), this.multipleOfHalfValidator],
      }),
      ticketPrice: new FormControl(eventRawValue.ticketPrice, {
        validators: [Validators.required, Validators.min(0), this.maxTwoDecimalPlacesValidator],
      }),
      eventPoster: new FormControl(eventRawValue.eventPoster),
      eventPosterContentType: new FormControl(eventRawValue.eventPosterContentType),
      society: new FormControl(eventRawValue.society),
    });
  }

  getEvent(form: EventFormGroup): IEvent | NewEvent {
    return this.convertEventRawValueToEvent(form.getRawValue() as EventFormRawValue | NewEventFormRawValue);
  }

  resetForm(form: EventFormGroup, event: EventFormGroupInput): void {
    const eventRawValue = this.convertEventToEventRawValue({ ...this.getFormDefaults(), ...event });
    form.reset(
      {
        ...eventRawValue,
        id: { value: eventRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): EventFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      date: currentTime,
    };
  }

  private convertEventRawValueToEvent(rawEvent: EventFormRawValue | NewEventFormRawValue): IEvent | NewEvent {
    return {
      ...rawEvent,
      date: dayjs(rawEvent.date, DATE_TIME_FORMAT),
    };
  }

  private convertEventToEventRawValue(
    event: IEvent | (Partial<NewEvent> & EventFormDefaults),
  ): EventFormRawValue | PartialWithRequiredKeyOf<NewEventFormRawValue> {
    return {
      ...event,
      date: event.date ? event.date.format(DATE_TIME_FORMAT) : undefined,
    };
  }

  private maxTwoDecimalPlacesValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value == null || value === '') {
      return null;
    }

    const decimalPattern = /^\d+(\.\d{1,2})?$/;
    return decimalPattern.test(value.toString()) ? null : { maxTwoDecimals: true };
  }

  private multipleOfHalfValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (value == null || value === '') {
      return null;
    }
    return (value * 2) % 1 === 0 ? null : { notMultipleOfHalf: true };
  }
}
