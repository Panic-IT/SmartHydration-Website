/**
 * Builds dist-preview/: a copy of the site that works from any folder, because every
 * link in it is relative and names its file. Use it to share the site before it has a domain.
 * With drafts/ present, it also shows the drinks that are not on sale yet.
 */
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const out = 'dist-preview';
const drafts = existsSync('drafts');
const built = spawnSync('npx', ['astro', 'build', '--outDir', out], {
  stdio: 'inherit',
  env: { ...process.env, PUBLIC_ORDER_ENDPOINT: '', ...(drafts ? { PUBLIC_DRAFTS: '1' } : {}) },
});
if (built.status !== 0) process.exit(built.status ?? 1);
if (existsSync('drafts/public')) cpSync('drafts/public', out, { recursive: true });

const files = readdirSync(out, { recursive: true }).map(String);
const page = (path) => {
  const [, clean, tail] = path.match(/^([^?#]*)(.*)$/);
  if (/\.[a-z0-9]+$/i.test(clean)) return clean + tail;
  return `${clean.replace(/\/?$/, '/')}index.html${tail}`.replace(/^\//, '');
};
for (const f of files) {
  const file = join(out, f);
  const depth = relative(out, file).split(sep).length - 1;
  const root = '../'.repeat(depth) || './';
  if (f.endsWith('.html')) {
    const html = readFileSync(file, 'utf8')
      .replace(/(\s(?:href|src)=")\/([^"/][^"]*)?"/g, (_, a, p = '') => `${a}${root}${page(p)}"`)
      .replace(/(\ssrcset=")([^"]+)"/g, (_, a, set) => `${a}${set.replaceAll(/(^|,\s*)\//g, `$1${root}`)}"`)
      .replace('data-root="/"', `data-root="${root}" data-index="index.html"`);
    writeFileSync(file, html);
  } else if (f.endsWith('.css')) {
    writeFileSync(file, readFileSync(file, 'utf8').replace(/url\((["']?)\/_astro\//g, 'url($1./'));
  }
}
console.log(`Preview ready in ${out}/`);
