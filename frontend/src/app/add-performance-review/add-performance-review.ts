import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  FormsModule
} from '@angular/forms';

import {
  PerformanceService,
  PerformanceReview
} from '../services/performance.service';


@Component({
  selector: 'app-add-performance-review',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './add-performance-review.html',

  styleUrl: './add-performance-review.css'
})
export class AddPerformanceReviewComponent
  implements OnInit {


  performance: PerformanceReview = {

    id: '',

    employeeId: '',

    employeeName: '',

    department: '',

    reviewPeriod: '',

    rating: 0,

    reviewer: '',

    status: 'Pending',

    comments: ''

  };


  isEditMode = false;

  reviewId = '';

  isLoading = false;

  errorMessage = '';


  employeeNames: {
    [key: string]: string
  } = {

    EMP001: 'Aditya Sharma',

    EMP002: 'Rahul Kumar',

    EMP003: 'Priya Singh',

    EMP004: 'Ananya Mehta',

    EMP005: 'Vikas Gupta'

  };


  constructor(

    private performanceService:
      PerformanceService,

    private router:
      Router,

    private activatedRoute:
      ActivatedRoute,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.reviewId =
      this.activatedRoute
        .snapshot
        .paramMap
        .get('id') || '';


    if (this.reviewId) {

      this.isEditMode = true;

      this.loadPerformanceReview();

    }

  }


  loadPerformanceReview(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.performanceService
      .getPerformanceById(this.reviewId)
      .subscribe({

        next: (
          data: PerformanceReview
        ) => {

          console.log(
            'Performance review received:',
            data
          );


          this.performance = {

            id: data.id,

            employeeId:
              data.employeeId || '',

            employeeName:
              data.employeeName || '',

            department:
              data.department || '',

            reviewPeriod:
              data.reviewPeriod || '',

            rating:
              Number(data.rating || 0),

            reviewer:
              data.reviewer || '',

            status:
              data.status || 'Pending',

            comments:
              data.comments || ''

          };


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading performance review:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to load performance review.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  onEmployeeChange(): void {

    const employeeId =
      this.performance.employeeId;


    this.performance.employeeName =
      this.employeeNames[employeeId] || '';


    this.changeDetectorRef
      .detectChanges();

  }


  validateReview(): boolean {

    this.errorMessage = '';


    if (
      !this.performance.employeeId ||
      !this.performance.employeeId.trim()
    ) {

      this.errorMessage =
        'Please select an Employee ID.';

      return false;

    }


    if (
      !this.performance.employeeName ||
      !this.performance.employeeName.trim()
    ) {

      this.errorMessage =
        'Employee name could not be determined.';

      return false;

    }


    if (
      !this.performance.department ||
      !this.performance.department.trim()
    ) {

      this.errorMessage =
        'Please select a department.';

      return false;

    }


    if (
      !this.performance.reviewPeriod ||
      !this.performance.reviewPeriod.trim()
    ) {

      this.errorMessage =
        'Please select a review period.';

      return false;

    }


    if (
      !this.performance.reviewer ||
      !this.performance.reviewer.trim()
    ) {

      this.errorMessage =
        'Please enter the reviewer name.';

      return false;

    }


    const rating =
      Number(this.performance.rating || 0);


    if (rating < 0) {

      this.errorMessage =
        'Rating cannot be negative.';

      return false;

    }


    if (rating > 5) {

      this.errorMessage =
        'Rating cannot be greater than 5.';

      return false;

    }


    return true;

  }


  saveReview(): void {

    if (this.isLoading) {

      return;

    }


    if (!this.validateReview()) {

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    this.performance.rating =
      Number(this.performance.rating || 0);


    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    if (this.isEditMode) {

      this.updateReview();

    } else {

      this.createReview();

    }

  }


  createReview(): void {

    this.performanceService
      .addPerformance(
        this.performance
      )
      .subscribe({

        next: (
          data: PerformanceReview
        ) => {

          console.log(
            'Performance review created:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Performance review added successfully!'
          );


          this.router.navigate([
            '/performance'
          ]);

        },


        error: (error) => {

          console.error(
            'Error creating performance review:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to add performance review. Please try again.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  updateReview(): void {

    this.performanceService
      .updatePerformance(

        this.reviewId,

        this.performance

      )
      .subscribe({

        next: (
          data: PerformanceReview
        ) => {

          console.log(
            'Performance review updated:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Performance review updated successfully!'
          );


          this.router.navigate([
            '/performance'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating performance review:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to update performance review. Please try again.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  cancel(): void {

    if (this.isLoading) {

      return;

    }


    this.router.navigate([
      '/performance'
    ]);

  }

}