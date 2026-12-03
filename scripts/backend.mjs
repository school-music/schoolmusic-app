import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const checkout = fileURLToPath(new URL('../out/backend-7343d3d/', import.meta.url));
const override = fileURLToPath(new URL('../docker/mobile.compose.yml', import.meta.url));
const commit = '7343d3dbb0939e313f1cccb67d57754ac72c37cf';
const previousEnv = fileURLToPath(new URL('../out/backend-bd101e8/.env', import.meta.url));
const envFile = existsSync(previousEnv) ? previousEnv : checkout + '.env';

function run(command, args, cwd = root, capture = false) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
  return result.stdout?.trim();
}

if (!existsSync(checkout + '.git')) {
  mkdirSync(root + 'out', { recursive: true });
  run('git', ['init', checkout]);
  run('git', ['remote', 'add', 'origin', 'https://github.com/school-music/schoolmusic-backend.git'], checkout);
}
if (spawnSync('git', ['rev-parse', '--verify', 'HEAD'], { cwd: checkout }).status !== 0) {
  run('git', ['fetch', '--depth=1', 'origin', commit], checkout);
  run('git', ['checkout', '--detach', commit], checkout);
}
if (run('git', ['rev-parse', 'HEAD'], checkout, true) !== commit) {
  throw new Error('The backend checkout is not at the pinned SchoolMusic commit');
}
if (!existsSync(envFile)) {
  const secretKeys = ['DB_ROOT_PASSWORD', 'DB_PASSWORD', 'REDIS_PASSWORD', 'JWT_KEY'];
  const config = secretKeys.map((key) => key + '=' + randomBytes(32).toString('hex'));
  writeFileSync(envFile, config.concat('DB_USER=schoolmusic', '').join('\n'), { flag: 'wx', mode: 0o600 });
}

const qa = process.argv.includes('--qa');
const args = process.argv.slice(2).filter((arg) => arg !== '--qa');
const qaOverride = fileURLToPath(new URL('../docker/qa.compose.yml', import.meta.url));
run('docker', ['compose', '--project-name', qa ? 'schoolmusic-mobile-qa-v2' : 'schoolmusic-mobile-v2',
  '--env-file', envFile, '-f', checkout + 'docker-compose.yml', '-f', override,
  ...(qa ? ['-f', qaOverride] : []), ...(args.length ? args : ['up', '-d', '--wait', '--wait-timeout', '120'])], checkout);
