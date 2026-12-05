import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  EmployeeService,
  Employee
} from '../services/employee.service';

import {
  AttendanceService,
  Attendance
} from '../services/attendance.service';

import {
  LeaveService,
  Leave
} from '../services/leave.service';

import {
  JobOpeningService,
  JobOpening
} from '../services/job-opening.service';


interface LoggedInUser {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
}


@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.css'
})
export class DashboardComponent
  implements OnInit {


  // =====================================================
  // LOGGED-IN USER
  // =====================================================

  loggedInUser: LoggedInUser | null = null;


  // =====================================================
  // EMPLOYEES
  // =====================================================

  employees: Employee[] = [];

  recentEmployees: Employee[] = [];

  totalEmployees = 0;


  // =====================================================
  // ATTENDANCE
  // =====================================================

  attendanceRecords: Attendance[] = [];

  todayAttendance: Attendance[] = [];

  presentCount = 0;

  absentCount = 0;

  onLeaveCount = 0;


  // =====================================================
  // LEAVES
  // =====================================================

  leaves: Leave[] = [];

  recentLeaves: Leave[] = [];

  pendingLeaveCount = 0;


  // =====================================================
  // JOB OPENINGS
  // =====================================================

  jobOpenings: JobOpening[] = [];

  openPositions = 0;


  // =====================================================
  // LOADING STATES
  // =====================================================

  employeeLoading = true;

  attendanceLoading = true;

  leaveLoading = true;

  jobOpeningLoading = true;


  // =====================================================
  // ERROR STATES
  // =====================================================

  employeeError = false;

  attendanceError = false;

  leaveError = false;

  jobOpeningError = false;


  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private router: Router,

    private employeeService: EmployeeService,

    private attendanceService: AttendanceService,

    private leaveService: LeaveService,

    private jobOpeningService: JobOpeningService,

    private changeDetectorRef: ChangeDetectorRef
  ) {}


  // =====================================================
  // INITIAL LOAD
  // =====================================================

  ngOnInit(): void {

    this.loadLoggedInUser();

    this.loadEmployees();

    this.loadAttendance();

    this.loadLeaves();

    this.loadJobOpenings();

  }


  // =====================================================
  // LOAD LOGGED-IN USER
  // =====================================================

  loadLoggedInUser(): void {

    const savedUser =
      localStorage.getItem('loggedInUser');


    if (!savedUser) {

      this.loggedInUser = null;

      return;

    }


    try {

      const parsedUser =
        JSON.parse(savedUser);


      this.loggedInUser = {
        id: parsedUser?.id,
        name: parsedUser?.name,
        email: parsedUser?.email,
        role: parsedUser?.role
      };


    } catch (error) {

      console.error(
        'Unable to read logged-in user:',
        error
      );

      this.loggedInUser = null;

    }

  }


  // =====================================================
  // DISPLAY USER NAME
  // =====================================================

  getUserName(): string {

    return (
      this.loggedInUser?.name?.trim() ||
      'HR Genius Admin'
    );

  }


  // =====================================================
  // DISPLAY USER ROLE
  // =====================================================

  getUserRole(): string {

    const role =
      this.loggedInUser?.role?.trim();


    if (!role) {

      return 'Administrator';

    }


    return role;

  }


  // =====================================================
  // USER INITIAL
  // =====================================================

  getUserInitial(): string {

    const name =
      this.getUserName().trim();


    if (!name) {

      return 'H';

    }


    return name
      .charAt(0)
      .toUpperCase();

  }


  // =====================================================
  // LOAD EMPLOYEES
  // =====================================================

  loadEmployees(): void {

    this.employeeLoading = true;

    this.employeeError = false;


    this.employeeService
      .getEmployees()
      .subscribe({

        next: (data: Employee[]) => {

          this.employees =
            data || [];


          this.totalEmployees =
            this.employees.length;


          this.recentEmployees =
            [...this.employees]
              .sort(
                (a, b) =>
                  this.getDateTime(
                    b.joiningDate
                  ) -
                  this.getDateTime(
                    a.joiningDate
                  )
              )
              .slice(0, 4);


          this.employeeLoading = false;

          this.refreshView();

        },


        error: (error) => {

          console.error(
            'Error loading employees:',
            error
          );


          this.employees = [];

          this.recentEmployees = [];

          this.totalEmployees = 0;

          this.employeeLoading = false;

          this.employeeError = true;

          this.refreshView();

        }

      });

  }


  // =====================================================
  // LOAD ATTENDANCE
  // =====================================================

  loadAttendance(): void {

    this.attendanceLoading = true;

    this.attendanceError = false;


    this.attendanceService
      .getAttendance()
      .subscribe({

        next: (data: Attendance[]) => {

          this.attendanceRecords =
            data || [];


          this.calculateAttendance();


          this.attendanceLoading = false;

          this.refreshView();

        },


        error: (error) => {

          console.error(
            'Error loading attendance:',
            error
          );


          this.attendanceRecords = [];

          this.todayAttendance = [];

          this.presentCount = 0;

          this.absentCount = 0;

          this.onLeaveCount = 0;

          this.attendanceLoading = false;

          this.attendanceError = true;

          this.refreshView();

        }

      });

  }


  // =====================================================
  // LOAD LEAVES
  // =====================================================

  loadLeaves(): void {

    this.leaveLoading = true;

    this.leaveError = false;


    this.leaveService
      .getLeaves()
      .subscribe({

        next: (data: Leave[]) => {

          this.leaves =
            data || [];


          this.recentLeaves =
            [...this.leaves]
              .sort(
                (a, b) =>
                  this.getDateTime(
                    b.appliedDate ||
                    b.startDate
                  ) -
                  this.getDateTime(
                    a.appliedDate ||
                    a.startDate
                  )
              )
              .slice(0, 4);


          this.pendingLeaveCount =
            this.leaves.filter(
              leave =>
                this.normalizeStatus(
                  leave.status
                ) === 'pending'
            ).length;


          this.leaveLoading = false;

          this.refreshView();

        },


        error: (error) => {

          console.error(
            'Error loading leaves:',
            error
          );


          this.leaves = [];

          this.recentLeaves = [];

          this.pendingLeaveCount = 0;

          this.leaveLoading = false;

          this.leaveError = true;

          this.refreshView();

        }

      });

  }


  // =====================================================
  // LOAD JOB OPENINGS
  // =====================================================

  loadJobOpenings(): void {

    this.jobOpeningLoading = true;

    this.jobOpeningError = false;


    this.jobOpeningService
      .getJobOpenings()
      .subscribe({

        next: (data: JobOpening[]) => {

          this.jobOpenings =
            data || [];


          this.openPositions =
            this.jobOpenings.filter(
              job =>
                this.normalizeStatus(
                  job.status
                ) === 'open'
            ).length;


          this.jobOpeningLoading = false;

          this.refreshView();

        },


        error: (error) => {

          console.error(
            'Error loading job openings:',
            error
          );


          this.jobOpenings = [];

          this.openPositions = 0;

          this.jobOpeningLoading = false;

          this.jobOpeningError = true;

          this.refreshView();

        }

      });

  }


  // =====================================================
  // CALCULATE ATTENDANCE
  // =====================================================

  calculateAttendance(): void {

    const today =
      this.getTodayDate();


    this.todayAttendance =
      this.attendanceRecords.filter(
        attendance =>
          this.normalizeDate(
            attendance.date
          ) === today
      );


    this.presentCount = 0;

    this.absentCount = 0;

    this.onLeaveCount = 0;


    this.attendanceRecords.forEach(
      attendance => {

        const status =
          this.normalizeStatus(
            attendance.status
          );


        if (status === 'present') {

          this.presentCount++;

        }

        else if (status === 'absent') {

          this.absentCount++;

        }

        else if (
          status === 'on leave' ||
          status === 'leave' ||
          status === 'onleave'
        ) {

          this.onLeaveCount++;

        }

      }
    );

  }


  // =====================================================
  // TODAY'S DATE
  // =====================================================

  getTodayDate(): string {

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


    return `${year}-${month}-${day}`;

  }


  // =====================================================
  // NORMALIZE DATE
  // =====================================================

  normalizeDate(
    value: string
  ): string {

    if (!value) {

      return '';

    }


    return value.substring(
      0,
      10
    );

  }


  // =====================================================
  // DATE TO TIMESTAMP
  // =====================================================

  getDateTime(
    value: string
  ): number {

    if (!value) {

      return 0;

    }


    const timestamp =
      new Date(value).getTime();


    if (Number.isNaN(timestamp)) {

      return 0;

    }


    return timestamp;

  }


  // =====================================================
  // NORMALIZE STATUS
  // =====================================================

  normalizeStatus(
    value: string
  ): string {

    return (
      value || ''
    )
      .trim()
      .toLowerCase();

  }


  // =====================================================
  // ATTENDANCE STATUS CLASS
  // =====================================================

  getAttendanceStatusClass(
    status: string
  ): string {

    const normalized =
      this.normalizeStatus(
        status
      );


    if (normalized === 'present') {

      return 'present';

    }


    if (normalized === 'absent') {

      return 'absent';

    }


    if (
      normalized === 'on leave' ||
      normalized === 'leave' ||
      normalized === 'onleave'
    ) {

      return 'on-leave';

    }


    return 'pending';

  }


  // =====================================================
  // LEAVE STATUS CLASS
  // =====================================================

  getLeaveStatusClass(
    status: string
  ): string {

    const normalized =
      this.normalizeStatus(
        status
      );


    if (
      normalized === 'approved' ||
      normalized === 'approve'
    ) {

      return 'approved';

    }


    if (
      normalized === 'rejected' ||
      normalized === 'reject'
    ) {

      return 'rejected';

    }


    return 'pending';

  }


  // =====================================================
  // REFRESH DASHBOARD
  // =====================================================

  refreshDashboard(): void {

    this.loadEmployees();

    this.loadAttendance();

    this.loadLeaves();

    this.loadJobOpenings();

  }


  // =====================================================
  // RETRY INDIVIDUAL SECTIONS
  // =====================================================

  retryEmployees(): void {

    this.loadEmployees();

  }


  retryAttendance(): void {

    this.loadAttendance();

  }


  retryLeaves(): void {

    this.loadLeaves();

  }


  retryJobOpenings(): void {

    this.loadJobOpenings();

  }


  // =====================================================
  // CHANGE DETECTION
  // =====================================================

  private refreshView(): void {

    this.changeDetectorRef.detectChanges();

  }


  // =====================================================
  // LOGOUT
  // =====================================================

  logout(): void {

    localStorage.removeItem(
      'loggedIn'
    );

    localStorage.removeItem(
      'loggedInUser'
    );


    this.router.navigate([
      '/login'
    ]);

  }

}