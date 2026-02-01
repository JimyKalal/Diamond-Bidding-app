# Backend Route Mapping

## Current Backend Routes (from backend/src/routes/)

### Auth Routes (`/api/auth`)
- POST `/api/auth/login` - Login user

### Admin Routes (`/api/admin`)
- POST `/api/admin/create-user` - Create user (from userRoutes)
- GET `/api/admin/users` - Get all users (from userRoutes)
- PATCH `/api/admin/toggle-status/:id` - Toggle user status (from userRoutes)
- POST `/api/admin/create-diamond` - Create diamond (from diamondRoutes)
- GET `/api/admin/diamonds` - Get all diamonds (from diamondRoutes)
- POST `/api/admin/create-bid` - Create bid (from bidAdminRoutes)
- GET `/api/admin/all-bids` - Get all bids (from bidAdminRoutes)
- GET `/api/admin/live-bids` - Get live bids (from adminBidRoutes)

### User Routes (`/api/bids`)
- GET `/api/bids/active` - Get active bids (from bidUserRoutes)
- POST `/api/bids/place` - Place bid (from bidUserRoutes)

### History Routes (`/api/history`)
- GET `/api/history/:bidId` - Get bid history

### Result Routes (`/api/results`)
- POST `/api/results/declare` - Declare winner (admin only)
- GET `/api/results/my-results` - Get user results

## Frontend Service Calls

### diamondService.ts
- `getDiamonds()` → GET `/admin/diamonds` ✅
- `createDiamond()` → POST `/admin/diamonds` ❌ (should be `/admin/create-diamond`)
- `updateDiamond()` → PUT `/admin/diamonds/:id` ❌ (route doesn't exist)
- `toggleDiamondStatus()` → PATCH `/admin/diamonds/:id/toggle` ❌ (route doesn't exist)

### bidService.ts
- `getBids()` → GET `/admin/all-bids` ✅
- `createBid()` → POST `/admin/create-bid` ✅
- `getLiveBids()` → GET `/admin/live-bids` ✅
- `getActiveBids()` → GET `/bids/active` ✅
- `placeBid()` → POST `/bids/place` ✅

### userService.ts
- `getUsers()` → GET `/admin/users` ✅
- `createUser()` → POST `/admin/create-user` ✅
- `toggleUser()` → PATCH `/admin/toggle-status/:id` ✅

## Issues Found

1. **Diamond Routes Mismatch:**
   - Frontend calls POST `/admin/diamonds` but backend expects POST `/admin/create-diamond`
   - Frontend calls PUT `/admin/diamonds/:id` but route doesn't exist
   - Frontend calls PATCH `/admin/diamonds/:id/toggle` but route doesn't exist

2. **Missing Diamond Fields:**
   - Backend controller only accepts `name` and `basePrice`
   - Frontend sends `name`, `weight`, `color`, `basePrice`

3. **Missing Bid Fields:**
   - Backend expects `diamondId`, `baseBidPrice`, `startTime`, `endTime`
   - Frontend sends same fields ✅
