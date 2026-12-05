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
  ReportService,
  Report
} from '../services/report.service';


@Component({
  selector: 'app-reports',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule
  ],

  templateUrl: './reports.html',

  styleUrl: './reports.css'
})
export class ReportsComponent
  implements OnInit {


  selectedType = 'All';

  reportData: Report[] = [];

  isLoading = true;

  errorMessage = '';


  constructor(

    private reportService:
      ReportService,

    private changeDetectorRef:
      ChangeDetectorRef,

    private router:
      Router

  ) {}


  ngOnInit(): void {

    this.loadReports();

  }


  loadReports(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.reportService
      .getReports()
      .subscribe({

        next: (
          data: Report[]
        ) => {

          console.log(
            'Reports data received:',
            data
          );


          this.reportData =
            data || [];


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading reports:',
            error
          );


          this.reportData = [];

          this.isLoading = false;

          this.errorMessage =
            'Failed to load reports.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  retryLoading(): void {

    this.loadReports();

  }


  get filteredReports(): Report[] {

    if (
      this.selectedType === 'All'
    ) {

      return this.reportData;

    }


    return this.reportData.filter(

      report =>

        (report.reportType || '')
          .toLowerCase() ===
        this.selectedType.toLowerCase()

    );

  }


  filterReports(
    type: string
  ): void {

    this.selectedType = type;

  }


  getTotalCount(): number {

    return this.reportData.length;

  }


  getCompletedCount(): number {

    return this.reportData.filter(

      report =>

        (report.status || '')
          .toLowerCase() ===
        'completed'

    ).length;

  }


  getPendingCount(): number {

    return this.reportData.filter(

      report =>

        (report.status || '')
          .toLowerCase() ===
        'pending'

    ).length;

  }


  getReportTypesCount(): number {

    const reportTypes =
      this.reportData

        .map(
          report =>
            (report.reportType || '').trim()
        )

        .filter(
          type =>
            type.length > 0
        );


    return new Set(
      reportTypes.map(
        type => type.toLowerCase()
      )
    ).size;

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
      'failed'
    ) {

      return 'failed';

    }


    if (
      normalizedStatus ===
      'in progress'
    ) {

      return 'in-progress';

    }


    return 'default';

  }


  editReport(
    id: string
  ): void {

    if (!id) {

      return;

    }


    this.router.navigate([
      '/generate-report',
      id
    ]);

  }


  deleteReport(
    id: string
  ): void {

    if (!id) {

      this.errorMessage =
        'Report ID is missing.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    const confirmed =
      confirm(
        'Are you sure you want to delete this report?'
      );


    if (!confirmed) {

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.reportService
      .deleteReport(id)
      .subscribe({

        next: () => {

          console.log(
            'Report deleted:',
            id
          );


          alert(
            'Report deleted successfully!'
          );


          this.loadReports();

        },


        error: (error) => {

          console.error(
            'Error deleting report:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to delete report.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  refreshReports(): void {

    this.loadReports();

  }

}