import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UnderWriterService, UnderWriter } from '../../../services/underwriter.service';

@Component({
  standalone: true,
  selector: 'app-search-underwriter',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <h3>Search Underwriter</h3>
  <form [formGroup]="form" (ngSubmit)="search()">
    <input placeholder="Name" formControlName="name"/>
    <button>Search</button>
  </form>
  <ul>
    <li *ngFor="let u of results">{{u.id}} - {{u.name}} - {{u.dob}}</li>
  </ul>
  `
})
export class SearchUnderwriterComponent implements OnInit {
  form!: FormGroup;
  results: UnderWriter[] = [];

  constructor(private fb: FormBuilder, private service: UnderWriterService) {}

  ngOnInit() {
    this.form = this.fb.group({ name: ['', Validators.required] });
  }

  search() {
    this.service.search(this.form.value.name!).subscribe(r => this.results = r);
  }
}