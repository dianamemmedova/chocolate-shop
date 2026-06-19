import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../core/services/menu.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {
  categories = computed(() => this.menuService.getCategories());

  itemsByCategory = computed(() => {
    return this.categories().map(cat => ({
      name: cat,
      items: this.menuService.getByCategory(cat),
    }));
  });

  constructor(private menuService: MenuService) {}
}