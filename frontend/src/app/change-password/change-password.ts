import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router
} from '@angular/router';


@Component({
  selector: 'app-change-password',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './change-password.html',

  styleUrl: './change-password.css'
})
export class ChangePasswordComponent {

  currentPassword = '';

  newPassword = '';

  confirmPassword = '';


  isSaving = false;

  errorMessage = '';

  successMessage = '';


  constructor(
    private router: Router,

    private changeDetectorRef:
      ChangeDetectorRef
  ) {}


  changePassword(): void {

    if (this.isSaving) {
      return;
    }


    this.errorMessage = '';

    this.successMessage = '';


    if (!this.currentPassword.trim()) {

      this.errorMessage =
        'Please enter your current password.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (!this.newPassword.trim()) {

      this.errorMessage =
        'Please enter a new password.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (this.newPassword.length < 8) {

      this.errorMessage =
        'New password must contain at least 8 characters.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (!this.confirmPassword.trim()) {

      this.errorMessage =
        'Please confirm your new password.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (
      this.newPassword !==
      this.confirmPassword
    ) {

      this.errorMessage =
        'New password and confirmation password do not match.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (
      this.currentPassword ===
      this.newPassword
    ) {

      this.errorMessage =
        'New password must be different from your current password.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    this.isSaving = true;

    this.changeDetectorRef
      .detectChanges();


    /*
     * Password API integration can be connected here
     * when the backend password-change endpoint is added.
     *
     * For now, this simulates a successful save.
     */

    setTimeout(() => {

      this.isSaving = false;

      this.successMessage =
        'Password changed successfully!';

      this.currentPassword = '';

      this.newPassword = '';

      this.confirmPassword = '';

      this.changeDetectorRef
        .detectChanges();


      setTimeout(() => {

        this.router.navigate([
          '/settings'
        ]);

      }, 1000);

    }, 600);

  }


  cancel(): void {

    if (this.isSaving) {
      return;
    }

    this.router.navigate([
      '/settings'
    ]);

  }

}