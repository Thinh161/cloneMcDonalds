import { Component } from '@angular/core';
import {CardComponent} from '../../components/card/card.component';
import {Router} from '@angular/router';
import {ProductService} from '../../services/product.service';
import {ProductModel} from '../../model/product.model';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  productHome: ProductModel[]=[]

  constructor(
    private router: Router,
    private productService: ProductService,
  ) {
    this.productHome=this.productService.productList
  }
}
