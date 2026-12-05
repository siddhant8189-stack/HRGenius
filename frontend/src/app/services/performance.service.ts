import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  reviewPeriod: string;
  rating: number;
  reviewer: string;
  status: string;
  comments: string;
}

@Injectable({
  providedIn: 'root'
})
export class PerformanceService {

  private apiUrl =
    'http://localhost:8080/api/performance';

  constructor(
    private http: HttpClient
  ) {}

  addPerformance(
    performance: PerformanceReview
  ): Observable<PerformanceReview> {

    return this.http.post<PerformanceReview>(
      this.apiUrl,
      performance
    );

  }

  getPerformances(): Observable<PerformanceReview[]> {

    return this.http.get<PerformanceReview[]>(
      this.apiUrl
    );

  }

  getPerformanceById(
    id: string
  ): Observable<PerformanceReview> {

    return this.http.get<PerformanceReview>(
      `${this.apiUrl}/${id}`
    );

  }

  updatePerformance(
    id: string,
    performance: PerformanceReview
  ): Observable<PerformanceReview> {

    return this.http.put<PerformanceReview>(
      `${this.apiUrl}/${id}`,
      performance
    );

  }

  deletePerformance(
    id: string
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );

  }

}
