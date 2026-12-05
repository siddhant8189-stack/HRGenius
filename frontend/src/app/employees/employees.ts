import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  Router,
  RouterLink
} from '@angular/router';

import { FormsModule } from '@angular/forms';

import { CommonModule } from '@angular/common';

import {
  EmployeeService,
  Employee
} from '../services/employee.service';


@Component({
  selector: 'app-employees',

  standalone: true,

  imports: [
    RouterLink,
    FormsModule,
    CommonModule
  ],

  templateUrl: './employees.html',

  styleUrl: './employees.css'
})
export class EmployeesComponent implements OnInit {

  searchText = '';

  employees: Employee[] = [];

  isLoading = true;

  errorMessage = '';


  constructor(
    private router: Router,

    private employeeService: EmployeeService,

    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.loadEmployees();

  }


  loadEmployees(): void {

    this.isLoading = true;

    this.errorMessage = '';


    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: Employee[]) => {

          console.log(
            'Employee data received from backend:',
            data
          );

          this.employees =
            data || [];

          this.isLoading = false;

          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading employees:',
            error
          );

          this.employees = [];

          this.isLoading = false;

          this.errorMessage =
            'Failed to load employees.';

          this.cdr.detectChanges();

        }

      });

  }


  get filteredEmployees(): Employee[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    if (search === '') {

      return this.employees;

    }


    return this.employees.filter(
      employee =>

        (employee.id || '')
          .toLowerCase()
          .includes(search) ||

        (employee.name || '')
          .toLowerCase()
          .includes(search) ||

        (employee.email || '')
          .toLowerCase()
          .includes(search) ||

        (employee.department || '')
          .toLowerCase()
          .includes(search) ||

        (employee.position || '')
          .toLowerCase()
          .includes(search) ||

        (employee.status || '')
          .toLowerCase()
          .includes(search)

    );

  }


  editEmployee(
    employee: Employee
  ): void {

    console.log(
      'Editing employee:',
      employee
    );


    this.router.navigate(
      [
        '/add-employee',
        employee.id
      ]
    );

  }


  deleteEmployee(
    employee: Employee
  ): void {

    const confirmDelete =
      confirm(
        'Are you sure you want to delete ' +
        employee.name +
        '?'
      );


    if (!confirmDelete) {

      return;

    }


    this.employeeService
      .deleteEmployee(
        employee.id
      )
      .subscribe({

        next: () => {

          this.employees =
            this.employees.filter(
              emp =>
                emp.id !== employee.id
            );


          this.cdr.detectChanges();


          alert(
            'Employee deleted successfully!'
          );

        },


        error: (error) => {

          console.error(
            'Error deleting employee:',
            error
          );


          alert(
            'Failed to delete employee.'
          );

        }

      });

  }

}