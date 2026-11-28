import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-api',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-api.component.html',
  styleUrl: './product-api.component.css'
})
export class ProductApiComponent {

  products:Product[]=[]

  constructor(private productService:ProductService,private activatedRoute:ActivatedRoute)
  {
    
  }


  ngOnInit()
  {

    this.activatedRoute.queryParams.subscribe(
      {next:(value)=>{

      this.productService.getProducts()
     .subscribe({
      next:(data)=>{
        this.products=data.filter(p=>p.category==value["category"]  )},
      error:(error)=>{}
     })

      }}
    )



     
  }

}
