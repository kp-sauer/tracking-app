// Zentrale App-Version — EINE Quelle für UI und Service Worker.
// Beim Deploy diese Zahl UND BUILD in app/sw.js gleich hochzählen.
// KEIN export-Statement: so kann der klassische SW die Datei per importScripts laden
// (export würde dort "Unexpected token export" werfen). Das UI importiert die Datei als
// ES-Modul für den Seiteneffekt und liest danach globalThis.APP_VERSION.
globalThis.APP_VERSION = '81';
