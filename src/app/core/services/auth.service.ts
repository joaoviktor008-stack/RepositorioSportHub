import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<any>(null);
  readonly authState$ = this.userSubject.asObservable();

  constructor() {
    const savedUser = localStorage.getItem('mockUser');
    if (savedUser) {
      this.userSubject.next(JSON.parse(savedUser));
    }
  }

  get currentUser() {
    return this.userSubject.value;
  }

  async register({ email, password, name }: any) {
    // Simulando uma requisição
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = { uid: Date.now().toString(), email, displayName: name };
    localStorage.setItem('mockUser', JSON.stringify(user));
    this.userSubject.next(user);
    return user;
  }

  async login({ email, password }: any) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = { uid: 'mock-123', email, displayName: 'Usuario Teste' };
    localStorage.setItem('mockUser', JSON.stringify(user));
    this.userSubject.next(user);
    return user;
  }

  async logout() {
    localStorage.removeItem('mockUser');
    this.userSubject.next(null);
  }

  async resetPassword(email: string) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return Promise.resolve();
  }
}
