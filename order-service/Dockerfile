FROM node:22-alpine

WORKDIR /app/order-service

COPY order-service/package*.json ./

RUN npm install --omit=dev

COPY order-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/order-service

EXPOSE 5004

CMD ["npm","start"]
