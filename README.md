# COMP3133 – Assignment 1  
## Employee Management System (GraphQL + MongoDB)

### Student Name: Damon Lam  
### Student ID: 101476517  
### Course: COMP3133 – Full Stack Development II  
### Semester: Winter 2026  

## Project Description

This project is a backend Employee Management System built using:

- Node.js
- Express.js
- GraphQL (Apollo Server)
- MongoDB (Mongoose)
- JWT Authentication
- Cloudinary (for image storage)

The application allows users to:

- Register (Signup)
- Login using username or email
- Perform CRUD operations on employees
- Search employees by ID
- Search employees by designation or department

## Tech Stack
- Node.js
- Express
- Apollo GraphQL Server
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs (Password Encryption)
- Cloudinary (Image Upload)
- Postman (API Testing)

## Database Information

**Database Name: *comp3133_101476517_Assignment1*


### Collections:

1. Users
2. Employees

## Authentication

- Passwords are encrypted using bcrypt
- JWT tokens are generated on successful login
- Login supports username OR email

## Installation Instructions

### 1. Clone Repository: https://github.com/DayLa74/COMP3133_101476517_Assignment1.git
### 2️. Install Dependencies: npm install
### 3️ Configure Environment Variables: Create a `.env` file and add:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_secret
### 4️ Run the Application: http://localhost:4000/graphql

## API Endpoints (GraphQL Operations)
### 🔹 Queries
- login
- getAllEmployees
- getEmployeeById
- searchEmployee (by designation or department)

### 🔹 Mutations
- signup
- addEmployee
- updateEmployee
- deleteEmployee

## Sample User for Testing
Username: admin
Email: admin@test.com
Password: 123456

## Testing
- All APIs were tested using Postman
- Screenshots included in submission document
- Postman Collection exported and included

## Cloudinary Integration
Employee profile pictures are uploaded and stored using:

Cloudinary (https://cloudinary.com)

The image URL is saved in MongoDB under:
