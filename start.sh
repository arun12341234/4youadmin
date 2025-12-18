#!/bin/bash

echo "========================================="
echo "Starting 4You Broadband Admin Portal"
echo "========================================="
echo ""
echo "Backend API will run on: http://localhost:5000"
echo "Frontend will run on: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start both backend and frontend
npm run dev
