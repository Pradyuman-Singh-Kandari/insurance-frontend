import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-renew-policy',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Renew Policy</h3>
  <form [formGroup]="form" (ngSubmit)="renew()">
    <input placeholder="Policy ID" formControlName="id"/>
    <button>Renew</button>
  </form>
  <p *ngIf="policy">✅ Renewed: ToDate {{policy.toDate}}</p>
  `
})
export class RenewPolicyComponent implements OnInit {
  form!: FormGroup;
  policy:any;
  constructor(private fb:FormBuilder,private vs:VehicleService){}
  ngOnInit(){ this.form=this.fb.group({id:[null,Validators.required]}); }
  renew(){ this.vs.renew(this.form.value.id!).subscribe(r=>this.policy=r);}
}