import { Routes } from '@angular/router';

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
    ],
  },
];
