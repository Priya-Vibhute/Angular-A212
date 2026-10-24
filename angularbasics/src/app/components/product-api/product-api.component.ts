import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-api',
  imports: [CommonModule],
  templateUrl: './product-api.component.html',
  styleUrl: './product-api.component.css'
})
export class ProductApiComponent {

  products:Product[]=[]

  constructor(private productService:ProductService)
  {
    
  }


  ngOnInit()
  {
     this.productService.getProducts()
     .subscribe({
      next:(data)=>{this.products=data},
      error:(error)=>{}
     })
  }

}
