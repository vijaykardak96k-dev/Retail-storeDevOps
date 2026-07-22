FROM node:22-alpine

WORKDIR /app/cart-service

COPY cart-service/package*.json ./

RUN npm install --omit=dev

COPY cart-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/cart-service

EXPOSE 5003

CMD ["npm","start"]
