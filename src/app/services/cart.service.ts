import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError, of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { AuthService } from './user.service';
import { Product } from './product.service';
import { environment } from './../../environments/environment';
export interface Cart {
  id: number;
  userId: number;
  productIds: number[];
}
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = environment.cartsApiUrl;
  private userFilter = `${this.apiUrl}?userId=`;
  constructor(private http: HttpClient, private authService: AuthService) { }
  getCart(): Observable<Cart> {
    const user = this.authService.getCurrentUser();
    if (!user) {
      return throwError(() => new Error('Usuario no ha iniciado sesion'));
    }
    return this.http.get<Cart[]>(`${this.userFilter}${user.id}`).pipe(
      switchMap((carts) => {
        const cart = carts[0];
        if (!cart) {
          return this.createCart(user.id);
        }
        return of(cart);
      }),
      catchError((error) => {
        return throwError(() => new Error('carrito no encontrado'));
      })
    );
  }
  addProductToCart(userId: number, productId: number): Observable<Cart> {
    return this.http.get<Cart[]>(`${this.userFilter}${userId}`).pipe(
      switchMap((carts) => {
        const cart = carts[0];
        if (!cart) {
          return throwError(() => new Error('carrito no encontrado'));
        }
        const updatedCart = {
          ...cart,
          productIds: [...cart.productIds, productId]
        };
        return this.http.put<Cart>(`${this.apiUrl}/${cart.id}`, updatedCart);
      }),
      catchError((error) => {
        return throwError(() => new Error('no se pudo añadir producto al carrito'));
      })
    );
  }
  updateCart(cartId: number, cart: Cart): Observable<Cart> {
    return this.http.put<Cart>(`${this.apiUrl}/${cartId}`, cart).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to update cart'));
      })
    );
  }
  private createCart(userId: number): Observable<Cart> {
    const newCart = { userId, productIds: [] };
    return this.http.post<Cart>(this.apiUrl, newCart).pipe(
      catchError((error) => {
        return throwError(() => new Error('Failed to create cart'));
      })
    );
  }
  calculateCartTotal(products: Product[]): number {
    return products.reduce((sum, p) => sum + p.price, 0);
  }
  getTotalCartProducts(): Observable<number> {
    return this.getCart().pipe(
      map((cart) => cart.productIds.length),
      catchError((error) => {
        return of(0);
      })
    );
  }
}
