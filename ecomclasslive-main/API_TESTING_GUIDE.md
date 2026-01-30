# AZONMART - API Testing Guide & Dummy Data

## 📋 API Testing with Dummy Products

This guide helps you test all backend APIs using the provided dummy product data. The project includes 20 products across 5 categories.

---

## 🗂️ Product Categories

1. **Men's Clothing** (4 products) - Blue theme #3b82f6
2. **Women's Clothing** (6 products) - Pink theme #ec4899
3. **Jewelery** (4 products) - Amber theme #f59e0b
4. **Electronics** (6 products) - Green theme #10b981

---

## 📦 API Endpoints to Test

### 1. Get All Products
**Endpoint:** `GET /products`

**Request:**
```bash
curl -X GET http://localhost:3000/products
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "title": "Fjallraven - Foldsack No. 1 Backpack...",
    "price": 109.95,
    "description": "Your perfect pack for everyday use...",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  },
  ...
]
```

---

### 2. Create Product
**Endpoint:** `POST /products`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Amazing Product",
  "price": 49.99,
  "description": "This is an amazing product",
  "category": "electronics",
  "image": "https://example.com/product.png",
  "rating": {
    "rate": 4.5,
    "count": 100
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Amazing Product",
    "price": 49.99,
    "description": "This is an amazing product",
    "category": "electronics",
    "image": "https://example.com/product.png",
    "rating": {"rate": 4.5, "count": 100}
  }'
```

**Expected Response:**
```json
{
  "msg": "product are added"
}
```

---

### 3. Update Product
**Endpoint:** `PUT /products/:id`

**Request:**
```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Product Title",
    "price": 99.99,
    "description": "Updated description"
  }'
```

**Expected Response:**
```json
{
  "msg": "product is updated"
}
```

---

### 4. Delete Product
**Endpoint:** `DELETE /products/:id`

**Request:**
```bash
curl -X DELETE http://localhost:3000/products/1
```

**Expected Response:**
```json
{
  "msg": "product is deleted"
}
```

---

### 5. User Registration
**Endpoint:** `POST /register`

**Request Body:**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "role": "customer"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "role": "customer"
  }'
```

**Expected Response:**
```json
{
  "msg": "REGISTRATION SUCCESFULL"
}
```

---

### 6. User Login
**Endpoint:** `POST /login`

**Request Body:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "msg": "LOGIN SUCCESFULL",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 7. AI Chat
**Endpoint:** `POST /aichat`

**Request Body:**
```json
{
  "prompt": "What are the best headphones under $100?"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:3000/aichat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "What are the best headphones under $100?"
  }'
```

**Expected Response:**
```json
"Here are some great headphones under $100..."
```

---

## 🧪 Testing Steps

### Step 1: Seed Database with Dummy Data
1. Copy the 20 products from `API_TEST_DATA.json`
2. Create each product using the `/products` POST endpoint
3. Verify products appear in the frontend

### Step 2: Test Authentication
1. Register a new user via `/register`
2. Login with credentials via `/login`
3. Save the JWT token for authenticated requests

### Step 3: Test CRUD Operations
1. Create a product - verify it appears in the grid
2. Update the product - refresh and check changes
3. Delete the product - verify it's removed

### Step 4: Test UI with Dummy Data
1. All 20 products should display with correct categories
2. Category filters should work correctly
3. Product badges should show for top-rated items
4. Ratings and review counts should display

---

## 🎨 UI Color Scheme by Category

| Category | Color | Hex | Usage |
|----------|-------|-----|-------|
| Men's Clothing | Blue | #3b82f6 | Top border, badge, filters |
| Women's Clothing | Pink | #ec4899 | Top border, badge, filters |
| Jewelery | Amber | #f59e0b | Top border, badge, filters |
| Electronics | Green | #10b981 | Top border, badge, filters |
| All | Multi-color | Gradient | Header, buttons, titles |

---

## 📊 Dummy Data Summary

**Total Products:** 20

**By Category:**
- Men's Clothing: 4 products ($15.99 - $109.95)
- Women's Clothing: 6 products ($7.95 - $56.99)
- Jewelery: 4 products ($9.99 - $695)
- Electronics: 6 products ($64 - $999.99)

**Rating Distribution:**
- 5 stars: 2 products
- 4+ stars: 7 products
- 3-4 stars: 6 products
- 2-3 stars: 4 products
- <2 stars: 1 product

---

## 🔄 Frontend Features Testing

### Navigation
- ✅ Header with multi-color gradient
- ✅ Navigation buttons for all pages
- ✅ Active page highlighting
- ✅ Logout button when authenticated

### Product Grid
- ✅ Category-based color coding
- ✅ Product cards with animations
- ✅ Rating display with stars
- ✅ Review count
- ✅ NEW badges for first 2 products
- ✅ TOP RATED badges for 4.5+ stars

### Shopping
- ✅ Add to cart functionality
- ✅ Cart counter
- ✅ Success toast notifications
- ✅ Product filtering by category

### Admin Panel
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products
- ✅ Product list with CRUD buttons

### AI Chat
- ✅ Send messages
- ✅ Receive AI responses
- ✅ Typing indicators
- ✅ Message history

---

## 🚀 Quick Testing Workflow

1. **Start Backend**
   ```bash
   npm install
   npm start
   ```

2. **Start Frontend**
   ```bash
   npm run dev
   ```

3. **Seed Products** - Use API endpoint or script

4. **Register & Login**
   - Visit `/signup` and create account
   - Visit `/login` and authenticate

5. **Browse Products**
   - Visit `/` (Home)
   - Filter by category
   - View product details

6. **Test Admin**
   - After login, visit Admin panel
   - Add/Edit/Delete products

7. **Test AI Chat**
   - Visit AI Chat page
   - Ask questions

---

## ✅ Verification Checklist

- [ ] All 20 products load correctly
- [ ] Category filtering works
- [ ] Colors match category themes
- [ ] Add to cart shows success message
- [ ] Cart counter updates
- [ ] Registration/Login works
- [ ] Admin CRUD operations work
- [ ] AI chat responds
- [ ] Product ratings display
- [ ] NEW and TOP RATED badges show
- [ ] Header has multi-color gradient
- [ ] All pages have unique backgrounds
- [ ] Responsive design on mobile

---

## 🐛 Troubleshooting

**Products not loading?**
- Check backend is running on port 3000
- Verify `VITE_BACKEND_API=http://localhost:3000` in .env
- Check browser console for errors

**Category colors not showing?**
- Refresh the page
- Clear browser cache
- Check CSS is imported in App.jsx

**AI Chat not working?**
- Verify Gemini API key in backend .env
- Check GEMINI_KEY environment variable

**Authentication issues?**
- Clear localStorage
- Check JWT token in browser console
- Verify backend database connection

---

## 📚 Additional Resources

- Backend API: `http://localhost:3000`
- Frontend Dev Server: `http://localhost:5173`
- Product Data: `API_TEST_DATA.json`
- Demo Accounts: Use signup page

Enjoy testing AZONMART! 🎉
