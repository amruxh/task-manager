# Task Manager API

A fully-featured backend API for a task management application, built with Node.js, Express, and MongoDB.

## Features

- **Authentication:** User registration and login using JWT and bcrypt password hashing.
- **Task Management:** Full CRUD operations for tasks (Create, Read, Update, Delete).
- **Authorization:** Only the owner of a task can view, update, or delete it.
- **Filtering & Pagination:** Advanced querying capabilities for tasks, including filtering by status and priority, and paginated responses.
- **Sorting:** Sort tasks by priority or creation date.
- **Error Handling:** Centralized handling of validation errors, missing resources, and unauthorized access.

## Tech Stack

- **Node.js** & **Express**
- **MongoDB** & **Mongoose**
- **JSON Web Tokens (JWT)** for authentication
- **bcrypt** for password hashing

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally or a MongoDB connection string (e.g., MongoDB Atlas).

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables. Add an `.env` file to the root directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

3. Start the server (development mode):
   ```bash
   npm run dev
   ```

   To start in production mode:
   ```bash
   npm start
   ```

The server will typically start on `http://localhost:5000`.

## API Documentation and Examples

### 1. Authentication

#### Register a New User
- **Endpoint:** `POST /api/auth/register`
- **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response (201 Created):**
  ```json
  {
    "_id": "60d0fe4f5311236168a109ca",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
  ```

#### Login User
- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  ```json
  {
    "email": "jane@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response (200 OK):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
  ```

### 2. Task Management

**Note:** All Task endpoints require an `Authorization` header with a valid Bearer token.
`Authorization: Bearer <your_jwt_token>`

#### Create a Task
- **Endpoint:** `POST /api/tasks`
- **Request Body:**
  ```json
  {
    "title": "Complete project documentation",
    "description": "Write API docs and README",
    "priority": "high"
  }
  ```
- **Success Response (201 Created):**
  ```json
  {
    "title": "Complete project documentation",
    "description": "Write API docs and README",
    "status": "pending",
    "priority": "high",
    "owner": "60d0fe4f5311236168a109ca",
    "_id": "60d0fe4f5311236168a109cb",
    "createdAt": "2023-10-25T10:00:00.000Z",
    "updatedAt": "2023-10-25T10:00:00.000Z"
  }
  ```

#### Get All Tasks
- **Endpoint:** `GET /api/tasks`
- **Query Parameters (Optional):**
  - `status`: Filter by status (`pending`, `in-progress`, `done`)
  - `priority`: Filter by priority (`low`, `medium`, `high`)
  - `page`: Page number for pagination
  - `limit`: Number of items per page
  - `sort`: Sorting field (`priority`, `-createdAt`, etc.)
- **Example Request:** `GET /api/tasks?status=pending&priority=high&page=1&limit=5&sort=-createdAt`
- **Success Response (200 OK):**
  ```json
  {
    "total": 1,
    "page": 1,
    "pages": 1,
    "data": [
      {
        "_id": "60d0fe4f5311236168a109cb",
        "title": "Complete project documentation",
        "description": "Write API docs and README",
        "status": "pending",
        "priority": "high",
        "owner": "60d0fe4f5311236168a109ca",
        "createdAt": "2023-10-25T10:00:00.000Z",
        "updatedAt": "2023-10-25T10:00:00.000Z"
      }
    ]
  }
  ```

#### Get a Single Task
- **Endpoint:** `GET /api/tasks/:id`
- **Example Request:** `GET /api/tasks/60d0fe4f5311236168a109cb`
- **Success Response (200 OK):**
  *(Returns the task object)*

#### Update a Task
- **Endpoint:** `PUT /api/tasks/:id`
- **Example Request:** `PUT /api/tasks/60d0fe4f5311236168a109cb`
- **Request Body:**
  ```json
  {
    "status": "in-progress"
  }
  ```
- **Success Response (200 OK):**
  *(Returns the updated task object)*

#### Delete a Task
- **Endpoint:** `DELETE /api/tasks/:id`
- **Example Request:** `DELETE /api/tasks/60d0fe4f5311236168a109cb`
- **Success Response (200 OK):**
  ```json
  {
    "message": "Deleted successfully"
  }
  ```
