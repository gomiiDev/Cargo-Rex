// Arranca el backend para las pruebas de extremo a extremo con una base propia, vacía en cada ejecución.
// La API no permite eliminar datos: por eso se borra y se crea la base. Nunca toca la base de desarrollo.
import { spawn, spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'cargorex_e2e';
const PUERTO = '8081';
const raiz = fileURLToPath(new URL('../../', import.meta.url));
const windows = process.platform === 'win32';

for (const orden of [
  ['dropdb', '-U', 'cargorex', '--if-exists', BASE],
  ['createdb', '-U', 'cargorex', BASE],
]) {
  const resultado = spawnSync('docker', ['compose', 'exec', '-T', 'db', ...orden], {
    cwd: raiz,
    stdio: 'inherit',
  });
  if (resultado.status !== 0) {
    console.error(
      'No se pudo preparar la base de pruebas. ¿Está en marcha "docker compose up -d"?',
    );
    process.exit(1);
  }
}

const carpeta = join(raiz, 'backend');
const mvnw = join(carpeta, windows ? 'mvnw.cmd' : 'mvnw');
const backend = spawn(`"${mvnw}" -q spring-boot:run`, {
  cwd: carpeta,
  env: { ...process.env, DB_NAME: BASE, SERVER_PORT: PUERTO },
  stdio: 'inherit',
  shell: true,
});
backend.on('exit', (codigo) => process.exit(codigo ?? 0));
for (const senal of ['SIGINT', 'SIGTERM']) {
  process.on(senal, () => backend.kill(senal));
}
