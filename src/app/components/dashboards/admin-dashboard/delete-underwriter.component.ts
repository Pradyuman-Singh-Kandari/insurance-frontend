import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnderWriterService } from '../../../services/underwriter.service';

@Component({
  standalone:true,
  selector:'app-delete-underwriter',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Delete Underwriter</h3>
  <form [formGroup]="form" (ngSubmit)="remove()">
    <input placeholder="ID" formControlName="id"/>
    <button>Delete</button>
  </form>
  <p>{{message}}</p>
  `
})
export class DeleteUnderwriterComponent implements OnInit {
  form!: FormGroup;
  message='';

  constructor(private fb:FormBuilder, private service:UnderWriterService){}

  ngOnInit() {
    this.form = this.fb.group({ id: ['', Validators.required] });
  }

  remove() {
    this.service.delete(this.form.value.id!).subscribe(r => this.message = r);
  }
}