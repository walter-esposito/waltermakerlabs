// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Il sito vive alla radice di waltermakerlabs.it, ma finche' il dominio non e'
 * collegato viene servito sotto /waltermakerlabs/ dalle GitHub Pages di progetto.
 * SITE_BASE permette di costruire quella variante senza toccare il codice:
 * senza la variabile si ottiene il sito definitivo.
 */
// Si passa senza slash (SITE_BASE=waltermakerlabs): su Git Bash un valore che
// inizia con "/" verrebbe convertito in un percorso Windows.
const grezzo = (process.env.SITE_BASE || '').replace(/^\/+|\/+$/g, '');
const BASE = grezzo ? `/${grezzo}/` : '/';

export default defineConfig({
  site: 'https://waltermakerlabs.it',
  base: BASE,
  trailingSlash: 'always',
  // OrcaForge si chiama FabCompass dalla 0.4.0-beta (2026-12-09): i vecchi
  // indirizzi dell'articolo rimandano a quelli nuovi.
  redirects: {
    '/stampa-3d/orcaforge-beta-gratis/': '/stampa-3d/fabcompass-beta-gratis/',
    '/en/3d-printing/orcaforge-beta-free/': '/en/3d-printing/fabcompass-beta-free/',
  },
  integrations: [
    sitemap({
      // /laser/ non ha ancora articoli: pagina vuota, non va proposta a Google.
      // Appena avra' un articolo, togliere la condizione.
      // Fuori dalla sitemap le pagine che si marcano noindex perche' vuote:
      // una sitemap che propone pagine noindex e' una segnalazione contraddittoria.
      // Togli una voce da qui quando quella sezione si riempie.
      filter: (page) =>
        !page.includes('/404') &&
        !page.endsWith('/laser/') &&
        !page.endsWith('/en/ai/') &&
        !page.endsWith('/en/channel/'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
