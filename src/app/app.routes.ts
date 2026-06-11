import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./pages/forgot-password/forgot-password.page').then(m => m.ForgotPasswordPage)
  },
  {
    path: 'tabs',
    loadComponent: () => import('./pages/tabs/tabs.page').then(m => m.TabsPage),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard.page').then(m => m.DashboardPage)
      },
      {
        path: 'workouts-list',
        loadComponent: () => import('./pages/workouts-list/workouts-list.page').then(m => m.WorkoutsListPage)
      },
      {
        path: 'events-list',
        loadComponent: () => import('./pages/events-list/events-list.page').then(m => m.EventsListPage)
      },
      {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.page').then(m => m.ProfilePage)
      },
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: 'workout-form',
    loadComponent: () => import('./pages/workout-form/workout-form.page').then(m => m.WorkoutFormPage),
    canActivate: [authGuard]
  },
  {
    path: 'event-form',
    loadComponent: () => import('./pages/event-form/event-form.page').then(m => m.EventFormPage),
    canActivate: [authGuard]
  }
];
