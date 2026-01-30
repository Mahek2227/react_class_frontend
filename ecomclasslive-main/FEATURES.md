# AZONMART - Ecommerce Project

A modern, aesthetic ecommerce application built with React, featuring user authentication, product management, AI chat assistant, and a beautiful UI.

## 🎨 Features

### 1. **Beautiful UI/UX**
- Modern gradient backgrounds with soft color palette
- Responsive product grid with hover animations
- Smooth card transitions and shadows
- Beautiful form designs with validation feedback
- Clean and intuitive navigation

### 2. **User Authentication**
- **Registration**: Create new user accounts (Customer or Seller)
- **Login**: Secure login with JWT token authentication
- **Logout**: Clear session and user data
- Email-based account creation with confirmation

### 3. **Product Management**
- **View Products**: Browse all available products with images and prices
- **Add Products** (Sellers): Add new products to the store
- **Edit Products** (Sellers): Update product details
- **Delete Products** (Sellers): Remove products from the store
- Product cards with badges for new items

### 4. **AI Chat Assistant**
- Interactive AI chat powered by Gemini API
- Real-time messaging interface
- Typing indicators for bot responses
- Beautiful chat bubble design

### 5. **Shopping Cart**
- Add products to cart
- Cart item counter
- Success notifications when items are added
- Clean cart interface

### 6. **Navigation**
- Easy navigation between pages
- Sticky header with active page highlighting
- Role-based navigation (Admin panel for sellers)
- Responsive menu structure

## 📂 Project Structure

```
src/
├── Pages/
│   ├── Home.jsx           # Product listing page
│   ├── Login.jsx          # Login form
│   ├── Signup.jsx         # Registration form
│   ├── About.jsx          # About page
│   ├── Support.jsx        # Support/Contact page
│   ├── AIChat.jsx         # AI Chat assistant
│   └── ProductAdmin.jsx   # Admin product management
├── context/
│   └── AuthContext.jsx    # Authentication state management
├── Header.jsx             # Navigation header
├── App.jsx                # Main app component
├── App.css                # Global and component styles
├── components.css         # Component-specific styles
└── main.jsx               # React entry point
```

## 🔌 API Endpoints

### Authentication
- `POST /register` - Register new user
- `POST /login` - Login user

### Products
- `GET /products` - Get all products
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product

### AI Chat
- `POST /aichat` - Send message to AI

## 🛠️ Technologies Used

- **Frontend**: React with Vite
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS3 with gradients and animations
- **State Management**: React Context API
- **Backend API**: Express.js (External)
- **Database**: MongoDB (External)
- **AI**: Google Gemini API

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend server running on port 3000
- Environment variables configured

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   VITE_BACKEND_API=http://localhost:3000
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

## 🎯 User Roles

### Customer
- Browse products
- Add to cart
- Use AI chat
- View about and support pages

### Seller
- All customer features
- Access to Admin panel
- Add new products
- Edit existing products
- Delete products

## 🎨 Color Palette

- **Primary**: #6366f1 (Indigo)
- **Secondary**: #60a5fa (Blue)
- **Background**: Linear gradient (#f8fafc to #e0e7ff)
- **Success**: #22c55e (Green)
- **Error**: #ef4444 (Red)
- **Text**: #2d3748 (Dark Gray)

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Tablet (768px to 1024px)
- Mobile (320px to 767px)

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Secure API communication
- Role-based access control
- Environment variable protection

## 📝 Form Validation

- Email validation
- Password strength requirements
- Required field validation
- Real-time feedback messages

## 🎬 Animations

- Fade-in card animations
- Badge pop animation
- Button hover effects
- Toast notification slide-in
- Chat typing indicator
- Smooth transitions on all elements

## 💡 Key Highlights

✨ **Modern Design**: Clean, contemporary UI with beautiful gradients and shadows
🔄 **Real-time Feedback**: Instant validation and success/error messages
📦 **Full CRUD**: Complete product management system
🤖 **AI Integration**: Smart chat assistant for user help
🔐 **Secure**: JWT authentication and role-based access
📱 **Responsive**: Works seamlessly on all devices
⚡ **Fast**: Optimized performance with Vite

## 🤝 Contributing

Feel free to fork this project and submit pull requests.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 📞 Support

For support, visit the Support page in the application or contact our team.

---

**Built with ❤️ using React and Modern Web Technologies**
