import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface Seccion {
  nombre: string;
  ruta: string;
  exacta: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly secciones: readonly Seccion[] = [
    { nombre: 'Generar carga', ruta: '/', exacta: true },
    { nombre: 'Cargas', ruta: '/cargas', exacta: false },
    { nombre: 'Docentes', ruta: '/docentes', exacta: false },
    { nombre: 'Periodos', ruta: '/periodos', exacta: false },
    { nombre: 'Umbrales', ruta: '/umbrales', exacta: false },
  ];
}
