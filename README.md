# Foodies API

Good food, happy moments.

Foodies is a recipe collection REST API that allows
users to create, read, update and delete recipes.

## Project Description

Foodies helps food lovers manage their favourite
recipes and discover different recipe categories.

The backend is built using Express.js and PostgreSQL.
The database is hosted on Supabase.

## Developer

Jessandra Wong

## Technologies Used

- Node.js
- Express.js
- JavaScript
- PostgreSQL
- Supabase
- Postman
- Git
- GitHub
- dotenv
- cors
- pg
- nodemon

## API Features

- Get all recipes
- Get one recipe by ID
- Add a recipe
- Update a recipe
- Delete a recipe
- Get all users
- Add a user
- Get all categories
- Database connection
- Foreign key relationships
- Input validation
- Error handling
- Parameterized SQL queries

## Database Tables

### Users

- id
- name
- email

### Categories

- id
- name

### Recipes

- id
- name
- ingredients
- author
- category
- instructions

The author column references the users table.

The category column references the categories table.

## Installation

Install the required dependencies:

```bash
npm install
```

Create a .env file using .env.example as a guide.

Add your own Supabase database connection string.

Run the development server:

```bash
npm run dev
```

## Local Base URL

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API documentation |
| GET | /health | Check API status |
| GET | /test-db | Test database |
| GET | /recipes | Get all recipes |
| GET | /recipes/:id | Get one recipe |
| POST | /recipes | Add a recipe |
| PUT | /recipes/:id | Update a recipe |
| DELETE | /recipes/:id | Delete a recipe |
| GET | /users | Get all users |
| POST | /users | Add a user |
| GET | /categories | Get all categories |

## GET All Recipes

GET /recipes

Returns an array of recipe objects.

## GET One Recipe

GET /recipes/1

Returns the recipe with the matching ID.

## POST Add Recipe

POST /recipes

Content-Type: application/json

```json
{
    "name": "Creamy Mushroom Pasta",
    "ingredients": "Pasta, mushrooms, cream, garlic",
    "author": 1,
    "category": 1,
    "instructions": "Cook pasta and mix with mushroom sauce."
}
```

Expected status: 201 Created

Author and category IDs must exist in the database.

## PUT Update Recipe

PUT /recipes/1

Content-Type: application/json

```json
{
    "name": "Garlic Mushroom Pasta",
    "ingredients": "Pasta, mushrooms, garlic, olive oil",
    "author": 1,
    "category": 1,
    "instructions": "Cook pasta and fry mushrooms with garlic."
}
```

Expected status: 200 OK

Replace the ID with an existing recipe ID.

## DELETE Recipe

DELETE /recipes/1

No request body is required.

Expected status: 200 OK

Replace the ID with the recipe you want to delete.

## GET All Users

GET /users

Returns all users with their IDs and names.

## POST Add User

POST /users

Content-Type: application/json

```json
{
    "name": "Sophie",
    "email": "sophie@example.com"
}
```

Expected status: 201 Created

## GET All Categories

GET /categories

Returns all available recipe categories.

## HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 | Successful request |
| 201 | Record created |
| 400 | Invalid request |
| 404 | Record or endpoint not found |
| 409 | Duplicate record |
| 500 | Internal server error |

## API Testing

The API can be tested using Postman.

Testing includes successful GET, POST, PUT and DELETE
requests, invalid IDs, missing fields, duplicate
records and invalid JSON.

## Security

Database credentials are stored in environment
variables.

The .env file is excluded from GitHub using .gitignore.

Parameterized SQL queries are used to reduce
SQL injection risks.

This is an educational API and does not currently
include user authentication or authorization.

## Deployment

Backend deployment platform: Railway

Frontend deployment platform: Vercel

Database hosting platform: Supabase

## Foodies

Made for food lovers.