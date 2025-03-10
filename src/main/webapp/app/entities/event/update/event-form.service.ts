import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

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
type FormValueOf<T extends IEvent | NewEvent> = Omit<T, 'date' | 'createdAt' | 'lastUpdatedAt'> & {
  date?: string | null;
  createdAt?: string | null;
  lastUpdatedAt?: string | null;
};

type EventFormRawValue = FormValueOf<IEvent>;

type NewEventFormRawValue = FormValueOf<NewEvent>;

type EventFormDefaults = Pick<NewEvent, 'id' | 'date' | 'createdAt' | 'lastUpdatedAt' | 'tags' | 'users'>;

type EventFormGroupContent = {
  id: FormControl<EventFormRawValue['id'] | NewEvent['id']>;
  eventID: FormControl<EventFormRawValue['eventID']>;
  title: FormControl<EventFormRawValue['title']>;
  description: FormControl<EventFormRawValue['description']>;
  location: FormControl<EventFormRawValue['location']>;
  date: FormControl<EventFormRawValue['date']>;
  duration: FormControl<EventFormRawValue['duration']>;
  ticketPrice: FormControl<EventFormRawValue['ticketPrice']>;
  eventPoster: FormControl<EventFormRawValue['eventPoster']>;
  eventPosterContentType: FormControl<EventFormRawValue['eventPosterContentType']>;
  createdAt: FormControl<EventFormRawValue['createdAt']>;
  lastUpdatedAt: FormControl<EventFormRawValue['lastUpdatedAt']>;
  tags: FormControl<EventFormRawValue['tags']>;
  society: FormControl<EventFormRawValue['society']>;
  users: FormControl<EventFormRawValue['users']>;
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
      eventID: new FormControl(eventRawValue.eventID, {
        validators: [Validators.required],
      }),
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
        validators: [Validators.required],
      }),
      ticketPrice: new FormControl(eventRawValue.ticketPrice),
      eventPoster: new FormControl(eventRawValue.eventPoster),
      eventPosterContentType: new FormControl(eventRawValue.eventPosterContentType),
      createdAt: new FormControl(eventRawValue.createdAt, {
        validators: [Validators.required],
      }),
      lastUpdatedAt: new FormControl(eventRawValue.lastUpdatedAt),
      tags: new FormControl(eventRawValue.tags ?? []),
      society: new FormControl(eventRawValue.society),
      users: new FormControl(eventRawValue.users ?? []),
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
      createdAt: currentTime,
      lastUpdatedAt: currentTime,
      tags: [],
      users: [],
    };
  }

  private convertEventRawValueToEvent(rawEvent: EventFormRawValue | NewEventFormRawValue): IEvent | NewEvent {
    return {
      ...rawEvent,
      date: dayjs(rawEvent.date, DATE_TIME_FORMAT),
      createdAt: dayjs(rawEvent.createdAt, DATE_TIME_FORMAT),
      lastUpdatedAt: dayjs(rawEvent.lastUpdatedAt, DATE_TIME_FORMAT),
    };
  }

  private convertEventToEventRawValue(
    event: IEvent | (Partial<NewEvent> & EventFormDefaults),
  ): EventFormRawValue | PartialWithRequiredKeyOf<NewEventFormRawValue> {
    return {
      ...event,
      date: event.date ? event.date.format(DATE_TIME_FORMAT) : undefined,
      createdAt: event.createdAt ? event.createdAt.format(DATE_TIME_FORMAT) : undefined,
      lastUpdatedAt: event.lastUpdatedAt ? event.lastUpdatedAt.format(DATE_TIME_FORMAT) : undefined,
      tags: event.tags ?? [],
      users: event.users ?? [],
    };
  }
}
