import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  CommonModule
} from '@angular/common';

import {
  JobOpeningService,
  JobOpening
} from '../services/job-opening.service';


@Component({
  selector: 'app-job-details',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './job-details.html',

  styleUrl: './job-details.css'
})
export class JobDetailsComponent
  implements OnInit {

  job: JobOpening | null = null;

  isLoading = true;

  errorMessage = '';


  constructor(
    private route: ActivatedRoute,

    private router: Router,

    private jobOpeningService:
      JobOpeningService,

    private changeDetectorRef:
      ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.loadJobDetails();

  }


  loadJobDetails(): void {

    const jobId =
      this.route.snapshot.paramMap.get('id');


    if (!jobId) {

      this.job = null;

      this.isLoading = false;

      this.errorMessage =
        'Job information was not provided.';

      this.changeDetectorRef.detectChanges();

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';


    console.log(
      'Loading job details for ID:',
      jobId
    );


    this.jobOpeningService
      .getJobOpeningById(jobId)
      .subscribe({

        next: (data: JobOpening) => {

          console.log(
            'Job details received:',
            data
          );


          this.job = {
            ...data
          };


          this.isLoading = false;

          this.changeDetectorRef.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading job details:',
            error
          );


          this.job = null;

          this.isLoading = false;

          this.errorMessage =
            'Unable to load job opening information.';

          this.changeDetectorRef.detectChanges();

        }

      });

  }


  getRequiredSkills(): string[] {

    if (
      !this.job ||
      !this.job.requiredSkills
    ) {

      return [];

    }


    return this.job.requiredSkills
      .split(',')
      .map(
        skill => skill.trim()
      )
      .filter(
        skill => skill.length > 0
      );

  }


  getStatusClass(
    status: string
  ): string {

    const normalizedStatus =
      (status || '')
        .trim()
        .toLowerCase();


    if (
      normalizedStatus === 'open'
    ) {

      return 'open';

    }


    if (
      normalizedStatus === 'closed'
    ) {

      return 'closed';

    }


    return 'pending';

  }


  editJob(): void {

    if (!this.job) {

      return;

    }


    this.router.navigate([
      '/add-job-opening',
      this.job.id
    ]);

  }


  deleteJob(): void {

    if (!this.job) {

      return;

    }


    const confirmDelete =
      confirm(
        'Are you sure you want to delete "' +
        this.job.jobTitle +
        '"?'
      );


    if (!confirmDelete) {

      return;

    }


    this.isLoading = true;

    this.changeDetectorRef.detectChanges();


    this.jobOpeningService
      .deleteJobOpening(
        this.job.id
      )
      .subscribe({

        next: () => {

          this.isLoading = false;

          this.changeDetectorRef.detectChanges();


          alert(
            'Job opening deleted successfully!'
          );


          this.router.navigate([
            '/recruitment'
          ]);

        },


        error: (error) => {

          console.error(
            'Error deleting job opening:',
            error
          );


          this.isLoading = false;

          this.changeDetectorRef.detectChanges();


          alert(
            'Failed to delete job opening.'
          );

        }

      });

  }


  backToRecruitment(): void {

    this.router.navigate([
      '/recruitment'
    ]);

  }

}