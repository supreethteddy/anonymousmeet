
import { useState } from 'react';
import { Header } from '../../components/feature/Header';
import { TabBar } from '../../components/feature/TabBar';
import { Card } from '../../components/base/Card';
import { Button } from '../../components/base/Button';

const profileStats = [
  { label: 'Events Attended', value: '12', icon: 'ri-calendar-check-line' },
  { label: 'Connections Made', value: '47', icon: 'ri-user-heart-line' },
  { label: 'Coffee Shops Visited', value: '8', icon: 'ri-cup-line' },
  { label: 'Member Since', value: 'Jan 2024', icon: 'ri-star-line' }
];

const menuItems = [
  { title: 'Edit Profile', icon: 'ri-user-settings-line', action: 'edit-profile' },
  { title: 'My Bookings', icon: 'ri-calendar-line', action: 'bookings' },
  { title: 'Preferences', icon: 'ri-settings-3-line', action: 'preferences' },
  { title: 'Notifications', icon: 'ri-notification-3-line', action: 'notifications' },
  { title: 'Help & Support', icon: 'ri-question-line', action: 'support' },
  { title: 'Privacy Policy', icon: 'ri-shield-check-line', action: 'privacy' },
  { title: 'Terms of Service', icon: 'ri-file-text-line', action: 'terms' }
];

export default function ProfilePage() {
  const [user] = useState({
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    avatar: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20friendly%20woman%20in%20her%2030s%2C%20smiling%20warmly%2C%20natural%20lighting%2C%20clean%20background%2C%20realistic%20photography%2C%20approachable%20and%20confident%20expression&width=120&height=120&seq=profile-avatar&orientation=squarish',
    memberSince: 'January 2024',
    bio: 'Coffee enthusiast and conversation lover. Always excited to meet new people and discover hidden gems in the city.'
  });

  const handleMenuAction = (action: string) => {
    switch (action) {
      case 'edit-profile':
        // Navigate to edit profile
        break;
      case 'bookings':
        window.REACT_APP_NAVIGATE('/booking');
        break;
      case 'preferences':
        // Navigate to preferences
        break;
      case 'notifications':
        // Navigate to notifications
        break;
      case 'support':
        window.REACT_APP_NAVIGATE('/contact');
        break;
      case 'privacy':
        // Navigate to privacy policy
        break;
      case 'terms':
        // Navigate to terms
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    // Logout logic
    window.REACT_APP_NAVIGATE('/auth/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20 pb-20 px-6">
        {/* Profile Header */}
        <Card className="mb-6">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover mx-auto"
              />
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center">
                <i className="ri-camera-line text-white text-sm"></i>
              </button>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h1>
            <p className="text-gray-600 text-sm mb-2">{user.email}</p>
            <p className="text-gray-500 text-xs">Member since {user.memberSince}</p>
            <p className="text-gray-600 text-sm mt-3 px-4">{user.bio}</p>
          </div>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {profileStats.map((stat, index) => (
            <Card key={index} className="text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className={`${stat.icon} text-amber-700 text-xl`}></i>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-gray-600 text-xs">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.REACT_APP_NAVIGATE('/booking')}
            >
              <i className="ri-add-line mr-2"></i>
              Book Event
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleMenuAction('preferences')}
            >
              <i className="ri-settings-line mr-2"></i>
              Settings
            </Button>
          </div>
        </Card>

        {/* Menu Items */}
        <Card className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account</h2>
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleMenuAction(item.action)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                    <i className={`${item.icon} text-gray-600`}></i>
                  </div>
                  <span className="text-gray-900 font-medium">{item.title}</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </button>
            ))}
          </div>
        </Card>

        {/* Logout */}
        <Button 
          variant="outline" 
          fullWidth 
          onClick={handleLogout}
          className="border-red-200 text-red-600 hover:bg-red-50"
        >
          <i className="ri-logout-box-line mr-2"></i>
          Sign Out
        </Button>
      </main>
      
      <TabBar />
    </div>
  );
}
