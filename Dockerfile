FROM node:26-alpine AS builder
ENV FONTAWESOME_NPM_TOKEN=null

RUN apk add --no-cache bash curl
RUN curl -sS https://repo.yarnpkg.com/install | bash
RUN mv /root/.yarn/switch/bin/yarn /usr/local/bin/yarn

WORKDIR /app
RUN yarn switch trust --set true /app

COPY .yarnrc.yml package.json yarn.lock ./
RUN yarn switch cache --install
RUN --mount=type=secret,id=fontawesome_npm_token,env=FONTAWESOME_NPM_TOKEN \
    yarn install --immutable

COPY . .
RUN --mount=type=secret,id=env_file,target=.env.local \
    yarn build

FROM node:26-alpine AS server
ENV NODE_ENV=production
WORKDIR /app

COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/.next/static .next/static
COPY --from=builder /app/public public
COPY --from=builder /app/LICENSE LICENSE

CMD node server.js
