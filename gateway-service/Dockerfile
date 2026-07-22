FROM node:22-alpine

WORKDIR /app/gateway-service

COPY gateway-service/package*.json ./

RUN npm install --omit=dev

COPY gateway-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/gateway-service

EXPOSE 5000

CMD ["npm","start"]
