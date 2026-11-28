import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface Product 
{
     id:number,
     title:string,
     description:string,
     image:string,
     price:number,
     category:string,
     rating:{rate:number,count:number}
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private httpClient:HttpClient) { }

  getProducts()
  {
      return this.httpClient.get<Product[]>("https://fakestoreapi.com/products")
  }

  getProductById(id:number)
  {
     return this.httpClient.get<Product>(`https://fakestoreapi.com/products/${id}`)
  }
  

}
