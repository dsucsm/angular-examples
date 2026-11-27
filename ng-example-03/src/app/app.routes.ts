import { Routes } from '@angular/router';
import { Photos } from './components/photos/photos';

export const routes: Routes = [
  { path: '', redirectTo: 'photos', pathMatch: 'full' },
  { path: 'photos', component: Photos },
  {
    path: 'photoDetails',
    // component: PhotoDetails
    loadComponent: () =>
      import('./components/photo-details/photo-details').then((c) => c.PhotoDetails),
  }
];
