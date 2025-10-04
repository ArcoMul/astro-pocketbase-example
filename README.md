# Astro-Pocketbase

Example on running Astro with Pocketbase as back-end in a single command / Docker container.

Uses [concurrently](https://www.npmjs.com/package/concurrently) to start Pocketbase and Astro as concurrent processes, which both exit when either one exits.

Simple setup for small-scale applications.

Includes [astrobook](https://github.com/ocavue/astrobook).

## Setup

1. Get the Pocketbase version defined in the Dockerfile, and save the pocketbase binary in the root of this project
2. Run `$ npm install`

## Dev

```sh
$ npm run dev
```

## Production

```sh
$ docker compose up --build
```
