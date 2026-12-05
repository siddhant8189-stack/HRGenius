import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Report {
  id: string;
  reportName: string;
  reportType: string;
  generatedBy: string;
  generatedDate: string;
  status: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl =
    'http://localhost:8080/api/reports';

  constructor(
    private http: HttpClient
  ) {}

  addReport(
    report: Report
  ): Observable<Report> {

    return this.http.post<Report>(
      this.apiUrl,
      report
    );
  }

  getReports(): Observable<Report[]> {

    return this.http.get<Report[]>(
      this.apiUrl
    );
  }

  getReportById(
    id: string
  ): Observable<Report> {

    return this.http.get<Report>(
      `${this.apiUrl}/${id}`
    );
  }

  updateReport(
    id: string,
    report: Report
  ): Observable<Report> {

    return this.http.put<Report>(
      `${this.apiUrl}/${id}`,
      report
    );
  }

  deleteReport(
    id: string
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}