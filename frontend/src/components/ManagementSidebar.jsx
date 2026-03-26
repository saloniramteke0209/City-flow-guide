import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  AlertTriangle,
  BarChart3,
  Users,
  Navigation,
  FileText,
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';

const ManagementSidebar = ({ isOpen, onClose, currentPath }) => {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: Home,
      path: '/management-home',
      description: 'Overview and metrics'
    },
    {
      title: 'Incidents',
      icon: AlertTriangle,
      path: '/incident-management',
      description: 'Manage incidents'
    },
    {
      title: 'Analytics',
      icon: BarChart3,
      path: '/analytics',
      description: 'Performance data'
    },
    {
      title: 'Team',
      icon: Users,
      path: '/staff-management',
      description: 'Staff management'
    },
    {
      title: 'Routes',
      icon: Navigation,
      path: '/route-management',
      description: 'Traffic routes'
    },
    {
      title: 'Reports',
      icon: FileText,
      path: '/reports',
      description: 'Generate reports'
    },
    {
      title: 'Settings',
      icon: Settings,
      path: '/settings',
      description: 'System settings'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  const handleLogout = () => {
    localStorage.removeItem('managementToken');
    localStorage.removeItem('managementData');
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Traffic Management</h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item.path)}
              className={`
                w-full flex items-center p-3 rounded-lg transition-colors
                ${currentPath === item.path 
                  ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700' 
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }
              `}
            >
              <item.icon className="mr-3" size={20} />
              <div className="flex-1 text-left">
                <div className="font-medium">{item.title}</div>
                <div className="text-xs text-gray-500">{item.description}</div>
              </div>
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center p-3 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors"
          >
            <LogOut size={20} className="mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default ManagementSidebar;
