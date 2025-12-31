
import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/landing/landing.component').then(m => m.LandingComponent),
    title: 'Welcome to FarmChainX'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent),
    title: 'Login'
  },
  {
    path: 'signup',
    loadComponent: () => import('./components/signup/signup.component').then(m => m.SignupComponent),
    title: 'Sign Up'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard],
    children: [
        { path: '', redirectTo: 'farmer', pathMatch: 'full' }, // Default to farmer for demo
        { 
            path: 'farmer', 
            loadComponent: () => import('./components/dashboard/farmer/farmer.dashboard.component').then(m => m.FarmerDashboardComponent),
            title: 'Farmer Dashboard'
        },
        { 
            path: 'distributor', 
            loadComponent: () => import('./components/dashboard/distributor/distributor.dashboard.component').then(m => m.DistributorDashboardComponent),
            title: 'Distributor Dashboard'
        },
        { 
            path: 'consumer', 
            loadComponent: () => import('./components/dashboard/consumer/consumer.dashboard.component').then(m => m.ConsumerDashboardComponent),
            title: 'Consumer Dashboard'
        },
        { 
            path: 'admin', 
            loadComponent: () => import('./components/dashboard/admin/admin.dashboard.component').then(m => m.AdminDashboardComponent),
            title: 'Admin Dashboard'
        }
    ]
  },
  { path: '**', redirectTo: '' }
];
