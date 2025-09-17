import { Component } from '@angular/core';
import {Product} from '../../services/products';
import {Products} from '../../services/products';


@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos {
productos : Product[] =[];
constructor(private product:Products){
  this.productos = this.product.getProducts();
}
}
