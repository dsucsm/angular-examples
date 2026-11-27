import { Component, inject, OnInit } from '@angular/core';
import { Navmain } from '../navmain/navmain';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [Navmain],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  productId: string | null = null;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.productId = params.get('id') ?? params.get('productId');
    });
  }
}
