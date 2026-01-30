# 🚀 AZONMART - Quick Start Guide

## ⚡ Get Started in 5 Minutes!

### 1️⃣ Install Dependencies
```bash
cd ecomclasslive-main
npm install
```

### 2️⃣ Setup Environment
Create `.env` file:
```
VITE_BACKEND_API=http://localhost:3000
```

### 3️⃣ Start Development Server
```bash
npm run dev
```

### 4️⃣ Open in Browser
```
http://localhost:5173
```

---

## 🎯 First Steps

### Explore the App
1. **Home Page** - Browse beautiful product grid
2. **About** - Learn about AZONMART
3. **Support** - View contact information
4. **AI Chat** - Talk to AI assistant

### Create Account
1. Click **"Signup"** in header
2. Fill in username, email, password
3. Choose "Customer" or "Seller" role
4. Submit form

### Login
1. Click **"Login"** in header
2. Enter email and password
3. Get JWT token
4. Access authenticated features

### Shop
1. Browse products on Home page
2. Filter by category (Men's, Women's, Jewelry, Electronics)
3. Click **"Add to Cart"** on any product
4. See success notification
5. Cart counter updates

### Admin (Sellers Only)
1. Login as Seller role
2. Click **"Admin"** in header
3. Add/Edit/Delete products
4. Manage entire catalog

---

## 🗂️ Project Structure

```
src/
├── Pages/              # Page components
│   ├── Home.jsx       # Product grid with filtering
│   ├── Signup.jsx     # Registration form
│   ├── Login.jsx      # Login form
│   ├── About.jsx      # About page
│   ├── Support.jsx    # Support page
│   ├── AIChat.jsx     # AI assistant
│   └── ProductAdmin.jsx # Admin panel
│
├── context/            # State management
│   └── AuthContext.jsx # Auth logic
│
├── Header.jsx          # Navigation header
├── App.jsx             # Main app
├── App.css             # Global styles
├── components.css      # Component styles
└── main.jsx            # Entry point
```

---

## 🎨 UI Highlights

### Multi-Color Theme
- 🔵 Blue for Men's Clothing
- 💗 Pink for Women's Clothing
- 🟡 Amber for Jewelery
- 🟢 Green for Electronics
- 🌈 Rainbow gradient header

### Beautiful Components
- ✨ Animated product cards
- 📊 Star ratings & reviews
- 🎁 Special badges
- 🔔 Success notifications
- 🎯 Smooth transitions

---

## 📊 Features Overview

### Shopping
- ✅ Browse 20+ products
- ✅ Filter by category
- ✅ View ratings & reviews
- ✅ Add to cart
- ✅ Cart counter

### Authentication
- ✅ Register new account
- ✅ Login with JWT
- ✅ Logout
- ✅ Role-based access

### Admin
- ✅ Add products
- ✅ Edit products
- ✅ Delete products
- ✅ View product list

### AI Chat
- ✅ Send messages
- ✅ Get AI responses
- ✅ Typing indicators
- ✅ Message history

---

## 🧪 Test with Dummy Data

### 20 Ready-to-Use Products
Located in `API_TEST_DATA.json`:
- 4 Men's clothing items
- 6 Women's clothing items
- 4 Jewelery items
- 6 Electronics items

### How to Seed Database
1. Open `API_TEST_DATA.json`
2. Copy each product
3. Use admin panel or API to add
4. Products appear in grid instantly

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Create account |
| POST | `/login` | Login user |
| GET | `/products` | Get all products |
| POST | `/products` | Add product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |
| POST | `/aichat` | AI chat |

---

## 📚 Documentation Files

- **FEATURES.md** - Complete feature list
- **API_TESTING_GUIDE.md** - API testing instructions
- **MULTI_COLOR_UI_SUMMARY.md** - UI overview
- **COLOR_REFERENCE.md** - Color palette details

---

## 🐛 Troubleshooting

### Products not showing?
1. Check backend is running: `http://localhost:3000`
2. Verify API URL in `.env`
3. Open browser console for errors
4. Try refreshing page

### Colors not displaying?
1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R)
3. Check App.css is imported
4. Restart dev server

### Login not working?
1. Verify backend database
2. Check email/password
3. Clear localStorage
4. Try registering new account

### AI Chat not responding?
1. Check Gemini API key in backend
2. Verify internet connection
3. Check backend console for errors
4. Restart backend server

---

## 💡 Tips & Tricks

### Keyboard Shortcuts
- `Ctrl+R` - Refresh app
- `F12` - Open dev tools
- `Ctrl+Shift+R` - Hard refresh

### Testing
- Use dummy data from `API_TEST_DATA.json`
- Test all categories and filters
- Try different screen sizes
- Test on mobile devices

### Customization
- Colors in `COLOR_REFERENCE.md`
- Modify gradients in `App.css`
- Update component styles in `components.css`
- Add new pages in `src/Pages/`

---

## 🚀 Next Steps

1. **Test All Features**
   - Create account
   - Browse products
   - Add to cart
   - Try admin panel

2. **Explore API**
   - Read API_TESTING_GUIDE.md
   - Test endpoints with Postman/curl
   - Seed database with dummy data

3. **Customize**
   - Change colors (COLOR_REFERENCE.md)
   - Add new pages
   - Modify components
   - Add features

4. **Deploy**
   - Build: `npm run build`
   - Upload to hosting
   - Configure backend
   - Go live! 🎉

---

## 📞 Support Resources

### Files to Read
1. **FEATURES.md** - What's included
2. **API_TESTING_GUIDE.md** - How to test
3. **COLOR_REFERENCE.md** - Design system
4. **MULTI_COLOR_UI_SUMMARY.md** - UI overview

### Quick Links
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3000`
- API Data: `API_TEST_DATA.json`

---

## ✅ Getting Started Checklist

- [ ] Installed dependencies with `npm install`
- [ ] Created `.env` file with `VITE_BACKEND_API`
- [ ] Started dev server with `npm run dev`
- [ ] Opened app in browser
- [ ] Browsed product grid
- [ ] Tested category filters
- [ ] Added product to cart
- [ ] Viewed success notification
- [ ] Created new account
- [ ] Logged in successfully
- [ ] Viewed AI Chat page
- [ ] Explored Admin panel

---

## 🎉 You're Ready!

Your AZONMART ecommerce app is fully set up with:
- ✨ Beautiful multi-color UI
- 📦 20 dummy products
- 🔐 User authentication
- 🤖 AI assistant
- 📱 Responsive design
- 🎨 Professional styling

**Start building and customizing!** 🚀

---

**Last Updated:** January 30, 2026  
**Version:** 2.0 - Multi-Color UI  
**Status:** ✅ Ready to Use
