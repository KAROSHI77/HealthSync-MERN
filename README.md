#  HealthSync -- Full Stack MERN Application

HealthSync is a full-stack web application built using the MERN stack
(MongoDB, Express.js, React.js, Node.js).\
The application provides secure user authentication and structured
management of health-related activities, products, and diet tracking.

This project demonstrates full-stack development skills including
RESTful API design, authentication, database integration, and
frontend-backend communication.
------------------------------------------------------------------------
 Tech Stack
## Frontend
-   React.js
-   React Router DOM
-   Axios
-   CSS
## Backend
-   Node.js
-   Express.js
-   MongoDB
-   Mongoose
-   JWT Authentication
-   bcrypt (Password Hashing)
------------------------------------------------------------------------
##  Key Features
-   User Registration & Login
-   JWT-based Authentication
-   Protected Routes using Middleware
-   Product Management API
-   Activity Tracking API
-   Diet Management Routes
-   Database Seeding Script
-   Clean Folder Structure (MVC Pattern)
-   RESTful API Architecture
------------------------------------------------------------------------
## Local Setup Instructions
## Clone Repository
git clone https://github.com/KAROSHI77/HealthSync-mern.git\
cd HealthSync-mern

------------------------------------------------------------------------
##Backend Setup
cd backend\
npm install
Create a .env file inside the backend folder:
PORT=5000\
MONGO_URI=your_mongodb_connection_string\
JWT_SECRET=your_secret_key

Run backend:
npm start
Backend runs on:\
http://localhost:5000
------------------------------------------------------------------------
## Frontend Setup
Open new terminal:
cd frontend\
npm install\
npm start
Frontend runs on:\
http://localhost:3000
-----------------------------------------------------------------------
##  Database Seeding
cd backend\
npm run seed
------------------------------------------------------------------------
##  API Structure (Sample Routes)

-   POST /api/auth/register -- Register new user\
-   POST /api/auth/login -- Login user\
-   GET /api/products -- Get all products\
-   POST /api/activities -- Add activity\
-   GET /api/diet -- Get diet plans
------------------------------------------------------------------------
## Concepts Implemented
-   MVC Architecture
-   RESTful APIs
-   Middleware Authentication
-   Environment Variables
-   MongoDB Schema Design
-   Secure Password Storage
-   Git & GitHub Version Control
------------------------------------------------------------------------
## 👩‍💻 Author
AMRUTA KAROSHI\
GitHub: https://github.com/KAROSHI77



This project is developed for educational and portfolio purposes.
