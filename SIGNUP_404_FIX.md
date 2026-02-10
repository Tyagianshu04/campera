# 🔴 Signup Error 404 - SOLUTION

## Problem
Signup is showing error code 404 "Not Found"

##Root Cause
The backend server is not properly starting or staying running, even though it prints "Server is running on port 5000".

## ✅ SOLUTION - Follow These Steps:

### Step 1: Start Backend Server Manually

1. Open a **NEW PowerShell window**
2. Run these commands:
   ```powershell
   cd d:\ideathon\server
   node server.js
   ```
3. **KEEP THIS WINDOW OPEN** - Don't close it!
4. You should see:
   ```
   🚀 Server is running on port 5000
   📡 API available at http://localhost:5000/api
   ✅ Connected to MongoDB successfully!
   📦 Database: campera
   ```

### Step 2: Verify Server is Running

In a **DIFFERENT** PowerShell window, run:
```powershell
curl http://localhost:5000/api/health
```

Expected output:
```
StatusCode        : 200
Content           : {"status":"OK","message":"Campera API is running","database":"Connected"}
```

If you get this, the server is working! ✅

### Step 3: Test Signup API

Run this command:
```powershell
node d:\ideathon\test-signup-api.js
```

Expected output:
```
Status Code: 201
Response: {"message":"Registration successful!","user":{...}}

✓ SUCCESS! Signup API is working!
```

### Step 4: Open React App

The React app should already be running on http://localhost:3000

If not, open ANOTHER PowerShell window and run:
```powershell
cd d:\ideathon
npm start
```

### Step 5: Test Signup in Browser

1. Open http://localhost:3000
2. Click "Sign Up Now"
3. Fill in the form:
   - Role: Student
   - Name: Test Student
   - Email: teststudent@test.com
   - College: (select from dropdown)
   - Branch: Computer Science
   - Year: 2nd Year
   - Password: test123456
   - Confirm Password: test123456
4. Check "I agree to terms"
5. Click "Create Student Account"

**Expected Result:**
- Green success message: "Account created successfully! Redirecting to login..."
- After 2 seconds, redirects to login page

## 🎯 Quick Start Command

To start everything at once:

**Option A: Use Batch File**
```powershell
# Double-click this file:
d:\ideathon\start-campera.bat
```

**Option B: Manual Start (Recommended for debugging)**

Window 1 - Backend:
```powershell
cd d:\ideathon\server
node server.js
```

Window 2 - Frontend:
```powershell
cd d:\ideathon
npm start
```

## ⚠️ Common Issues

### Issue: "ECONNREFUSED"
**Cause:** Backend not running
**Fix:** Follow Step 1 again, make sure window stays open

### Issue: "EADDRINUSE" 
**Cause:** Something already on port 5000
**Fix:**
```powershell
# Kill everything on port 5000
Get-Process | Where-Object {$_.ProcessName -eq "node"} | Stop-Process -Force

# Try again
cd d:\ideathon\server
node server.js
```

### Issue: Server window closes immediately
**Cause:** Error in server.js or missing dependencies
**Fix:**
```powershell
cd d:\ideathon\server
npm install
node server.js
```

### Issue: MongoDB connection error
**Cause:** MongoDB not running
**Fix:** Start MongoDB service or check connection string in `.env`

## 📝 What the Error Was

The 404 error was happening because:
1. Backend server wasn't staying alive
2. Process would start, print messages, then exit
3. No actual HTTP server listening on port 5000
4. Frontend tries to connect → 404 Not Found

## ✨ Verification Checklist

Before testing signup, verify:
- [ ] Backend terminal is open and shows "Server is running"
- [ ] `curl http://localhost:5000/api/health` returns 200 OK
- [ ] Frontend is running on port 3000
- [ ] MongoDB shows "Connected" in backend terminal
- [ ] No "ECONNREFUSED" or "EADDRINUSE" errors

## 🧪 Test Script

Use this to quickly test if signup works:
```powershell
node d:\ideathon\test-signup-api.js
```

Or use the HTML test page:
```
Open: d:\ideathon\test-signup.html
```

## 📞 Still Not Working?

If you followed all steps and still get 404:

1. **Check Backend Terminal** - Is it still running?
2. **Check Port** - Run: `netstat -ano | findstr ":5000"`
3. **Check Logs** - Look for errors in backend terminal
4. **Restart Everything**:
   ```powershell
   # Kill all
   Get-Process node | Stop-Process -Force
   
   # Start backend
   cd d:\ideathon\server
   node server.js
   
   # In new window, start frontend
   cd d:\ideathon
   npm start
   ```

---

**Summary:** Keep the backend server window open and running. Don't close it. That's the key! 🔑
