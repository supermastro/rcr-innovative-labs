# RCR Innovative Labs ETS APS

Sito ufficiale di RCR Innovative Labs ETS APS, pronto per Cloudflare Workers.

## Funzioni

- presentazione dell’associazione, attività e curriculum;
- archivio pubblico dei lavori con carosello orizzontale;
- pagina dedicata per ogni progetto;
- area Admin protetta da credenziali;
- caricamento ed eliminazione di fotografie, video e PDF;
- aggiornamento automatico della Home dopo ogni modifica.

## Servizi Cloudflare richiesti

- un database D1 associato alla variabile `DB`;
- un bucket R2 associato alla variabile `BUCKET`;
- i segreti `ADMIN_USERNAME` e `ADMIN_PASSWORD`.

Il file `wrangler.jsonc` contiene la configurazione di pubblicazione. Prima della
prima distribuzione va sostituito `INSERIRE_ID_DATABASE_CLOUDFLARE` con l’ID del
database D1 creato nell’account Cloudflare.
