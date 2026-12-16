# E-commerce API

REST API for an online store. Customers can register, browse products and place orders. Admins manage the product catalogue.

Built with Node.js, Express, PostgreSQL, Sequelize and JWT.

## Features

- Register and login, passwords hashed with bcrypt
- JWT authentication with two roles: customer and admin
- Admins can add, edit and delete products (delete is a soft delete)
- Anyone can list products
- Customers can place an order with several products and view their own orders
- Order prices come from the database, never from the request
- An order and its items are saved in one transaction, so there are no half-saved orders

## Getting started

You need Node.js 20 or newer and a running PostgreSQL server.

```bash
git clone https://github.com/sharan-devadiga/ecommerce-rest-api-nodejs.git
cd ecommerce-rest-api-nodejs
npm install
```

Create a database:

```bash
createdb ecommerce
```

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

On Windows PowerShell use `copy .env.example .env`.

Start the server:

```bash
npx nodemon
```

The tables are created automatically on the first start. The API runs on `http://localhost:7000` by default.

## Environment variables

| Variable         | Description                          | Example              |
| ---------------- | ------------------------------------ | -------------------- |
| `PORT`           | Port the server listens on           | `7000`               |
| `PGHOST`         | PostgreSQL host                      | `localhost`          |
| `PGPORT`         | PostgreSQL port                      | `5432`               |
| `PGDATABASE`     | Database name                        | `ecommerce`          |
| `PGUSERNAME`     | Database user                        | `postgres`           |
| `PGPASSWORD`     | Database password                    |                      |
| `SECRET_KEY`     | Secret used to sign JWT tokens       | a long random string |
| `JWT_EXPIRES_IN` | How long a token is valid (optional) | `1d`                 |

## Authentication

Login returns a token. Send it in the `Authorization` header on protected routes:

```
Authorization: Bearer <token>
```

### Creating an admin

There is no public endpoint to become an admin. Register a normal account, then change its role in the database and log in again:

```sql
UPDATE customermodel SET role = 1 WHERE email = 'you@example.com';
```

## Endpoints

| Method | Endpoint                           | Access    | Description                    |
| ------ | ---------------------------------- | --------- | ------------------------------ |
| POST   | `/auth/register`                   | Public    | Create a customer account      |
| POST   | `/auth/login`                      | Public    | Login, returns a token         |
| GET    | `/auth/my`                         | Logged in | Get your profile               |
| GET    | `/products/list`                   | Public    | List active products           |
| GET    | `/products/list?product_id=<id>`   | Public    | Get one product                |
| POST   | `/products/add`                    | Admin     | Add a product                  |
| PUT    | `/products/edit?product_id=<id>`   | Admin     | Update a product               |
| PUT    | `/products/delete?product_id=<id>` | Admin     | Delete a product (soft delete) |
| POST   | `/orders/create`                   | Logged in | Place an order                 |
| GET    | `/orders/my-orders`                | Logged in | List your orders               |
| GET    | `/orders/my-orders?order_id=<id>`  | Logged in | Get one of your orders         |

### Register

`POST /auth/register`

```json
{
  "name": "sharu",
  "email": "sharu@example.com",
  "phone": "9876543210",
  "address": "Mangaluru",
  "password": "Passw0rd@1"
}
```

The password needs 8 to 64 characters with an uppercase letter, a lowercase letter, a number and one of `@.#$!%*?&`. The phone number must be an Indian mobile number.

### Login

`POST /auth/login`

```json
{
  "email": "sharu@example.com",
  "password": "Passw0rd@1"
}
```

The token is returned in `responseData`.

### Add a product

`POST /products/add` (admin)

```json
{
  "product_name": "Phone",
  "price": 499.99,
  "description": "5G smartphone"
}
```

### Place an order

`POST /orders/create`

```json
{
  "products": [
    { "product_id": "fb73d50a-1ec0-4c06-bddb-5cc0c51da81e", "quantity": 2 },
    { "product_id": "0c1d9a52-7a14-4b5e-8f0e-3f4c1b9d2a10", "quantity": 1 }
  ]
}
```

Response:

```json
{
  "responseCode": 200,
  "responseMessage": "Everything worked as expected",
  "responseData": {
    "order_id": "3f730eb5-c544-4eb7-8fa2-6b89926f6c04",
    "total_amount": 1380.3
  }
}
```

## Response format

Every response has the same shape:

```json
{
  "responseCode": 200,
  "responseMessage": "Everything worked as expected",
  "responseData": {}
}
```

| responseCode | HTTP status | Meaning                         |
| ------------ | ----------- | ------------------------------- |
| 200          | 200         | Success                         |
| 204          | 400         | A required field is missing     |
| 300          | 400         | A value is invalid              |
| 202          | 409         | Already exists (email or phone) |
| 401          | 401         | Missing or invalid token        |
| 400          | 403         | Not allowed (admin only)        |
| 700          | 404         | Not found                       |
| 500          | 500         | Server error                    |

## Project structure

```
.
├── index.js                  # app setup and server start
├── routes.js                 # mounts the routes
├── src
│   ├── config                # constants and response codes
│   ├── controllers
│   │   ├── auth              # register, login, profile
│   │   ├── manageProduct     # add, list, edit, delete
│   │   └── manageOrders      # create order, my orders
│   ├── helper                # database connection, response and validation helpers
│   ├── middlewares           # JWT authentication
│   └── model                 # Sequelize models
└── test                      # unit tests
```

## Tests

```bash
npm test
```

## Author

Sharan Devadiga, [github.com/sharan-devadiga](https://github.com/sharan-devadiga)

## License

MIT, see [LICENSE](LICENSE).
