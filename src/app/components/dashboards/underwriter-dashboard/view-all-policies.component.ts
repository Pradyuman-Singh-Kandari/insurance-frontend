import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService, VehiclePolicy } from '../../../services/vehicle.service';

@Component({
  standalone:true,
  selector:'app-view-all-policies',
  imports:[CommonModule],
  template:`
  <h3>All Policies</h3>
  <ul>
    <li *ngFor="let p of list">
      {{p.policyId}} - {{p.customerName}} - {{p.vehicleNo}} - {{p.type}}
    </li>
  </ul>
  `
})
export class ViewAllPoliciesComponent{
  list:VehiclePolicy[]=[];
  constructor(private vs:VehicleService){ vs.getAll().subscribe(r=>this.list=r); }
}