
import { useState } from 'react';

export const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // This will be managed by auth context later
  const [showMenu, setShowMenu] = useState(false);

  const handleLoginClick = () => {
    window.REACT_APP_NAVIGATE('/auth/login');
  };

  const handleProfileClick = () => {
    window.REACT_APP_NAVIGATE('/profile');
  };

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center mr-2">
              <span className="text-white text-sm font-bold" style={{ fontFamily: '"Pacifico", serif' }}>N</span>
            </div>
            <span className="text-xl font-bold text-gray-900" style={{ fontFamily: '"Pacifico", serif' }}>
              Nova
            </span>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors relative">
              <i className="ri-notification-3-line text-gray-600 text-lg"></i>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">3</span>
              </span>
            </button>

            {/* Auth Button */}
            {isLoggedIn ? (
              <button 
                onClick={handleProfileClick}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-200"
              >
                <img
                  src="https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20friendly%20person%20smiling%2C%20natural%20lighting%2C%20clean%20background%2C%20realistic%20photography%2C%20approachable%20expression&width=40&height=40&seq=header-avatar&orientation=squarish"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </button>
            ) : (
              <button 
                onClick={handleLoginClick}
                className="px-4 py-2 bg-amber-700 text-white rounded-full text-sm font-medium hover:bg-amber-800 transition-colors"
              >
                Login
              </button>
            )}

            {/* Menu Button */}
            <button 
              onClick={toggleMenu}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <i className="ri-menu-line text-gray-600 text-lg"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowMenu(false)}>
          <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl transform transition-transform">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                <button 
                  onClick={() => setShowMenu(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>

              <nav className="space-y-2">
                <button 
                  onClick={() => {
                    window.REACT_APP_NAVIGATE('/');
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <i className="ri-home-line mr-3 text-gray-600"></i>
                  <span className="text-gray-900">Home</span>
                </button>
                
                <button 
                  onClick={() => {
                    window.REACT_APP_NAVIGATE('/how-it-works');
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <i className="ri-question-line mr-3 text-gray-600"></i>
                  <span className="text-gray-900">How It Works</span>
                </button>
                
                <button 
                  onClick={() => {
                    window.REACT_APP_NAVIGATE('/reviews');
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <i className="ri-star-line mr-3 text-gray-600"></i>
                  <span className="text-gray-900">Reviews</span>
                </button>
                
                <button 
                  onClick={() => {
                    window.REACT_APP_NAVIGATE('/booking');
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <i className="ri-calendar-line mr-3 text-gray-600"></i>
                  <span className="text-gray-900">Book Event</span>
                </button>
                
                <button 
                  onClick={() => {
                    window.REACT_APP_NAVIGATE('/contact');
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <i className="ri-mail-line mr-3 text-gray-600"></i>
                  <span className="text-gray-900">Contact</span>
                </button>

                {isLoggedIn && (
                  <button 
                    onClick={() => {
                      window.REACT_APP_NAVIGATE('/profile');
                      setShowMenu(false);
                    }}
                    className="w-full flex items-center px-4 py-3 text-left hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <i className="ri-user-line mr-3 text-gray-600"></i>
                    <span className="text-gray-900">Profile</span>
                  </button>
                )}
              </nav>

              {!isLoggedIn && (
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button 
                    onClick={() => {
                      window.REACT_APP_NAVIGATE('/auth/login');
                      setShowMenu(false);
                    }}
                    className="w-full bg-amber-700 text-white py-3 rounded-lg font-medium hover:bg-amber-800 transition-colors mb-3"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => {
                      window.REACT_APP_NAVIGATE('/auth/signup');
                      setShowMenu(false);
                    }}
                    className="w-full border border-amber-700 text-amber-700 py-3 rounded-lg font-medium hover:bg-amber-50 transition-colors"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
