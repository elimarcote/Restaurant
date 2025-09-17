import { Injectable } from '@angular/core';

export interface Product{
  id:number;
  nombre:string;
  descripcion:string;
  precio:number;
  img: string;
}
@Injectable({
  providedIn: 'root'
})



export class Products {

 private products:Product[]=[{
id:1,
nombre:'Salada',
descripcion: 'Salada de vegetais',
precio:45,
img: './img/salada.jpg'

 }, {
id:2,
nombre:'Arroz',
descripcion: 'Prato tradicional',
precio:50,
img:'./img/prato.jpg'

 },
 {
id:3,
nombre: 'Strogonof',
descripcion: 'Frango com arroz e batata',
precio: 50,
img: './img/estrogonof.jpg'

 }

]

 constructor() {}
 getProducts():Product[]{
  return this.products;

}}
