FROM node:18-alpine AS build
WORKDIR /app
COPY .env ./
COPY package.json ./
COPY package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
RUN npm install -g serve
COPY --from=build /app/dist /app/dist
WORKDIR /app

EXPOSE 3000

CMD ["serve", "-s", "dist", "-n", "-p", "4000"]
