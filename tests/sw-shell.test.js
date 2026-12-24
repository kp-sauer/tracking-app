import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

// Sichert die SHELL-Liste in app/sw.js ab. Nach einem Update liegt NUR die SHELL im neuen
// Cache: Fehlt dort ein Modul, startet die App offline nicht. Steht dort eine Datei, die es
// nicht gibt, schlägt addAll fehl und das Update installiert sich nicht.
const app = new URL('../app/', import.meta.url);
const sw = readFileSync(new URL('sw.js', app), 'utf8');
const shell = [...sw.match(/const SHELL = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);

// Nur für Tests vorhanden, wird von der App nicht geladen (sw.js dupliziert die Funktion).
const NICHT_GELADEN = ['js/sw-strategie.js'];

test('SHELL enthält jedes App-Modul', () => {
  const module = readdirSync(new URL('js/', app), { recursive: true })
    .map(p => 'js/' + String(p).replaceAll('\\', '/'))
    .filter(p => p.endsWith('.js') && !NICHT_GELADEN.includes(p));
  assert.deepEqual(module.filter(p => !shell.includes(p)), []);
});

test('SHELL listet nur Dateien, die es gibt, und keine doppelt', () => {
  assert.deepEqual(shell.filter(p => p !== '.' && !existsSync(new URL(p, app))), []);
  assert.equal(new Set(shell).size, shell.length);
});

test('BUILD in sw.js und APP_VERSION in version.js sind gleich', () => {
  const version = readFileSync(new URL('js/version.js', app), 'utf8').match(/APP_VERSION = '(\d+)'/)[1];
  assert.equal(sw.match(/const BUILD = '(\d+)'/)[1], version);
});
