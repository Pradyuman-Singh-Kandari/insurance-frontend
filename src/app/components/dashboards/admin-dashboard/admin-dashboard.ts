import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { trigger, style, animate, transition } from '@angular/animations';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="dashboard" [@fadeIn]>
      <h2>Admin Dashboard</h2>
      <nav>
        <button routerLink="register-underwriter">Register Underwriter</button>
        <button routerLink="search-underwriter">Search Underwriter</button>
        <button routerLink="view-underwriters">View All</button>
        <button routerLink="delete-underwriter">Delete</button>
        <button routerLink="view-policies-underwriter">View Policies</button>
        <button routerLink="update-password">Update Password</button>
        <button (click)="logout()">Logout</button>
      </nav>
      <router-outlet></router-outlet>
    </div>
  `,
  styles:[`
    .dashboard {text-align:center;margin-top:20px;}
    nav button {margin:5px;padding:8px 16px;border:none;background:#2196f3;color:white;border-radius:5px;cursor:pointer;}
    nav button:hover{background:#0b7dda;}
  `],
  animations:[ trigger('fadeIn', [ transition(':enter',[style({opacity:0}),animate('700ms',style({opacity:1}))]) ]) ]
})
export class AdminDashboardComponent {
  constructor(private auth:AuthService, private router:Router){}
  logout(){ this.auth.logout(); this.router.navigate(['/login']); }
}