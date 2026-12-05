import { Routes } from '@angular/router';
import { rutaPendiente } from '../compartido/pagina-pendiente';

export default [
  rutaPendiente('', 'Periodos académicos'),
  rutaPendiente('nuevo', 'Registrar periodo'),
] satisfies Routes;
