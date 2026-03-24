# ResearchHub Web Application

## Project Description

ResearchHub is a full-stack web application that allows users to register, log in, and manage research projects along with their related artifacts. This project demonstrates authentication, authorization, session management, and CRUD operations using modern web technologies.

---

## Features

* User Registration and Login
* JWT Authentication using cookies
* Session Management
* Protected Routes (only logged-in users can access data)
* Create and View Projects
* Create and View Artifacts
* Angular Frontend connected with backend APIs

---

## Technologies Used

### Backend:

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcrypt

### Frontend:

* Angular

---

## Authentication & Security

* Passwords are hashed using bcrypt
* JWT tokens are stored in HTTP-only cookies
* Middleware is used to protect routes
* Only authenticated users can access their own projects and artifacts

---

## Project Structure

researchhub/
│
├── backend/
├── frontend/
├── screenshots/
└── README.md

---

## How to Run the Project

### 1. Run Backend

cd backend
npm install
node app.js

### 2. Run Frontend

cd frontend
npm install
ng serve

### 3. Open in Browser

http://localhost:4200

---

## Screenshots

This project includes the following screenshots:

* Register
* Login (with cookies)
* Create Project
* Get Projects
* Create Artifact
* Get Artifacts

---

## Conclusion

This project successfully demonstrates a full-stack web application with secure authentication, proper session handling, and complete CRUD functionality using Angular and Node.js.

---
