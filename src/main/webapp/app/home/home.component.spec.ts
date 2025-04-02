jest.mock('app/core/auth/account.service');

import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Subject, of } from 'rxjs';

import { AccountService } from 'app/core/auth/account.service';
import { Account } from 'app/core/auth/account.model';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let comp: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let mockAccountService: AccountService;
  let mockRouter: Router;

  const account: Account = {
    activated: true,
    authorities: [],
    email: '',
    firstName: null,
    langKey: '',
    lastName: null,
    login: 'login',
    imageUrl: null,
  };

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      // Since HomeComponent is standalone, just import it directly
      imports: [HomeComponent],
      providers: [AccountService],
    })
      // Override the component's template for the test
      .overrideTemplate(HomeComponent, '')
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeComponent);
    comp = fixture.componentInstance;

    // Mock the account service
    mockAccountService = TestBed.inject(AccountService);
    mockAccountService.identity = jest.fn(() => of(null));
    mockAccountService.getAuthenticationState = jest.fn(() => of(null));

    // Mock the router
    mockRouter = TestBed.inject(Router);
    jest.spyOn(mockRouter, 'navigate').mockImplementation(() => Promise.resolve(true));
  });

  describe('ngOnInit', () => {
    it('should synchronize the account variable with the current account', () => {
      // GIVEN a Subject to simulate authentication state changes
      const authenticationState = new Subject<Account | null>();
      mockAccountService.getAuthenticationState = jest.fn(() => authenticationState.asObservable());

      // WHEN ngOnInit is called
      comp.ngOnInit();

      // THEN initially, the account should be null
      expect(comp.account()).toBeNull();

      // WHEN an account is emitted
      authenticationState.next(account);

      // THEN the account should update
      expect(comp.account()).toEqual(account);

      // WHEN null is emitted
      authenticationState.next(null);

      // THEN the account should become null again
      expect(comp.account()).toBeNull();
    });
  });

  describe('login', () => {
    it('should navigate to /login on login', async () => {
      // WHEN
      await comp.login();

      // THEN
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
    });
  });

  describe('ngOnDestroy', () => {
    it('should not update the account after the component is destroyed', () => {
      // GIVEN a Subject to simulate authentication state changes
      const authenticationState = new Subject<Account | null>();
      mockAccountService.getAuthenticationState = jest.fn(() => authenticationState.asObservable());

      // WHEN ngOnInit is called
      comp.ngOnInit();

      // THEN initially, account is null
      expect(comp.account()).toBeNull();

      // WHEN an account is emitted
      authenticationState.next(account);

      // THEN the account should update
      expect(comp.account()).toEqual(account);

      // WHEN ngOnDestroy is called and then a new value is emitted
      comp.ngOnDestroy();
      authenticationState.next(null);

      // THEN the account should remain unchanged after destruction
      expect(comp.account()).toEqual(account);
    });
  });

  describe('onCardActivate', () => {
    it('should navigate to the specified route when card is activated', () => {
      // WHEN
      comp.onCardActivate('/quiz');

      // THEN
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/quiz']);
    });
  });
});
