import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-view-policy',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>View Policy</h3>
  <form [formGroup]="form" (ngSubmit)="fetch()">
    <input placeholder="Policy ID" formControlName="id"/>
    <button>Fetch</button>
  </form>
  <div *ngIf="policy">{{policy.policyId}} - {{policy.customerName}} - {{policy.vehicleNo}}</div>
  `
})
export class ViewPolicyComponent implements OnInit {
  form!: FormGroup;
  policy:any;
  constructor(private fb:FormBuilder,private vs:VehicleService){}
  ngOnInit(){ this.form=this.fb.group({id:['',Validators.required]}); }
  fetch(){ this.vs.getPolicy(this.form.value.id!).subscribe(r=>this.policy=r);}
}