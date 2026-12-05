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
  HttpClient
} from '@angular/common/http';

import {
  EmployeeService,
  Employee
} from '../services/employee.service';


@Component({
  selector: 'app-add-employee',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './add-employee.html',

  styleUrl: './add-employee.css'
})
export class AddEmployeeComponent implements OnInit {

  employee: Employee = {
    id: '',
    name: '',
    email: '',
    phone: '',
    department: 'IT',
    position: '',
    joiningDate: '',
    status: 'Active'
  };


  isEditMode = false;

  isLoading = false;

  employeeId = '';


  private apiUrl =
    'http://localhost:8080/api/employees';


  constructor(
    private router: Router,

    private route: ActivatedRoute,

    private employeeService: EmployeeService,

    private http: HttpClient,

    private cdr: ChangeDetectorRef
  ) {}


  ngOnInit(): void {

    this.employeeId =
      this.route.snapshot.paramMap.get('id') || '';


    if (this.employeeId) {

      this.isEditMode = true;

      this.loadEmployee(
        this.employeeId
      );

    }

  }


  loadEmployee(id: string): void {

    this.isLoading = true;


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

            alert(
              'Employee not found.'
            );

            this.router.navigate([
              '/employees'
            ]);

            return;
          }


          this.employee = {
            ...foundEmployee
          };


          this.isLoading = false;

          this.cdr.detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading employee:',
            error
          );

          this.isLoading = false;

          alert(
            'Failed to load employee.'
          );

          this.router.navigate([
            '/employees'
          ]);

        }

      });

  }


  saveEmployee(): void {

    if (this.isLoading) {

      return;

    }


    this.isLoading = true;

    this.cdr.detectChanges();


    if (this.isEditMode) {

      this.updateEmployee();

    } else {

      this.addEmployee();

    }

  }


  addEmployee(): void {

    this.employeeService
      .addEmployee(this.employee)
      .subscribe({

        next: () => {

          alert(
            'Employee added successfully!'
          );

          this.router.navigate([
            '/employees'
          ]);

        },


        error: (error) => {

          console.error(
            'Error adding employee:',
            error
          );

          this.isLoading = false;

          this.cdr.detectChanges();

          alert(
            'Failed to add employee.'
          );

        }

      });

  }


  updateEmployee(): void {

    this.http
      .put<Employee>(
        `${this.apiUrl}/${this.employeeId}`,
        this.employee
      )
      .subscribe({

        next: () => {

          alert(
            'Employee updated successfully!'
          );

          this.router.navigate([
            '/employees'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating employee:',
            error
          );

          this.isLoading = false;

          this.cdr.detectChanges();

          alert(
            'Failed to update employee.'
          );

        }

      });

  }


  cancel(): void {

    this.router.navigate([
      '/employees'
    ]);

  }

}