import { Component, inject, OnInit } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/customer.model';
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [MatButtonModule, RouterModule , CommonModule , MatIconModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent implements OnInit {

  private customerService = inject(CustomerService);

  customers!: Customer[];

  ngOnInit(){
   this.InitData();
  }

  InitData(): void{
    this.customerService.get().subscribe(
      data=>{
        this.customers = data;
      },
      error =>{
          console.error('error', error);
      }
    );
  }
  
  onDeleteClick(customer : Customer){
    if(window.confirm('Are you sure want to delete : '+ customer.name + ' ? ')){
      this.customerService.delete(customer._id).subscribe(
        data=>{
          this.InitData();
        }
      );
    }
  }

}
