import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import products from '../../assets/products.json';
export interface Product {
  id: number;
  title: string;
  image: string;
  description: string;
  price: number;
  quantity: number;
  country: string;
  offer: number;
}
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private items: Product[] = products;
  private searchTermSource = new BehaviorSubject<string>('');
  searchTerm$ = this.searchTermSource.asObservable();
  getProducts(): Product[] {
    return this.items;
  }
  getProductById(id: number): Product | undefined {
    return this.items.find(product => product.id === id);
  }
  getProductByCart(ids: number[]): Product[] {
    return this.items.filter(product => ids.includes(product.id));
  }
  setSearchTerm(term: string): void {
    this.searchTermSource.next(term.trim());
  }
}
