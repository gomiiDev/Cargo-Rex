import { Routes } from '@angular/router';
import { rutaPendiente } from '../compartido/pagina-pendiente';

export default [
  {
    path: '',
    title: 'Docentes · Cargo-Rex',
    loadComponent: () => import('./lista-docentes').then((m) => m.ListaDocentes),
  },
  rutaPendiente('nuevo', 'Registrar docente'),
  rutaPendiente(':id', 'Corregir docente'),
] satisfies Routes;
