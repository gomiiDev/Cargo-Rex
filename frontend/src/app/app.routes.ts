import { Routes } from '@angular/router';

/** Rutas de specs/007-base-angular/contracts/rutas.md. Cada sección se carga de forma diferida. */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Generar carga · Cargo-Rex',
    loadComponent: () => import('./cargas/generar-carga').then((m) => m.GenerarCarga),
  },
  { path: 'cargas', loadChildren: () => import('./cargas/cargas.routes') },
  { path: 'docentes', loadChildren: () => import('./docentes/docentes.routes') },
  { path: 'periodos', loadChildren: () => import('./periodos/periodos.routes') },
  { path: 'umbrales', loadChildren: () => import('./umbrales/umbrales.routes') },
  {
    path: '**',
    title: 'Página no encontrada · Cargo-Rex',
    loadComponent: () =>
      import('./compartido/pagina-no-encontrada').then((m) => m.PaginaNoEncontrada),
  },
];
