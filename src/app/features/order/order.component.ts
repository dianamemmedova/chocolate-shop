import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../core/services/menu.service';
import { CartService } from '../../core/services/cart.service';
import { MenuItem } from '../../core/models/menu-item';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss',
})
export class OrderComponent {
  activeCategory = signal('Trüfellər');
  orderType = signal<'pickup' | 'delivery'>('pickup');
  addedIds = signal<Set<number>>(new Set());

  categories = computed(() => this.menuService.getCategories());

  itemsByCategory = computed(() => {
    return this.categories().map(cat => ({
      name: cat,
      items: this.menuService.getByCategory(cat),
    }));
  });

  constructor(
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  setCategory(cat: string): void {
    this.activeCategory.set(cat);
    document.getElementById('cat-' + cat)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  setOrderType(type: 'pickup' | 'delivery'): void {
    this.orderType.set(type);
  }

  addToCart(item: MenuItem, event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(item);
    this.addedIds.update(prev => new Set(prev).add(item.id));
    setTimeout(() => {
      this.addedIds.update(prev => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1500);
  }

  isAdded(id: number): boolean {
    return this.addedIds().has(id);
  }
}