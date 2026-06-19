import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { AuthModalService } from '../../core/services/auth-modal.service';

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-modal.component.html',
  styleUrl: './login-modal.component.scss',
})
export class LoginModalComponent {
  email = '';
  password = '';
  error = signal('');

  constructor(
    private authService: AuthService,
    public authModal: AuthModalService
  ) {}

  submit(): void {
    if (!this.email || !this.password) {
      this.error.set('Bütün xanaları doldurun.');
      return;
    }
    const result = this.authService.login(this.email, this.password);
    if (result.success) {
      this.error.set('');
      this.email = '';
      this.password = '';
      this.authModal.closeAll();
    } else {
      this.error.set(result.message ?? 'Xəta baş verdi.');
    }
  }

  switchToRegister(): void {
    this.authModal.openRegister();
  }

  close(): void {
    this.authModal.closeAll();
  }
}