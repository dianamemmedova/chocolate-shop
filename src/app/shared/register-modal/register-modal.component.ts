import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { AuthModalService } from '../../core/services/auth-modal.service';

@Component({
  selector: 'app-register-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register-modal.component.html',
  styleUrl: './register-modal.component.scss',
})
export class RegisterModalComponent {
  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = signal('');

  constructor(
    private authService: AuthService,
    public authModal: AuthModalService
  ) {}

  submit(): void {
    if (!this.firstName || !this.lastName || !this.email || !this.password) {
      this.error.set('Bütün xanaları doldurun.');
      return;
    }
    if (this.password.length < 6) {
      this.error.set('Şifrə minimum 6 simvol olmalıdır.');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error.set('Şifrələr uyğun gəlmir.');
      return;
    }

    const result = this.authService.register({
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
    });

    if (result.success) {
      this.error.set('');
      this.resetForm();
      this.authModal.closeAll();
    } else {
      this.error.set(result.message ?? 'Xəta baş verdi.');
    }
  }

  switchToLogin(): void {
    this.authModal.openLogin();
  }

  close(): void {
    this.authModal.closeAll();
  }

  private resetForm(): void {
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
  }
}