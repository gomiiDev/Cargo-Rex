import { Routes } from '@angular/router';

export default [
  {
    path: '',
    title: 'Periodos académicos · Cargo-Rex',
    loadComponent: () => import('./lista-periodos').then((m) => m.ListaPeriodos),
  },
  {
    path: 'nuevo',
    title: 'Registrar periodo · Cargo-Rex',
    loadComponent: () => import('./formulario-periodo').then((m) => m.FormularioPeriodo),
  },
] satisfies Routes;
