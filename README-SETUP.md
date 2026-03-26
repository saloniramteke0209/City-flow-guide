# 🚦 Traffic Management System - Setup Instructions

## ⚠️ Prerequisites Required

You need to install **Node.js and npm** first before running this project.

## 📥 Step 1: Install Node.js

1. **Download Node.js** from the official website:
   - Go to: https://nodejs.org/en/download/
   - Download the **Windows Installer (.msi)** version
   - Run the installer and follow the installation steps

2. **Verify Installation**:
   - Open a new terminal/command prompt
   - Run: `node --version`
   - Run: `npm --version`
   - You should see version numbers (not errors)

## 🚀 Step 2: Run the Project

### Backend Setup:
```bash
# Navigate to backend folder
cd "Demo-Traffic--main/backend"

# Install dependencies
npm install

# Start the backend server
npm start
```

### Frontend Setup:
```bash
# Open a NEW terminal window
# Navigate to frontend folder
cd "Demo-Traffic--main/frontend"

# Install dependencies
npm install

# Start the frontend development server
npm run dev
```

## 🌐 Access the Application

- **Backend API**: http://localhost:5000
- **Frontend App**: http://localhost:5173 (or 3000 depending on config)
- **Traffic Management**: http://localhost:5173/management

## 🔧 Troubleshooting

### If npm command not found:
- Make sure you installed Node.js completely
- Restart your terminal/command prompt after installation
- Try running `node --version` and `npm --version` to verify

### If port already in use:
- Backend: Change PORT in .env file
- Frontend: The dev server will automatically suggest an alternative port

### If dependencies fail to install:
- Run: `npm cache clean --force`
- Then try: `npm install` again

## 📁 Project Structure

```
Demo-Traffic--main/
├── backend/          # Node.js Express API
│   ├── controllers/  # API logic
│   ├── routes/       # API routes
│   └── server.js     # Main server file
└── frontend/         # React + Tailwind CSS
    ├── src/
    │   ├── components/
    │   └── pages/
    └── package.json
```

## 🎯 Features Included

- ✅ Live Traffic Simulation with animated vehicles
- ✅ Real-time congestion monitoring
- ✅ Traffic signal control system
- ✅ Zone-based traffic management
- ✅ Incident reporting and resolution
- ✅ AI-powered traffic predictions
- ✅ Signal operation logging
- ✅ Glassmorphism UI design
- ✅ Auto-refresh every 10 seconds

## 📞 Need Help?

If you still face issues:
1. Make sure Node.js is properly installed
2. Check that you're in the correct directory
3. Try restarting your terminal
4. Run the install-nodejs.bat file for guided setup
