# Student Management API

A simple REST API for managing student records. It is built with Express and supports creating, viewing, updating, and deleting students.

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

## Installation

From the project directory, install the dependencies:

```bash
npm install
```

## Run the server

For development, start the server with Nodemon:

```bash
npm run dev
```

The server runs at `http://localhost:3000`.

You can also run it directly with Node:

```bash
node api/server.js
```

## API endpoints

All endpoints begin with `/students`.

| Method   | Endpoint        | Description                            |
| -------- | --------------- | -------------------------------------- |
| `GET`    | `/students`     | Get all students                       |
| `GET`    | `/students/:id` | Get one student by ID                  |
| `POST`   | `/students`     | Create a student                       |
| `PATCH`  | `/students/:id` | Update one or more fields of a student |
| `DELETE` | `/students/:id` | Delete a student                       |

### Create a student

Send a `POST` request to `http://localhost:3000/students` with the header:

```text
Content-Type: application/json
```

Example request body:

```json
{
  "name": "Ana Otaye",
  "age": 58,
  "course": "Computer Science",
  "level": "300"
}
```

`name`, `course`, and `level` must be strings. `age` must be a positive number.

### Update a student

Use `PATCH` to update only the fields you want to change. For example, to update student 1's level:

```http
PATCH http://localhost:3000/students/1
Content-Type: application/json
```

```json
{
  "level": "400"
}
```

## Testing with Postman

In Postman, select **Body** -> **raw** -> **JSON** before sending `POST` or `PATCH` requests. This sets `Content-Type: application/json`, allowing Express to parse the data into `req.body`.

## Data storage

The starter records are loaded from `api/data/students.json`. Changes made through the API are stored in memory only, so created, updated, and deleted records reset when the server restarts.
