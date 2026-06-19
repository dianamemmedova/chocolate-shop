import { Component, signal, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout-modal.component.html',
  styleUrl: './checkout-modal.component.scss',
})
export class CheckoutModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() success = new EventEmitter<void>();

  step = signal<'form' | 'success'>('form');
  deliveryType = signal<'pickup' | 'delivery'>('pickup');

  fullName = '';
  phone = '+994 ';
  address = '';

  errors = signal<Record<string, string>>({});

  constructor(
    public cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService
  ) {
    const user = this.authService.currentUser();
    if (user) {
      this.fullName = `${user.firstName} ${user.lastName}`;
    }
  }

  setDeliveryType(type: 'pickup' | 'delivery'): void {
    this.deliveryType.set(type);
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;

    const digitsOnly = value.replace(/\D/g, '').replace(/^994/, '').slice(0, 9);

    let formatted = '+994';
    if (digitsOnly.length > 0) formatted += ' ' + digitsOnly.slice(0, 2);
    if (digitsOnly.length > 2) formatted += ' ' + digitsOnly.slice(2, 5);
    if (digitsOnly.length > 5) formatted += ' ' + digitsOnly.slice(5, 7);
    if (digitsOnly.length > 7) formatted += ' ' + digitsOnly.slice(7, 9);

    this.phone = formatted;
  }

  validate(): boolean {
    const errs: Record<string, string> = {};
    if (!this.fullName.trim()) errs['fullName'] = 'Ad Soyad daxil edin';

    const digits = this.phone.replace(/\D/g, '');
    if (digits.length !== 12) {
      errs['phone'] = 'Düzgün telefon nömrəsi daxil edin (+994 XX XXX XX XX)';
    }

    if (this.deliveryType() === 'delivery' && !this.address.trim()) errs['address'] = 'Ünvan daxil edin';

    this.errors.set(errs);
    return Object.keys(errs).length === 0;
  }

  submit(): void {
    if (!this.validate()) return;

    const user = this.authService.currentUser();
    if (!user) return;

    this.orderService.addOrder({
      userEmail: user.email,
      items: this.cartService.cartItems().map(i => ({
        id: i.id,
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
      })),
      total: this.cartService.total(),
      deliveryType: this.deliveryType(),
      fullName: this.fullName,
      phone: this.phone,
      address: this.deliveryType() === 'pickup' ? 'Özün apar' : this.address,
    });

    this.cartService.clearCart();
    this.step.set('success');
  }

  close(): void {
    this.closed.emit();
  }

  finish(): void {
    this.success.emit();
  }
}