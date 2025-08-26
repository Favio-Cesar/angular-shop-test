import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
@Component({
  selector: 'app-product-row',
  standalone: true,
  templateUrl: './product-row.component.html',
  styleUrls: ['./product-row.component.scss'],
  imports: [MatCardModule, CommonModule, MatDividerModule, MatButtonModule],
 
})
export class ProductRowComponent  {
  @Input() product!: Product;
  @Output() cartUpdated = new EventEmitter<void>();
  constructor(private cartService: CartService) { }
  removeFromCart(productId: number): void {
    this.cartService.getCart().subscribe({
      next: (cart) => {
        const updatedProductIds = cart.productIds.filter((id) => id !== productId);
        const updatedCart = { ...cart, productIds: updatedProductIds };
        this.cartService.updateCart(cart.id, updatedCart).subscribe({
          next: () => {
            this.cartUpdated.emit(); 
          },
          error: (error) => {            
            throw new Error('Error al eliminar producto del carrito:', error);
          },
        });
      },
      error: (error) => {        
        throw new Error('Error al obtener el carrito:', error);
      },
    });
  }
}
