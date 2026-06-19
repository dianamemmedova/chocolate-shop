import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { AuthModalService } from '../../core/services/auth-modal.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  cartCount = computed(() => this.cartService.count());
  user = computed(() => this.authService.currentUser());
  accountOpen = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    public authModal: AuthModalService
  ) {}

  toggleAccount(): void {
    this.accountOpen = !this.accountOpen;
  }

  logout(): void {
    this.authService.logout();
    this.accountOpen = false;
  }
}