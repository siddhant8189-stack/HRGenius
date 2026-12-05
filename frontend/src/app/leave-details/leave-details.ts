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
  CommonModule
} from '@angular/common';

import {
  LeaveService,
  Leave
} from '../services/leave.service';


@Component({
  selector: 'app-leave-details',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './leave-details.html',

  styleUrl: './leave-details.css'
})
export class LeaveDetailsComponent
  implements OnInit {


  leave: Leave | null = null;

  isLoading = true;

  isProcessing = false;

  errorMessage = '';

  leaveId = '';


  constructor(

    private route: ActivatedRoute,

    private router: Router,

    private leaveService:
      LeaveService,

    private changeDetectorRef:
      ChangeDetectorRef

  ) {}


  ngOnInit(): void {

    this.leaveId =
      this.route.snapshot.queryParamMap.get('id') || '';


    if (!this.leaveId) {

      this.isLoading = false;

      this.errorMessage =
        'Leave request information was not provided.';

      this.changeDetectorRef
        .detectChanges();

      return;

    }


    this.loadLeave();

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
            'Leave details received:',
            data
          );


          this.leave = {
            ...data
          };


          this.isLoading = false;

          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading leave details:',
            error
          );


          this.leave = null;

          this.isLoading = false;

          this.errorMessage =
            'Unable to load leave request information.';

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  getStatusClass(
    status: string
  ): string {

    const normalizedStatus =
      (status || '')
        .trim()
        .toLowerCase();


    if (
      normalizedStatus === 'approved'
    ) {

      return 'approved';

    }


    if (
      normalizedStatus === 'rejected'
    ) {

      return 'rejected';

    }


    return 'pending';

  }


  formatDate(
    date: string
  ): string {

    if (!date) {

      return '—';

    }


    const parsedDate =
      new Date(date);


    if (
      Number.isNaN(
        parsedDate.getTime()
      )
    ) {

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


  approveLeave(): void {

    if (
      !this.leave ||
      this.isProcessing
    ) {

      return;

    }


    const confirmed =
      confirm(
        'Are you sure you want to approve this leave request?'
      );


    if (!confirmed) {

      return;

    }


    this.updateLeaveStatus(
      'Approved'
    );

  }


  rejectLeave(): void {

    if (
      !this.leave ||
      this.isProcessing
    ) {

      return;

    }


    const confirmed =
      confirm(
        'Are you sure you want to reject this leave request?'
      );


    if (!confirmed) {

      return;

    }


    this.updateLeaveStatus(
      'Rejected'
    );

  }


  updateLeaveStatus(
    status: string
  ): void {

    if (!this.leave) {

      return;

    }


    this.isProcessing = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    const updatedLeave: Leave = {
      ...this.leave,
      status: status
    };


    this.leaveService
      .updateLeave(
        this.leave.id,
        updatedLeave
      )
      .subscribe({

        next: (data: Leave) => {

          console.log(
            'Leave status updated:',
            data
          );


          this.leave = {
            ...data
          };


          this.isProcessing = false;

          this.changeDetectorRef
            .detectChanges();


          alert(
            `Leave request ${status.toLowerCase()} successfully!`
          );


          this.router.navigate([
            '/leave-management'
          ]);

        },


        error: (error) => {

          console.error(
            'Error updating leave status:',
            error
          );


          this.isProcessing = false;

          this.errorMessage =
            `Failed to ${status.toLowerCase()} leave request. Please try again.`;

          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  backToLeaveManagement(): void {

    if (this.isProcessing) {

      return;

    }


    this.router.navigate([
      '/leave-management'
    ]);

  }

}