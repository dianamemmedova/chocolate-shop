import { Injectable, signal } from '@angular/core';
import { Order } from '../models/order';

const STORAGE_KEY = 'chocolate_orders';

function loadOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  orders = signal<Order[]>(loadOrders());

  addOrder(data: Omit<Order, 'id' | 'createdAt'>): void {
    const newOrder: Order = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    this.orders.update(prev => {
      const updated = [newOrder, ...prev];
      saveOrders(updated);
      return updated;
    });
  }

  getUserOrders(email: string): Order[] {
    return this.orders().filter(o => o.userEmail === email);
  }
}