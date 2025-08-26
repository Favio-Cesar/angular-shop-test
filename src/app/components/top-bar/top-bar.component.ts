import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { AccountMenuComponent } from '../account-menu/account-menu.component';
@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss'],
  standalone: true,
  imports: [CommonModule, MatCardModule, SearchBarComponent, AccountMenuComponent]
})
export class TopBarComponent {
  @Input() title: string = '';
}
