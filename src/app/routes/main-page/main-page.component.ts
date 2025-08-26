import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, debounceTime, distinctUntilChanged, map, Observable, Subscription } from 'rxjs';
import { SectionTitleComponent } from '../../components/section-title/section-title.component';
import { Product, ProductService } from '../../services/product.service';
import { ProductBlobComponent } from '../../components/product-blob/product-blob.component';
@Component({
  selector: 'app-main-page',
  standalone: true,
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
  imports: [SectionTitleComponent, ProductBlobComponent]
})
export class MainPageComponent implements OnInit {
  products!: Product[];
  filteredProductsList: Product[] = [];
  private subscription!: Subscription;
  constructor(private productService: ProductService) {
  }
  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.filteredProductsList = this.products;
    this.subscription = this.productService.searchTerm$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        map((searchTerm) => this.filterProducts(searchTerm))
      )
      .subscribe((filteredProducts) => {
        this.filteredProductsList = filteredProducts;
      });
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  private filterProducts(searchTerm: string): Product[] {
    if (!searchTerm || searchTerm.length < 3) {
      return this.products;
    }
    return this.products.filter((product) =>
      product?.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
