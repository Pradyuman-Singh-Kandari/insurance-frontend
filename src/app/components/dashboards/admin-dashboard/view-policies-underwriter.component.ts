import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService, VehiclePolicy } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-view-policies-underwriter',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Policies by Underwriter</h3>
  <form [formGroup]="form" (ngSubmit)="fetch()">
    <input placeholder="Underwriter ID" formControlName="id"/>
    <button>Fetch</button>
  </form>
  <ul>
    <li *ngFor="let p of policies">{{p.policyId}} - {{p.customerName}} - {{p.vehicleNo}}</li>
  </ul>
  `
})
export class ViewPoliciesUnderwriterComponent implements OnInit {
  form!: FormGroup;
  policies: VehiclePolicy[] = [];

  constructor(private fb:FormBuilder, private vs:VehicleService){}

  ngOnInit() {
    this.form = this.fb.group({ id: ['', Validators.required] });
  }

  fetch() {
    this.vs.getByUnderwriter(this.form.value.id!).subscribe(r => this.policies = r);
  }
}