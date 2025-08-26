import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { MatMenuModule } from "@angular/material/menu";
import { MatBadgeModule } from "@angular/material/badge";
import { MatButtonModule } from "@angular/material/button";
import { Router } from "@angular/router";
import { AuthService } from "../../services/user.service";
import { CartService } from "../../services/cart.service";
@Component({
  selector: "app-account-menu",
  templateUrl: "./account-menu.component.html",
  styleUrls: ["./account-menu.component.scss"],
  standalone: true,
  imports: [
    MatButtonModule,
    MatMenuModule,
    MatIconModule,
    CommonModule,
    MatBadgeModule,
  ],
})
export class AccountMenuComponent {
  isLoggedIn = false;
  cartItemCount = 0;
  constructor(private authService: AuthService, private router: Router, private cartService : CartService) {
    this.authService.currentUser.subscribe((user) => {
      this.isLoggedIn = !!user;      
      if (this.isLoggedIn) {
        this.cartService.getTotalCartProducts().subscribe((count) => {
          this.cartItemCount = count;
        });
      } else {
        this.cartItemCount = 0; 
      }
    });
  }
  onLoginLogout() {
    if (this.isLoggedIn) {
      this.authService.logout();
    } else {
      this.router.navigate(["/"]);
    }
  }
}
