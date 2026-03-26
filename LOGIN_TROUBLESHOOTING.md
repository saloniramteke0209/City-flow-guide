# Frontend-Backend Connection: Complete Checklist

## **Current Status**

| Component | Status | Details |
|-----------|--------|---------|
| Backend Server | ✅ Running | Port 3000, Connected to MongoDB |
| Frontend API Service | ✅ Configured | Base URL: `http://localhost:3000/api` |
| CORS Setup | ✅ Enabled | Allows frontend to talk to backend |
| Token Management | ✅ Configured | Uses localStorage |
| Auth Middleware | ✅ Created | Checks JWT tokens |

---

## **Why Login Might Not Be Working**

### **Most Common Reason: Browser Cache**

```
Old app code still in browser
↓
Trying to login with old endpoints
↓
Getting 404 errors
```

**Fix:**
1. Hard refresh browser: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
2. Clear localStorage: Open DevTools → Application → Clear Storage
3. Close browser completely
4. Reopen and try again

---

### **Second Most Common: Frontend Not Started**

```
Backend running ✅
Frontend not running ❌
```

**Fix:**
```bash
# In new terminal window, in frontend folder:
cd C:\Users\sanja\Desktop\Project\frontend
npm run dev
```

Frontend should be on `http://localhost:5173`

---

### **Third: Database Has No User**

```
Try to login with: test@example.com
But user doesn't exist in database
↓
"Invalid email or password" error
```

**Fix: Register first**

1. Use Postman to register:
```
POST http://localhost:3000/api/auth/register

{
  "email": "test@example.com",
  "password": "pass123",
  "phone": "9999999999",
  "role": "commuter"
}
```

2. Then login with same email/password

---

## **QUICK TEST PLAN**

### **Minute 1-2: Start Everything**

```bash
# Terminal 1 - Backend
cd C:\Users\sanja\Desktop\Project\backend
npm run dev
# Should see: "Server running on http://localhost:3000"

# Terminal 2 - Frontend  
cd C:\Users\sanja\Desktop\Project\frontend
npm run dev
# Should see: "Local: http://localhost:5173"
```

### **Minute 3: Test Backend Health**

Open browser, go to:
```
http://localhost:3000/api/health
```

Should see:
```json
{ "status": "Server is running" }
```

If ✅ Good → Backend works

If ❌ Not working → Backend has issue

---

### **Minute 4-5: Register Test User**

Use **Postman** or **Thunder Client** (or even curl):

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test123@example.com",
    "password": "password123",
    "phone": "1234567890",
    "role": "commuter"
  }'
```

Should return:
```json
{
  "message": "Registration successful",
  "user": {
    "id": "...",
    "email": "test123@example.com",
    "role": "commuter"
  }
}
```

If ✅ Good → Register works

If ❌ Error → Check error message and report

---

### **Minute 6-7: Test Login in Postman**

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "loginIdentifier": "test123@example.com",
    "password": "password123",
    "role": "commuter"
  }'
```

Should return:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "...",
    "email": "test123@example.com",
    "role": "commuter"
  }
}
```

If ✅ Good → Backend login works perfectly

If ❌ Error → Backend login has issue

---

### **Minute 8-9: Test Login in Frontend**

1. Open `http://localhost:5173`
2. Click "Commuter"
3. Choose email login
4. Enter:
   - Email: `test123@example.com`
   - Phone: `1234567890` (optional field)
   - Password: `password123`
   - City: Any city
5. Click "Login"

**Check:**
- Does it say "Logged in successfully"?
- Does page redirect to dashboard?
- Check DevTools Console → Any errors?
- Check DevTools Network → See login request?

If ✅ Good → Everything works!

If ❌ Error → Check console for error message

---

## **Error Diagnosis Table**

| Error | Cause | Solution |
|-------|-------|----------|
| "Cannot GET /api/health" | Backend not running | Start backend: `npm run dev` |
| "Registration successful" then login fails | Different email in login | Use SAME email for both |
| "Invalid email or password" | User doesn't exist OR wrong password | Register first, then login |
| "CORS error" | Frontend/Backend ports wrong | Frontend: 5173, Backend: 3000 |
| "404 Not Found" | Route doesn't exist | Check router file |
| "Cannot read property 'token'" | Response format wrong | Check backend returns `token` field |
| "Token not saved" | localStorage disabled | Enable localStorage in browser |
| Login page not loading | Frontend not running | Start frontend: `npm run dev` |

---

## **Files You Need To Check**

If still having issues, check these files:

1. **Backend Server:**
   - `server.js` → Should have `app.use('/api/auth', authRouter);`
   - `src/router/authRouter.js` → Should have login/register routes
   - `src/controller/Authcontroller.js` → Should have Log function
   - Terminal → Should show "Server running on http://localhost:3000"

2. **Frontend Service:**
   - `frontend/src/services/api.js` → Base URL is `http://localhost:3000/api`
   - `frontend/src/CommuterLogin.jsx` → Calls `authAPI.login()`

3. **Database:**
   - MongoDB should be connected (check backend terminal)
   - User should exist in database (register first)

---

## **What To Tell Me If It Doesn't Work**

Copy-paste these when reporting:

```
❌ What's NOT working:
- [ ] Backend health check failing
- [ ] Register failing  
- [ ] Login failing (in Postman)
- [ ] Login failing (in frontend)
- [ ] Token not saving
- [ ] Redirect not working

❓ Error message (exact):
[Paste error here]

❓ Browser console error (F12 → Console):
[Paste error here]

❓ Network request/response (F12 → Network):
Request URL: [Paste]
Status: [Paste]
Response: [Paste]

❓ Backend terminal error:
[Paste error here]
```

---

## **Quick Reference Commands**

```bash
# Start Backend
cd C:\Users\sanja\Desktop\Project\backend
npm run dev

# Start Frontend  
cd C:\Users\sanja\Desktop\Project\frontend
npm run dev

# Test Health (in browser or terminal)
curl http://localhost:3000/api/health

# Kill server (if stuck)
Ctrl + C

# Clear node_modules (if issues)
rm -r node_modules
npm install
```

---

## **Summary**

**Everything is set up correctly!**

If login isn't working:
1. Hard refresh browser (`Ctrl+Shift+R`)
2. Clear localStorage
3. Make sure both backend AND frontend are running
4. Register a test user first
5. Try login with that user

If still not working, follow the diagnostic steps above and tell me the exact error message!

