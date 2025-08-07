import { Component } from '@angular/core';
import {ProductModel} from '../../model/product.model';
import {ActivatedRoute} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage, MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-detail',
  imports: [
    MatCardImage,
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent {

  productDetails!: ProductModel;
  constructor(
    private  activateRoute: ActivatedRoute,
    private productService: ProductService
  )

  {
    let {id} = this.activateRoute.snapshot.params;
    console.log(id);

    this.productDetails=this.productService.getDetailProduct(id)
  }
  addtoCart(id : string){
    this.productService.addProductToCart(id);
  }

}
