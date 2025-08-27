import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService, VehiclePolicy } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-register-policy',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Register Policy</h3>
  <form [formGroup]="form" (ngSubmit)="register()">
    <input placeholder="Vehicle No" formControlName="vehicleNo"/>
    <input placeholder="Vehicle Type" formControlName="vehicleType"/>
    <input placeholder="Customer Name" formControlName="customerName"/>
    <input placeholder="Engine No" formControlName="engineNo" type="number"/>
    <input placeholder="Chassis No" formControlName="chassisNo"/>
    <input placeholder="Phone (10 digits)" formControlName="phoneNo"/>
    <input placeholder="Type" formControlName="type"/>
    <input type="date" formControlName="fromDate"/>
    <input placeholder="Underwriter ID" formControlName="underWriterId"/>
    <button [disabled]="form.invalid">Register</button>
  </form>
  <p *ngIf="created">✅ Policy: {{created.policyId}}</p>
  `
})
export class RegisterPolicyComponent implements OnInit {
  form!: FormGroup;
  created: VehiclePolicy|null=null;
  constructor(private fb:FormBuilder,private vs:VehicleService){}

  ngOnInit(){
    this.form = this.fb.group({
      vehicleNo:['',Validators.required],
      vehicleType:['',Validators.required],
      customerName:['',Validators.required],
      engineNo:[0,Validators.required],
      chassisNo:['',Validators.required],
      phoneNo:['',[Validators.required,Validators.pattern('^[0-9]{10}$')]],
      type:['',Validators.required],
      fromDate:['',Validators.required],
      underWriterId:['',Validators.required]
    });
  }

  register(){
    const policy: VehiclePolicy = {
      ...this.form.value,
      engineNo: Number(this.form.value.engineNo)
    } as VehiclePolicy;
    this.vs.register(policy).subscribe(r=>this.created=r);
  }
}