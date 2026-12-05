import {
  ChangeDetectorRef,
  Component
} from '@angular/core';

import {
  RouterLink
} from '@angular/router';

import {
  FormsModule
} from '@angular/forms';


@Component({
  selector: 'app-settings',

  standalone: true,

  imports: [
    RouterLink,
    FormsModule
  ],

  templateUrl: './settings.html',

  styleUrl: './settings.css'
})
export class SettingsComponent {

  emailNotifications = true;

  leaveNotifications = true;

  payrollNotifications = true;


  profileName = 'HR Genius Admin';

  profileEmail = 'admin@hrgenius.com';

  profileRole = 'Administrator';


  companyName = 'HR Genius';

  companyEmail = 'admin@hrgenius.com';

  companyPhone = '';

  companyAddress = '';


  isSavingProfile = false;

  isSavingCompany = false;

  successMessage = '';

  errorMessage = '';


  constructor(
    private changeDetectorRef:
      ChangeDetectorRef
  ) {}


  saveProfile(): void {

    if (this.isSavingProfile) {
      return;
    }


    this.successMessage = '';

    this.errorMessage = '';


    if (!this.profileName.trim()) {

      this.errorMessage =
        'Please enter your name.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (!this.profileEmail.trim()) {

      this.errorMessage =
        'Please enter your email address.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    this.isSavingProfile = true;

    this.changeDetectorRef
      .detectChanges();


    setTimeout(() => {

      this.isSavingProfile = false;

      this.successMessage =
        'Profile settings saved successfully!';

      this.changeDetectorRef
        .detectChanges();


      setTimeout(() => {

        this.successMessage = '';

        this.changeDetectorRef
          .detectChanges();

      }, 3000);

    }, 500);

  }


  saveCompanyInformation(): void {

    if (this.isSavingCompany) {
      return;
    }


    this.successMessage = '';

    this.errorMessage = '';


    if (!this.companyName.trim()) {

      this.errorMessage =
        'Please enter the company name.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    if (!this.companyEmail.trim()) {

      this.errorMessage =
        'Please enter the company email address.';

      this.changeDetectorRef
        .detectChanges();

      return;
    }


    this.isSavingCompany = true;

    this.changeDetectorRef
      .detectChanges();


    setTimeout(() => {

      this.isSavingCompany = false;

      this.successMessage =
        'Company information saved successfully!';

      this.changeDetectorRef
        .detectChanges();


      setTimeout(() => {

        this.successMessage = '';

        this.changeDetectorRef
          .detectChanges();

      }, 3000);

    }, 500);

  }


  resetMessages(): void {

    this.successMessage = '';

    this.errorMessage = '';

  }

}