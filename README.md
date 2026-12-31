# Temporary repo
# MrBlit Interview

Vue 3 + TypeScript + Tailwind CSS + daisyUI  + Axios + ESLint.

[Usage](#usage) · [Technical notes](#technical-notes) · [Task requirements](#task-requirements)

## Stack

- Vue 3 with `<script setup lang="ts">`
- TypeScript (strict)
- Vite
- Tailwind CSS v3
- daisyUI v4
- Yekan Bakh
- Vue Router
- VueUse
- Axios
- ESLint + vue-tsc

## Folders

```
src/
  pages/         Route-level views
  components/    Reusable UI components
  composables/   VueUse and custom composables
  plugins/       Vue plugins such as the Axios client
  services/      API service modules
  layouts/       Page layouts
  utils/         Shared helpers
  assets/        Global CSS, fonts, and design tokens
```

## Setup

```sh
npm install
cp .env.example .env
npm run dev
```

## Scripts

```sh
npm run dev          # start dev server
npm run type-check   # vue-tsc
npm run lint         # oxlint + eslint
npm run build        # type-check + production build
```

## Environment

Set the API base URL in `.env`:

```
VITE_API_TRAIN_BASE_URL=https://train.staging.mrbilit.com/api
```

## Usage

1. Select origin, destination, and date, then search.
2. Review results with sort and departure-time filter.
3. Search state is stored in the URL, so refresh or sharing the link restores the same result.

## Technical Notes

1. A race-condition guard (`requestId`) ignores stale responses.
2. A new search aborts the previous request with `AbortController`.
3. `trains` uses `shallowRef` for cheaper list updates.
4. Search, sort, and filter state live in the URL so refresh, share, and replay work.
5. Sort and filter forms use `props` and `emit` instead of `v-model` for clearer data flow and easier debugging.
6. Search form validation errors are shown with toast.
7. The page slug is validated against known cities. If a city is missing, the route goes to not-found. This was a fast, intentional choice; a more production-ready fallback was possible.
9. Throttling: I implemented a throttling mechanism to prevent consecutive requests from being sent too frequently.
10. Duplicate Request Prevention: I added a mechanism to compare the current search payload with the previous one while a request is still loading. If both payloads are identical, no additional API request is sent.

## Task Requirements

1. Re-search on page load
2. Sort and filter without an API call
3. Empty state and skeleton loading
4. TypeScript
5. API errors shown with toast
6. Separation of concern

## Testing Note

While testing  the staging API, the service sometimes returned `500` errors, so some flows could not be fully verified.


