import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  CommonModule
} from '@angular/common';

import {
  PerformanceService,
  PerformanceReview
} from '../services/performance.service';


@Component({
  selector: 'app-performance',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule
  ],

  templateUrl: './performance.html',

  styleUrl: './performance.css'
})
export class PerformanceComponent
  implements OnInit {


  selectedStatus = 'All';

  performanceData: PerformanceReview[] = [];

  isLoading = true;

  errorMessage = '';


  constructor(
    private performanceService:
      PerformanceService,

    private changeDetectorRef:
      ChangeDetectorRef,

    private router:
      Router
  ) {}


  ngOnInit(): void {

    this.loadPerformances();

  }


  loadPerformances(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.performanceService
      .getPerformances()
      .subscribe({

        next: (
          data: PerformanceReview[]
        ) => {

          console.log(
            'Performance data received:',
            data
          );


          this.performanceData =
            data || [];


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading performance data:',
            error
          );


          this.performanceData = [];

          this.isLoading = false;

          this.errorMessage =
            'Failed to load performance data.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  retryLoading(): void {

    this.loadPerformances();

  }


  get filteredPerformance():
    PerformanceReview[] {

    if (
      this.selectedStatus === 'All'
    ) {

      return this.performanceData;

    }


    return this.performanceData.filter(

      performance =>

        (performance.status || '')
          .toLowerCase() ===
        this.selectedStatus.toLowerCase()

    );

  }


  filterPerformance(
    status: string
  ): void {

    this.selectedStatus = status;

  }


  getTotalCount(): number {

    return this.performanceData.length;

  }


  getCompletedCount(): number {

    return this.performanceData.filter(

      performance =>

        (performance.status || '')
          .toLowerCase() ===
        'completed'

    ).length;

  }


  getPendingCount(): number {

    return this.performanceData.filter(

      performance =>

        (performance.status || '')
          .toLowerCase() ===
        'pending'

    ).length;

  }


  getAverageRating(): string {

    const ratedReviews =
      this.performanceData.filter(

        performance =>

          Number(performance.rating || 0) > 0

      );


    if (
      ratedReviews.length === 0
    ) {

      return '0.0';

    }


    const totalRating =
      ratedReviews.reduce(

        (
          total,
          performance
        ) =>

          total +
          Number(performance.rating || 0),

        0

      );


    const average =
      totalRating /
      ratedReviews.length;


    return average.toFixed(1);

  }


  getStatusClass(
    status: string
  ): string {

    const normalizedStatus =
      (status || '')
        .trim()
        .toLowerCase();


    if (
      normalizedStatus ===
      'completed'
    ) {

      return 'completed';

    }


    if (
      normalizedStatus ===
      'pending'
    ) {

      return 'pending';

    }


    if (
      normalizedStatus ===
      'in progress'
    ) {

      return 'in-progress';

    }


    return 'default';

  }


  editPerformance(
    id: string
  ): void {

    if (!id) {

      return;

    }


    this.router.navigate([
      '/add-performance-review',
      id
    ]);

  }


  deletePerformance(
    id: string
  ): void {

    if (!id) {

      this.errorMessage =
        'Performance review ID is missing.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    const confirmed =
      confirm(
        'Are you sure you want to delete this performance review?'
      );


    if (!confirmed) {

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.performanceService
      .deletePerformance(id)
      .subscribe({

        next: () => {

          console.log(
            'Performance review deleted:',
            id
          );


          alert(
            'Performance review deleted successfully!'
          );


          this.loadPerformances();

        },


        error: (error) => {

          console.error(
            'Error deleting performance review:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to delete performance review.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }

}