import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    title: 'Login – eGramSwaraj',
    loadComponent: () => import('./pages/login/login').then(m => m.Login),
  },
  {
    path: 'panchayat-dashboard',
    title: 'Panchayat Dashboard – eGramSwaraj',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/panchayat-dashboard/panchayat-dashboard').then(m => m.PanchayatDashboard),
  },
  {
    path: 'beneficiary-dashboard',
    title: 'Beneficiary Dashboard – eGramSwaraj',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/beneficiary-dashboard/beneficiary-dashboard').then(m => m.BeneficiaryDashboard),
  },
  { path: '**', redirectTo: 'login' },
];
