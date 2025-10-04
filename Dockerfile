FROM node:24.4.0-alpine3.22 AS runtime

ARG PB_VERSION=0.30.1

WORKDIR /app

RUN apk add --no-cache \
    unzip \
    ca-certificates

# download and unzip PocketBase
ADD https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip
RUN unzip /tmp/pb.zip -d .

# build astro
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# start pocketbase & astro
ENV HOST=0.0.0.0
EXPOSE 4321
CMD npm run start