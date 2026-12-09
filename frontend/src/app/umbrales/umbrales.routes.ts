import { Routes } from '@angular/router';

export default [
  {
    path: '',
    title: 'Umbrales · Cargo-Rex',
    loadComponent: () => import('./lista-umbrales').then((m) => m.ListaUmbrales),
  },
] satisfies Routes;
