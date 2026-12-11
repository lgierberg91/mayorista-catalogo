#!/bin/sh
# Build de Cloudflare Pages: copia a dist/ solo lo que se publica.
# Quedan afuera backend/, tests/, work/, integrations/, los .sql y los README.
set -e
rm -rf dist
mkdir dist
cp index.html favicon.ico favicon.png apple-touch-icon.png \
   style.css mayorista.css script.js precios.js newsletter.js \
   catalog-api.js catalog-config.js catalog-live.js catalog-site-schema.js catalog-site.js \
   _headers dist/
cp -R admin catalogos images manual pedidos dist/
find dist -name '*.sql' -delete
find dist -name 'README.md' -delete
find dist -name '.DS_Store' -delete
