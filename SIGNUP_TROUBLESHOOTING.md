# 🔧 Signup Troubleshooting Guide

## Problem: "Signup is not working properly"

### Quick Diagnostics

#### 1. Check Backend Server Status
```powershell
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Should show:
#   TCP    0.0.0.0:5000           0.0.0.0:0              LISTENING       [PID]
```

#### 2. Check Frontend Server Status
```powershell
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Should show:
#   TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING       [PID]
```

#### 3. Test Backend API Directly
```powershell
# Test registration endpoint
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"student\",\"college\":\"Test College\",\"branch\":\"CS\",\"year\":\"2nd Year\"}"
```

### Common Issues & Solutions

#### Issue 1: "Network Error" or "Failed to fetch"
**Symptoms:**
- Error message: "Registration failed. Please try again."
- Console shows: `TypeError: Failed to fetch` or `Network Error`
- No request reaching backend

**Solutions:**
```powershell
# 1. Verify backend is running
cd d:\ideathon\server
node server.js

# 2. Check MongoDB is connected
# Look for: "Connected to MongoDB successfully! Database: campera"

# 3. Verify CORS is enabled in server.js
# Should have: app.use(cors())
```

#### Issue 2: "Email already registered"
**Symptoms:**
- Error: "An account with this email already exists"
- Can't register with same email twice

**Solutions:**
```javascript
// Option 1: Use different email
// Option 2: Delete user from MongoDB
// In MongoDB shell or Compass:
db.users.deleteOne({ email: "test@test.com" })

// Option 3: Check existing users
db.users.find({})
```

#### Issue 3: Form submits but nothing happens
**Symptoms:**
- Submit button clicks
- Loading spinner shows briefly
- No success or error message
- No redirect to login

**Debug Steps:**
1. Open Browser DevTools (F12)
2. Go to Console tab
3. Look for errors or logs
4. Check Network tab for API calls
5. Verify request payload and response

**Check these in Signup.js:**
```javascript
// 1. Verify API call is made
const response = await authAPI.register(userData);
console.log('Registration response:', response);

// 2. Check error handling
catch (err) {
  console.error('Registration error:', err);
  console.error('Error response:', err.response);
}
```

#### Issue 4: "Invalid Admin Code"
**Symptoms:**
- Admin signup fails with "Invalid admin code" error
- Even with correct code

**Solutions:**
1. Verify admin code is: `CAMPERA2025` (case-sensitive)
2. Check both locations:
   - `src/components/Signup.js` (line ~54)
   - `server/routes/auth.js` (line 5)
3. Ensure no extra spaces or characters

#### Issue 5: Password validation issues
**Symptoms:**
- "Password must be at least 6 characters long"
- "Passwords do not match"

**Solutions:**
1. Ensure password is at least 6 characters
2. Verify both password fields match exactly
3. Check for hidden characters (spaces, etc.)

#### Issue 6: Required fields not filled
**Symptoms:**
- Form doesn't submit
- Browser shows "Please fill out this field"

**Solutions:**
- All fields marked with * are required
- For students: Name, Email, College, Branch, Year, Password
- For teachers: Name, Email, Password
- For admins: Name, Email, Admin Code, Password

### Testing Workflow

#### Test 1: Simple Registration (Using test-signup.html)
1. Open `d:\ideathon\test-signup.html` in browser
2. Fill out form with test data
3. Click "Create Account"
4. Check console for logs
5. Verify response in box below form

#### Test 2: Full React Flow
1. Open `http://localhost:3000`
2. Click "Sign Up Now"
3. Select role
4. Fill all required fields
5. Click "Create Account"
6. Should see success message
7. Should redirect to login after 2 seconds

#### Test 3: Login with Created Account
1. Use email/password from registration
2. Select same role
3. Click login
4. Should authenticate successfully

### Debug Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 3000
- [ ] MongoDB connected (check server logs)
- [ ] No console errors in browser (F12)
- [ ] Network tab shows POST request to /api/auth/register
- [ ] Request payload contains all required fields
- [ ] Response status is 201 (Created) or 400/500 (Error with message)
- [ ] CORS headers present in response
- [ ] No firewall blocking localhost:5000

### Verify API Service Layer

Check `src/services/api.js`:
```javascript
// Should return data, not response object
export const authAPI = {
  register: (data) => api.post('/auth/register', data).then(res => res.data),
  // NOT: register: (data) => api.post('/auth/register', data),
}
```

### Verify Signup Component

Check `src/components/Signup.js`:
```javascript
// Line ~76: Should await API call
const response = await authAPI.register(userData);

// Line ~82: Should catch errors properly
catch (err) {
  console.error('Registration error:', err);
  const errorMessage = err.response?.data?.message || err.message || 'Registration failed';
  setError(errorMessage);
}
```

### Backend Verification

Check `server/routes/auth.js`:
```javascript
// Line ~13: Should validate admin code
if (role === 'admin' && adminCode !== ADMIN_CODE) {
  return res.status(400).json({ message: 'Invalid admin code' });
}

// Line ~20: Should check existing user
const existingUser = await User.findOne({ email });
if (existingUser) {
  return res.status(400).json({ message: 'Email already registered' });
}

// Line ~37: Should save user
await user.save();

// Line ~54: Should return success with user data
res.status(201).json({
  message: 'Registration successful!',
  user: userResponse
});
```

### Check MongoDB Connection

In `server/server.js`:
```javascript
// Should see this in terminal:
// "Connected to MongoDB successfully! Database: campera"

// If not connected:
// 1. Start MongoDB service
// 2. Check connection string in .env
// 3. Verify MongoDB is running on default port 27017
```

### Browser Console Commands

Open browser console on http://localhost:3000 and run:
```javascript
// Test API directly
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test User',
    email: 'browsertest@test.com',
    password: 'test123',
    role: 'student',
    college: 'Test College',
    branch: 'CS',
    year: '2nd Year'
  })
})
.then(res => res.json())
.then(data => console.log('Response:', data))
.catch(err => console.error('Error:', err));
```

### Expected Successful Flow

1. **User fills form** → All validation passes
2. **Click Submit** → Loading state activates, button disabled
3. **API Request** → POST to http://localhost:5000/api/auth/register
4. **Backend validates** → Checks all fields, admin code if needed
5. **Password hashed** → bcrypt automatically hashes before save
6. **User saved to MongoDB** → New document created in users collection
7. **Success response** → { message: "Registration successful!", user: {...} }
8. **Frontend receives** → Success message displayed in green banner
9. **2 second delay** → setTimeout countdown
10. **Redirect** → onSwitchToLogin() called, shows login form

### Error Scenarios

| Error | Cause | Solution |
|-------|-------|----------|
| "Network Error" | Backend not running | Start server: `cd server && node server.js` |
| "Email already registered" | Duplicate email | Use different email or delete from DB |
| "Invalid admin code" | Wrong code entered | Use: CAMPERA2025 |
| "Password must be at least 6 characters" | Short password | Use 6+ character password |
| "Passwords do not match" | Confirmation mismatch | Re-enter matching passwords |
| "Failed to load colleges" | MongoDB empty | Add colleges via Admin Panel first |
| 500 Internal Server Error | Backend crash | Check server logs for stack trace |

### Logs to Check

**Backend Terminal:**
```
Server running on port 5000
Connected to MongoDB successfully! Database: campera
POST /api/auth/register 201 245ms
```

**Frontend Console:**
```
Registration successful: { message: "Registration successful!", user: {...} }
```

**Network Tab:**
```
Request URL: http://localhost:5000/api/auth/register
Request Method: POST
Status Code: 201 Created
Response: { message: "Registration successful!", user: {...} }
```

### Still Not Working?

1. **Restart everything:**
   ```powershell
   # Kill all Node processes
   Get-Process node | Stop-Process -Force
   
   # Start backend
   cd d:\ideathon\server
   node server.js
   
   # Start frontend (new terminal)
   cd d:\ideathon
   npm start
   ```

2. **Clear browser cache:**
   - Press Ctrl+Shift+Delete
   - Clear cached images and files
   - Reload page

3. **Check for port conflicts:**
   ```powershell
   # Find what's on port 5000
   netstat -ano | findstr :5000
   
   # Kill specific process
   Stop-Process -Id [PID] -Force
   ```

4. **Verify all dependencies installed:**
   ```powershell
   # Backend
   cd d:\ideathon\server
   npm install
   
   # Frontend
   cd d:\ideathon
   npm install
   ```

5. **Test with test-signup.html:**
   - Open `d:\ideathon\test-signup.html` in browser
   - Try registration there
   - Check if it works (isolates React issues)

### Get Help

If still not working, provide:
1. Screenshot of error message
2. Browser console output (F12 → Console)
3. Network tab showing the failed request
4. Backend server terminal output
5. What step fails in the Expected Flow above

---

**Quick Test Command:**
```powershell
# One command to test everything
curl http://localhost:5000/api/colleges ; curl http://localhost:3000
```

If both return data, servers are running correctly.
