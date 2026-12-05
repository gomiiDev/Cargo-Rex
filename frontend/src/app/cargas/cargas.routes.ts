import { Routes } from '@angular/router';
import { rutaPendiente } from '../compartido/pagina-pendiente';

export default [
  rutaPendiente('', 'Cargas guardadas'),
  rutaPendiente(':id', 'Detalle de la carga'),
] satisfies Routes;
