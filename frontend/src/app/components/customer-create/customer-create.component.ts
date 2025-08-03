import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterModule } from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-create',
  standalone: true,
  imports: [MatButtonModule, RouterModule, ReactiveFormsModule , MatFormFieldModule , MatInputModule , MatIconModule],
  templateUrl: './customer-create.component.html',
  styleUrl: './customer-create.component.css'
})
export class CustomerCreateComponent  implements OnInit{
  form!: FormGroup;
  private customerService = inject(CustomerService);
  router = inject(Router);

  ngOnInit(){
      this.form = new FormGroup({
          name: new FormControl('',[Validators.required]),
          email: new FormControl('',[Validators.required]),
          phone: new FormControl('',[Validators.required]),
          date: new FormControl('',[Validators.required])
      });
  }

  onSubmit(){
     if(this.form.valid){
        this.customerService.post(this.form.value).subscribe(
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
