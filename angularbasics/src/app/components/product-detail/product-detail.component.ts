import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {

  constructor(private activatedRoute: ActivatedRoute,private productService:ProductService)
  {
     
  }

  product!:Product;

  ngOnInit()
  {
      this.activatedRoute.params
      .subscribe(
        {
          next:(value)=>{
            console.log(value["id"])
            this.productService.getProductById(value["id"])
            .subscribe({
              next:(data)=>this.product=data
            })
          }
        }
      )


  }

}
