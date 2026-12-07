import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RecruiterDashboard as RecruiterDashboardService } from '../../services/recruiter-dashboard';

interface RecruiterApplicantMatch {
  applicantId: number;
  applicantName: string;
  matchScore: number;
}

interface RecruiterJob {
  jobId: number;
  title: string;
  totalApplicants: number;
  topMatchScore: number;
  applicants: RecruiterApplicantMatch[];
}

interface RecruiterDashboardData {
  recruiterName: string;
  totalJobsPosted: number;
  totalApplicationsReceived: number;
  jobs: RecruiterJob[];
}

@Component({
  selector: 'app-recruiter-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './recruiter-dashboard.html',
  styleUrl: './recruiter-dashboard.css',
})
export class RecruiterDashboard implements OnInit {
  dashboardData: RecruiterDashboardData | null = null;
  loading = true;
  error = '';

  constructor(
    private recruiterDashboardService: RecruiterDashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.error = '';

    this.recruiterDashboardService.getRecruiterDashboard().subscribe({
      next: (data: RecruiterDashboardData) => {
        this.dashboardData = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = 'Unable to load your dashboard. Please try again.';
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
