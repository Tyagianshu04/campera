# Campera - MongoDB Setup Guide

## 🗄️ MongoDB Integration Complete!

Your Campera platform now uses **MongoDB** for persistent data storage with a Node.js/Express backend.

## 📋 Quick Start Guide

### Option 1: Local MongoDB (Recommended for Development)

#### Step 1: Install MongoDB
**Download MongoDB Community Server:**
- Visit: https://www.mongodb.com/try/download/community
- Choose Windows version
- Install with default settings
- MongoDB will automatically run on `mongodb://localhost:27017`

#### Step 2: Start Backend Server
```powershell
cd server
npm install
npm start
```

You should see:
```
✅ Connected to MongoDB successfully!
📦 Database: campera
🚀 Server is running on port 5000
```

#### Step 3: Start Frontend (New Terminal)
```powershell
npm start
```

### Option 2: MongoDB Atlas (Cloud Database - Free)

#### Step 1: Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new cluster (FREE tier available)
4. Click "Connect" → "Connect your application"
5. Copy your connection string

#### Step 2: Update Environment Variables
Edit `server\.env`:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/campera?retryWrites=true&w=majority
PORT=5000
```

#### Step 3: Whitelist Your IP
- In MongoDB Atlas dashboard
- Network Access → Add IP Address → Add Current IP Address

#### Step 4: Start Servers
```powershell
# Terminal 1 - Backend
cd server
npm install
npm start

# Terminal 2 - Frontend
npm start
```

## 🎯 How It Works

### Backend API (Port 5000)
- **Express Server**: Handles all API requests
- **Mongoose ORM**: Manages MongoDB connections and schemas
- **REST API**: Full CRUD operations for all resources

### Database Collections
1. **resources** - PDF, videos, documents, links
2. **clubs** - Campus clubs with members and categories
3. **events** - Campus events with dates and locations
4. **colleges** - College registry with branches and years

### Frontend Integration
- **Axios**: HTTP client for API calls
- **React State**: Manages UI state
- **Auto-load**: Data loads from MongoDB on page load
- **Real-time**: All add/edit/delete operations save instantly

## 🔧 API Endpoints

### Resources
- `GET http://localhost:5000/api/resources` - Get all resources
- `POST http://localhost:5000/api/resources` - Create new resource
- `PUT http://localhost:5000/api/resources/:id` - Update resource
- `DELETE http://localhost:5000/api/resources/:id` - Delete resource

### Clubs
- `GET http://localhost:5000/api/clubs` - Get all clubs
- `POST http://localhost:5000/api/clubs` - Create new club
- `PUT http://localhost:5000/api/clubs/:id` - Update club
- `DELETE http://localhost:5000/api/clubs/:id` - Delete club

### Events
- `GET http://localhost:5000/api/events` - Get all events
- `POST http://localhost:5000/api/events` - Create new event
- `PUT http://localhost:5000/api/events/:id` - Update event
- `DELETE http://localhost:5000/api/events/:id` - Delete event

### Colleges
- `GET http://localhost:5000/api/colleges` - Get all colleges
- `POST http://localhost:5000/api/colleges` - Create new college
- `PUT http://localhost:5000/api/colleges/:id` - Update college
- `DELETE http://localhost:5000/api/colleges/:id` - Delete college

## ✅ Features

✅ **Persistent Storage** - Data survives server restarts
✅ **Real Database** - MongoDB NoSQL database
✅ **RESTful API** - Clean, organized backend architecture
✅ **Automatic Validation** - Mongoose schema validation
✅ **Timestamps** - Auto createdAt/updatedAt fields
✅ **Connection Status** - Live MongoDB status in admin panel
✅ **Error Handling** - Comprehensive error messages
✅ **CORS Enabled** - Frontend/backend communication
✅ **Scalable** - Ready for production deployment

## 🐛 Troubleshooting

### Error: "Failed to connect to database"
- **Solution**: Make sure MongoDB is running or check Atlas connection string

### Error: "Cannot GET /api/resources"
- **Solution**: Make sure backend server is running on port 5000

### Error: "Network Error"
- **Solution**: Start backend server first, then frontend

### Port 5000 Already in Use
- **Solution**: Change PORT in `server\.env` to 5001 or another port

### MongoDB Connection Timeout
- **Solution**: Check internet connection or MongoDB Atlas IP whitelist

## 📦 Project Structure

```
campera/
├── server/                  # Backend (Node.js + Express + MongoDB)
│   ├── models/             # Mongoose schemas
│   │   ├── Resource.js
│   │   ├── Club.js
│   │   ├── Event.js
│   │   └── College.js
│   ├── routes/             # API routes
│   │   ├── resources.js
│   │   ├── clubs.js
│   │   ├── events.js
│   │   └── colleges.js
│   ├── server.js           # Main server file
│   ├── .env                # Environment variables
│   └── package.json        # Backend dependencies
│
├── src/                     # Frontend (React)
│   ├── services/
│   │   └── api.js          # Axios API client
│   ├── pages/
│   │   └── AdminPanel.js   # Admin panel with MongoDB
│   └── ...
│
└── package.json            # Frontend dependencies
```

## 🚀 Deployment Ready

This setup is production-ready and can be deployed to:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, Render, DigitalOcean
- **Database**: MongoDB Atlas (Cloud)

## 💡 Next Steps

1. ✅ Install MongoDB locally OR create Atlas account
2. ✅ Start backend server (`cd server && npm start`)
3. ✅ Start frontend (`npm start`)
4. ✅ Login as admin (code: CAMPERA2025)
5. ✅ Upload resources and see them persist!

## 🎉 Benefits Over LocalStorage

| Feature | LocalStorage | MongoDB |
|---------|--------------|---------|
| Storage Limit | 5-10 MB | Unlimited |
| Data Persistence | Browser only | Server-side |
| Multi-user | ❌ No | ✅ Yes |
| Backup | ❌ No | ✅ Yes |
| Scalability | ❌ Limited | ✅ Excellent |
| Security | ❌ Client-side | ✅ Server-side |
| Search/Query | ❌ Limited | ✅ Powerful |
| Real-time Sync | ❌ No | ✅ Yes |

---

**Need Help?** Check the troubleshooting section or consult the MongoDB documentation.
