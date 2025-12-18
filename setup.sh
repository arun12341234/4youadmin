#!/bin/bash

echo "========================================="
echo "4You Broadband Admin Portal - Setup"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js (v14 or higher) first."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB is installed"
else
    echo "⚠️  MongoDB not found locally. Make sure MongoDB is installed or use MongoDB Atlas."
    echo "   You can update the MONGODB_URI in backend/.env"
fi

echo ""
echo "📦 Installing root dependencies..."
npm install

echo ""
echo "📦 Installing backend dependencies..."
cd backend && npm install
cd ..

echo ""
echo "📦 Installing frontend dependencies..."
cd frontend && npm install
cd ..

echo ""
echo "========================================="
echo "✅ Setup Complete!"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Make sure MongoDB is running (local or Atlas)"
echo "2. Update backend/.env with your MongoDB URI if needed"
echo "3. Seed the database: cd backend && node seed.js"
echo "4. Start the application: npm run dev"
echo ""
echo "Default admin credentials:"
echo "  Email: admin@4you.com"
echo "  Password: password123"
echo ""
