import { Routes } from '@angular/router';

const formulario = () => import('./formulario-docente').then((m) => m.FormularioDocente);

export default [
  {
    path: '',
    title: 'Docentes · Cargo-Rex',
    loadComponent: () => import('./lista-docentes').then((m) => m.ListaDocentes),
  },
  { path: 'nuevo', title: 'Registrar docente · Cargo-Rex', loadComponent: formulario },
  { path: ':id', title: 'Corregir docente · Cargo-Rex', loadComponent: formulario },
] satisfies Routes;
