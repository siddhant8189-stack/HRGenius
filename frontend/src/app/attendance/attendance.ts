
import {
  Component,
  OnInit,
  ChangeDetectorRef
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
  AttendanceService,
  Attendance
} from '../services/attendance.service';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css'
})
export class AttendanceComponent implements OnInit {

  attendanceList: Attendance[] = [];
  filteredAttendanceList: Attendance[] = [];

  searchText = '';
  selectedStatus = 'All Status';

  isLoading = true;
  errorMessage = '';

  constructor(
    private attendanceService: AttendanceService,
    private changeDetectorRef: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAttendance();
  }

  // Load attendance records from the backend
  loadAttendance(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.attendanceService.getAttendance().subscribe({
      next: (data: Attendance[]) => {
        console.log('Attendance data received:', data);

        this.attendanceList = data || [];
        this.filterAttendance();

        this.isLoading = false;
        this.changeDetectorRef.detectChanges();
      },

      error: (error) => {
        console.error('Error loading attendance:', error);

        this.attendanceList = [];
        this.filteredAttendanceList = [];

        this.isLoading = false;
        this.errorMessage = 'Failed to load attendance data.';

        this.changeDetectorRef.detectChanges();
      }
    });
  }

  // Retry loading attendance after an error
  retryLoading(): void {
    this.loadAttendance();
  }

  // Filter attendance records by employee and status
  filterAttendance(): void {
    const search = this.searchText.trim().toLowerCase();

    this.filteredAttendanceList = this.attendanceList.filter(
      attendance => {
        const matchesSearch =
          (attendance.employeeId || '')
            .toLowerCase()
            .includes(search) ||
          (attendance.employeeName || '')
            .toLowerCase()
            .includes(search);

        const matchesStatus =
          this.selectedStatus === 'All Status' ||
          (attendance.status || '').toLowerCase() ===
            this.selectedStatus.toLowerCase();

        return matchesSearch && matchesStatus;
      }
    );
  }

  // Count present employees
  getPresentCount(): number {
    return this.attendanceList.filter(
      attendance =>
        (attendance.status || '').trim().toLowerCase() === 'present'
    ).length;
  }

  // Count absent employees
  getAbsentCount(): number {
    return this.attendanceList.filter(
      attendance =>
        (attendance.status || '').trim().toLowerCase() === 'absent'
    ).length;
  }

  // Count employees on leave
  getLeaveCount(): number {
    return this.attendanceList.filter(
      attendance => {
        const status = (attendance.status || '').trim().toLowerCase();

        return (
          status === 'on leave' ||
          status === 'onleave' ||
          status === 'leave'
        );
      }
    ).length;
  }

  // Return the CSS class for each attendance status
  getStatusClass(status: string): string {
    const normalizedStatus = (status || '').trim().toLowerCase();

    if (normalizedStatus === 'present') {
      return 'present';
    }

    if (normalizedStatus === 'absent') {
      return 'absent';
    }

    if (
      normalizedStatus === 'on leave' ||
      normalizedStatus === 'onleave' ||
      normalizedStatus === 'leave'
    ) {
      return 'on-leave';
    }

    return 'pending';
  }

  // Navigate to the attendance edit form
  editAttendance(id: string): void {
    this.router.navigate(['/mark-attendance', id]);
  }

  // Delete an attendance record
  deleteAttendance(id: string): void {
    const confirmed = confirm(
      'Are you sure you want to delete this attendance record?'
    );

    if (!confirmed) {
      return;
    }

    this.attendanceService.deleteAttendance(id).subscribe({
      next: () => {
        alert('Attendance record deleted successfully.');
        this.loadAttendance();
      },

      error: (error) => {
        console.error('Error deleting attendance:', error);
        alert('Failed to delete attendance record.');
      }
    });
  }
}
