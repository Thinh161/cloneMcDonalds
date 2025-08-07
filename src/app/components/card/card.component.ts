import {Component, Input} from '@angular/core';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {ProductService} from '../../services/product.service';
import {Router} from '@angular/router';
import {ProductModel} from '../../model/product.model';

@Component({
  selector: 'app-card',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardImage,
    MatCardActions,
    MatButton
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() product!: ProductModel
  constructor(
    private router: Router,
    private productService: ProductService,
  ) {
  }



  navigateToDetail(id : string){
    this.router.navigate(['/detail',id]).then();
  }

  addtoCart(id : string){
    this.productService.addProductToCart(id);
  }
}
