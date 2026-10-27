
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface CreateCompanyRequest {
  companyName: string;
  companyDescription: string;
  industry: string;
  address: string;
  website: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private readonly baseUrl = 'http://localhost:5270/api/companies';

  constructor(private http: HttpClient) {}

  createCompany(
    company: CreateCompanyRequest
  ): Observable<unknown> {
    return this.http.post<unknown>(this.baseUrl, company);
  }
}
