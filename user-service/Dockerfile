FROM node:22-alpine

WORKDIR /app/user-service

COPY user-service/package*.json ./

RUN npm install --omit=dev

COPY user-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/user-service

EXPOSE 5005

CMD ["npm","start"]
