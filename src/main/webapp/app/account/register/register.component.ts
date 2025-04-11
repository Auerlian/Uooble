import { AfterViewInit, Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { EMAIL_ALREADY_USED_TYPE, LOGIN_ALREADY_USED_TYPE } from 'app/config/error.constants';
import SharedModule from 'app/shared/shared.module';
import PasswordStrengthBarComponent from '../password/password-strength-bar/password-strength-bar.component';
import { RegisterService } from './register.service';

@Component({
  standalone: true,
  selector: 'jhi-register',
  imports: [SharedModule, RouterModule, FormsModule, ReactiveFormsModule, PasswordStrengthBarComponent],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export default class RegisterComponent implements AfterViewInit {
  @ViewChild('login', { static: false })
  login?: ElementRef;

  // Signals for error states
  doNotMatch = signal(false);
  error = signal(false);
  errorEmailExists = signal(false);
  errorUserExists = signal(false);
  errorInvalidUsername = signal(false); // New signal for invalid username (contains spaces)
  success = signal(false);

  // Registration form group with validators
  registerForm = new FormGroup({
    login: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(50),
        // Regex updated to disallow spaces: only allow a valid email pattern or a username without spaces.
        Validators.pattern('^[a-zA-Z0-9!$&*+=?^_`{|}~.-]+$|^[_.@A-Za-z0-9-]+$'),
      ],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(254), Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(4), Validators.maxLength(50)],
    }),
    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(4), Validators.maxLength(50)],
    }),
  });

  private readonly registerService = inject(RegisterService);

  ngAfterViewInit(): void {
    // Focus the login input element if it exists.
    if (this.login) {
      this.login.nativeElement.focus();
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  register(): void {
    // Reset all error signals before processing.
    this.doNotMatch.set(false);
    this.error.set(false);
    this.errorEmailExists.set(false);
    this.errorUserExists.set(false);
    this.errorInvalidUsername.set(false);

    const { login, email, password, confirmPassword } = this.registerForm.getRawValue();

    // Check if the username contains any space(s)
    if (/\s/.test(login)) {
      this.errorInvalidUsername.set(true);
      return;
    }

    // Check whether both password fields match
    if (password !== confirmPassword) {
      this.doNotMatch.set(true);
      return;
    }

    // Proceed with registration. Assuming the back-end sends a confirmation email on success.
    this.registerService.save({ login, email, password, langKey: 'en' }).subscribe({
      next: () => {
        // The back-end is expected to trigger an email to the user's email address here.
        this.success.set(true);
      },
      error: (response: HttpErrorResponse) => this.processError(response),
    });
  }

  private processError(response: HttpErrorResponse): void {
    if (response.status === 400 && response.error.type === LOGIN_ALREADY_USED_TYPE) {
      this.errorUserExists.set(true);
    } else if (response.status === 400 && response.error.type === EMAIL_ALREADY_USED_TYPE) {
      this.errorEmailExists.set(true);
    } else {
      this.error.set(true);
    }
  }
}
