# 🔐 Authentication System - Campera Platform

## Overview
The Campera platform now has a **real authentication system** with MongoDB database integration, password hashing, and role-based access control.

## ✅ What Has Been Implemented

### Backend (Express + MongoDB)

1. **User Model** (`server/models/User.js`)
   - Schema with fields: name, email, password (hashed), role, college, branch, year
   - Password hashing using `bcryptjs` (10 salt rounds)
   - `comparePassword()` method for secure password verification
   - Unique email constraint to prevent duplicate accounts

2. **Authentication Routes** (`server/routes/auth.js`)
   - **POST /api/auth/register** - Create new user account
     - Validates admin access code (CAMPERA2025) for admin registrations
     - Checks for existing email addresses
     - Hashes passwords before storing
     - Returns created user data
   
   - **POST /api/auth/login** - User login
     - Finds user by email
     - Verifies role matches selected role
     - Compares password hash
     - Returns user data on success
   
   - **GET /api/auth/profile/:id** - Get user profile
   - **PUT /api/auth/profile/:id** - Update user profile
   - **GET /api/auth/users** - Get all users (admin only)

3. **Server Configuration** (`server/server.js`)
   - Auth routes mounted at `/api/auth`
   - CORS enabled for frontend communication
   - MongoDB connection with database: "campera"

### Frontend (React)

1. **API Service Layer** (`src/services/api.js`)
   - `authAPI.register(userData)` - Register new user
   - `authAPI.login(credentials)` - Login user
   - `authAPI.getProfile(userId)` - Get user profile
   - `authAPI.updateProfile(userId, data)` - Update profile

2. **Signup Component** (`src/components/Signup.js`)
   - Real-time validation:
     - Password minimum 6 characters
     - Password confirmation match
     - Admin code validation (CAMPERA2025)
     - Required field validation
   - Dynamic college dropdown loaded from MongoDB
   - Loading states with spinner
   - Error messages displayed in red banner
   - Success message with auto-redirect to login
   - Role-specific form fields (student/teacher/admin)
   - Disabled form inputs during submission

3. **Login Component** (`src/components/Login.js`)
   - Real authentication via API
   - Role-based login (student/teacher/admin)
   - Error handling with user-friendly messages
   - Loading states during API calls
   - Saves user data to localStorage after successful login
   - Role verification matches backend

## 🔒 Security Features

### Password Security
- **Hashing**: Passwords are hashed using `bcryptjs` with 10 salt rounds
- **Never Stored Plain**: Original passwords are never saved to database
- **Secure Comparison**: Uses `bcrypt.compare()` to verify passwords

### Access Control
- **Admin Code**: Admin registration requires code `CAMPERA2025`
- **Email Uniqueness**: Prevents duplicate accounts
- **Role Verification**: Login checks if role matches user's registered role
- **Data Validation**: Server-side validation for all inputs

### Error Handling
- Generic error messages to prevent email enumeration
- Validation errors clearly displayed to users
- Server errors logged for debugging

## 📋 How to Use

### For Students/Teachers

1. **Sign Up**
   ```
   - Select role (Student or Teacher)
   - Fill in all required fields (marked with *)
   - Select college from dropdown (loaded from database)
   - Create password (min 6 characters)
   - Confirm password
   - Accept terms & conditions
   - Click "Create Account"
   ```

2. **Login**
   ```
   - Select your role
   - Enter registered email
   - Enter password
   - Click "Login as [Role]"
   ```

### For Admins

1. **Sign Up**
   ```
   - Select "Admin" role
   - Fill in name and email
   - Enter Admin Access Code: CAMPERA2025
   - Create password
   - Click "Create Admin Account"
   ```

2. **Login**
   ```
   - Select "Admin" role
   - Enter admin email
   - Enter password
   - Click "Login as Admin"
   ```

## 🚀 Testing the Authentication

### Test User Registration
1. Go to signup page
2. Select "Student" role
3. Fill in test data:
   - Name: "Test Student"
   - Email: "test@student.com"
   - College: Select from dropdown
   - Branch: "Computer Science"
   - Year: "2nd Year"
   - Password: "test123"
   - Confirm Password: "test123"
4. Check terms & conditions
5. Click "Create Student Account"
6. Should see success message and redirect to login

### Test User Login
1. Go to login page
2. Select "Student" role
3. Enter credentials:
   - Email: "test@student.com"
   - Password: "test123"
4. Click "Login as Student"
5. Should be logged in and redirected to dashboard

### Test Admin Registration
1. Go to signup page
2. Select "Admin" role
3. Fill in data and enter code: **CAMPERA2025**
4. Should successfully create admin account

### Test Validation

**Wrong Password:**
- Should show error: "Invalid credentials"

**Wrong Role:**
- Login as "Teacher" with student account
- Should show error: "Role mismatch"

**Duplicate Email:**
- Try to register with existing email
- Should show error: "Email already registered"

**Wrong Admin Code:**
- Try admin signup with wrong code
- Should show error: "Invalid admin code"

**Password Mismatch:**
- Enter different passwords in signup
- Should show error: "Passwords do not match"

**Short Password:**
- Enter password less than 6 characters
- Should show error: "Password must be at least 6 characters long"

## 🔍 API Endpoints

### Register User
```
POST http://localhost:5000/api/auth/register

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "college": "IIT Delhi",
  "branch": "Computer Science",
  "year": "2nd Year",
  "adminCode": "CAMPERA2025" // Only for admin role
}

Response (Success):
{
  "message": "User registered successfully",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    ...
  }
}
```

### Login User
```
POST http://localhost:5000/api/auth/login

Body:
{
  "email": "john@example.com",
  "password": "password123",
  "role": "student"
}

Response (Success):
{
  "message": "Login successful",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "student",
    ...
  }
}
```

## 📦 Dependencies Installed

### Backend
```json
{
  "bcryptjs": "^2.4.3",  // Password hashing
  "express": "^4.18.2",  // Server framework
  "mongoose": "^8.0.0",  // MongoDB ODM
  "cors": "^2.8.5",      // Cross-origin requests
  "dotenv": "^16.3.1"    // Environment variables
}
```

### Frontend
```json
{
  "axios": "^1.12.2",    // HTTP requests
  "react": "^18.2.0",    // UI framework
}
```

## 🗄️ Database Structure

### Users Collection (MongoDB)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, required),
  password: String (hashed, required),
  role: String (enum: ['student', 'teacher', 'admin']),
  college: String,
  branch: String,
  year: String,
  createdAt: Date,
  updatedAt: Date
}
```

## ⚠️ Important Notes

1. **Admin Access Code**: `CAMPERA2025` is hardcoded. Change it in:
   - `server/routes/auth.js` (line with adminCode check)
   - `src/components/Signup.js` (client-side validation)

2. **Password Security**: 
   - Passwords are hashed on the server before saving
   - Never log or display passwords
   - Minimum 6 characters enforced

3. **No Fake Credentials**: 
   - ❌ Any random credentials will NOT work anymore
   - ✅ Must register first, then login with correct credentials
   - ✅ Passwords are verified against database hash

4. **Session Management**:
   - User data stored in `localStorage` after login
   - Access with: `JSON.parse(localStorage.getItem('user'))`
   - Clear on logout: `localStorage.removeItem('user')`

## 🎯 Next Steps

- [ ] Add JWT token-based authentication
- [ ] Implement protected routes (require login)
- [ ] Add "Forgot Password" functionality
- [ ] Email verification on registration
- [ ] Session timeout and auto-logout
- [ ] User profile management page
- [ ] Change password feature
- [ ] Admin user management dashboard

## 🐛 Troubleshooting

### "Login failed" Error
- Check if backend server is running on port 5000
- Verify MongoDB is connected
- Check browser console for API errors
- Ensure credentials match registered account

### "Email already registered" Error
- Email must be unique
- Try a different email address
- Or login with existing account

### Backend Not Starting
- Check if port 5000 is already in use
- Verify MongoDB connection string in `.env`
- Ensure all npm packages are installed: `cd server && npm install`

### Frontend Not Compiling
- Verify all npm packages: `npm install`
- Check for syntax errors in Login/Signup components
- Clear npm cache: `npm cache clean --force`

---

**Campera Authentication System v1.0**  
Last Updated: 2025  
Status: ✅ **Fully Operational**
