FROM node:26.14.0-alpine3.24 AS base

WORKDIR /app

RUN apk upgrade --no-cache \
    && chown node:node /app

FROM base AS dependencies

COPY --chown=node:node package.json package-lock.json ./

USER node

RUN npm ci

FROM base AS dev

# npm sert uniquement a installer les dependances dans l'etape precedente.
# Vite est lance directement avec Node dans l'image finale.
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx

COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules
COPY --chown=node:node . .

USER node

EXPOSE 5173

# Serveur Vite reserve au developpement local.
CMD ["node", "node_modules/vite/bin/vite.js", "--host", "0.0.0.0", "--port", "5173", "--strictPort"]