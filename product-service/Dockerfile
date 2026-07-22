FROM node:22-alpine

WORKDIR /app/product-service

COPY product-service/package*.json ./

RUN npm install --omit=dev

COPY product-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/product-service

EXPOSE 5002

CMD ["npm","start"]
