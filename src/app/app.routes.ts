import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Contacto } from './page/contacto/contacto';
import { Productos } from './page/productos/productos';

export const routes: Routes = [
{ path:'', component:Home },
{path:'contacto', component:Contacto},
{path:'productos', component:Productos},
{path:'**', redirectTo:''}

];
