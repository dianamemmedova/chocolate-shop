import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthModalService {
  loginOpen = signal(false);
  registerOpen = signal(false);

  openLogin(): void {
    this.registerOpen.set(false);
    this.loginOpen.set(true);
  }

  openRegister(): void {
    this.loginOpen.set(false);
    this.registerOpen.set(true);
  }

  closeAll(): void {
    this.loginOpen.set(false);
    this.registerOpen.set(false);
  }
}