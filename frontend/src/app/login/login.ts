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


interface LoginResponse {
  id?: string;
  email?: string;
  name?: string;
  role?: string;
}


@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './login.html',

  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';

  password = '';

  errorMessage = '';

  isLoading = false;


  constructor(
    private router: Router,
    private http: HttpClient,
    private changeDetectorRef: ChangeDetectorRef
  ) {}


  login(): void {

    if (this.isLoading) {
      return;
    }


    this.errorMessage = '';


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


    // =========================
    // BASIC EMAIL VALIDATION
    // =========================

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

    if (!this.password.trim()) {

      this.errorMessage =
        'Please enter your password.';

      this.changeDetectorRef.detectChanges();

      return;
    }


    // =========================
    // START LOADING
    // =========================

    this.isLoading = true;

    this.changeDetectorRef.detectChanges();


    // =========================
    // BACKEND LOGIN
    // =========================

    this.http.post<LoginResponse>(
      'http://localhost:8080/api/auth/login',
      {
        email: trimmedEmail,
        password: this.password
      }
    ).subscribe({

      // =========================
      // LOGIN SUCCESS
      // =========================

      next: (response: LoginResponse) => {

        console.log(
          'Login successful:',
          response
        );


        this.isLoading = false;


        // Store authentication state

        localStorage.setItem(
          'loggedIn',
          'true'
        );


        // Store logged-in user

        localStorage.setItem(
          'loggedInUser',
          JSON.stringify(response)
        );


        this.changeDetectorRef.detectChanges();


        // Open dashboard

        this.router.navigate([
          '/dashboard'
        ]);

      },


      // =========================
      // LOGIN ERROR
      // =========================

      error: (error) => {

        console.error(
          'Login API error:',
          error
        );


        this.isLoading = false;


        if (
          error.status === 401 ||
          error.status === 403
        ) {

          this.errorMessage =
            'Invalid email or password.';

        }

        else if (
          error.status === 0
        ) {

          this.errorMessage =
            'Unable to connect to the server. Please make sure the backend is running.';

        }

        else {

          this.errorMessage =
            'Login failed. Please try again.';

        }


        this.changeDetectorRef.detectChanges();

      }

    });

  }


  // =========================
  // CLEAR ERROR
  // =========================

  clearError(): void {

    if (!this.errorMessage) {
      return;
    }

    this.errorMessage = '';

    this.changeDetectorRef.detectChanges();

  }

}