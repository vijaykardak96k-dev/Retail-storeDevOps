FROM node:22-alpine

WORKDIR /app/auth-service

COPY auth-service/package*.json ./

RUN npm install --omit=dev

COPY auth-service/ .

WORKDIR /app

COPY credentials ./credentials
COPY shared ./shared

WORKDIR /app/auth-service

EXPOSE 5001

CMD ["npm","start"]
