# App Store Clone

A full-stack Play Store clone application built with the MERN stack (MongoDB, Express, React, Node.js).

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Environment Configuration](#environment-configuration)
- [API Endpoints](#api-endpoints)
- [Project Structure Details](#project-structure-details)
- [Contributing](#contributing)
- [License](#license)

## Features

- **User Authentication**: Secure login and registration system
- **App Listing**: Browse and view available apps
- **App Reviews**: Users can leave and read reviews for apps
- **User Management**: User account creation and profile management
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **RESTful API**: Comprehensive backend API for all operations

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **React Scripts** - Build scripts and configuration

## Project Structure

```
App-store-main/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema
│   │   └── Review.js        # Review schema
│   ├── routes/
│   │   ├── userRoutes.js    # User endpoints
│   │   ├── appRoutes.js     # App endpoints
│   │   └── reviewRoutes.js  # Review endpoints
│   └── server.js            # Express server setup
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.js      # Home page
│   │   │   ├── AppPage.js       # App details page
│   │   │   ├── LoginPage.js     # Login page
│   │   │   └── OpenPage.js      # Initial page
│   │   ├── App.js               # Main App component
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher)
- **MongoDB** (v4.0 or higher) - Local or Atlas connection string

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/App-store.git
   cd App-store-main
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

## Running the Application

### Development Mode (Both Backend and Frontend)
```bash
npm run dev
```
This will run the backend server and React frontend concurrently.

### Backend Only
```bash
npm run server
```
Runs the Express server with nodemon (auto-reloads on changes)

### Frontend Only
```bash
cd frontend
npm start
```
Starts the React development server

### Production Build (Frontend)
```bash
cd frontend
npm run build
```

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/appstore
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### User Routes (`/api/users`)
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### App Routes (`/api/apps`)
- `GET /api/apps` - Get all apps
- `GET /api/apps/:id` - Get app details
- `POST /api/apps` - Create new app (admin)
- `PUT /api/apps/:id` - Update app (admin)
- `DELETE /api/apps/:id` - Delete app (admin)

### Review Routes (`/api/reviews`)
- `GET /api/reviews` - Get all reviews
- `GET /api/reviews/:appId` - Get reviews for an app
- `POST /api/reviews` - Create new review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

## Project Structure Details

### Backend Models

**User Model** (`backend/models/User.js`)
- Stores user account information
- Handles authentication credentials
- Links to user reviews

**Review Model** (`backend/models/Review.js`)
- Stores app reviews and ratings
- Associates reviews with users and apps
- Tracks review metadata

### Frontend Pages

**HomePage** - Displays list of available apps  
**AppPage** - Shows detailed app information and reviews  
**LoginPage** - User authentication interface  
**OpenPage** - Landing/splash page  

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@appstore.com or open an issue on GitHub.
