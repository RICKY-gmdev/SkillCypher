import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';
import { Jobs } from '../../services/jobs';
import { Skill, SkillsService } from '../../services/skills';

@Component({
  selector: 'app-create-job',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './create-job.html',
  styleUrl: './create-job.css',
})
export class CreateJob implements OnInit {
  companyId = 0;
  skills: Skill[] = [];
  selectedSkillIds = new Set<number>();
  loading = false;
  loadingSkills = false;
  error = '';
  job = {
    title: '', description: '', minSalary: null as number | null,
    maxSalary: null as number | null, location: '',
    requiredExperienceYears: 0, requirements: '', jobType: 'Full-time'
  };

  constructor(private jobs: Jobs, private skillsService: SkillsService, private router: Router, private cdr: ChangeDetectorRef, @Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.companyId = Number(localStorage.getItem('companyId') || 0);
    }
    this.loadingSkills = true;
    this.skillsService.getSkills().subscribe({
      next: skills => { this.skills = skills; this.loadingSkills = false; this.cdr.markForCheck(); },
      error: () => { this.loadingSkills = false; this.cdr.markForCheck(); }
    });
  }

  toggleSkill(id: number): void {
    this.selectedSkillIds.has(id) ? this.selectedSkillIds.delete(id) : this.selectedSkillIds.add(id);
    this.selectedSkillIds = new Set(this.selectedSkillIds);
  }

  submit(): void {
    this.error = '';
    if (!this.companyId) {
      this.error = 'Your company profile is missing. Complete company setup before posting a job.';
      return;
    }
    if (this.job.minSalary !== null && this.job.maxSalary !== null && this.job.minSalary > this.job.maxSalary) {
      this.error = 'Minimum salary cannot exceed maximum salary.';
      return;
    }
    this.loading = true;
    this.jobs.createJob({ ...this.job, companyId: this.companyId, skillIds: [...this.selectedSkillIds], certificateIds: [] }).subscribe({
      next: () => { this.loading = false; void this.router.navigate(['/recruiter-dashboard']); },
      error: err => {
        this.loading = false;
        this.error = err?.error?.error ?? err?.error?.message ?? 'Unable to create this job. Please try again.';
        this.cdr.markForCheck();
      }
    });
  }
}
