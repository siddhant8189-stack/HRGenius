import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  Router,
  RouterLink
} from '@angular/router';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  JobOpeningService,
  JobOpening
} from '../services/job-opening.service';


@Component({
  selector: 'app-recruitment',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule,
    FormsModule
  ],

  templateUrl: './recruitment.html',

  styleUrl: './recruitment.css'
})
export class RecruitmentComponent
  implements OnInit {


  jobOpenings: JobOpening[] = [];

  searchText = '';

  selectedStatus = 'All Status';

  isLoading = true;

  errorMessage = '';


  constructor(
    private router: Router,

    private jobOpeningService:
      JobOpeningService,

    private changeDetectorRef:
      ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.loadJobOpenings();

  }


  loadJobOpenings(): void {

    this.isLoading = true;

    this.errorMessage = '';


    this.jobOpeningService
      .getJobOpenings()
      .subscribe({

        next: (data: JobOpening[]) => {

          console.log(
            'Job openings received from backend:',
            data
          );

          this.jobOpenings =
            data || [];

          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading job openings:',
            error
          );

          this.jobOpenings = [];

          this.isLoading = false;

          this.errorMessage =
            'Failed to load job openings.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  get filteredJobOpenings(): JobOpening[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.jobOpenings.filter(
      (job: JobOpening) => {

        const matchesSearch =

          search === '' ||

          (job.id || '')
            .toLowerCase()
            .includes(search) ||

          (job.jobTitle || '')
            .toLowerCase()
            .includes(search) ||

          (job.department || '')
            .toLowerCase()
            .includes(search) ||

          (job.location || '')
            .toLowerCase()
            .includes(search) ||

          (job.employmentType || '')
            .toLowerCase()
            .includes(search);


        const matchesStatus =

          this.selectedStatus ===
            'All Status' ||

          (job.status || '') ===
            this.selectedStatus;


        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );

  }


  editJobOpening(
    job: JobOpening
  ): void {

    console.log(
      'Editing job opening:',
      job
    );


    this.router.navigate([
      '/add-job-opening',
      job.id
    ]);

  }


  deleteJobOpening(
    job: JobOpening
  ): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete the "' +
        job.jobTitle +
        '" job opening?'
      );


    if (!confirmDelete) {

      return;

    }


    this.jobOpeningService
      .deleteJobOpening(job.id)
      .subscribe({

        next: () => {

          this.jobOpenings =
            this.jobOpenings.filter(
              item =>
                item.id !== job.id
            );


          this.changeDetectorRef
            .detectChanges();


          alert(
            'Job opening deleted successfully!'
          );

        },


        error: (error) => {

          console.error(
            'Error deleting job opening:',
            error
          );


          alert(
            'Failed to delete job opening.'
          );

        }

      });

  }

}