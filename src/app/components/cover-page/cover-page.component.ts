import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { trigger, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-cover-page',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="cover" [@fadeIn]>
      <div class="cover-text">
        <h1>🚗 Vehicle Insurance Portal</h1>
        <p>Seamless Management for Admins & Underwriters</p>
        <a routerLink="/login" class="btn">Go to Login</a>
      </div>
    </div>
  `,
  styles: [`
    
    .cover {
  background: #1976d2; /* fallback color */
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
    .cover-text {background:rgba(0,0,0,0.6);padding:40px;border-radius:10px;text-align:center;}
    .btn {background:#ff9800;padding:10px 20px;border:none;border-radius:6px;color:white;cursor:pointer;}
    .btn:hover {background:#e68900;}
  `],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [ style({opacity:0}), animate('1000ms ease-out', style({opacity:1})) ])
    ])
  ]
})
export class CoverPageComponent {}