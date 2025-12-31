
import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export type UserRole = 'Farmer' | 'Distributor' | 'Consumer' | 'Admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private mockUsers: (User & { password: string })[] = [
    { id: '1', fullName: 'John Farmer', email: 'farmer@farm.com', password: 'password', role: 'Farmer' },
    { id: '2', fullName: 'Diana Distributor', email: 'dist@dist.com', password: 'password', role: 'Distributor' },
    { id: '3', fullName: 'Connie Consumer', email: 'consumer@mail.com', password: 'password', role: 'Consumer' },
    { id: '4', fullName: 'Adam Admin', email: 'admin@farmchainx.com', password: 'password', role: 'Admin' },
  ];
  
  currentUser = signal<User | null>(null);
  isAuthenticated = computed(() => !!this.currentUser());

  constructor(private router: Router) {
    const storedUser = localStorage.getItem('farmchainx_user');
    if (storedUser) {
        this.currentUser.set(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string): boolean {
    const user = this.mockUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      this.currentUser.set(userWithoutPassword);
      localStorage.setItem('farmchainx_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  }

  signup(fullName: string, email: string, password: string, role: UserRole): boolean {
    const userExists = this.mockUsers.some(u => u.email === email);
    if (userExists) {
        return false;
    }
    const newUser = {
        id: String(this.mockUsers.length + 1),
        fullName,
        email,
        password,
        role
    };
    this.mockUsers.push(newUser);
    return true;
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem('farmchainx_user');
    this.router.navigate(['/login']);
  }
}
