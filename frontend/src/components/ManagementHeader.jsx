import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  MapPin,
  Clock,
  Calendar,
  LogOut,
  Bell,
  Settings,
  ChevronDown
} from 'lucide-react';

const ManagementHeader = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = React.useState(new Date());
  const [selectedLocation, setSelectedLocation] = React.useState('Pune');
  const [showLocationDropdown, setShowLocationDropdown] = React.useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const locations = ['Pune', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'];

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            {/* Profile Picture */}
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mr-3">
              <User className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Traffic Management System</h1>
              <div className="text-sm text-gray-600 space-y-1">
                <p>Shift: Morning (6 AM - 2 PM)</p>
                <p>Department: Traffic Control | Current duty zone: Zone A</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Real-time Clock */}
            <div className="flex flex-col items-start text-sm text-gray-600">
              <div className="flex items-center mb-1">
                <Clock className="mr-2" size={16} />
                <span className="font-medium">
                  {currentTime.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit' 
                  })}
                </span>
              </div>
              <div className="text-xs text-gray-500">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </div>
              <div className="text-xs text-blue-600 font-medium">
                Shift Timer: 3h 45m remaining
              </div>
            </div>

            {/* Location Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg bg-white"
              >
                <MapPin className="mr-2" size={16} />
                {selectedLocation}
                <ChevronDown className="ml-1" size={14} />
              </button>
              {showLocationDropdown && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  {locations.map((location) => (
                    <button
                      key={location}
                      onClick={() => {
                        setSelectedLocation(location);
                        setShowLocationDropdown(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {location}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Online Status */}
            <div className="flex items-center text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-gray-600">Online</span>
            </div>

            {/* Notification Bell */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                3
              </span>
            </button>

            <button className="p-2 text-gray-600 hover:text-gray-900">
              <Settings size={20} />
            </button>

            <button
              onClick={() => navigate('/management-register')}
              className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900"
            >
              Register Staff
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center px-3 py-2 text-sm text-gray-700 hover:text-gray-900"
            >
              <LogOut size={16} className="mr-1" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default ManagementHeader;
