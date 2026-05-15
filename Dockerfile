FROM node:20-alpine AS tester

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm test

FROM nginx:alpine

COPY --from=tester /app /usr/share/nginx/html

EXPOSE 80