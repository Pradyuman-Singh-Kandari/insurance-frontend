import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { trigger, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="login-container" [@fadeIn]>
    <form [formGroup]="loginForm" (ngSubmit)="submit()">
      <h2>Login</h2>

      <label>User ID</label>
      <input class="form-control" formControlName="userId" placeholder="Enter User ID"/>
      <div *ngIf="userId?.invalid && userId?.touched" class="error">User ID is required</div>

      <label>Password</label>
      <input type="password" class="form-control" formControlName="password"/>
      <div *ngIf="password?.invalid && password?.touched" class="error">Password is required</div>

      <label>Role</label>
      <select class="form-control" formControlName="role">
        <option value="admin">Admin</option>
        <option value="underwriter">Underwriter</option>
      </select>

      <button class="btn" type="submit" [disabled]="loginForm.invalid">Login</button>
      <p class="error">{{message}}</p>
    </form>
  </div>
  `,
  styles: [`
    .login-container { max-width:400px;margin:auto;padding:20px;background:#fafafa;border-radius:8px; }
    .form-control { margin-bottom:10px;width:100%;padding:8px;border-radius:4px; }
    .btn { margin-top:10px;width:100%;background:#1976d2;color:white;padding:10px;border:none;border-radius:5px }
    .btn:hover { background:#125ea2; }
    .error { font-size:0.85em;color:red; }
  `],
  animations: [
    trigger('fadeIn', [ transition(':enter', [ style({opacity:0}), animate('0.6s', style({opacity:1})) ]) ])
  ]
})
export class LoginComponent {
  loginForm: FormGroup;
  message = '';

  constructor(private fb:FormBuilder, private auth:AuthService, private router:Router){
    this.loginForm = this.fb.group({
      userId: ['', Validators.required],   // ✅ only required
      password: ['', Validators.required], // ✅ only required
      role: ['admin']
    })
  }

  get userId(){ return this.loginForm.get('userId'); }
  get password(){ return this.loginForm.get('password'); }

  submit() {
    if(this.loginForm.invalid) return;
    const { userId, password, role } = this.loginForm.value;

    this.auth.login(userId!, password!).subscribe({
      next: res => {
        if(res.includes('successful')){
          this.auth.setRole(role!);
          this.router.navigate([role==='admin'?'/admin-dashboard':'/underwriter-dashboard']);
        } else { this.message='❌ Wrong User ID or Password'; }
      },
      error: () => this.message='❌ Backend not reachable'
    });
  }
}