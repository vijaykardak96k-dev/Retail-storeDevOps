# Auth Service

Handles user registration, login, and JWT issuing/verification.

## Endpoints
- `POST /register` — { name, email, password, phone } -> { token, user }
- `POST /login` — { email, password } -> { token, user }
  - Admin login: email=`Vijay`, password=`123`
- `GET /verify` — (requires Bearer token) -> { valid, user }

## Run
```
npm install
npm start
```
Reads all URLs/ports/secrets from `../credentials/config.js`. Override via `.env` (copy `.env.example` to `.env`).

Default port: **5001**
