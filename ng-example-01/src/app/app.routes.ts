import { Routes } from '@angular/router';
import { User } from './components/user/user';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { PageNotFound } from './components/page-not-found/page-not-found';
// import { Products } from './components/products/products';
// import { ProductDetails } from './components/product-details/product-details';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'home', component: Home },
  { path: 'user', component: User },
  {
    path: 'products',
    // component: Products,
    loadComponent: () => import('./components/products/products').then((c) => c.Products),
  },
  {
    path: 'product/:id',
    // component: ProductDetails
    loadComponent: () =>
      import('./components/product-details/product-details').then((c) => c.ProductDetails),
  },
  { path: '**', component: PageNotFound },
];
