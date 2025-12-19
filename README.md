# User Management Dashboard

A full-stack user management application built with Node.js, Express, PostgreSQL, and React. This application allows users to perform CRUD (Create, Read, Update, Delete) operations on user records, including detailed profile information and contact details.

## Features

- **User Dashboard**: View a list of all users with search functionality by name, email, or company.
- **Create User**: Add new users with comprehensive field validation.
- **User Details**: View a detailed profile for each user, including address and geolocation.
- **Edit User**: Update existing user information.
- **Delete User**: Remove users from the system.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views with a centered, modern layout.
- **Clean Code**: Simple, readable implementation without AI-identifiable comments.

## Tech Stack

### Backend
- **Node.js & Express**: RESTful API implementation.
- **PostgreSQL**: Relational database for persistent storage.
- **pg**: PostgreSQL client for Node.js.
- **dotenv**: Environment variable management.
- **cors**: Cross-Origin Resource Sharing support.

### Frontend
- **React**: Component-based UI development.
- **Vite**: Modern frontend build tool.
- **Axios**: Promised-based HTTP client for API requests.
- **React Router**: Client-side routing.
- **CSS**: Vanilla CSS for styling (Modularized).

## Project Structure

```text
proj/
├── Backend/
│   ├── routes/
│   │   └── users.js          # API endpoints
│   ├── db.js                 # Database connection
│   ├── server.js             # Express application entry
│   ├── schema.sql            # Database schema
│   └── .env                  # Environment configuration
├── Frontend/
│   └── User-management-backend/
│       ├── src/
│       │   ├── pages/        # Component pages (Dashboard, Forms, Details)
│       │   ├── services/     # API service layer
│       │   ├── App.jsx       # Main application routing
│       │   └── App.css       # Global styles
│       └── index.html        # HTML entry
└── README.md                 # Project documentation
```

## Setup Instructions

### 1. Database Setup
- Install and start PostgreSQL.
- Create a new database named `user_management`.
- Run the schema file to create the `users` table:
  ```bash
  psql -U postgres -d user_management -f Backend/schema.sql
  ```

### 2. Backend Setup
- Navigate to the `Backend` directory:
  ```bash
  cd Backend
  ```
- Install dependencies:
  ```bash
  npm install
  ```
- Create a `.env` file with your database credentials:
  ```env
  DB_USER=postgres
  DB_HOST=localhost
  DB_NAME=user_management
  DB_PASSWORD=your_password
  DB_PORT=5432
  PORT=5000
  ```
- Start the server:
  ```bash
  npm start
  ```

### 3. Frontend Setup
- Navigate to the frontend directory:
  ```bash
  cd Frontend/User-management-backend
  ```
- Install dependencies:
  ```bash
  npm install
  ```
- Start the development server:
  ```bash
  npm run dev
  ```

## API Endpoints

- `GET /api/users` - Fetch all users
- `GET /api/users/:id` - Fetch a single user
- `POST /api/users` - Create a new user
- `PUT /api/users/:id` - Update a user
- `DELETE /api/users/:id` - Delete a user
