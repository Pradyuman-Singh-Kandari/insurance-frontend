import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnderWriterService } from '../../../services/underwriter.service';

@Component({
  standalone: true,
  selector: 'app-register-underwriter',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <h3>Register Underwriter</h3>
  <form [formGroup]="form" (ngSubmit)="register()">
    <input placeholder="Name" formControlName="name"/>
    <input type="date" formControlName="dob"/>
    <input type="password" placeholder="Password" formControlName="password"/>
    <button [disabled]="form.invalid">Register</button>
  </form>
  <p *ngIf="uwId">✅ Registered with ID: {{uwId}}</p>
  `
})
export class RegisterUnderwriterComponent implements OnInit {
  form!: FormGroup;
  uwId = '';

  constructor(private fb: FormBuilder, private service: UnderWriterService) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('^[A-Za-z ]+$')]],
      dob: ['', Validators.required],
      password: ['', [
        Validators.required, Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).+$/)
      ]]
    });
  }

  register() {
    const { name, dob, password } = this.form.value;
    this.service.register(name!, dob!, password!).subscribe(r => this.uwId = r.id);
  }
}