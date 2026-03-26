import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, AlertCircle, CheckCircle, ExternalLink, Calendar, FileText, CreditCard, Bell, Shield, Info, X, ChevronRight, RefreshCw } from 'lucide-react';

function NotificationPage({ user, onLogout }) {
  const navigate = useNavigate();
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Mock government notifications data
    const mockNotifications = [
      {
        id: 1,
        category: 'renewal',
        icon: '🚗',
        title: 'Vehicle Registration Renewal Due',
        description: 'Your vehicle registration (MH-12-AB-1234) expires on March 25, 2026',
        dueDate: '2026-03-25',
        priority: 'urgent',
        actionRequired: 'Renew registration before deadline',
        documents: ['Vehicle RC', 'Insurance Certificate', 'PUC Certificate'],
        fee: '₹2,000',
        govLink: 'https://parivahan.gov.in',
        status: 'pending'
      },
      {
        id: 2,
        category: 'challan',
        icon: '💰',
        title: 'Traffic Challan Pending',
        description: 'E-challan issued for helmet violation on March 10, 2026',
        dueDate: '2026-03-20',
        priority: 'important',
        actionRequired: 'Pay challan within 7 days to avoid penalty',
        documents: ['Challan Copy', 'Driving License'],
        fee: '₹500',
        govLink: 'https://paychallan.parivahan.gov.in',
        status: 'pending'
      },
      {
        id: 3,
        category: 'permit',
        icon: '🏗️',
        title: 'Commercial Permit Renewal',
        description: 'Goods carrier permit renewal required for vehicle GJ-06-XY-5678',
        dueDate: '2026-04-15',
        priority: 'important',
        actionRequired: 'Submit renewal application 15 days before expiry',
        documents: ['Old Permit', 'Fitness Certificate', 'Insurance'],
        fee: '₹5,000',
        govLink: 'https://parivahan.gov.in',
        status: 'pending'
      },
      {
        id: 4,
        category: 'license',
        icon: '📄',
        title: 'Driving License Expiry Notice',
        description: 'Your driving license is due for renewal on April 30, 2026',
        dueDate: '2026-04-30',
        priority: 'general',
        actionRequired: 'Apply for license renewal 30 days before expiry',
        documents: ['Current License', 'Age Proof', 'Address Proof'],
        fee: '₹200',
        govLink: 'https://sarathi.parivahan.gov.in',
        status: 'pending'
      },
      {
        id: 5,
        category: 'announcement',
        icon: '📢',
        title: 'New Traffic Rules Implemented',
        description: 'Updated traffic regulations for electric vehicles effective from April 1',
        dueDate: '2026-04-01',
        priority: 'general',
        actionRequired: 'Review new rules and comply accordingly',
        documents: [],
        fee: '₹0',
        govLink: 'https://morth.gov.in',
        status: 'pending'
      },
      {
        id: 6,
        category: 'alert',
        icon: '⚠️',
        title: 'Emergency Road Closure Alert',
        description: 'Highway closure for maintenance work this weekend',
        dueDate: '2026-03-18',
        priority: 'urgent',
        actionRequired: 'Plan alternative route during closure period',
        documents: [],
        fee: '₹0',
        govLink: 'https://highwayauthority.gov.in',
        status: 'pending'
      }
    ];

    setNotifications(mockNotifications);
  }, []);

  const calculateDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'urgent':
        return { color: 'bg-red-500', text: '🔴 Urgent', borderColor: 'border-red-500' };
      case 'important':
        return { color: 'bg-yellow-500', text: '🟡 Important', borderColor: 'border-yellow-500' };
      case 'general':
        return { color: 'bg-green-500', text: '🟢 General', borderColor: 'border-green-500' };
      default:
        return { color: 'bg-gray-500', text: '🔵 Info', borderColor: 'border-gray-500' };
    }
  };

  const getCategoryInfo = (category) => {
    switch (category) {
      case 'renewal':
        return { name: 'Vehicle Registration', color: 'text-blue-400' };
      case 'challan':
        return { name: 'Traffic Challan', color: 'text-red-400' };
      case 'permit':
        return { name: 'Permit Renewal', color: 'text-orange-400' };
      case 'license':
        return { name: 'Driving License', color: 'text-purple-400' };
      case 'announcement':
        return { name: 'Announcement', color: 'text-cyan-400' };
      case 'alert':
        return { name: 'Emergency Alert', color: 'text-red-500' };
      default:
        return { name: 'Notification', color: 'text-gray-400' };
    }
  };

  const handleViewDetails = (notification) => {
    setSelectedNotification(notification);
    setShowDetailModal(true);
  };

  const handleConfirmRedirect = () => {
    setIsRedirecting(true);
    
    // Mark notification as action taken
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === selectedNotification.id 
          ? { ...notif, status: 'action_taken' }
          : notif
      )
    );

    // Open government website in new tab
    setTimeout(() => {
      window.open(selectedNotification.govLink, '_blank');
      setIsRedirecting(false);
      setShowDetailModal(false);
      setSelectedNotification(null);
    }, 2000);
  };

  const handleRemindLater = () => {
    // Mark as snoozed
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === selectedNotification.id 
          ? { ...notif, status: 'snoozed' }
          : notif
      )
    );
    setShowDetailModal(false);
    setSelectedNotification(null);
  };

  const quickLinks = [
    { name: 'Parivahan Portal', url: 'https://parivahan.gov.in', icon: '🚗' },
    { name: 'mParivahan App', url: 'https://play.google.com/store/apps/details?id=gov.parivahan', icon: '📱' },
    { name: 'Pay Challan', url: 'https://paychallan.parivahan.gov.in', icon: '💳' },
    { name: 'State RTO', url: 'https://rto.maharashtra.gov.in', icon: '🏢' }
  ];

  return (
    <div className="min-h-screen relative">
      {/* Full page background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.1.0&auto=format&fit=crop&w=2070&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/25 via-gray-900/25 to-gray-900/25"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="absolute top-4 left-4 z-20">
          <button
            onClick={() => navigate('/home')}
            className="backdrop-filter: blur(14px) bg-white/10 border border-white/20 rounded-lg p-3 text-white hover:bg-white/20 transition-all duration-200 shadow-xl"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </header>

        {/* Page Title */}
        <div className="pt-20 pb-8 px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-2">Government Notifications</h1>
            <p className="text-gray-200">Official alerts and required actions</p>
          </div>
        </div>

        {/* Notifications List */}
        <div className="px-4 pb-8">
          <div className="max-w-4xl mx-auto space-y-4">
            {notifications.map((notification) => {
              const daysLeft = calculateDaysLeft(notification.dueDate);
              const priority = getPriorityBadge(notification.priority);
              const category = getCategoryInfo(notification.category);
              
              return (
                <div
                  key={notification.id}
                  className={`backdrop-filter: blur(14px) bg-white/10 border ${priority.borderColor} rounded-xl p-6 shadow-xl hover:bg-white/15 transition-all duration-300 ${
                    notification.status === 'action_taken' ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    {/* Icon */}
                    <div className="text-3xl">{notification.icon}</div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          {/* Category and Priority */}
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`text-sm font-medium ${category.color}`}>
                              {category.name}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${priority.color} text-white`}>
                              {priority.text}
                            </span>
                            {notification.status === 'action_taken' && (
                              <span className="text-xs px-2 py-1 rounded-full bg-green-500 text-white flex items-center">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Action Taken
                              </span>
                            )}
                          </div>
                          
                          {/* Title */}
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {notification.title}
                          </h3>
                          
                          {/* Description */}
                          <p className="text-gray-200 text-sm mb-3">
                            {notification.description}
                          </p>
                          
                          {/* Due Date */}
                          <div className="flex items-center space-x-2 text-sm">
                            <Calendar className="w-4 h-4 text-gray-300" />
                            <span className="text-gray-300">
                              Due: {new Date(notification.dueDate).toLocaleDateString()}
                            </span>
                            <span className={`font-bold ${
                              daysLeft <= 3 ? 'text-red-400' : 
                              daysLeft <= 7 ? 'text-yellow-400' : 
                              'text-green-400'
                            }`}>
                              ({daysLeft} days left)
                            </span>
                          </div>
                        </div>
                        
                        {/* Action Button */}
                        <button
                          onClick={() => handleViewDetails(notification)}
                          disabled={notification.status === 'action_taken'}
                          className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                        >
                          <span>View Details</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Links Section */}
        <div className="px-4 pb-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="backdrop-filter: blur(14px) bg-white/10 border border-white/20 rounded-lg p-4 text-center hover:bg-white/15 transition-all duration-300 shadow-xl"
                >
                  <div className="text-2xl mb-2">{link.icon}</div>
                  <div className="text-white text-sm font-medium">{link.name}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 backdrop-filter: blur(8px) bg-black/50"
            onClick={() => setShowDetailModal(false)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative backdrop-filter: blur(14px) bg-white/10 border border-white/20 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowDetailModal(false)}
              className="absolute top-4 right-4 text-gray-300 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="text-4xl">{selectedNotification.icon}</div>
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedNotification.title}</h2>
                <span className={`text-sm ${getCategoryInfo(selectedNotification.category).color}`}>
                  {getCategoryInfo(selectedNotification.category).name}
                </span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                <p className="text-gray-200">{selectedNotification.description}</p>
              </div>

              {/* Action Required */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Action Required</h3>
                <p className="text-gray-200">{selectedNotification.actionRequired}</p>
              </div>

              {/* Documents Needed */}
              {selectedNotification.documents.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Documents Needed</h3>
                  <ul className="space-y-2">
                    {selectedNotification.documents.map((doc, index) => (
                      <li key={index} className="flex items-center space-x-2 text-gray-200">
                        <FileText className="w-4 h-4" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Fee Information */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Fee Amount</h3>
                <p className="text-2xl font-bold text-green-400">{selectedNotification.fee}</p>
              </div>

              {/* Deadline */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Deadline</h3>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-red-400" />
                  <span className="text-xl font-bold text-red-400">
                    {new Date(selectedNotification.dueDate).toLocaleDateString()}
                  </span>
                  <span className="text-sm text-gray-300">
                    ({calculateDaysLeft(selectedNotification.dueDate)} days left)
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 mt-8">
              <button
                onClick={handleConfirmRedirect}
                className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Confirm & Go to Gov Website</span>
              </button>
              <button
                onClick={handleRemindLater}
                className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Clock className="w-5 h-5" />
                <span>Remind Me Later</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Redirecting Overlay */}
      {isRedirecting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-filter: blur(8px) bg-black/50">
          <div className="backdrop-filter: blur(14px) bg-white/10 border border-white/20 rounded-xl p-8 text-center shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold text-white mb-2">Redirecting to Official Website...</h3>
            <p className="text-gray-200">Opening {selectedNotification?.govLink}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationPage;
