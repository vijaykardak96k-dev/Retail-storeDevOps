# Product Service

Product catalog: browse, search, filter, sort, paginate, reviews, and admin CRUD.
Automatically seeds ~100 realistic products across 10 categories on first run (only if the DB is empty).

## Endpoints
- `GET /` — list products (`?search=&category=&minPrice=&maxPrice=&sort=&page=&limit=`)
- `GET /categories`
- `GET /:id`
- `GET /:id/related`
- `POST /:id/reviews` (auth required)
- `POST /` `PUT /:id` `DELETE /:id` — admin only
- `GET /stats` — admin analytics

## Run
```
npm install
npm start
```
Default port: **5002**
