import { Component, Input } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { MatBadgeModule } from "@angular/material/badge";
import { MatDividerModule } from "@angular/material/divider";
import { MatChipsModule } from "@angular/material/chips";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { Product } from "../../services/product.service";
import { CartService } from "../../services/cart.service";
import { AuthService } from "../../services/user.service";
import { slideInBlurredBottom } from "../../app.animations";
@Component({
  selector: "app-product-blob",
  templateUrl: "./product-blob.component.html",
  styleUrls: ["./product-blob.component.scss"],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatBadgeModule,
    MatDividerModule,
    MatChipsModule,
    MatButtonModule,
  ],
  animations: [
    slideInBlurredBottom
  ],
})
export class ProductBlobComponent {
  @Input() products!: Product[];
  constructor(
    private cartService: CartService,
    private authService: AuthService
  ) {}

  addToCart(productId: number) {
    const currentUser = this.authService.getCurrentUser(); 
    if (!currentUser) {
      alert("Debes iniciar sesión para comprar");
      return;
    }
    this.cartService.addProductToCart(currentUser.id, productId).subscribe({
      error: () => alert("Error al añadir al carrito"),
    });
  }
}
