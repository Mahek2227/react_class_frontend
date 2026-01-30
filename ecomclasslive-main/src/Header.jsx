
import React from 'react';
import { useAuth } from './context/AuthContext';

function Header({ currentPage, setCurrentPage }) {
  const { isAuthenticated, logout, user } = useAuth();

  const handleNavClick = (page) => {
    setCurrentPage(page);
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  return (
    <header className="header-bg">
      <div className="header-logo-title">
        <img 
          className="header-logo" 
          src="https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png" 
          alt="AZONMART Logo" 
        />
        <span className="header-title" onClick={() => handleNavClick('home')}>
          AZONMART
        </span>
      </div>
      <nav className="header-nav">
        <button 
          className={`header-link ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          Home
        </button>
        <button 
          className={`header-link ${currentPage === 'about' ? 'active' : ''}`}
          onClick={() => handleNavClick('about')}
        >
          About
        </button>
        <button 
          className={`header-link ${currentPage === 'aichat' ? 'active' : ''}`}
          onClick={() => handleNavClick('aichat')}
        >
          AI Chat
        </button>
        {isAuthenticated && (
          <button 
            className={`header-link ${currentPage === 'admin' ? 'active' : ''}`}
            onClick={() => handleNavClick('admin')}
          >
            Admin
          </button>
        )}
        <button 
          className={`header-link ${currentPage === 'support' ? 'active' : ''}`}
          onClick={() => handleNavClick('support')}
        >
          Support
        </button>
        {!isAuthenticated ? (
          <>
            <button 
              className={`header-link ${currentPage === 'login' ? 'active' : ''}`}
              onClick={() => handleNavClick('login')}
            >
              Login
            </button>
            <button 
              className={`header-link ${currentPage === 'signup' ? 'active' : ''}`}
              onClick={() => handleNavClick('signup')}
            >
              Signup
            </button>
          </>
        ) : (
          <button 
            className="header-link logout-link"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}

export default Header