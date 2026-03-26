# Backend Architecture - Simple Explanation

## **What We Built:**

A **Login & Registration System** for two types of users:
- **Commuters** (use email + phone to login)
- **Managers** (use username to login)

---

## **How It Works (Like a Real Building)**

```
┌─────────────────────────────────────────┐
│     FRONTEND (Your React App)          │
│   (CommuterLogin.jsx, ManagerLogin)    │
└────────────────┬──────────────────────┘
                 │ Sends email/password
                 │
┌────────────────▼──────────────────────┐
│     BACKEND (Node.js Server)           │
│   (This is what we created)           │
├────────────────────────────────────────┤
│ 1. Server.js - The Main Door          │
│    (Receives all requests)            │
│                                        │
│ 2. Router - The Receptionist          │
│    (Directs requests to right place)  │
│                                        │
│ 3. Controller - The Worker            │
│    (Does the actual login/register)   │
│                                        │
│ 4. Model - The Database               │
│    (Stores user info)                 │
└────────────────┬──────────────────────┘
                 │
┌────────────────▼──────────────────────┐
│    MONGODB (Database - Library)        │
│   (Stores all user data safely)       │
└────────────────────────────────────────┘
```

---

## **Files We Created/Modified:**

### **1. server.js** (The Main Door)
```javascript
import express from 'express';
```
- **Express** = Framework that accepts requests from frontend
- **CORS** = Allows frontend to talk to backend
- **dotenv** = Reads password from .env file (keeps secrets safe)
- **connectDB** = Connects to MongoDB database

**What it does:**
- Opens port 3000 (like opening a door)
- Listens for requests from frontend
- Routes requests to correct handler

---

### **2. Router Files** (The Receptionist)

**Location:** `/src/router/AuthRouter.js`

```javascript
router.post('/auth', UnifiedAuth);      // One endpoint for register OR login
router.post('/register', Register);     // Register only
router.post('/login', Log);             // Login only
```

**What they do:**
- `/api/auth/auth` = Smart endpoint (auto-register if new, auto-login if exists)
- `/api/auth/register` = Create new account
- `/api/auth/login` = Login to existing account

---

### **3. Controller Files** (The Worker)

**Location:** `/src/controller/Authcontroller.js`

**Register Function:**
```
1. Check if email/username is already used
2. Hash the password (encrypt it) using bcrypt
3. Save to database
4. Send back success message
```

**Login Function:**
```
1. Find user in database
2. Compare password (decrypt and match)
3. If match → Create JWT token
4. Send token back to frontend
```

**Technical Terms Explained:**

| Term | Simple Meaning | Example |
|------|---|---|
| **async/await** | Wait for database to respond | "Wait for user to be found, THEN check password" |
| **bcrypt** | Password encryption tool | Converts `password123` into `$2b$10$aXx...` (unreadable) |
| **JWT Token** | Digital ID card | Like a movie ticket - proves you're logged in |
| **req.body** | Data sent from frontend | `{email: "user@test.com", password: "pass123"}` |
| **res.json()** | Send response back | `{message: "Success", token: "xxx"}` |
| **try/catch** | Safety net for errors | If something breaks, catch the error |

---

### **4. Models** (The Database Structure)

**Auth Model** (Universal - All Users)
```javascript
{
  email: "user@test.com",     // Login email
  password: "hashed_pass",    // Encrypted password
  role: "commuter"            // Says who they are
}
```

**Commuter Model** (Commuter-Specific)
```javascript
{
  email: "commuter@test.com",
  phone: "9876543210",        // Only commuters have this
  role: "commuter"
}
```

**Manager Model** (Manager-Specific)
```javascript
{
  username: "manager1",       // Only managers have this
  password: "hashed_pass",
  role: "manager"
}
```

---

## **Flow: How Login Actually Works**

### **Example: Commuter Login**

```
Step 1: Frontend sends
{
  "email": "commuter@test.com",
  "password": "mypassword",
  "role": "commuter"
}

Step 2: Backend Server receives it
Step 3: Controller checks in database
        - Find email in Commuter table ✓ Found
        - Compare password ✓ Matches
        - Generate JWT token (digital ID)

Step 4: Send back to Frontend
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "email": "commuter@test.com",
    "role": "commuter"
  }
}

Step 5: Frontend stores token in browser
        Now frontend is "logged in"
```

---

## **API Endpoints (Like Phone Numbers)**

| Endpoint | What it does | Example |
|----------|------|---------|
| `POST /api/auth/auth` | Smart login/register | Send once, auto-registers or logs in |
| `POST /api/auth/register` | Create new account | Add new commuter or manager |
| `POST /api/auth/login` | Login to account | Enter credentials |
| `GET /api/health` | Check if server alive | `curl http://localhost:3000/api/health` |
| `GET /api/auth/debug/users` | See all users (test only) | View all registered accounts |

---

## **Technical Stack (Tools We Used)**

| Tool | What is it | Why use it |
|------|-----------|-----------|
| **Node.js** | JavaScript runtime | Run JavaScript on server |
| **Express** | Web framework | Create API endpoints easily |
| **MongoDB** | Database | Store user data |
| **Mongoose** | Database connector | Talk to MongoDB easily |
| **bcrypt** | Password encryption | Make passwords unreadable |
| **JWT** | Token generator | Create login tokens |
| **CORS** | Security tool | Allow frontend to access backend |
| **dotenv** | Config reader | Keep passwords safe |

---

## **Security Features**

1. **Password Hashing (bcrypt)**
   - Password never stored as plain text
   - `password123` → `$2b$10$aXx...` (unreadable)

2. **JWT Token**
   - Digital ID card
   - Proves you're logged in
   - Expires in 7 days

3. **Role-Based Access**
   - Commuters can't login as managers
   - Managers can't login as commuters

4. **Input Validation**
   - Checks if email/password provided
   - Checks if role is valid

---

## **Database Structure (Like Filing Cabinet)**

```
MongoDB Server
├─ Collection: Auths
│  ├─ Document: { email: "user1@test.com", password: "hash1", role: "commuter" }
│  └─ Document: { email: "user2@test.com", password: "hash2", role: "manager" }
│
├─ Collection: Commuters
│  ├─ Document: { email: "commuter1@test.com", phone: "999...", role: "commuter" }
│  └─ Document: { email: "commuter2@test.com", phone: "888...", role: "commuter" }
│
└─ Collection: Managers
   ├─ Document: { username: "manager1", password: "hash3", role: "manager" }
   └─ Document: { username: "manager2", password: "hash4", role: "manager" }
```

---

## **Error Handling (What Happens When Something Goes Wrong)**

| Error | Reason | What Backend Returns |
|-------|--------|----------------------|
| Email exists | Already registered | `409: Email already registered` |
| Wrong password | Password doesn't match | `401: Invalid password` |
| Wrong role | Trying to login as wrong role | `403: User is not a manager` |
| Missing fields | Didn't send email/password | `400: Email and password required` |
| Server error | Database crashed | `500: Server error` |

---

## **Summary in One Line**

**We built a door (server.js) with a receptionist (router) and workers (controller) that check your ID (password), stamp it (JWT token), and let you in (login) to the library (MongoDB).**

