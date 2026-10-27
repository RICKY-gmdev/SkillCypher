import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class Navigation {
  constructor(
    private authService : Auth,
    private router : Router
  ) {}

  get role(): string | null {
    return this.authService.getRole();
  }
  get isLoggedIn(): boolean{
    return this.authService.isLoggedIn();
  }
  get isApplicant(): boolean{
    return this.role == 'Applicant';
  }
  get isRecruiter(): boolean {
    return this.role == 'Recruiter';
  }
  get hideOnAuthPage(): boolean{
    const path = this.router.url.split('?')[0];
    return(
      path === '/' ||
      path === '/login' ||
      path === '/register'
    );
  }
  get homeRoute(): string{
    if(this.isApplicant)
    {
      return '/dashboard';
    }
    if(this.isRecruiter){
      return '/recruiter-dashboard';
    }
    return '/jobs';
  }

  logout(): void
  {
    this.authService.logout();
    void this.router.navigate(['/login']);
  }
}
