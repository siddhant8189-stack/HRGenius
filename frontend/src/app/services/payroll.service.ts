import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  payPeriod: string;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  paymentDate: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class PayrollService {

  private apiUrl = 'http://localhost:8080/api/payroll';

  constructor(private http: HttpClient) {}

  addPayroll(payroll: Payroll): Observable<Payroll> {
    return this.http.post<Payroll>(
      this.apiUrl,
      payroll
    );
  }

  getPayrolls(): Observable<Payroll[]> {
    return this.http.get<Payroll[]>(
      this.apiUrl
    );
  }

  getPayrollById(id: string): Observable<Payroll> {
    return this.http.get<Payroll>(
      `${this.apiUrl}/${id}`
    );
  }

  updatePayroll(
    id: string,
    payroll: Payroll
  ): Observable<Payroll> {
    return this.http.put<Payroll>(
      `${this.apiUrl}/${id}`,
      payroll
    );
  }

  deletePayroll(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}