import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SnackbarService } from '../services/popups/snackbar-service';

export const roleGuard: CanActivateFn = (route, state) => {
  const snackbarService = inject(SnackbarService);
  const router = inject(Router);
  const userData = localStorage.getItem('loginData');
  if (userData) {
    const parsedData = JSON.parse(userData);
    const userRole = parsedData?.role;
    const requiredRole = route.data['role'];
    if (userRole === requiredRole) {
      return true;
    }
  }

  snackbarService.showSnackBar('Acess denied', 'danger');
  return false;
};
