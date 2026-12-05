import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { FormsModule } from '@angular/forms';

import {
  JobOpeningService,
  JobOpening
} from '../services/job-opening.service';


@Component({
  selector: 'app-add-job-opening',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-job-opening.html',
  styleUrl: './add-job-opening.css'
})
export class AddJobOpeningComponent implements OnInit {

  jobOpening: JobOpening = {
    id: '',
    jobTitle: '',
    department: 'IT',
    location: '',
    employmentType: 'Full Time',
    experience: '',
    salary: '',
    description: '',
    status: 'Open',
    vacancies: 1,
    applicationDeadline: '',
    requiredSkills: ''
  };

  isEditMode = false;

  isLoading = false;

  jobId = '';


  constructor(
    private router: Router,

    private route: ActivatedRoute,

    private jobOpeningService:
      JobOpeningService,

    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.jobId =
      this.route.snapshot.paramMap.get('id') || '';


    if (this.jobId) {

      this.isEditMode = true;

      this.loadJobForEdit();

    }

  }


  loadJobForEdit(): void {

    this.isLoading = true;

    this.cdr.detectChanges();


    this.jobOpeningService
      .getJobOpeningById(this.jobId)
      .subscribe({

        next: (data: JobOpening) => {

          console.log(
            'Job loaded for editing:',
            data
          );


          this.jobOpening = {
            ...data
          };


          this.isLoading = false;

          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading job for editing:',
            error
          );


          this.isLoading = false;

          this.cdr.detectChanges();


          alert(
            'Failed to load job opening.'
          );


          this.router.navigate([
            '/recruitment'
          ]);

        }

      });

  }


  saveJob(): void {

    if (this.isLoading) {

      return;

    }


    this.isLoading = true;

    this.cdr.detectChanges();


    if (this.isEditMode) {

      this.updateJob();

      return;

    }


    this.addJob();

  }


  addJob(): void {

    this.jobOpeningService
      .addJobOpening(
        this.jobOpening
      )
      .subscribe({

        next: (data: JobOpening) => {

          console.log(
            'Job opening added:',
            data
          );


          this.isLoading = false;

          this.cdr.detectChanges();


          alert(
            'Job opening added successfully!'
          );


          this.router.navigate([
            '/recruitment'
          ]);

        },


        error: (error) => {

          console.error(
            'Error adding job opening:',
            error
          );


          this.isLoading = false;

          this.cdr.detectChanges();


          alert(
            'Failed to add job opening.'
          );

        }

      });

  }


  updateJob(): void {

    this.jobOpeningService
      .updateJobOpening(
        this.jobId,
        this.jobOpening
      )
      .subscribe({

        next: (data: JobOpening) => {

          console.log(
            'Job opening updated:',
            data
          );


          this.isLoading = false;

          this.cdr.detectChanges();


          alert(
            'Job opening updated successfully!'
          );


          this.router.navigate([
            '/job-details',
            this.jobId
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating job opening:',
            error
          );


          this.isLoading = false;

          this.cdr.detectChanges();


          alert(
            'Failed to update job opening.'
          );

        }

      });

  }


  cancel(): void {

    if (this.isLoading) {

      return;

    }


    if (this.isEditMode) {

      this.router.navigate([
        '/job-details',
        this.jobId
      ]);

      return;

    }


    this.router.navigate([
      '/recruitment'
    ]);

  }

}