import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss',
})
export class ContactsComponent {
  name = '';
  email = '';
  message = '';
  sent = signal(false);

  submit(): void {
    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) return;
    this.sent.set(true);
    this.name = '';
    this.email = '';
    this.message = '';
    setTimeout(() => this.sent.set(false), 4000);
  }
}