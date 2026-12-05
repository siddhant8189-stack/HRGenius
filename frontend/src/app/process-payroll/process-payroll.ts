import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  Router,
  ActivatedRoute
} from '@angular/router';

import {
  PayrollService,
  Payroll
} from '../services/payroll.service';


interface EmployeeOption {
  id: string;
  name: string;
}


@Component({
  selector: 'app-process-payroll',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './process-payroll.html',

  styleUrl: './process-payroll.css'
})
export class ProcessPayrollComponent
  implements OnInit {


  isEditMode = false;

  payrollId = '';

  isLoading = false;

  errorMessage = '';


  employees: EmployeeOption[] = [

    {
      id: 'EMP001',
      name: 'Aditya Sharma'
    },

    {
      id: 'EMP002',
      name: 'Rahul Kumar'
    },

    {
      id: 'EMP003',
      name: 'Priya Singh'
    },

    {
      id: 'EMP004',
      name: 'Ananya Mehta'
    }

  ];


  payroll: Payroll = {

    id: '',

    employeeId: '',

    employeeName: '',

    payPeriod: '',

    basicSalary: 0,

    allowances: 0,

    deductions: 0,

    netSalary: 0,

    paymentDate: '',

    status: 'Pending'

  };


  constructor(

    private payrollService:
      PayrollService,

    private router:
      Router,

    private activatedRoute:
      ActivatedRoute,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.payrollId =
      this.activatedRoute
        .snapshot
        .paramMap
        .get('id') || '';


    if (this.payrollId) {

      this.isEditMode = true;

      this.loadPayroll();

    } else {

      this.setDefaultValues();

    }

  }


  setDefaultValues(): void {

    const today =
      new Date()
        .toISOString()
        .split('T')[0];


    this.payroll.paymentDate =
      today;

  }


  loadPayroll(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.payrollService
      .getPayrollById(this.payrollId)
      .subscribe({

        next: (data: Payroll) => {

          console.log(
            'Payroll record loaded:',
            data
          );


          this.payroll = {
            ...data
          };


          this.updateEmployeeName(
            this.payroll.employeeId
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading payroll:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to load payroll record.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  onEmployeeChange(
    employeeId: string
  ): void {

    this.updateEmployeeName(
      employeeId
    );

  }


  private updateEmployeeName(
    employeeId: string
  ): void {

    const employee =
      this.employees.find(
        item =>
          item.id === employeeId
      );


    if (employee) {

      this.payroll.employeeName =
        employee.name;

    } else {

      this.payroll.employeeName =
        '';

    }

  }


  calculateNetSalary(): void {

    const basicSalary =
      Number(
        this.payroll.basicSalary || 0
      );


    const allowances =
      Number(
        this.payroll.allowances || 0
      );


    const deductions =
      Number(
        this.payroll.deductions || 0
      );


    this.payroll.netSalary =
      basicSalary +
      allowances -
      deductions;

  }


  validatePayroll(): boolean {

    this.errorMessage = '';


    if (
      !this.payroll.employeeId ||
      !this.payroll.employeeId.trim()
    ) {

      this.errorMessage =
        'Please select an employee.';

      return false;

    }


    if (
      !this.payroll.employeeName ||
      !this.payroll.employeeName.trim()
    ) {

      this.errorMessage =
        'Employee name is required.';

      return false;

    }


    if (
      !this.payroll.payPeriod ||
      !this.payroll.payPeriod.trim()
    ) {

      this.errorMessage =
        'Please enter the pay period.';

      return false;

    }


    if (
      Number(this.payroll.basicSalary) < 0
    ) {

      this.errorMessage =
        'Basic salary cannot be negative.';

      return false;

    }


    if (
      Number(this.payroll.allowances) < 0
    ) {

      this.errorMessage =
        'Allowances cannot be negative.';

      return false;

    }


    if (
      Number(this.payroll.deductions) < 0
    ) {

      this.errorMessage =
        'Deductions cannot be negative.';

      return false;

    }


    if (
      Number(this.payroll.deductions) >
      (
        Number(this.payroll.basicSalary) +
        Number(this.payroll.allowances)
      )
    ) {

      this.errorMessage =
        'Deductions cannot be greater than the total earnings.';

      return false;

    }


    if (
      !this.payroll.paymentDate
    ) {

      this.errorMessage =
        'Please select a payment date.';

      return false;

    }


    return true;

  }


  processPayroll(): void {

    if (this.isLoading) {

      return;

    }


    this.calculateNetSalary();


    if (!this.validatePayroll()) {

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    if (this.isEditMode) {

      this.updatePayroll();

    } else {

      this.createPayroll();

    }

  }


  createPayroll(): void {

    this.payrollService
      .addPayroll(this.payroll)
      .subscribe({

        next: (data: Payroll) => {

          console.log(
            'Payroll created:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Payroll processed successfully!'
          );


          this.router.navigate([
            '/payroll'
          ]);

        },


        error: (error) => {

          console.error(
            'Error creating payroll:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to process payroll. Please try again.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  updatePayroll(): void {

    this.payrollService
      .updatePayroll(
        this.payrollId,
        this.payroll
      )
      .subscribe({

        next: (data: Payroll) => {

          console.log(
            'Payroll updated:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Payroll updated successfully!'
          );


          this.router.navigate([
            '/payroll'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating payroll:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to update payroll. Please try again.';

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
      '/payroll'
    ]);

  }

}