import {
  Routes
} from '@angular/router';


// =========================================================
// AUTHENTICATION
// =========================================================

import {
  LoginComponent
} from './login/login';

import {
  RegisterComponent
} from './register/register';


// =========================================================
// DASHBOARD
// =========================================================

import {
  DashboardComponent
} from './dashboard/dashboard';


// =========================================================
// EMPLOYEES
// =========================================================

import {
  EmployeesComponent
} from './employees/employees';

import {
  AddEmployeeComponent
} from './add-employee/add-employee';

import {
  EmployeeDetailsComponent
} from './employee-details/employee-details';


// =========================================================
// RECRUITMENT
// =========================================================

import {
  RecruitmentComponent
} from './recruitment/recruitment';

import {
  AddJobOpeningComponent
} from './add-job-opening/add-job-opening';

import {
  JobDetailsComponent
} from './job-details/job-details';


// =========================================================
// ATTENDANCE
// =========================================================

import {
  AttendanceComponent
} from './attendance/attendance';

import {
  MarkAttendanceComponent
} from './mark-attendance/mark-attendance';


// =========================================================
// LEAVE MANAGEMENT
// =========================================================

import {
  LeaveManagementComponent
} from './leave-management/leave-management';

import {
  ApplyLeaveComponent
} from './apply-leave/apply-leave';

import {
  LeaveDetailsComponent
} from './leave-details/leave-details';


// =========================================================
// PAYROLL
// =========================================================

import {
  PayrollComponent
} from './payroll/payroll';

import {
  ProcessPayrollComponent
} from './process-payroll/process-payroll';


// =========================================================
// PERFORMANCE
// =========================================================

import {
  PerformanceComponent
} from './performance/performance';

import {
  AddPerformanceReviewComponent
} from './add-performance-review/add-performance-review';


// =========================================================
// REPORTS
// =========================================================

import {
  ReportsComponent
} from './reports/reports';

import {
  GenerateReportComponent
} from './generate-report/generate-report';


// =========================================================
// SETTINGS
// =========================================================

import {
  SettingsComponent
} from './settings/settings';

import {
  ChangePasswordComponent
} from './change-password/change-password';



export const routes: Routes = [

  // =======================================================
  // LOGIN
  // =======================================================

  {
    path: 'login',
    component: LoginComponent
  },


  // =======================================================
  // REGISTER / CREATE ACCOUNT
  // =======================================================

  {
    path: 'register',
    component: RegisterComponent
  },


  // =======================================================
  // DASHBOARD
  // =======================================================

  {
    path: 'dashboard',
    component: DashboardComponent
  },


  // =======================================================
  // EMPLOYEES
  // =======================================================

  {
    path: 'employees',
    component: EmployeesComponent
  },

  // Add new employee
  {
    path: 'add-employee',
    component: AddEmployeeComponent
  },

  // Edit existing employee
  {
    path: 'add-employee/:id',
    component: AddEmployeeComponent
  },

  // View employee details
  {
    path: 'employee-details',
    component: EmployeeDetailsComponent
  },


  // =======================================================
  // RECRUITMENT
  // =======================================================

  {
    path: 'recruitment',
    component: RecruitmentComponent
  },

  {
    path: 'add-job-opening',
    component: AddJobOpeningComponent
  },

  {
    path: 'add-job-opening/:id',
    component: AddJobOpeningComponent
  },

  {
    path: 'job-details/:id',
    component: JobDetailsComponent
  },


  // =======================================================
  // ATTENDANCE
  // =======================================================

  {
    path: 'attendance',
    component: AttendanceComponent
  },

  {
    path: 'mark-attendance',
    component: MarkAttendanceComponent
  },

  {
    path: 'mark-attendance/:id',
    component: MarkAttendanceComponent
  },


  // =======================================================
  // LEAVE MANAGEMENT
  // =======================================================

  {
    path: 'leave-management',
    component: LeaveManagementComponent
  },

  {
    path: 'apply-leave',
    component: ApplyLeaveComponent
  },

  {
    path: 'apply-leave/:id',
    component: ApplyLeaveComponent
  },

  {
    path: 'leave-details',
    component: LeaveDetailsComponent
  },


  // =======================================================
  // PAYROLL
  // =======================================================

  {
    path: 'payroll',
    component: PayrollComponent
  },

  {
    path: 'process-payroll',
    component: ProcessPayrollComponent
  },

  {
    path: 'process-payroll/:id',
    component: ProcessPayrollComponent
  },


  // =======================================================
  // PERFORMANCE
  // =======================================================

  {
    path: 'performance',
    component: PerformanceComponent
  },

  {
    path: 'add-performance-review',
    component: AddPerformanceReviewComponent
  },

  {
    path: 'add-performance-review/:id',
    component: AddPerformanceReviewComponent
  },


  // =======================================================
  // REPORTS
  // =======================================================

  {
    path: 'reports',
    component: ReportsComponent
  },

  {
    path: 'generate-report',
    component: GenerateReportComponent
  },

  {
    path: 'generate-report/:id',
    component: GenerateReportComponent
  },


  // =======================================================
  // SETTINGS
  // =======================================================

  {
    path: 'settings',
    component: SettingsComponent
  },

  {
    path: 'change-password',
    component: ChangePasswordComponent
  },


  // =======================================================
  // DEFAULT ROUTE
  // FIRST PAGE = CREATE ACCOUNT
  // =======================================================

  {
    path: '',
    redirectTo: '/register',
    pathMatch: 'full'
  },


  // =======================================================
  // WILDCARD ROUTE
  // UNKNOWN URL = CREATE ACCOUNT
  // =======================================================

  {
    path: '**',
    redirectTo: '/register'
  }

];