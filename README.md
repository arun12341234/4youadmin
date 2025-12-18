# 4You Broadband Admin Portal

A full-stack MERN application for managing broadband users, plans, and billing.

## Features

- 🔐 Admin authentication with password management
- 👥 User management (CRUD operations)
- 📦 Broadband plans management
- 💰 Billing and payment tracking
- 📊 Dashboard with real-time statistics
- 📱 Responsive design for mobile and desktop

## Tech Stack

- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 4youadmin
```

2. Install all dependencies:
```bash
npm run install-all
```

3. Set up environment variables:
Create a `.env` file in the `backend` directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/4youadmin
JWT_SECRET=your_jwt_secret_key_here
```

4. Start the development servers:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend on http://localhost:3000

### Default Admin Credentials

- Email: `admin@4you.com`
- Password: `password123`

## Project Structure

```
4youadmin/
├── backend/           # Express API server
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── middleware/   # Auth & other middleware
│   ├── config/       # Configuration files
│   └── server.js     # Entry point
├── frontend/         # React application
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   └── public/
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/change-password` - Change admin password

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Plans
- `GET /api/plans` - Get all plans
- `POST /api/plans` - Create new plan
- `PUT /api/plans/:id` - Update plan
- `DELETE /api/plans/:id` - Delete plan

## License

ISC
