# Lab 1 – Basic Login System

This project is a basic authentication API built with Node.js, Express, and MongoDB.

## Features
- User signup with hashed passwords (bcrypt)
- User login with password verification
- JSON Web Token (JWT) authentication
- Passwords are never stored or returned in plain text

## Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- bcrypt
- jsonwebtoken
- dotenv

## API Endpoints

### Signup
POST /api/users/signup

Request body:
```json
{
  "username": "example",
  "email": "example@test.com",
  "password": "password123"
}
```
### Login 
POST /api/users/login
```
{
  "email": "example@test.com",
  "password": "password123"
}
```