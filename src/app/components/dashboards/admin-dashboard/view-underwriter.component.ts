import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UnderWriterService, UnderWriter } from '../../../services/underwriter.service';

@Component({
  standalone:true,
  selector:'app-view-underwriters',
  imports:[CommonModule],
  template:`
  <h3>All Underwriters</h3>
  <ul>
    <li *ngFor="let u of list">{{u.id}} - {{u.name}} - {{u.dob}}</li>
  </ul>
  `
})
export class ViewUnderwritersComponent {
  list:UnderWriter[]=[];
  constructor(private service:UnderWriterService){ service.getAll().subscribe(r=>this.list=r);}
}