# Campera Backend Server

Backend API for the Campera platform using Node.js, Express, and MongoDB.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB installed locally OR MongoDB Atlas account

### 1. Install MongoDB Locally (Option A)

**Windows:**
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will run automatically on `mongodb://localhost:27017`

**Or use MongoDB Atlas (Option B) - Cloud Database:**
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster (Free tier available)
3. Get your connection string
4. Update `.env` file with your connection string

### 2. Install Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Edit the `.env` file:
```env
# For local MongoDB
MONGODB_URI=mongodb://localhost:27017/campera

# OR for MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campera

PORT=5000
```

### 4. Start the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on: `http://localhost:5000`

## 📡 API Endpoints

### Resources
- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get single resource
- `POST /api/resources` - Create new resource
- `PUT /api/resources/:id` - Update resource
- `DELETE /api/resources/:id` - Delete resource
- `POST /api/resources/:id/download` - Increment download count

### Clubs
- `GET /api/clubs` - Get all clubs
- `GET /api/clubs/:id` - Get single club
- `POST /api/clubs` - Create new club
- `PUT /api/clubs/:id` - Update club
- `DELETE /api/clubs/:id` - Delete club

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Colleges
- `GET /api/colleges` - Get all colleges
- `GET /api/colleges/:id` - Get single college
- `POST /api/colleges` - Create new college
- `PUT /api/colleges/:id` - Update college
- `DELETE /api/colleges/:id` - Delete college

### Health Check
- `GET /api/health` - Check server and database status

## 🗄️ Database Models

### Resource
- title, subject, type, size, fileName, url
- uploadedBy, downloads, date
- Timestamps (createdAt, updatedAt)

### Club
- name, description, category, members
- Timestamps (createdAt, updatedAt)

### Event
- title, date, time, location, description, organizer
- Timestamps (createdAt, updatedAt)

### College
- name (unique), branches[], years[], students
- Timestamps (createdAt, updatedAt)

## 🔧 Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running
- Check connection string in `.env`
- For Atlas, whitelist your IP address

**Port Already in Use:**
- Change PORT in `.env` file
- Or kill the process using port 5000

**Module Not Found:**
- Run `npm install` in the server directory
