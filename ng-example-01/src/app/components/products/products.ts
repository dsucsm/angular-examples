import { Component, inject } from '@angular/core';
import { Navmain } from '../navmain/navmain';
// import { RouterLink} from '@angular/router';
import { Router } from '@angular/router';

@Component({
  // imports: [Navmain, RouterLink],
  imports: [Navmain],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  private router = inject(Router);
  productId: number | null = null;
  showProductDetails(productId: number) {
    this.productId = productId;
    // Implementation for showing product details
    this.router.navigate(['/product', productId]);
  } 
}
