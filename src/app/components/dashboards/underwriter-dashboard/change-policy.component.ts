import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-change-policy-type',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Change Policy Type</h3>
  <form [formGroup]="form" (ngSubmit)="change()">
    <input placeholder="Policy ID" formControlName="id"/>
    <input placeholder="New Type" formControlName="type"/>
    <button>Change</button>
  </form>
  <p>{{message}}</p>
  `
})
export class ChangePolicyTypeComponent implements OnInit {
  form!: FormGroup;
  message='';
  constructor(private fb:FormBuilder,private vs:VehicleService){}
  ngOnInit(){ this.form=this.fb.group({id:['',Validators.required],type:['',Validators.required]}); }
  change(){ this.vs.updateType(this.form.value.id!,this.form.value.type!).subscribe(()=>this.message='Updated'); }
}