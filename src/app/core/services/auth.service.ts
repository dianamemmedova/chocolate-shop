import { Injectable, signal } from '@angular/core';
import { User } from '../models/user';

const USERS_KEY = 'chocolate_users';
const SESSION_KEY = 'chocolate_session';

function loadUsers(): User[] {
  try {
    const stored = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (stored.length === 0) {
      const defaultUser: User = {
        id: 'demo-1',
        firstName: 'Aynur',
        lastName: 'Əliyeva',
        email: 'demo@chocolate.az',
        password: '123456',
        createdAt: new Date().toISOString(),
      };
      saveUsers([defaultUser]);
      return [defaultUser];
    }
    return stored;
  } catch {
    return [];
  }
}

function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadSession(): User | null {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(loadSession());

  register(data: Omit<User, 'id' | 'createdAt'>): { success: boolean; message?: string } {
    const users = loadUsers();
    if (users.some(u => u.email === data.email)) {
      return { success: false, message: 'Bu email artıq qeydiyyatdan keçib.' };
    }

    const newUser: User = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    const updated = [...users, newUser];
    saveUsers(updated);
    this.setSession(newUser);
    return { success: true };
  }

  login(email: string, password: string): { success: boolean; message?: string } {
    const users = loadUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Email və ya şifrə yanlışdır.' };
    }
    this.setSession(user);
    return { success: true };
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(SESSION_KEY);
  }

  private setSession(user: User): void {
    this.currentUser.set(user);
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  }
}