import { Routes } from "@angular/router";
import { AuthLayout } from "./layouts/auth-layout/auth-layout";

export const AUTH_ROUTES: Routes = [
    {
        path: '',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                loadComponent: () => import('./pages/login/login').then(c => c.Login)
            },
            {
                path: 'register',
                loadComponent: () => import('./pages/register/register').then(c => c.Register)
            },
            {
                path: 'verify-email',
                loadComponent: () => import('./pages/verify-email/verify-email').then(c => c.VerifyEmail)
            },
            {
                path: 'forgot-password',
                loadComponent: () => import('./pages/forgot-password/forgot-password').then(c => c.ForgotPassword)
            },
            {
                path: 'reset-password/:token',
                loadComponent: () => import('./pages/reset-password/reset-password').then(c => c.ResetPassword)
            },
            {
                path: 'reset-success',
                loadComponent: () => import('./pages/reset-password-success/reset-password-success').then(c => c.ResetPasswordSuccess)
            },
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'login'
            }
        ]
    }
];
