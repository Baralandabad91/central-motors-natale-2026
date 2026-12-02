# Central Motors · Natale 2026

Pagina statica solo mobile (HTML + CSS + JS), pensata per l'apertura da QR code.

## Struttura
```
index.html
style.css
script.js
assets/
  bg-640.webp, bg-941.webp          sfondo (srcset)
  thumb-640/960/1280.webp           miniatura 16:9 (srcset)
```
Le immagini sono WebP ottimizzate (sfondo ≈ 140 KB, miniatura ≈ 64 KB sui telefoni) e il browser sceglie la versione adatta allo schermo.

## 1. Collega il video di Google Drive
1. Condividi il file come «Chiunque abbia il link».
2. Dal link `…/file/d/ID/view` copia l'ID.
3. Incollalo in `driveFileId` dentro `script.js`.

## 2. Pubblica su GitHub Pages
Carica tutto il contenuto della cartella (compresa `assets/`) nella radice del repository, poi **Settings → Pages → Deploy from a branch → main / (root)**. Usa l'indirizzo `https://UTENTE.github.io/REPO/` per il QR code.
