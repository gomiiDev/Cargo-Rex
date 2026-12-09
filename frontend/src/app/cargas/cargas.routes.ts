import { Routes } from '@angular/router';

export default [
  {
    path: '',
    title: 'Cargas guardadas · Cargo-Rex',
    loadComponent: () => import('./lista-cargas').then((m) => m.ListaCargas),
  },
  {
    path: ':id',
    title: 'Detalle de la carga · Cargo-Rex',
    loadComponent: () => import('./detalle-carga').then((m) => m.DetalleCarga),
  },
] satisfies Routes;
