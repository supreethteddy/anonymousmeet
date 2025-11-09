
import { useLocation } from 'react-router-dom';

export const TabBar = () => {
  const location = useLocation();
  
  const tabs = [
    {
      path: '/',
      icon: 'ri-home-line',
      activeIcon: 'ri-home-fill',
      label: 'Home'
    },
    {
      path: '/how-it-works',
      icon: 'ri-question-line',
      activeIcon: 'ri-question-fill',
      label: 'How It Works'
    },
    {
      path: '/booking',
      icon: 'ri-calendar-line',
      activeIcon: 'ri-calendar-fill',
      label: 'Book'
    },
    {
      path: '/reviews',
      icon: 'ri-star-line',
      activeIcon: 'ri-star-fill',
      label: 'Reviews'
    },
    {
      path: '/profile',
      icon: 'ri-user-line',
      activeIcon: 'ri-user-fill',
      label: 'Profile'
    }
  ];

  const handleTabClick = (path: string) => {
    window.REACT_APP_NAVIGATE(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          
          return (
            <button
              key={tab.path}
              onClick={() => handleTabClick(tab.path)}
              className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
                isActive 
                  ? 'text-amber-700' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <i className={`${isActive ? tab.activeIcon : tab.icon} text-lg`}></i>
              </div>
              <span className="text-xs font-medium">{tab.label}</span>
              {isActive && (
                <div className="absolute bottom-0 w-8 h-0.5 bg-amber-700 rounded-full"></div>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
