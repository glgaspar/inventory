# Inventario backend API (as consumed by the Android app)

The app talks to a CRUD API over Postgres in `api/` (Go + echo). The app can still run without it: an empty
Server setting uses `MockInventoryApi`, which implements this same contract in memory.

- Base URL: set in the app, home screen → **Server** (e.g. `192.168.0.10:8080`; `http://` is added if missing, paths like
  `http://host/api` work). Empty = the built-in demo data (`MockInventoryApi`). Use plain `http://`: Android 4.2 has
  TLS 1.2 disabled by default. Client: `HttpInventoryApi` (OkHttp 3.12), tested against `MockWebServer`.
- All bodies are JSON with `Content-Type: application/json`.
- Timestamps are ISO-8601 strings in UTC, e.g. `2026-09-22T13:05:00Z`.
- Categories: `kitchen`, `cleaning`, `bathroom`, `other`.
- Units: `un`, `kg`, `g`, `L`, `mL`. `packageSize` is how much of the unit one scanned package holds.

## Auth

The web UI is served at `GET /web/` (static, no login needed to load it). Every other endpoint except `GET /` and `POST /login` needs `Authorization: Bearer <token>`. A missing, unknown or
expired token gets `401`; the app should then show its login screen. Tokens expire after 30 days without use, on
logout, when the password changes (other tokens of that user) and when an admin disables the user or resets
their password. Login is rate-limited per IP (`429`).

| Method & path | Who | Request body | Response |
|---|---|---|---|
| `POST /login` | anyone | `{ "username", "password" }` | `200 { "token", "user": User }` / `401` |
| `POST /logout` | user | — | `204` |
| `GET /me` | user | — | `200 User` |
| `PUT /me/password` | user | `{ "current", "new" }` | `204` / `403` wrong current |
| `GET /users` | admin | — | `200 [User + "active", "createdAt"]` |
| `POST /users` | admin | `{ "username", "password", "admin" }` | `201` |
| `PATCH /users/{id}` | admin | any of `{ "admin", "active", "password" }` | `200` |
| `GET /activity?limit=100&before={id}` | admin | — | `200 [ActivityEntry]` newest first |

`User` is `{ "id", "username", "admin" }`. Usernames are lowercased, `a-z 0-9 . _ -`, up to 50 chars.
Passwords are 8 to 72 characters. A non-admin calling an admin endpoint gets `403`. An admin can't remove their
own admin flag or disable themselves.

## Endpoints

All of these need a logged-in user (any role).

| # | Method & path | Used by | Request body | Response |
|---|---|---|---|---|
| 1 | `GET /products/by-barcode/{barcode}` | scan | — | `200 Product` / `404` |
| 2 | `POST /products` | register unknown code | `Product` without `id` | `201 Product` |
| 3 | `POST /movements` | "Send" session | `MovementBatch` | `201 { "id": 42 }` |
| 4 | `GET /inventory` | inventory list | — | `200 [InventoryItem]` |
| 5 | `GET /products/{id}` | product detail | — | `200 Product` |
| 6 | `GET /products/{id}/movements` | product history | — | `200 [Movement]` newest first |
| 7 | `GET /lookup/{barcode}` | after a `404` on 1, to prefill the register dialog | — | `200 Suggestion` / `404` unknown everywhere / `502` a source is down, try again |
| 9 | `POST /recipes/suggest` | recipe ideas from the kitchen stock | `{ "hint": "almoço rápido", "lang": "pt", "refresh": false }` all optional | `200 { "recipes": [Recipe], "model", "generatedAt", "cached" }` / `503` not configured / `409` nothing in the kitchen / `502` model failed |
| 10 | `GET /products` | web: products without stock | — | `200 [Product]` by name |
| 11 | `PATCH /products/{id}` | fix a product | any of `barcode`, `name`, `category`, `unit`, `packageSize` | `200 Product` / `409` barcode taken |
| 12 | `DELETE /products/{id}` | remove a mistake | — | `204` / `409` it has movements (edit it instead) |
| 13 | `PUT /products/{id}/image` | set the photo | raw image bytes (JPEG/PNG/WebP/GIF, ≤ 1 MB) | `200 Product` |
| 14 | `DELETE /products/{id}/image` | remove the photo | — | `200 Product` |
| 15 | `DELETE /batches/{id}` | undo a sent session | — | `204` / `403` not yours and not admin / `409` already undone |
| 16 | `GET /shopping` | shopping list, unchecked first | — | `200 [ShoppingItem]` |
| 17 | `POST /shopping` | add to the list | `{ "productId": 12, "quantity": 2 }` or `{ "name": "Leite condensado", "quantity": 1 }` | `201 ShoppingItem` / `200 ShoppingItem` already on the list (same product or same name, case ignored): quantity added, unchecked / `400` unknown product, empty name |
| 18 | `PATCH /shopping/{id}` | check it, change the quantity | any of `checked`, `quantity` | `200 ShoppingItem` |
| 19 | `DELETE /shopping/{id}` | take it off the list | — | `204` |
| 8 | `GET /images/{id}` | product photos (no token needed, plain HTTP) | — | image |

## Types

```jsonc
// Product
{
  "id": 12,
  "barcode": "7891000100103",
  "name": "Arroz Tio João 5kg",
  "category": "kitchen",
  "unit": "kg",
  "packageSize": 5,
  "imageUrl": "http://host/images/12.jpg"   // may be null
}

// InventoryItem  (one per product that has stock or history)
{
  "product": { /* Product */ },
  "amount": 15,          // total in `unit`
  "packages": 3,         // amount / packageSize, rounded down
  "updatedAt": "2026-09-22T13:05:00Z"
}

// Movement  (one row of a product's history)
{
  "id": 301,
  "productId": 12,
  "type": "in",          // "in" = entry, "out" = usage
  "amount": 5,
  "packages": 1,
  "at": "2026-09-22T13:05:00Z",
  "batchId": 42,         // the session it was sent in; DELETE /batches/42 undoes the whole session
  "userId": 3,           // who sent the batch this movement came from
  "username": "maria"
}

// MovementBatch  (what the app POSTs when a scanning session is sent; the user comes from the token)
{
  "type": "in",
  "at": "2026-09-22T13:05:00Z",
  "items": [
    { "productId": 12, "packages": 2, "amount": 10 },
    { "productId": 7,  "packages": 1, "amount": 1 }
  ],
  "shoppingItemIds": [3, 4]   // optional: shopping list lines this fulfils, deleted in the same transaction
}

// ShoppingItem  (a line of the shopping list, shared by every user)
{
  "id": 3,
  "product": { /* Product */ },  // null: not registered yet (first purchase); the app asks for its barcode
  "name": "Arroz Tio João 5kg",  // the product's name, or what was typed
  "quantity": 2,                 // packages to buy
  "checked": true,               // bought
  "username": "maria",           // who added it
  "createdAt": "2026-09-22T13:05:00Z"
}

// Suggestion  (from /lookup; all fields may need fixing by the user, name may be "")
{
  "barcode": "7896098900215",
  "name": "Lava louças (maçã) Ypê",
  "brand": "Ypê",
  "category": "cleaning",
  "unit": "mL",
  "packageSize": 500,
  "imageUrl": "http://host/images/3834ee75…",   // send it back as the product's imageUrl; may be null
  "source": "openproductsfacts"                  // openfoodfacts | openproductsfacts | openbeautyfacts
}

// Recipe  (AI suggestion, may contain mistakes)
{
  "title": "Arroz carreteiro simples",
  "summary": "…",
  "minutes": 35,
  "servings": 4,
  "ingredients": [ { "name": "arroz", "amount": "2 xícaras", "fromStock": true } ],
  "missing": [ "cebola" ],       // to buy
  "steps": [ "Refogue a cebola…", "…" ]
}

// ActivityEntry  (audit log)
{
  "id": 88,
  "userId": 3,           // null for a failed login with an unknown username
  "username": "maria",
  "action": "movements.create",   // login, login.failed, logout, password.change, user.create,
                                  // user.update, product.create, product.update, product.delete,
                                  // product.image, product.image.remove, movements.create,
                                  // movements.undo, recipes.suggest, shopping.add, shopping.remove
  "details": { "batchId": 42, "type": "in", "items": 2 },
  "ip": "192.168.0.23",
  "at": "2026-09-22T13:05:00Z"
}
```

## Notes for the backend

- Any non-2xx status is shown to the user as an error; a connection failure appears as status 0.
- Endpoint 1 must return `404` (not an empty body) when the barcode is unknown; the app opens the
  "register product" dialog on 404.
- Undone sessions (15) are kept with who undid them, but no longer count in the inventory, the history or recipes.
- Endpoint 3 is atomic: either every item is recorded or none. The app deletes its local session only
  after a `201`.
- The app currently only produces `type: "in"`. `"out"` movements come from other services and are
  only displayed.
