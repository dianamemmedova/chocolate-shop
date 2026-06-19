import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { AuthModalService } from '../../core/services/auth-modal.service';
import { CheckoutModalComponent } from '../../shared/checkout-modal/checkout-modal.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, CheckoutModalComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent {
  showCheckout = signal(false);

  constructor(
    public cartService: CartService,
    private authService: AuthService,
    public authModal: AuthModalService
  ) {}

  increase(id: number, currentQty: number): void {
    this.cartService.updateQuantity(id, currentQty + 1);
  }

  decrease(id: number, currentQty: number): void {
    if (currentQty <= 1) {
      this.cartService.removeFromCart(id);
    } else {
      this.cartService.updateQuantity(id, currentQty - 1);
    }
  }

  remove(id: number): void {
    this.cartService.removeFromCart(id);
  }

  startCheckout(): void {
    const user = this.authService.currentUser();
    if (!user) {
      this.authModal.openLogin();
    } else {
      this.showCheckout.set(true);
    }
  }

  closeCheckout(): void {
    this.showCheckout.set(false);
  }

  finishCheckout(): void {
    this.showCheckout.set(false);
  }
}