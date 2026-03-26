# Recent Searches Feature - Complete Explanation

## Overview
The recent searches feature allows commuters to save, view, and manage their route search history. This is **NOT** a separate file — it's integrated into the existing **Commuter model** and **CommuterController**.

---

## Files Involved

### 1. **Frontend: `frontend/src/RoutePage.jsx`**
- **What it does:** User interface for searching routes and managing search history.
- **Key functions:**
  - `fetchRecentSearches()` — fetches saved searches from backend
  - `saveSearch(origin, destination, vehicleType)` — saves a new search after calculating a route
  - `clearRecentSearches()` — deletes all recent searches
  - `useRecentSearch(search)` — fills inputs with a past search

---

### 2. **Backend Model: `backend/src/model/Commutermodel.js`**
- **Stores:** `searchHistory` array inside each Commuter document in MongoDB
- **Structure:**
  ```javascript
  searchHistory: [{
    origin: String,
    destination: String,
    vehicleType: '2-wheeler' | '4-wheeler',
    timestamp: Date
  }]
  ```
- **Purpose:** Each logged-in commuter has their own search history stored in their MongoDB user record.

---

### 3. **Backend Controller: `backend/src/controller/CommuterController.js`**
Implements three functions:

#### a. **`saveSearch(req, res)`** — POST
- **What it does:** Saves a new route search to the logged-in user's `searchHistory`.
- **Flow:**
  1. Extract `origin`, `destination`, `vehicleType`, `timestamp` from request body.
  2. Find the commuter by `req.user._id` (from JWT token).
  3. Initialize `searchHistory` array if it doesn't exist.
  4. Add the new search to the array.
  5. Keep only the last 10 searches (remove oldest if exceeds 10).
  6. Save to MongoDB and return success.

#### b. **`getRecentSearches(req, res)`** — GET
- **What it does:** Retrieves the logged-in user's search history.
- **Flow:**
  1. Find the commuter by `req.user._id`.
  2. Fetch their `searchHistory`.
  3. Sort by `timestamp` (newest first).
  4. Return top 10 searches to frontend.

#### c. **`clearSearches(req, res)`** — DELETE
- **What it does:** Clears all search history for the logged-in user.
- **Flow:**
  1. Find the commuter by `req.user._id`.
  2. Set `searchHistory` to empty array `[]`.
  3. Save and return success.

---

### 4. **Backend Router: `backend/src/router/CommuterRouter.js`**
Mounts these endpoints (all require `authenticateToken` + `commuterOnly`):
```javascript
POST   /api/commuter/save-search      → saveSearch()
GET    /api/commuter/recent-searches  → getRecentSearches()
DELETE /api/commuter/clear-searches   → clearSearches()
```

---

## How It Works (Complete Flow)

### Step 1: User is on RoutePage
```
Frontend loads RoutePage.jsx
  ↓
useEffect triggers fetchRecentSearches()
  ↓
GET /api/commuter/recent-searches
  (Header: Authorization: Bearer <JWT_TOKEN>)
  ↓
Backend verifies JWT → authenticateToken middleware
Backend verifies role → commuterOnly middleware
Backend finds commuter by req.user._id
Backend returns searchHistory array
  ↓
Frontend displays recent searches in UI
```

### Step 2: User calculates a route
```
Frontend: User enters origin, destination, vehicle type → clicks "Calculate Route"
  ↓
calculateRoute() function runs
  ↓
saveSearch(origin, destination, vehicleType) is called
  ↓
POST /api/commuter/save-search
Body: { origin, destination, vehicleType, timestamp }
Header: Authorization: Bearer <JWT_TOKEN>
  ↓
Backend verifies JWT → authenticateToken middleware
Backend verifies role → commuterOnly middleware
Backend finds commuter by req.user._id
Backend adds search to searchHistory array
Backend limits to last 10 searches
Backend saves to MongoDB
  ↓
Frontend calls fetchRecentSearches() to refresh the list
```

### Step 3: User clears recent searches
```
Frontend: User clicks "Clear All" button
  ↓
clearRecentSearches() function runs
  ↓
DELETE /api/commuter/clear-searches
Header: Authorization: Bearer <JWT_TOKEN>
  ↓
Backend verifies JWT → authenticateToken middleware
Backend verifies role → commuterOnly middleware
Backend finds commuter by req.user._id
Backend sets searchHistory = []
Backend saves to MongoDB
  ↓
Frontend updates local state: setRecentSearches([])
```

---

## Authentication (Token-Based)

- **Token source:** Stored in browser's `localStorage` as `'token'` (JWT).
- **Token sent:** In every request header as `Authorization: Bearer <TOKEN>`.
- **Backend verification:**
  1. `authenticateToken` middleware extracts and validates JWT.
  2. Sets `req.user` (user ID) and `req.role` (user role).
  3. `commuterOnly` middleware checks that `req.role === 'commuter'`.
  4. If valid, the controller function runs with `req.user._id`.

---

## Data Storage (MongoDB)

Each commuter document in MongoDB looks like:
```json
{
  "_id": ObjectId("..."),
  "email": "user@email.com",
  "password": "hashed_password",
  "phone": "9876543210",
  "role": "commuter",
  "isLoggedIn": true,
  "searchHistory": [
    {
      "_id": ObjectId("..."),
      "origin": "Bandra, Mumbai",
      "destination": "Powai, Mumbai",
      "vehicleType": "4-wheeler",
      "timestamp": "2026-01-15T10:30:00.000Z"
    },
    {
      "_id": ObjectId("..."),
      "origin": "Dadar, Mumbai",
      "destination": "Thane, Mumbai",
      "vehicleType": "2-wheeler",
      "timestamp": "2026-01-15T09:15:00.000Z"
    }
  ]
}
```

---

## Why This Design?

✅ **Per-user isolation:** Each user only sees their own searches.  
✅ **No separate file needed:** Searches stored inside user's MongoDB document.  
✅ **Token-based:** Only authenticated commuters can GET/POST/DELETE.  
✅ **History limit:** Keeps only 10 recent searches to avoid bloating database.  
✅ **Simple & fast:** Everything in one user record, no complex joins.

---

## Testing (Example Requests)

### 1. Get Recent Searches
```bash
curl -X GET http://localhost:5000/api/commuter/recent-searches \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 2. Save a Search
```bash
curl -X POST http://localhost:5000/api/commuter/save-search \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "origin": "Bandra, Mumbai",
    "destination": "Powai, Mumbai",
    "vehicleType": "4-wheeler",
    "timestamp": "2026-01-15T10:30:00.000Z"
  }'
```

### 3. Clear All Searches
```bash
curl -X DELETE http://localhost:5000/api/commuter/clear-searches \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Summary

| Aspect | Details |
|--------|---------|
| **Where searches are stored** | MongoDB, inside Commuter document → `searchHistory` array |
| **Who can access** | Only the authenticated commuter who owns the searches (via JWT token) |
| **Limit** | Max 10 recent searches per user |
| **Frontend endpoints called** | GET, POST, DELETE to `/api/commuter/*` |
| **Backend file** | `CommuterController.js` (already complete) |
| **Model file** | `Commutermodel.js` (already has `searchHistory` field) |

**Everything is ready to use — no new file needed!** 🎉
