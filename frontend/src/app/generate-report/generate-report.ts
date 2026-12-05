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
  CommonModule
} from '@angular/common';

import {
  ReportService,
  Report
} from '../services/report.service';


@Component({
  selector: 'app-generate-report',

  standalone: true,

  imports: [
    FormsModule,
    CommonModule
  ],

  templateUrl: './generate-report.html',

  styleUrl: './generate-report.css'
})
export class GenerateReportComponent
  implements OnInit {


  report: Report = {

    id: '',

    reportName: '',

    reportType: '',

    generatedBy: '',

    generatedDate: '',

    status: 'Completed',

    description: ''

  };


  isEditMode = false;

  isLoading = false;

  errorMessage = '';

  reportId = '';


  constructor(

    private reportService:
      ReportService,

    private router:
      Router,

    private activatedRoute:
      ActivatedRoute,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.reportId =
      this.activatedRoute
        .snapshot
        .paramMap
        .get('id') || '';


    if (this.reportId) {

      this.isEditMode = true;

      this.loadReport();

    } else {

      this.isEditMode = false;

      this.setCurrentDate();

    }

  }


  setCurrentDate(): void {

    const today =
      new Date();


    const year =
      today.getFullYear();


    const month =
      String(
        today.getMonth() + 1
      ).padStart(2, '0');


    const day =
      String(
        today.getDate()
      ).padStart(2, '0');


    this.report.generatedDate =
      `${year}-${month}-${day}`;

  }


  loadReport(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.reportService
      .getReportById(this.reportId)
      .subscribe({

        next: (
          data: Report
        ) => {

          console.log(
            'Report received:',
            data
          );


          this.report = {
            ...data
          };


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading report:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to load report.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  validateReport(): boolean {

    this.errorMessage = '';


    if (
      !this.report.reportName ||
      !this.report.reportName.trim()
    ) {

      this.errorMessage =
        'Please enter the report name.';

      return false;

    }


    if (
      !this.report.reportType ||
      !this.report.reportType.trim()
    ) {

      this.errorMessage =
        'Please select a report type.';

      return false;

    }


    if (
      !this.report.generatedBy ||
      !this.report.generatedBy.trim()
    ) {

      this.errorMessage =
        'Please enter who generated the report.';

      return false;

    }


    if (
      !this.report.generatedDate ||
      !this.report.generatedDate.trim()
    ) {

      this.errorMessage =
        'Please select the generated date.';

      return false;

    }


    if (
      !this.report.status ||
      !this.report.status.trim()
    ) {

      this.errorMessage =
        'Please select a report status.';

      return false;

    }


    return true;

  }


  saveReport(): void {

    if (this.isLoading) {

      return;

    }


    if (!this.validateReport()) {

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    if (this.isEditMode) {

      this.updateReport();

    } else {

      this.createReport();

    }

  }


  createReport(): void {

    this.reportService
      .addReport(this.report)
      .subscribe({

        next: (
          data: Report
        ) => {

          console.log(
            'Report created:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Report generated successfully!'
          );


          this.router.navigate([
            '/reports'
          ]);

        },


        error: (error) => {

          console.error(
            'Error creating report:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to generate report. Please try again.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  updateReport(): void {

    this.reportService
      .updateReport(
        this.reportId,
        this.report
      )
      .subscribe({

        next: (
          data: Report
        ) => {

          console.log(
            'Report updated:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Report updated successfully!'
          );


          this.router.navigate([
            '/reports'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating report:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to update report. Please try again.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  deleteReport(): void {

    if (
      !this.reportId ||
      !this.isEditMode ||
      this.isLoading
    ) {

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
      .deleteReport(this.reportId)
      .subscribe({

        next: () => {

          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Report deleted successfully!'
          );


          this.router.navigate([
            '/reports'
          ]);

        },


        error: (error) => {

          console.error(
            'Error deleting report:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to delete report. Please try again.';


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
      '/reports'
    ]);

  }

}