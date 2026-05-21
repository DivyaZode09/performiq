#!/bin/bash
set -e

echo "🚀 Starting deployment build..."

# 1. Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backened
npm install --include=dev

# 2. Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install --include=dev

# 3. Build frontend
echo "🔨 Building frontend..."
npm run build

echo "✅ Build completed successfully!"
