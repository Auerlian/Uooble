import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { of } from 'rxjs';

import { SocietyMembershipDetailComponent } from './society-membership-detail.component';

describe('SocietyMembership Management Detail Component', () => {
  let comp: SocietyMembershipDetailComponent;
  let fixture: ComponentFixture<SocietyMembershipDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocietyMembershipDetailComponent],
      providers: [
        provideRouter(
          [
            {
              path: '**',
              loadComponent: () => import('./society-membership-detail.component').then(m => m.SocietyMembershipDetailComponent),
              resolve: { societyMembership: () => of({ id: 123 }) },
            },
          ],
          withComponentInputBinding(),
        ),
      ],
    })
      .overrideTemplate(SocietyMembershipDetailComponent, '')
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SocietyMembershipDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load societyMembership on init', async () => {
      const harness = await RouterTestingHarness.create();
      const instance = await harness.navigateByUrl('/', SocietyMembershipDetailComponent);

      // THEN
      expect(instance.societyMembership()).toEqual(expect.objectContaining({ id: 123 }));
    });
  });

  describe('PreviousState', () => {
    it('Should navigate to previous state', () => {
      jest.spyOn(window.history, 'back');
      comp.previousState();
      expect(window.history.back).toHaveBeenCalled();
    });
  });
});
