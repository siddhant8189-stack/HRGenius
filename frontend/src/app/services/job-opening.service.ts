import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JobOpening {
  id: string;
  jobTitle: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  salary: string;
  description: string;
  status: string;

  // Additional job information
  vacancies: number;
  applicationDeadline: string;
  requiredSkills: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobOpeningService {

  private apiUrl = 'http://localhost:8080/api/job-openings';

  constructor(private http: HttpClient) {}

  addJobOpening(jobOpening: JobOpening): Observable<JobOpening> {
    return this.http.post<JobOpening>(
      this.apiUrl,
      jobOpening
    );
  }

  getJobOpenings(): Observable<JobOpening[]> {
    return this.http.get<JobOpening[]>(
      this.apiUrl
    );
  }

  getJobOpeningById(id: string): Observable<JobOpening> {
    return this.http.get<JobOpening>(
      `${this.apiUrl}/${id}`
    );
  }

  updateJobOpening(
    id: string,
    jobOpening: JobOpening
  ): Observable<JobOpening> {
    return this.http.put<JobOpening>(
      `${this.apiUrl}/${id}`,
      jobOpening
    );
  }

  deleteJobOpening(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}