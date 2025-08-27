import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { trigger, style, animate, transition } from '@angular/animations';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-underwriter-dashboard',
  imports: [RouterModule],
  template: `
  <div class="uw-dashboard" [@fadeIn]>
    <h2>Underwriter Dashboard</h2>
    <nav>
      <button routerLink="register-policy">Register Policy</button>
      <button routerLink="renew">Renew Policy</button>
      <button routerLink="change-type">Change Policy Type</button>
      <button routerLink="view-policy">View Policy</button>
      <button routerLink="all-policies">All Policies</button>
      <button (click)="logout()">Logout</button>
    </nav>
    <router-outlet></router-outlet>
  </div>
  `,
  styles: [`
    .uw-dashboard {text-align:center;margin-top:20px;}
    nav button {margin:5px;padding:8px 16px;border:none;background:#4caf50;color:white;
                border-radius:5px;cursor:pointer;}
    nav button:hover{background:#388e3c;}
  `],
  animations: [ trigger('fadeIn', [
    transition(':enter',[style({opacity:0}),animate('0.6s',style({opacity:1}))])
  ])]
})
export class UnderwriterDashboardComponent{
  constructor(private auth:AuthService,private router:Router){}
  logout(){ this.auth.logout(); this.router.navigate(['/login']); }
}