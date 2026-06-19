import { Injectable, signal, computed } from '@angular/core';
import { MenuItem } from '../models/menu-item';

export interface CartItem extends MenuItem {
  quantity: number;
}

const STORAGE_KEY = 'chocolate_cart';

function loadCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>(loadCart());

  cartItems = computed(() => this.items());
  count = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
  total = computed(() => this.items().reduce((sum, i) => sum + i.price * i.quantity, 0));

  addToCart(item: MenuItem): void {
    this.items.update(prev => {
      const existing = prev.find(i => i.id === item.id);
      const updated = existing
        ? prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...item, quantity: 1 }];
      saveCart(updated);
      return updated;
    });
  }

  removeFromCart(id: number): void {
    this.items.update(prev => {
      const updated = prev.filter(i => i.id !== id);
      saveCart(updated);
      return updated;
    });
  }

  updateQuantity(id: number, quantity: number): void {
    if (quantity < 1) return;
    this.items.update(prev => {
      const updated = prev.map(i => i.id === id ? { ...i, quantity } : i);
      saveCart(updated);
      return updated;
    });
  }

  clearCart(): void {
    this.items.set([]);
    saveCart([]);
  }
}