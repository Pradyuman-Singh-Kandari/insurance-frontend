import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone:true,
  selector:'app-update-underwriter-password',
  imports:[CommonModule,ReactiveFormsModule],
  template:`
  <h3>Update Underwriter Password</h3>
  <form [formGroup]="form" (ngSubmit)="update()">
    <input placeholder="Underwriter ID" formControlName="id"/>
    <input type="password" placeholder="New Password" formControlName="password"/>
    <button [disabled]="form.invalid">Update</button>
  </form>
  <p>{{message}}</p>
  `
})
export class UpdateUnderwriterPasswordComponent implements OnInit {
  form!: FormGroup;
  message='';

  constructor(private fb:FormBuilder,private http:HttpClient){}

  ngOnInit(){ 
    this.form = this.fb.group({
      id:['',Validators.required],
      password:['',[Validators.required,Validators.minLength(6)]]
    }); 
  }

  update() {
    const id=this.form.value.id!, password=this.form.value.password!;
    this.http.put(`http://localhost:8080/api/users/updatePassword/${id}?password=${password}`, {}, {responseType:'text'})
      .subscribe({next:res=>this.message=res, error:()=>this.message="❌ Error"});
  }
}