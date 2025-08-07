import { Component } from '@angular/core';
import {ProductModel} from '../../model/product.model';
import {ProductService} from '../../services/product.service';
import {MatButton} from '@angular/material/button';
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardImage} from '@angular/material/card';

@Component({
  selector: 'app-cart',
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardImage
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  productCart: ProductModel[]=[];

  constructor(public productService: ProductService) {
  }
  addtoCart(id : string){
    this.productService.addProductToCart(id);
  }
  trutoCart(id:string){
    this.productService.truProductToCart(id);
  }
  tinhThanhTien(item: ProductModel): number {
    return this.productService.getItemTotal(item);
  }
  tinhTongTien(): number {
    return this.productService.getCartTotal();
  }
}
