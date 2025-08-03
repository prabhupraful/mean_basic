import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField, MatLabel } from "@angular/material/form-field";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';

@Component({
  selector: 'app-customer-edit',
  standalone: true,
  imports: [ReactiveFormsModule, MatButtonModule, RouterModule, CommonModule, MatIconModule, MatButtonModule, RouterModule, MatIconModule, MatFormField, MatLabel],
  templateUrl: './customer-edit.component.html',
  styleUrl: './customer-edit.component.css'
})
export class CustomerEditComponent implements OnInit {

 
   private activatedRoute = inject(ActivatedRoute);
   private customerService = inject(CustomerService);
   customer!: Customer;
   customerId! : string;
   form!: FormGroup;
   router = inject(Router);
   
   
 
      ngOnInit():void{
        this.customerId = this.activatedRoute.snapshot.params['id'];

        this.form = new FormGroup({
            name: new FormControl('',[Validators.required]),
            email: new FormControl('',[Validators.required]),
            phone: new FormControl('',[Validators.required]),
            date: new FormControl('',[Validators.required])
        });

        if(this.customerId){
          this.customerService.getById(this.customerId).subscribe(
            data => {
              this.customer = data;
              this.form.patchValue(data);
            },
              error =>{
                  console.error('error', error);
              }
          );
        }
      }
   
     onSubmit(){
        if(this.form.valid){
           this.customerService.put(this.customerId,this.form.value).subscribe(
             data=>{
             console.log("Data added");
             this.router.navigate(['/']);
           },
           error=>{
             console.error("error : ", error);
           }
         );
        }
       
     }
}
