import { Routes } from '@angular/router';
import { rutaPendiente } from '../compartido/pagina-pendiente';

export default [
  rutaPendiente('', 'Docentes'),
  rutaPendiente('nuevo', 'Registrar docente'),
  rutaPendiente(':id', 'Corregir docente'),
] satisfies Routes;
