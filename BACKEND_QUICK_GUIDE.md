# Quick Reference Guide - Backend Components

## **What Each File Does**

### **Main Server**
📁 **server.js**
- Opens the backend on port 3000
- Accepts requests from frontend
- Routes requests to handlers
- Uses Express framework

---

### **Router (Directions)**
📁 **src/router/AuthRouter.js**
- Has 4 endpoints:
  - `/api/auth/auth` → Smart register/login
  - `/api/auth/register` → Register only
  - `/api/auth/login` → Login only  
  - `/api/auth/debug/users` → See all users

---

### **Controller (Logic)**
📁 **src/controller/Authcontroller.js**
- **Register Function:** Creates new user
- **Login Function:** Checks credentials & creates token
- **UnifiedAuth:** Smart - register if new, login if exists
- **DebugUsers:** Shows all users in database

---

### **Models (Database Structure)**
📁 **src/model/**
- **Authmodel.js:** Stores email + password (all users)
- **Commutermodel.js:** Stores email + phone (commuters only)
- **Managermodel.js:** Stores username (managers only)

---

### **Database Connection**
📁 **src/config/database.js**
- Connects to MongoDB
- Reads URI from .env file

---

## **Key Concepts Simplified**

### **async/await**
```javascript
const user = await Commuter.findOne({ email });
```
**Meaning:** "Wait for database to find the user, THEN continue"

### **bcrypt (Password Encryption)**
```javascript
const hashedPassword = await bcrypt.hash(password, 10);
```
**Meaning:** Convert `password123` into unreadable code

### **JWT Token (Digital ID)**
```javascript
const token = jwt.sign({ email, role }, secret);
```
**Meaning:** Create a digital ID that proves you're logged in

### **try/catch (Error Handling)**
```javascript
try {
    // Do something
} catch (error) {
    // If error, handle it
}
```
**Meaning:** Do something, but if it fails, handle the error gracefully

### **req.body (Data from Frontend)**
```javascript
const { email, password, role } = req.body;
```
**Meaning:** Extract email, password, role from data sent by frontend

### **res.json() (Send Response)**
```javascript
return res.status(200).json({ message: "Success" });
```
**Meaning:** Send back `{message: "Success"}` with status code 200 (OK)

---

## **Status Codes (Simple)**

| Code | Meaning | Example |
|------|---------|---------|
| **200** | ✅ Success | Login worked |
| **201** | ✅ Created | New account created |
| **400** | ❌ Bad request | Missing email/password |
| **401** | ❌ Unauthorized | Wrong password |
| **403** | ❌ Forbidden | Wrong role (manager trying to login as commuter) |
| **404** | ❌ Not found | User doesn't exist |
| **409** | ❌ Conflict | Email already registered |
| **500** | ❌ Server error | Database crashed |

---

## **Test These Endpoints in Thunder Client**

### **Test 1: Register New Commuter**
```
Method: POST
URL: http://localhost:3000/api/auth/auth

Body:
{
  "email": "john@test.com",
  "password": "secure123",
  "phone": "9876543210",
  "role": "commuter"
}
```

### **Test 2: Login Same Commuter**
```
Method: POST
URL: http://localhost:3000/api/auth/auth

Body:
{
  "email": "john@test.com",
  "password": "secure123",
  "role": "commuter"
}
```

### **Test 3: Register Manager**
```
Method: POST
URL: http://localhost:3000/api/auth/auth

Body:
{
  "username": "manager1",
  "password": "secure123",
  "role": "manager"
}
```

### **Test 4: View All Users (Debug)**
```
Method: GET
URL: http://localhost:3000/api/auth/debug/users

(No body needed)
```

---

## **Expected Responses**

### **Success (First Time = Register)**
```json
{
  "message": "Registration successful",
  "action": "registered",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@test.com",
    "role": "commuter"
  }
}
```

### **Success (Second Time = Login)**
```json
{
  "message": "Login successful",
  "action": "logged_in",
  "token": "eyJhbGciOiJIUzI1NiIsInR...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "john@test.com",
    "role": "commuter"
  }
}
```

### **Error (Wrong Password)**
```json
{
  "message": "Invalid password"
}
```

### **Error (Wrong Role)**
```json
{
  "message": "User is not a manager. User role is commuter"
}
```

---

## **How Data Flows**

```
Frontend
  ↓ (sends email + password)
Server.js
  ↓ (routes to /api/auth)
AuthRouter.js
  ↓ (sends to correct function)
Authcontroller.js
  ↓ (checks password, creates token)
Commutermodel.js / Managermodel.js
  ↓ (checks database)
MongoDB
  ↓ (returns user data)
Back to Controller
  ↓ (creates token)
Back to Frontend
  ↓ (frontend now logged in!)
User can access protected pages
```

---

## **Environment Variables (.env)**

You have a `.env` file with:
```
URI=mongodb+srv://...  (Database connection)
PORT=3000              (Server port)
JWT_SECRET=SECRET      (Token signing key)
```

**Why hidden?**
- Never share database password publicly
- .env file is NOT uploaded to GitHub
- Keeps secrets safe

