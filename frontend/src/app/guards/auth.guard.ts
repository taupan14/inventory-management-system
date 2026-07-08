// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('[authGuard] isLoggedIn:', authService.isLoggedIn());

  if (authService.isLoggedIn()) {
    return true;
  }

  return router.parseUrl('/login');
};
