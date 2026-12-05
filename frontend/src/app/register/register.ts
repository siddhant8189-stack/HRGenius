import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  HttpClient
} from '@angular/common/http';

import {
  Router
} from '@angular/router';


interface RegisterResponse {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}


@Component({
  selector: 'app-register',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './register.html',

  styleUrl: './register.css'
})
export class RegisterComponent {

  name = '';

  email = '';

  password = '';

  confirmPassword = '';

  errorMessage = '';

  successMessage = '';

  isLoading = false;


  constructor(
    private router: Router,
    private http: HttpClient,
    private changeDetectorRef: ChangeDetectorRef
  ) {}


  register(): void {

    if (this.isLoading) {
      return;
    }


    this.errorMessage = '';

    this.successMessage = '';


    // =========================
    // NAME VALIDATION
    // =========================

    const trimmedName =
      this.name.trim();

    if (!trimmedName) {

      this.errorMessage =
        'Please enter your name.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    if (trimmedName.length < 2) {

      this.errorMessage =
        'Name must contain at least 2 characters.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    // =========================
    // EMAIL VALIDATION
    // =========================

    const trimmedEmail =
      this.email.trim();

    if (!trimmedEmail) {

      this.errorMessage =
        'Please enter your email address.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {

      this.errorMessage =
        'Please enter a valid email address.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    // =========================
    // PASSWORD VALIDATION
    // =========================

    if (!this.password) {

      this.errorMessage =
        'Please enter a password.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    if (this.password.length < 8) {

      this.errorMessage =
        'Password must contain at least 8 characters.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    // =========================
    // CONFIRM PASSWORD
    // =========================

    if (!this.confirmPassword) {

      this.errorMessage =
        'Please confirm your password.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    if (
      this.password !==
      this.confirmPassword
    ) {

      this.errorMessage =
        'Passwords do not match.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    // =========================
    // START LOADING
    // =========================

    this.isLoading = true;

    this.changeDetectorRef.detectChanges();


    // =========================
    // CREATE ACCOUNT
    // =========================

    this.http.post<RegisterResponse>(
      'http://localhost:8080/api/auth/register',
      {
        name: trimmedName,
        email: trimmedEmail,
        password: this.password
      }
    ).subscribe({

      // =========================
      // SUCCESS
      // =========================

      next: (response: RegisterResponse) => {

        console.log(
          'Account created:',
          response
        );


        this.isLoading = false;

        this.successMessage =
          'Account created successfully! Please login.';


        // Clear password fields

        this.password = '';

        this.confirmPassword = '';


        this.changeDetectorRef.detectChanges();


        // Navigate to login

        setTimeout(() => {

          this.router.navigate([
            '/login'
          ]);

        }, 1500);

      },


      // =========================
      // ERROR
      // =========================

      error: (error) => {

        console.error(
          'Registration failed:',
          error
        );


        this.isLoading = false;


        if (error.status === 409) {

          this.errorMessage =
            'An account with this email already exists. Please login.';

        }

        else if (error.status === 400) {

          if (
            typeof error.error === 'string' &&
            error.error.trim()
          ) {

            this.errorMessage =
              error.error;

          } else {

            this.errorMessage =
              'Please check your information and try again.';

          }

        }

        else if (error.status === 0) {

          this.errorMessage =
            'Unable to connect to the server. Please make sure the backend is running.';

        }

        else {

          this.errorMessage =
            'Account creation failed. Please try again.';

        }


        this.changeDetectorRef.detectChanges();

      }

    });

  }


  // =========================
  // GO TO LOGIN
  // =========================

  goToLogin(): void {

    if (this.isLoading) {
      return;
    }

    this.router.navigate([
      '/login'
    ]);

  }


  // =========================
  // CLEAR MESSAGES
  // =========================

  clearMessages(): void {

    if (
      !this.errorMessage &&
      !this.successMessage
    ) {
      return;
    }

    this.errorMessage = '';

    this.successMessage = '';

  }

}