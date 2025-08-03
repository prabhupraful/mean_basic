import { Component, inject, OnInit } from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-customer-details',
  standalone: true,
  imports: [ CommonModule , MatButtonModule , MatIconModule , RouterLink],
  templateUrl: './customer-details.component.html',
  styleUrl: './customer-details.component.css'
})
export class CustomerDetailsComponent implements OnInit {

  private activatedRoute = inject(ActivatedRoute);
  private customerService = inject(CustomerService);
  customer!: Customer;
  customerId! : string;

  ngOnInit():void{
    this.customerId = this.activatedRoute.snapshot.params['id'];
     if(this.customerId){
        this.customerService.getById(this.customerId).subscribe(
          data => {
            this.customer = data;
          },
            error =>{
                console.error('error', error);
            }
        );
     }

  }
}
