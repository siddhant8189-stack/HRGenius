import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  CommonModule
} from '@angular/common';

import {
  LeaveService,
  Leave
} from '../services/leave.service';


@Component({
  selector: 'app-leave-management',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './leave-management.html',

  styleUrl: './leave-management.css'
})
export class LeaveManagementComponent
  implements OnInit {


  leaveList: Leave[] = [];

  filteredLeaveList: Leave[] = [];

  searchText = '';

  selectedStatus = 'All Status';

  isLoading = true;

  errorMessage = '';


  constructor(

    private leaveService:
      LeaveService,

    private changeDetectorRef:
      ChangeDetectorRef,

    private router: Router

  ) {}


  ngOnInit(): void {

    this.loadLeaves();

  }


  loadLeaves(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.changeDetectorRef
      .detectChanges();


    this.leaveService
      .getLeaves()
      .subscribe({

        next: (data: Leave[]) => {

          console.log(
            'Leave data received:',
            data
          );


          this.leaveList =
            data || [];


          this.filterLeaves();


          this.isLoading = false;


          this.changeDetectorRef
            .detectChanges();

        },


        error: (error) => {

          console.error(
            'Error loading leave data:',
            error
          );


          this.leaveList = [];

          this.filteredLeaveList = [];


          this.isLoading = false;


          this.errorMessage =
            'Failed to load leave data.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }


  filterLeaves(): void {

    const search =
      this.searchText
        .trim()
        .toLowerCase();


    this.filteredLeaveList =
      this.leaveList.filter(
        leave => {

          const matchesSearch =
            (leave.employeeId || '')
              .toLowerCase()
              .includes(search) ||

            (leave.employeeName || '')
              .toLowerCase()
              .includes(search) ||

            (leave.leaveType || '')
              .toLowerCase()
              .includes(search) ||

            (leave.reason || '')
              .toLowerCase()
              .includes(search);


          const matchesStatus =
            this.selectedStatus ===
              'All Status' ||

            (leave.status || '')
              .toLowerCase() ===
              this.selectedStatus
                .toLowerCase();


          return (
            matchesSearch &&
            matchesStatus
          );

        }
      );

  }


  getTotalCount(): number {

    return this.leaveList.length;

  }


  getPendingCount(): number {

    return this.leaveList.filter(
      leave =>
        (leave.status || '')
          .toLowerCase() === 'pending'
    ).length;

  }


  getApprovedCount(): number {

    return this.leaveList.filter(
      leave =>
        (leave.status || '')
          .toLowerCase() === 'approved'
    ).length;

  }


  getRejectedCount(): number {

    return this.leaveList.filter(
      leave =>
        (leave.status || '')
          .toLowerCase() === 'rejected'
    ).length;

  }


  editLeave(
    id: string
  ): void {

    this.router.navigate([
      '/apply-leave',
      id
    ]);

  }


  deleteLeave(
    id: string
  ): void {

    const confirmed =
      confirm(
        'Are you sure you want to delete this leave request?'
      );


    if (!confirmed) {

      return;

    }


    this.isLoading = true;

    this.changeDetectorRef
      .detectChanges();


    this.leaveService
      .deleteLeave(id)
      .subscribe({

        next: () => {

          alert(
            'Leave request deleted successfully.'
          );


          this.loadLeaves();

        },


        error: (error) => {

          console.error(
            'Error deleting leave:',
            error
          );


          this.isLoading = false;

          this.errorMessage =
            'Failed to delete leave request.';


          this.changeDetectorRef
            .detectChanges();

        }

      });

  }

}