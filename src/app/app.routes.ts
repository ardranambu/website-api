import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { SinglePage } from './pages/single-page/single-page';

export const routes: Routes = [
    {
    path:"",
    component:Home,
},
{
    path:"contact",
    component:Contact,
},
{
    path:"product",
    component:Product
},
{
    path:'products/:id',
    component:SinglePage
}

];


