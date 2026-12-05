import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Leave {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  numberOfDays: number;
  reason: string;
  status: string;
  appliedDate: string;
  remarks: string;
}

@Injectable({
  providedIn: 'root'
})
export class LeaveService {

  private apiUrl = 'http://localhost:8080/api/leaves';

  constructor(private http: HttpClient) {}


  addLeave(leave: Leave): Observable<Leave> {

    return this.http.post<Leave>(
      this.apiUrl,
      leave
    );

  }


  getLeaves(): Observable<Leave[]> {

    return this.http.get<Leave[]>(
      this.apiUrl
    );

  }


  getLeaveById(id: string): Observable<Leave> {

    return this.http.get<Leave>(
      `${this.apiUrl}/${id}`
    );

  }


  updateLeave(
    id: string,
    leave: Leave
  ): Observable<Leave> {

    return this.http.put<Leave>(
      `${this.apiUrl}/${id}`,
      leave
    );

  }


  deleteLeave(id: string): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );

  }

}