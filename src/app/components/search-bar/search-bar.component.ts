
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, ViewEncapsulation } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule, MatIconModule],  
})
export class SearchBarComponent {
  @ViewChild('filter') filterInput!: ElementRef;
  constructor(private searchService: ProductService) { }
  ngAfterViewInit(): void {
    fromEvent(this.filterInput.nativeElement, 'input').pipe(
      map((event: any) => (event.target as HTMLInputElement).value.trim()), debounceTime(300), distinctUntilChanged()
    ).subscribe((value: string) => {
      this.searchService.setSearchTerm(value);
    })
  }
}
