import { Injectable } from '@angular/core';
import {ProductModel} from '../model/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }
  cartList: ProductModel[]=[];
  productList: ProductModel[] = [
    {
      id:"1",
      name:"20 miếng Gà Viên Vui Vẻ",
      image:"https://mcdonalds.vn/uploads/2018/20-mieng-Ga-vien-Vui-ve.jpg",
      priceDineIn:121000,
      priceTanSonNhat:139000,
      priceDelivery:139000,
      quantity:0,
    },
    {
      id:"2",
      name:"6 Miếng Cánh Gà McWings™",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/6-wings.png",
      priceDineIn:125000,
      priceTanSonNhat:135000,
      priceDelivery:135000,
      quantity:0,
    },
    {
      id:"3",
      name:"10 Miếng Cánh Gà McWings™",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/10-wings.png",
      priceDineIn:179000,
      priceTanSonNhat:191000,
      priceDelivery:191000,
      quantity:0,
    },
    {
      id:"4",
      name:"6 miếng Gà Viên Vui Vẻ",
      image:"https://mcdonalds.vn/uploads/2018/6-mieng-Ga-vien-Vui-ve.jpg",
      priceDineIn:49000,
      priceTanSonNhat:59000,
      priceDelivery:59000,
      quantity:0,
    },
    {
      id:"5",
      name:"9 miếng Gà Viên Vui Vẻ",
      image:"https://mcdonalds.vn/uploads/2018/9-mieng-Ga-vien-Vui-ve.jpg",
      priceDineIn:69000,
      priceTanSonNhat:79000,
      priceDelivery:79000,
      quantity:0,
    },
    {
      id:"6",
      name:"3 miếng Cánh Gà McWings™",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/3pcs_chicken_mcwings.png",
      priceDineIn:69000,
      priceTanSonNhat:75000,
      priceDelivery:75000,
      quantity:0,
    },
    {
      id:"7",
      name:"3 miếng gà rán",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/3-ga-ran.png",
      priceDineIn:103000,
      priceTanSonNhat:109000,
      priceDelivery:109000,
      quantity:0,
    },
    {
      id:"8",
      name:"5 miếng gà rán",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/5-ga-ran.png",
      priceDineIn:176000,
      priceTanSonNhat:179000,
      priceDelivery:179000,
      quantity:0,
    },
    {
      id:"9",
      name:"1 miếng gà rán - 183 Kcal",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/1-ga-ran.png",
      priceDineIn:37000,
      priceTanSonNhat:39000,
      priceDelivery:39000,
      quantity:0,
    },
    {
      id:"10",
      name:"9 miếng gà rán",
      image:"https://mcdonalds.vn/uploads/2018/food/ga-ran/9-ga-ran.png",
      priceDineIn:289000,
      priceTanSonNhat:299000,
      priceDelivery:299000,
      quantity:0,
    },
  ];
  getDetailProduct(id: string):ProductModel{
    let product=this.productList.find(item=>item.id === id);
    if(product){
      return product;
    }else{
      return {} as ProductModel;
    }
  }

  addProductToCart(id:string){
    let product=this.productList.find(item=>item.id === id);
    if(product){
      let productInCart = this.cartList.find(itemCart=>product.id === itemCart.id)
      if(productInCart){
        product.quantity+=1;
      }else{
        product.quantity+=1;
        this.cartList.push(product);
      }
    }

  }
  truProductToCart(id: string) {
    let product = this.productList.find(item => item.id === id);
    if (product) {
      let productInCart = this.cartList.find(itemCart => product.id === itemCart.id);
      if (productInCart) {
        product.quantity -= 1;
        // Nếu số lượng = 0 thì xóa khỏi giỏ
        if (product.quantity <= 0) {
          this.cartList = this.cartList.filter(itemCart => itemCart.id !== id);
        }
      }
    }
  }
  getItemTotal(item: ProductModel): number {
    return item.priceDelivery * item.quantity;
  }

  getCartTotal(): number {
    return this.cartList.reduce((sum, item) =>
      sum + (item.priceDelivery * item.quantity), 0);
  }
}



