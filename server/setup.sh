#!/bin/bash

echo "🚀 Setting up Google Drive Clone Express Backend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies."
    exit 1
fi

# Create uploads directory if it doesn't exist
echo "📁 Creating uploads directory..."
mkdir -p uploads

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "🔧 Creating .env file..."
    cat > .env << EOF
PORT=4000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
MAX_FILE_SIZE=100000000
UPLOAD_PATH=./uploads
DB_PATH=./database.sqlite
FRONTEND_URL=http://localhost:5173
EOF
    echo "✅ .env file created!"
    echo "⚠️  Please update the JWT_SECRET in .env file for production use."
else
    echo "✅ .env file already exists."
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "To start the server:"
echo "  npm run dev    # Development mode with auto-restart"
echo "  npm start      # Production mode"
echo ""
echo "The server will be available at: http://localhost:4000"
echo ""
