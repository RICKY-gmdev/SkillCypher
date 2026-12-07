
import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  CompanyService,
  CreateCompanyRequest,
} from '../../services/company';

interface CompanyForm {
  companyName: string;
  companyDescription: string;
  industry: string;
  address: string;
  website: string;
}

@Component({
  selector: 'app-comapny-setup',
  imports: [CommonModule, FormsModule],
  templateUrl: './comapny-setup.html',
  styleUrl: './comapny-setup.css',
})
export class ComapnySetup {
  company: CompanyForm = {
    companyName: '',
    companyDescription: '',
    industry: '',
    address: '',
    website: '',
  };

  loading = false;
  errorMessage = '';

  constructor(
    private companyService: CompanyService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  createCompany(): void {
    this.errorMessage = '';

    const companyName = this.company.companyName.trim();
    const companyDescription = this.company.companyDescription.trim();
    const industry = this.company.industry.trim();
    const address = this.company.address.trim();
    const website = this.company.website.trim();

    if (!companyName || !companyDescription || !industry || !address) {
      this.errorMessage = 'Please complete all required fields.';
      return;
    }

    const request: CreateCompanyRequest = {
      companyName,
      companyDescription,
      industry,
      address,
      website: website || null,
    };

    this.loading = true;

    this.companyService.createCompany(request).subscribe({
      next: (createdCompany: { companyId?: number }) => {
        this.loading = false;
        if (createdCompany?.companyId) {
          localStorage.setItem('companyId', String(createdCompany.companyId));
        }
        this.cdr.detectChanges();
        void this.router.navigate(['/recruiter-dashboard']);
      },
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.errorMessage =
          err?.error?.message ??
          err?.error?.error ??
          'Unable to save company details. Please try again.';

        this.cdr.detectChanges();
      },
    });
  }
}
