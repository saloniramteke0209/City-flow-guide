# Login Connection Diagnostic Guide

## **Backend Status: ✅ RUNNING**
- Server is running on `http://localhost:3000`
- MongoDB connected successfully
- All routes are configured

---

## **Check These Points**

### **1. Backend Routes Working?**

**Test in Postman/Thunder Client:**

```
GET http://localhost:3000/api/health
```

Should return:
```json
{ "status": "Server is running" }
```

If ✅ Works → Backend is fine

---

### **2. Register First (Create Test User)**

```
POST http://localhost:3000/api/auth/register
```

Body:
```json
{
  "email": "test@example.com",
  "password": "password123",
  "phone": "9876543210",
  "role": "commuter"
}
```

Expected response:
```json
{
  "message": "Registration successful",
  "user": {
    "id": "...",
    "email": "test@example.com",
    "role": "commuter"
  }
}
```

If ✅ Works → Registration is fine

---

### **3. Login Test (With The Registered User)**

```
POST http://localhost:3000/api/auth/login
```

Body:
```json
{
  "loginIdentifier": "test@example.com",
  "password": "password123",
  "role": "commuter"
}
```

Expected response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "...",
    "email": "test@example.com",
    "role": "commuter"
  }
}
```

If ✅ Works → Login is fine

---

### **4. Frontend API Service Check**

Look at `frontend/src/services/api.js`:

Should have function like:
```javascript
export const authAPI = {
  login: async (credentials) => {
    const response = await axios.post('http://localhost:3000/api/auth/login', credentials);
    return response.data;
  }
}
```

**Check:**
- ✅ Base URL is `http://localhost:3000`
- ✅ Endpoint is `/api/auth/login`
- ✅ Sending correct fields: `loginIdentifier`, `password`, `role`

---

### **5. Frontend Storage Check**

Look at `frontend/src/services/api.js`:

Should have:
```javascript
export const tokenUtils = {
  saveAuthData: (token, user) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },
  
  getToken: () => localStorage.getItem('token'),
  
  getUser: () => JSON.parse(localStorage.getItem('user')),
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}
```

---

## **Common Issues & Fixes**

### **Issue 1: CORS Error**
```
Error: Access to XMLHttpRequest at 'http://localhost:3000/api/auth/login' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Fix:** Backend already has CORS enabled (check server.js line 17)
- Make sure frontend and backend are on different ports
- Frontend should be on port 5173 (Vite default)
- Backend should be on port 3000 (ENV set)

---

### **Issue 2: Token Not Being Saved**
```
Frontend sends login request → Backend returns token → But token not saved
```

**Fix:** Check tokenUtils.saveAuthData() is called:
```javascript
tokenUtils.saveAuthData(response.token, response.user)
```

---

### **Issue 3: 404 Not Found**
```
Error: POST http://localhost:3000/api/auth/login 404 Not Found
```

**Fix:** Check if authRouter is imported in server.js (Line 5)
```javascript
import authRouter from './src/router/AuthRouter.js';
app.use('/api/auth', authRouter);  // Line 31
```

---

### **Issue 4: Field Name Mismatch**
```
Frontend sending: { email, password, role }
Backend expecting: { loginIdentifier, password, role }
```

**Fix:** Update frontend to send `loginIdentifier` instead of `email`:
```javascript
const response = await authAPI.login({
  loginIdentifier: email,    // ← Change this
  password,
  role: 'commuter'
})
```

---

## **Quick Test Steps**

1. **Start Backend:**
   ```bash
   cd C:\Users\sanja\Desktop\Project\backend
   npm run dev
   ```

2. **Test Health:**
   ```bash
   curl http://localhost:3000/api/health
   ```

3. **Register Test User:**
   - Use Postman/Thunder Client
   - POST to /api/auth/register
   - Use test data above

4. **Login Test User:**
   - Use Postman/Thunder Client
   - POST to /api/auth/login
   - Check if token is returned

5. **Check Frontend API:**
   - Open browser DevTools (F12)
   - Go to Network tab
   - Try login from frontend
   - Check request/response

6. **Check Console:**
   - Frontend console (DevTools)
   - Backend console (terminal)
   - Look for error messages

---

## **What To Share With Me**

If login still not working, tell me:

1. ❓ Does `/api/health` work?
2. ❓ Does `/api/auth/register` work?
3. ❓ Does `/api/auth/login` work?
4. ❓ What error does frontend show? (Copy exact error message)
5. ❓ What's in browser DevTools Network tab? (Request/Response)
6. ❓ What's in browser console? (Any errors?)
7. ❓ What's in terminal console? (Backend errors?)

