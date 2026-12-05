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
  AttendanceService,
  Attendance
} from '../services/attendance.service';


@Component({
  selector: 'app-mark-attendance',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './mark-attendance.html',

  styleUrl: './mark-attendance.css'
})
export class MarkAttendanceComponent
  implements OnInit {


  attendance: Attendance = {

    id: '',

    employeeId: '',

    employeeName: '',

    date: '',

    checkIn: '',

    checkOut: '',

    status: '',

    remarks: ''

  };


  selectedEmployee = '';

  isEditMode = false;

  isLoading = false;

  errorMessage = '';

  attendanceId = '';


  constructor(

    private router: Router,

    private route: ActivatedRoute,

    private attendanceService:
      AttendanceService,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.attendanceId =
      this.route.snapshot.paramMap.get('id') || '';


    if (this.attendanceId) {

      this.isEditMode = true;

      this.loadAttendance();

    }

  }


  loadAttendance(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef.detectChanges();


    this.attendanceService
      .getAttendanceById(
        this.attendanceId
      )
      .subscribe({

        next: (data: Attendance) => {

          console.log(
            'Attendance record loaded:',
            data
          );


          this.attendance = {
            ...data
          };


          this.selectedEmployee =
            `${data.employeeId} - ${data.employeeName}`;


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading attendance record:',
            error
          );


          this.attendance = {
            id: '',
            employeeId: '',
            employeeName: '',
            date: '',
            checkIn: '',
            checkOut: '',
            status: '',
            remarks: ''
          };


          this.isLoading = false;

          this.errorMessage =
            'Failed to load attendance record.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  saveAttendance(): void {

    if (this.isLoading) {

      return;

    }


    this.errorMessage = '';


    if (!this.selectedEmployee) {

      this.errorMessage =
        'Please select an employee.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    if (!this.attendance.date) {

      this.errorMessage =
        'Please select a date.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    if (!this.attendance.status) {

      this.errorMessage =
        'Please select attendance status.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    const employeeParts =
      this.selectedEmployee
        .split(' - ');


    this.attendance.employeeId =
      employeeParts[0] || '';


    this.attendance.employeeName =
      employeeParts
        .slice(1)
        .join(' - ');


    this.isLoading = true;

    this.changeDetectorRef
      .detectChanges();


    if (this.isEditMode) {

      this.updateAttendance();

    } else {

      this.addAttendance();

    }

  }


  addAttendance(): void {

    this.attendanceService
      .addAttendance(
        this.attendance
      )
      .subscribe({

        next: (data: Attendance) => {

          console.log(
            'Attendance saved:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Attendance marked successfully!'
          );


          this.router.navigate([
            '/attendance'
          ]);

        },


        error: (error) => {

          console.error(
            'Error saving attendance:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to save attendance. Please try again.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  updateAttendance(): void {

    this.attendanceService
      .updateAttendance(
        this.attendanceId,
        this.attendance
      )
      .subscribe({

        next: (data: Attendance) => {

          console.log(
            'Attendance updated:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Attendance updated successfully!'
          );


          this.router.navigate([
            '/attendance'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating attendance:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to update attendance. Please try again.';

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
      '/attendance'
    ]);

  }

}