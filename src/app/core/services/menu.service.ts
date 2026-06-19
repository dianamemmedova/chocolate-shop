import { Injectable, signal } from '@angular/core';
import { MenuItem } from '../models/menu-item';
import { MENU_ITEMS } from '../data/menu-data';

@Injectable({ providedIn: 'root' })
export class MenuService {
  private items = signal<MenuItem[]>(MENU_ITEMS);

  getAll(): MenuItem[] {
    return this.items();
  }

  getCategories(): string[] {
    return [...new Set(this.items().map(i => i.category))];
  }

  getByCategory(category: string): MenuItem[] {
    return this.items().filter(i => i.category === category);
  }
}