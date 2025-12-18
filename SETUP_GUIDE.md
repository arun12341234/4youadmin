# 4You Broadband Admin Portal - Complete Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   ```bash
   node --version  # Should be v14.x.x or higher
   ```

2. **npm** (comes with Node.js)
   ```bash
   npm --version
   ```

3. **MongoDB** (Local installation OR MongoDB Atlas account)
   - Local: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Cloud: Sign up at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)

4. **Git** (for cloning the repository)
   ```bash
   git --version
   ```

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
# 1. Clone the repository
git clone <repository-url>
cd 4youadmin

# 2. Run the setup script
./setup.sh

# 3. Seed the database with sample data
cd backend
node seed.js
cd ..

# 4. Start the application
npm run dev
```

### Option 2: Manual Setup

```bash
# 1. Install root dependencies
npm install

# 2. Install backend dependencies
cd backend
npm install
cd ..

# 3. Install frontend dependencies
cd frontend
npm install
cd ..

# 4. Configure environment variables
# Edit backend/.env with your settings

# 5. Seed the database
cd backend
node seed.js
cd ..

# 6. Start the application
npm run dev
```

## ⚙️ Configuration

### Backend Configuration

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/4youadmin
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/4youadmin?retryWrites=true&w=majority
```

### Frontend Configuration

The frontend is configured to proxy API requests to the backend. No additional configuration needed for development.

For production, create `frontend/.env.production`:
```env
REACT_APP_API_URL=https://your-backend-api.com/api
```

## 🗄️ Database Setup

### Local MongoDB

1. Start MongoDB service:
   ```bash
   # On macOS (with Homebrew)
   brew services start mongodb-community

   # On Linux (systemd)
   sudo systemctl start mongod

   # On Windows
   # Start MongoDB from Services or run mongod.exe
   ```

2. Verify MongoDB is running:
   ```bash
   mongosh  # or mongo (for older versions)
   ```

### MongoDB Atlas (Cloud)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `MONGODB_URI` in `backend/.env`
4. Make sure to whitelist your IP address in Atlas Network Access

### Seeding Initial Data

The seed script creates:
- Default admin account (admin@4you.com / password123)
- 3 sample broadband plans
- 7 sample users with various payment statuses

```bash
cd backend
node seed.js
```

## 🎯 Running the Application

### Development Mode (Both servers)

```bash
npm run dev
```

This starts:
- Backend API: http://localhost:5000
- Frontend: http://localhost:3000

### Backend Only

```bash
npm run server
# or
cd backend && npm run dev
```

### Frontend Only

```bash
npm run client
# or
cd frontend && npm start
```

### Production Build

```bash
# Build frontend
cd frontend
npm run build

# The build folder can be served with any static file server
# Or deploy to Vercel, Netlify, etc.
```

## 🔐 Default Credentials

**Admin Login:**
- Email: `admin@4you.com`
- Password: `password123`

**⚠️ Important:** Change the admin password immediately after first login!

## 📁 Project Structure

```
4youadmin/
├── backend/                 # Express API server
│   ├── config/             # Configuration files
│   │   └── db.js          # MongoDB connection
│   ├── middleware/         # Express middleware
│   │   └── auth.js        # JWT authentication
│   ├── models/            # Mongoose models
│   │   ├── Admin.js
│   │   ├── User.js
│   │   └── Plan.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── plans.js
│   ├── .env               # Environment variables
│   ├── server.js          # Entry point
│   ├── seed.js            # Database seeding script
│   └── package.json
├── frontend/               # React application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── services/      # API service layer
│   │   │   └── api.js
│   │   ├── App.js         # Main application component
│   │   └── index.js       # Entry point
│   └── package.json
├── .gitignore
├── package.json           # Root package.json
├── setup.sh              # Automated setup script
├── start.sh              # Start script
├── README.md
└── SETUP_GUIDE.md        # This file
```

## 🧪 Testing the Installation

1. **Check Backend Health:**
   ```bash
   curl http://localhost:5000/api/health
   ```

2. **Login Test:**
   - Open http://localhost:3000
   - Login with admin@4you.com / password123
   - You should see the dashboard with sample data

3. **API Test:**
   ```bash
   # This should return 401 Unauthorized (expected)
   curl http://localhost:5000/api/users
   ```

## 🐛 Troubleshooting

### MongoDB Connection Error

**Error:** `MongoServerError: Authentication failed`

**Solution:**
- Check your MongoDB connection string
- Ensure MongoDB is running
- For Atlas: Check IP whitelist and credentials

### Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find and kill the process using the port
# On macOS/Linux:
lsof -ti:5000 | xargs kill -9

# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Or change the port in `backend/.env`:
```env
PORT=5001
```

### CORS Errors

**Error:** `Access to fetch blocked by CORS policy`

**Solution:**
- Ensure backend is running on port 5000
- Check `frontend/package.json` has `"proxy": "http://localhost:5000"`
- Restart both servers

### Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

## 📦 Deployment

### Backend Deployment (Heroku Example)

```bash
# Install Heroku CLI
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI="your-atlas-uri"
heroku config:set JWT_SECRET="your-secret"
heroku config:set NODE_ENV="production"

# Deploy
git subtree push --prefix backend heroku main
```

### Frontend Deployment (Vercel Example)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel

# Set environment variable
# In Vercel dashboard, add:
# REACT_APP_API_URL=https://your-backend-api.com/api
```

## 🔒 Security Considerations

1. **Change Default Credentials:** Immediately change the admin password
2. **Environment Variables:** Never commit `.env` files
3. **JWT Secret:** Use a strong, random secret in production
4. **HTTPS:** Always use HTTPS in production
5. **Database:** Use strong passwords and enable authentication
6. **CORS:** Configure CORS properly for production domains

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)

## 🤝 Support

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review the logs in the terminal
3. Check MongoDB connection
4. Ensure all dependencies are installed

## 📝 License

ISC

---

**Happy Coding! 🎉**
