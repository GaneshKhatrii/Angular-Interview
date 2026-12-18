import { Routes } from '@angular/router';
import { canDeactivateGuard } from '../../core/guards/can-deactivate-guard';

export const AdminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard/dashboard').then((c) => c.Dashboard),
    children: [
      {
        path: 'employees',
        loadComponent: () =>
          import('./pages/employees-list/employees-list').then((c) => c.EmployeesList),
      },

      {
        path: 'test1',
        loadComponent: () => import('./pages/test1/test1').then((c) => c.Test1),
      },

      {
        path: 'test2',
        loadComponent: () => import('./pages/test2/test2').then((c) => c.Test2),
      },

      {
        path: 'test3',
        loadComponent: () => import('./pages/test3/test3').then((c) => c.Test3),
      },
      {
        path: 'canDeactivateGuard',
        canDeactivate: [canDeactivateGuard],
        loadComponent: () =>
          import('./pages/can-deactivate-guard-comp/can-deactivate-guard-comp').then(
            (c) => c.CanDeactivateGuardComp,
          ),
      },
    ],
  },
];
