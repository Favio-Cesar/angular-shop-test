import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule, NgIf } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { Product, ProductService } from '../../services/product.service';
import { Cart, CartService } from '../../services/cart.service';
import { AuthService } from '../../services/user.service';
import { ProductRowComponent } from '../../components/product-row/product-row.component';
import { slideInBlurredBottom } from '../../app.animations';
@Component({
  selector: 'app-cart',
  standalone: true,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
  imports: [MatCardModule, CommonModule, NgIf, MatDividerModule, MatButtonModule, ProductRowComponent],
  animations: [slideInBlurredBottom]
})
export class CartComponent implements OnInit {
  cartProducts: Product[] = [];
  cartTotal: number = 0;
  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.authService.currentUser.subscribe((user) => {
      if (!user) {
        this.router.navigate(['/']);
      } else {
        this.loadCart();
      }
    });
  }
  private loadCart(): void {
    this.cartService.getCart().subscribe({
      next: (cart: Cart) => {
        this.cartProducts = this.productService.getProductByCart(cart.productIds);
        this.updateCartTotal();
      },
      error: (error) => {       
        this.cartProducts = [];
        this.cartTotal = 0;
        throw new Error('Error al obtener el carrito:', error);
      },
    });
  }
  private updateCartTotal(): void {
    this.cartTotal = this.cartProducts.reduce((sum, p) => sum + p.price, 0);
  }
  onCartUpdated(): void {
    this.loadCart();
  }
}
