#!/bin/bash
set -e

echo "🚀 Starting deployment build..."

# 1. Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backened
npm install

# 2. Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

# 3. Build frontend
echo "🔨 Building frontend..."
npm run build

# Note: The vite.config.js is configured to output the build to ../backened/public
# So the backend will automatically serve these files.

echo "✅ Build completed successfully!"
