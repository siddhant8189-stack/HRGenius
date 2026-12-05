import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import { CommonModule } from '@angular/common';

import {
  EmployeeService,
  Employee
} from '../services/employee.service';


@Component({
  selector: 'app-employee-details',

  standalone: true,

  imports: [
    RouterLink,
    CommonModule
  ],

  templateUrl: './employee-details.html',

  styleUrl: './employee-details.css'
})
export class EmployeeDetailsComponent implements OnInit {

  employee: Employee | null = null;

  isLoading = true;

  errorMessage = '';


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    const employeeId =
      this.route.snapshot.queryParamMap.get('id');

    if (!employeeId) {

      this.errorMessage =
        'Employee information was not provided.';

      this.isLoading = false;

      this.cdr.detectChanges();

      return;
    }

    this.loadEmployee(employeeId);
  }


  loadEmployee(id: string): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.employeeService
      .getEmployees()
      .subscribe({

        next: (employees: Employee[]) => {

          const foundEmployee =
            employees.find(
              employee =>
                employee.id === id
            );

          if (!foundEmployee) {

            this.employee = null;

            this.errorMessage =
              'Employee not found.';

          } else {

            this.employee =
              foundEmployee;
          }

          this.isLoading = false;

          this.cdr.detectChanges();
        },

        error: (error) => {

          console.error(
            'Error loading employee:',
            error
          );

          this.employee = null;

          this.errorMessage =
            'Unable to load employee information.';

          this.isLoading = false;

          this.cdr.detectChanges();
        }

      });
  }


  getInitials(name: string): string {

    if (!name) {
      return '';
    }

    const parts =
      name
        .trim()
        .split(/\s+/);

    if (parts.length === 1) {

      return parts[0]
        .substring(0, 2)
        .toUpperCase();
    }

    return (
      parts[0].charAt(0) +
      parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  }


  formatDate(date: string): string {

    if (!date) {
      return '—';
    }

    const parsedDate =
      new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      }
    );
  }


  isActive(status: string): boolean {

    return (
      status || ''
    )
      .trim()
      .toLowerCase() === 'active';
  }


  goBack(): void {

    this.router.navigate([
      '/employees'
    ]);
  }

}