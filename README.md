# Astro-Pocketbase

Set-up to run an Astro service with Pocketbase as back-end in a single command and Docker container.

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
