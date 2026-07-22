FROM node:22-alpine

WORKDIR /app/notification-service

COPY notification-service/package*.json ./

RUN npm install --omit=dev

COPY notification-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/notification-service

EXPOSE 5006

CMD ["npm","start"]
