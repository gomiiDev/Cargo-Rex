import AxeBuilder from '@axe-core/playwright';
import { expect, Page, test } from '@playwright/test';

// Recorrido completo contra el backend real (issue #18). La base cargorex_e2e empieza vacía en cada
// ejecución, así que las pruebas van en orden: cada una usa los datos que registró la anterior.
// Los docentes eligen el caso simulado de la API: 1700000004 válida, 1700000009 no válida (RN-03) y
// 1700000011 no se puede generar (faltan datos).

test.describe.configure({ mode: 'serial' });

const DOCENTES = [
  { identificacion: '1700000004', nombres: 'Luis', apellidos: 'Andrade' },
  { identificacion: '1700000009', nombres: 'Ana', apellidos: 'Pérez' },
  { identificacion: '1700000011', nombres: 'Rosa', apellidos: 'Vega' },
];

/** Revisión automática de WCAG 2.1 AA. Muestra las reglas incumplidas y los elementos afectados. */
async function revisarAccesibilidad(page: Page) {
  // Los avisos de Material aparecen con una transición: se mide el color final, no uno intermedio.
  await page.waitForFunction(() =>
    document.getAnimations().every((animacion) => animacion.playState !== 'running'),
  );
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const resumen = violations.map(
    (v) =>
      `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} (${n.failureSummary})`).join(', ')}`,
  );
  expect(resumen).toEqual([]);
}

async function elegir(page: Page, campo: string, opcion: string | RegExp) {
  await page.getByRole('combobox', { name: campo }).click();
  await page.getByRole('option', { name: opcion, exact: typeof opcion === 'string' }).click();
}

async function generar(page: Page, identificacion: string) {
  await page.goto('/');
  await elegir(page, 'Docente', new RegExp(identificacion));
  await elegir(page, 'Periodo', '2026-2');
  await page.getByRole('button', { name: 'Generar carga' }).click();
}

const resultado = (page: Page) => page.locator('.zona-resultado');

test('registra los docentes de prueba', async ({ page }) => {
  await page.goto('/docentes');
  await expect(page.getByText('Todavía no hay docentes registrados.')).toBeVisible();
  await revisarAccesibilidad(page);

  for (const [i, docente] of DOCENTES.entries()) {
    await page
      .getByRole('link', { name: i === 0 ? 'Registrar el primer docente' : 'Registrar docente' })
      .click();
    await expect(page.getByRole('heading', { name: 'Registrar docente' })).toBeVisible();
    await page.getByLabel('Identificación').fill(docente.identificacion);
    await page.getByLabel('Nombres').fill(docente.nombres);
    await page.getByLabel('Apellidos').fill(docente.apellidos);
    await elegir(page, 'Relación laboral', 'Titular');
    await elegir(page, 'Dedicación', 'Tiempo completo');
    if (i === 0) {
      await revisarAccesibilidad(page);
    }
    await page.getByRole('button', { name: 'Registrar docente' }).click();
    await expect(page).toHaveURL(/\/docentes$/);
  }

  await expect(page.getByRole('row')).toHaveCount(DOCENTES.length + 1);
  await expect(page.getByRole('cell', { name: 'Pérez, Ana', exact: true })).toBeVisible();
  await expect(
    page.getByRole('cell', { name: 'Tiempo completo', exact: true }).first(),
  ).toBeVisible();
  await revisarAccesibilidad(page);
});

test('avisa de la identificación repetida junto a su campo', async ({ page }) => {
  await page.goto('/docentes/nuevo');
  await page.getByLabel('Identificación').fill('1700000004');
  await page.getByLabel('Nombres').fill('Otro');
  await page.getByLabel('Apellidos').fill('Docente');
  await elegir(page, 'Relación laboral', 'Titular');
  await elegir(page, 'Dedicación', 'Tiempo completo');
  await page.getByRole('button', { name: 'Registrar docente' }).click();

  await expect(page.getByText(/Ya existe un docente/)).toBeVisible();
  await expect(page).toHaveURL(/\/docentes\/nuevo$/);
  await revisarAccesibilidad(page);
});

test('corrige un docente', async ({ page }) => {
  await page.goto('/docentes');
  await page.getByRole('link', { name: 'Corregir a Vega, Rosa' }).click();
  await expect(page.getByRole('heading', { name: 'Corregir docente' })).toBeVisible();
  await expect(page.getByLabel('Apellidos')).toHaveValue('Vega');
  await revisarAccesibilidad(page);

  await page.getByLabel('Nombres').fill('Rosa María');
  await page.getByRole('button', { name: 'Guardar cambios' }).click();

  await expect(page).toHaveURL(/\/docentes$/);
  await expect(page.getByRole('cell', { name: 'Vega, Rosa María', exact: true })).toBeVisible();
});

test('registra el periodo con fechas escritas como día/mes/año', async ({ page }) => {
  await page.goto('/periodos');
  await revisarAccesibilidad(page);
  await page.getByRole('link', { name: 'Registrar el primer periodo' }).click();

  await page.getByLabel('Código').fill('2026-2');
  await page.getByLabel('Nombre').fill('Octubre 2026 - Febrero 2027');
  await page.getByLabel('Fecha de inicio').fill('1/10/2026');
  await page.getByLabel('Fecha de fin').fill('1/10/2026');
  await page.getByRole('button', { name: 'Registrar periodo' }).click();
  await expect(page.getByText('Debe ser posterior a la fecha de inicio.')).toBeVisible();
  await revisarAccesibilidad(page);

  await page.getByLabel('Fecha de fin').fill('28/2/2027');
  await page.getByRole('button', { name: 'Registrar periodo' }).click();

  await expect(page).toHaveURL(/\/periodos$/);
  const fila = page.getByRole('row', { name: /2026-2/ });
  await expect(fila).toContainText('01/10/2026');
  await expect(fila).toContainText('28/02/2027');
  await revisarAccesibilidad(page);
});

test('muestra los umbrales sin ofrecer editarlos', async ({ page }) => {
  await page.goto('/umbrales');
  await expect(page.getByRole('row')).not.toHaveCount(1);
  await expect(page.getByRole('main').getByRole('button')).toHaveCount(0);
  await revisarAccesibilidad(page);
});

test('genera una carga válida', async ({ page }) => {
  await generar(page, '1700000004');

  await expect(resultado(page).getByRole('heading', { name: 'Válida', exact: true })).toBeVisible();
  await expect(resultado(page)).toContainText('40 de 40 h');
  await expect(resultado(page).getByRole('img')).toHaveAttribute('aria-label', /Total: 40 de 40 h/);
  await revisarAccesibilidad(page);
});

test('genera una carga no válida y muestra la regla incumplida', async ({ page }) => {
  await generar(page, '1700000009');

  await expect(resultado(page).getByRole('heading', { name: 'No válida' })).toBeVisible();
  await expect(resultado(page)).toContainText('39 de 40 h');
  await expect(resultado(page).getByRole('list', { name: 'Reglas incumplidas' })).toContainText(
    'RN-03',
  );
  await revisarAccesibilidad(page);
});

test('distingue una carga que no se pudo generar', async ({ page }) => {
  await generar(page, '1700000011');

  await expect(resultado(page).getByRole('heading', { name: 'No se pudo generar' })).toBeVisible();
  await expect(resultado(page)).toContainText('No se guardó ninguna carga.');
  await expect(resultado(page)).not.toContainText('No válida');
  await revisarAccesibilidad(page);
});

test('avisa de que la carga sustituyó a la anterior', async ({ page }) => {
  await generar(page, '1700000004');

  await expect(resultado(page)).toContainText('Se sustituyó por esta.');
});

test('consulta las cargas, filtra, abre el detalle y vuelve con el filtro', async ({ page }) => {
  await page.goto('/cargas');
  await expect(page.getByRole('row')).toHaveCount(3);
  await revisarAccesibilidad(page);

  await elegir(page, 'Docente', /1700000009/);
  await expect(page).toHaveURL(/docenteId=\d+/);
  await expect(page.getByRole('row')).toHaveCount(2);
  const filtrada = page.url();

  await page.getByRole('link', { name: /Ver detalle/ }).click();
  await expect(page.getByRole('heading', { name: 'Detalle de la carga' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'No válida' })).toBeVisible();
  await revisarAccesibilidad(page);

  await page.getByRole('link', { name: 'Volver a las cargas' }).click();
  await expect(page).toHaveURL(filtrada);
  await expect(page.getByRole('combobox', { name: 'Docente' })).toContainText('1700000009');
  await expect(page.getByRole('row')).toHaveCount(2);
});

test('una carga o una página que no existen lo indican', async ({ page }) => {
  await page.goto('/cargas/999');
  await expect(page.getByText('No encontrado')).toBeVisible();
  await revisarAccesibilidad(page);

  await page.goto('/no-existe');
  await expect(page.getByRole('heading', { name: 'Página no encontrada' })).toBeVisible();
  await revisarAccesibilidad(page);
});

test('se usa con el teclado: saltar al contenido, generar y foco visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('combobox', { name: 'Docente' })).toBeVisible();

  await page.keyboard.press('Tab');
  const saltar = page.getByRole('link', { name: 'Saltar al contenido' });
  await expect(saltar).toBeFocused();
  await expect(saltar).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();

  await page.keyboard.press('Tab');
  const docente = page.getByRole('combobox', { name: 'Docente' });
  await expect(docente).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(docente).toContainText('1700000009');

  await page.keyboard.press('Tab');
  await expect(page.getByRole('combobox', { name: 'Periodo' })).toBeFocused();
  await page.keyboard.press('Tab');
  const boton = page.getByRole('button', { name: 'Generar carga' });
  await expect(boton).toBeFocused();
  await expect(boton).toHaveCSS('outline-width', '3px');
  await page.keyboard.press('Enter');

  await expect(resultado(page).getByRole('heading', { name: 'No válida' })).toBeVisible();
});

test('se puede usar con un zoom del 200 %', async ({ page }) => {
  // 1280 px al 200 % equivalen a 640 px de ancho.
  await page.setViewportSize({ width: 640, height: 400 });
  await generar(page, '1700000004');

  await expect(resultado(page).getByRole('heading', { name: 'Válida', exact: true })).toBeVisible();
  for (const seccion of ['Generar carga', 'Cargas', 'Docentes', 'Periodos', 'Umbrales']) {
    await expect(page.getByRole('navigation').getByRole('link', { name: seccion })).toBeVisible();
  }
});
