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
  FormsModule
} from '@angular/forms';

import {
  PayrollService,
  Payroll
} from '../services/payroll.service';


@Component({
  selector: 'app-payroll',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule,
    FormsModule
  ],

  templateUrl: './payroll.html',

  styleUrl: './payroll.css'
})
export class PayrollComponent
  implements OnInit {


  selectedStatus = 'All';

  searchText = '';

  payrollData: Payroll[] = [];

  isLoading = true;

  errorMessage = '';


  constructor(

    private payrollService:
      PayrollService,

    private changeDetectorRef:
      ChangeDetectorRef,

    private router: Router

  ) {}


  ngOnInit(): void {

    this.loadPayrolls();

  }


  loadPayrolls(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.payrollService
      .getPayrolls()
      .subscribe({

        next: (data: Payroll[]) => {

          console.log(
            'Payroll data received:',
            data
          );


          this.payrollData =
            data || [];

          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading payroll data:',
            error
          );


          this.payrollData = [];

          this.isLoading = false;

          this.errorMessage =
            'Failed to load payroll data.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  get filteredPayroll(): Payroll[] {

    const search =
      this.searchText
        .trim()
        .toLowerCase();


    return this.payrollData.filter(
      payroll => {

        const matchesSearch =
          search === '' ||

          (payroll.id || '')
            .toLowerCase()
            .includes(search) ||

          (payroll.employeeId || '')
            .toLowerCase()
            .includes(search) ||

          (payroll.employeeName || '')
            .toLowerCase()
            .includes(search) ||

          (payroll.status || '')
            .toLowerCase()
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'All' ||

          (payroll.status || '')
            .toLowerCase() ===
          this.selectedStatus.toLowerCase();


        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );

  }


  filterPayroll(
    status: string
  ): void {

    this.selectedStatus = status;

  }


  getTotalCount(): number {

    return this.payrollData.length;

  }


  getProcessedCount(): number {

    return this.payrollData.filter(
      payroll =>
        (payroll.status || '')
          .toLowerCase() ===
        'processed'
    ).length;

  }


  getPendingCount(): number {

    return this.payrollData.filter(
      payroll =>
        (payroll.status || '')
          .toLowerCase() ===
        'pending'
    ).length;

  }


  getTotalNetSalary(): number {

    return this.payrollData.reduce(
      (total, payroll) =>
        total +
        Number(payroll.netSalary || 0),

      0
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
      normalizedStatus ===
      'processed'
    ) {

      return 'processed';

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


    return 'default';

  }


  editPayroll(
    id: string
  ): void {

    this.router.navigate([
      '/process-payroll',
      id
    ]);

  }


  deletePayroll(
    id: string
  ): void {

    const confirmed =
      confirm(
        'Are you sure you want to delete this payroll record?'
      );


    if (!confirmed) {

      return;

    }


    this.isLoading = true;

    this.changeDetectorRef
      .detectChanges();


    this.payrollService
      .deletePayroll(id)
      .subscribe({

        next: () => {

          alert(
            'Payroll record deleted successfully.'
          );


          this.loadPayrolls();

        },


        error: (error) => {

          console.error(
            'Error deleting payroll:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to delete payroll record.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  refreshPayrolls(): void {

    this.loadPayrolls();

  }

}