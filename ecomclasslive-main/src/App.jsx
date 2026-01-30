import React, { useState } from 'react'
import './App.css';
import './components.css';
import { AuthProvider } from './context/AuthContext';
import Header from './Header'
import Home from './Pages/Home'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import About from './Pages/About'
import Support from './Pages/Support'
import AIChat from './Pages/AIChat'
import ProductAdmin from './Pages/ProductAdmin'

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'signup':
        return <Signup />;
      case 'login':
        return <Login />;
      case 'about':
        return <About />;
      case 'support':
        return <Support />;
      case 'aichat':
        return <AIChat />;
      case 'admin':
        return <ProductAdmin />;
      default:
        return <Home />;
    }
  };

  return (
    <AuthProvider>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
    </AuthProvider>
  );
}

export default App