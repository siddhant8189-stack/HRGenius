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
  LeaveService,
  Leave
} from '../services/leave.service';


@Component({
  selector: 'app-apply-leave',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './apply-leave.html',

  styleUrl: './apply-leave.css'
})
export class ApplyLeaveComponent
  implements OnInit {


  leave: Leave = {

    id: '',

    employeeId: '',

    employeeName: '',

    leaveType: '',

    startDate: '',

    endDate: '',

    numberOfDays: 0,

    reason: '',

    status: 'Pending',

    appliedDate: '',

    remarks: ''

  };


  selectedEmployee = '';

  isEditMode = false;

  isLoading = false;

  errorMessage = '';

  leaveId = '';


  constructor(

    private router: Router,

    private route: ActivatedRoute,

    private leaveService:
      LeaveService,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.leaveId =
      this.route.snapshot.paramMap.get('id') || '';


    if (this.leaveId) {

      this.isEditMode = true;

      this.loadLeave();

    } else {

      this.setAppliedDate();

    }

  }


  setAppliedDate(): void {

    const today = new Date();

    this.leave.appliedDate =
      today.toISOString().split('T')[0];

  }


  loadLeave(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.leaveService
      .getLeaveById(this.leaveId)
      .subscribe({

        next: (data: Leave) => {

          console.log(
            'Leave record loaded:',
            data
          );


          this.leave = {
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
            'Error loading leave record:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to load leave request.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  calculateDays(): void {

    if (
      !this.leave.startDate ||
      !this.leave.endDate
    ) {

      this.leave.numberOfDays = 0;

      return;

    }


    const start =
      new Date(this.leave.startDate);

    const end =
      new Date(this.leave.endDate);


    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime())
    ) {

      this.leave.numberOfDays = 0;

      return;

    }


    if (end < start) {

      this.leave.numberOfDays = 0;

      return;

    }


    const difference =
      end.getTime() -
      start.getTime();


    const millisecondsPerDay =
      1000 * 60 * 60 * 24;


    this.leave.numberOfDays =
      Math.floor(
        difference / millisecondsPerDay
      ) + 1;

  }


  saveLeave(): void {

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


    if (!this.leave.leaveType) {

      this.errorMessage =
        'Please select a leave type.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    if (!this.leave.startDate) {

      this.errorMessage =
        'Please select a start date.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    if (!this.leave.endDate) {

      this.errorMessage =
        'Please select an end date.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    this.calculateDays();


    if (this.leave.numberOfDays <= 0) {

      this.errorMessage =
        'Please select valid leave dates. End date must be on or after the start date.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    if (!this.leave.reason.trim()) {

      this.errorMessage =
        'Please enter a reason for leave.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    const employeeParts =
      this.selectedEmployee
        .split(' - ');


    this.leave.employeeId =
      employeeParts[0] || '';


    this.leave.employeeName =
      employeeParts
        .slice(1)
        .join(' - ');


    this.isLoading = true;

    this.changeDetectorRef
      .detectChanges();


    if (this.isEditMode) {

      this.updateLeave();

    } else {

      this.addLeave();

    }

  }


  addLeave(): void {

    this.leaveService
      .addLeave(this.leave)
      .subscribe({

        next: (data: Leave) => {

          console.log(
            'Leave request saved:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Leave request submitted successfully!'
          );


          this.router.navigate([
            '/leave-management'
          ]);

        },


        error: (error) => {

          console.error(
            'Error saving leave request:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to submit leave request. Please try again.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  updateLeave(): void {

    this.leaveService
      .updateLeave(
        this.leaveId,
        this.leave
      )
      .subscribe({

        next: (data: Leave) => {

          console.log(
            'Leave request updated:',
            data
          );


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            'Leave request updated successfully!'
          );


          this.router.navigate([
            '/leave-management'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating leave request:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to update leave request. Please try again.';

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
      '/leave-management'
    ]);

  }

}