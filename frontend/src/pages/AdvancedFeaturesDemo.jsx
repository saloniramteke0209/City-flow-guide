import React, { useState } from 'react';
import TrafficCharts from '../components/TrafficCharts';
import TrafficMap from '../components/TrafficMap';
import SearchFilter from '../components/SearchFilter';
import { useToast } from '../components/ToastNotification';
import { 
  BarChart3, 
  Map, 
  Search, 
  Filter,
  TrendingUp,
  Users,
  AlertTriangle,
  Clock
} from 'lucide-react';

const AdvancedFeaturesDemo = () => {
  const { success, error, info, warning } = useToast();
  const [activeTab, setActiveTab] = useState('charts');
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [filteredData, setFilteredData] = useState([]);

  // Mock data for demonstration
  const mockViolations = [
    {
      id: 1,
      name: 'Speeding Violation',
      vehicleNumber: 'MH-12-AB-1234',
      date: '2024-03-15',
      time: '10:30:00',
      location: 'Highway 101',
      severity: 'high',
      type: 'speeding',
      status: 'pending',
      fine: 2000
    },
    {
      id: 2,
      name: 'Illegal Parking',
      vehicleNumber: 'MH-12-XY-5678',
      date: '2024-03-15',
      time: '11:15:00',
      location: 'Market Street',
      severity: 'medium',
      type: 'parking',
      status: 'resolved',
      fine: 500
    },
    {
      id: 3,
      name: 'Signal Jump',
      vehicleNumber: 'MH-12-PQ-9012',
      date: '2024-03-15',
      time: '12:00:00',
      location: 'Main Junction',
      severity: 'high',
      type: 'signal',
      status: 'investigating',
      fine: 1500
    },
    {
      id: 4,
      name: 'Traffic Violation',
      vehicleNumber: 'MH-12-RS-3456',
      date: '2024-03-15',
      time: '13:30:00',
      location: 'Accident Zone',
      severity: 'critical',
      type: 'accident',
      status: 'pending',
      fine: 3000
    }
  ];

  const handleViolationClick = (violation) => {
    success(`Violation #${violation.id} selected`, {
      description: `Vehicle: ${violation.vehicleNumber} - Fine: ₹${violation.fine}`
    });
  };

  const handleFilteredData = (data) => {
    setFilteredData(data);
    info(`Filter applied: ${data.length} results found`);
  };

  const showToastDemo = (type) => {
    switch (type) {
      case 'success':
        success('Violation paid successfully!', {
          description: 'Payment of ₹2000 has been processed'
        });
        break;
      case 'error':
        error('Payment failed', {
          description: 'Please check your payment details and try again'
        });
        break;
      case 'warning':
        warning('License expiring soon', {
          description: 'Your driver license expires in 30 days'
        });
        break;
      case 'info':
        info('System maintenance', {
          description: 'Traffic system will be down for maintenance tonight'
        });
        break;
    }
  };

  const tabs = [
    {
      id: 'charts',
      name: 'Data Visualization',
      icon: BarChart3,
      description: 'Interactive charts and analytics'
    },
    {
      id: 'map',
      name: 'Live Map',
      icon: Map,
      description: 'Real-time violation tracking'
    },
    {
      id: 'search',
      name: 'Search & Filter',
      icon: Search,
      description: 'Advanced filtering capabilities'
    },
    {
      id: 'notifications',
      name: 'Notifications',
      icon: AlertTriangle,
      description: 'Toast notification system'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Advanced Features Demo</h1>
              <p className="text-sm text-gray-600">Data Visualization, Maps, Search & Notifications</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Pune">Pune</option>
                <option value="Chennai">Chennai</option>
                <option value="Kolkata">Kolkata</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Charts Tab */}
        {activeTab === 'charts' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Traffic Analytics Dashboard</h2>
              <p className="text-gray-600">Interactive charts showing traffic violations, trends, and patterns</p>
            </div>
            <TrafficCharts />
          </div>
        )}

        {/* Map Tab */}
        {activeTab === 'map' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Live Violation Map</h2>
              <p className="text-gray-600">Real-time tracking of traffic violations across {selectedCity}</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="h-96 lg:h-[600px]">
                <TrafficMap
                  violations={mockViolations}
                  selectedCity={selectedCity}
                  onViolationClick={handleViolationClick}
                />
              </div>
            </div>
          </div>
        )}

        {/* Search Tab */}
        {activeTab === 'search' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Advanced Search & Filter</h2>
              <p className="text-gray-600">Powerful filtering capabilities for large datasets</p>
            </div>
            <SearchFilter
              data={mockViolations}
              onFilteredData={handleFilteredData}
              columns={['name', 'vehicleNumber', 'location', 'date', 'severity', 'type', 'status']}
            />
            
            {/* Results Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vehicle
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Fine
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {(filteredData.length > 0 ? filteredData : mockViolations).map((violation) => (
                      <tr key={violation.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          #{violation.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {violation.vehicleNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {violation.location}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {violation.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            violation.severity === 'critical' ? 'bg-red-100 text-red-800' :
                            violation.severity === 'high' ? 'bg-yellow-100 text-yellow-800' :
                            violation.severity === 'medium' ? 'bg-blue-100 text-blue-800' :
                            'bg-green-100 text-green-800'
                          }`}>
                            {violation.severity}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            violation.status === 'resolved' ? 'bg-green-100 text-green-800' :
                            violation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            violation.status === 'investigating' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {violation.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ₹{violation.fine}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Toast Notification System</h2>
              <p className="text-gray-600">Non-intrusive feedback system for user actions</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => showToastDemo('success')}
                className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>✓</span>
                <span>Success Toast</span>
              </button>
              
              <button
                onClick={() => showToastDemo('error')}
                className="bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>✗</span>
                <span>Error Toast</span>
              </button>
              
              <button
                onClick={() => showToastDemo('warning')}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>⚠</span>
                <span>Warning Toast</span>
              </button>
              
              <button
                onClick={() => showToastDemo('info')}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2"
              >
                <span>ℹ</span>
                <span>Info Toast</span>
              </button>
            </div>

            <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">🎨 Visual Design</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Color-coded notification types</li>
                    <li>• Smooth animations and transitions</li>
                    <li>• Non-intrusive positioning</li>
                    <li>• Auto-dismiss after timeout</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">⚡ Performance</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Efficient React state management</li>
                    <li>• Minimal DOM manipulation</li>
                    <li>• Configurable duration</li>
                    <li>• Memory leak prevention</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">🔧 Customization</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Custom messages and descriptions</li>
                    <li>• Configurable timeout duration</li>
                    <li>• Manual dismiss option</li>
                    <li>• Stacking multiple toasts</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">📱 Responsive</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• Mobile-friendly design</li>
                    <li>• Touch-friendly interactions</li>
                    <li>• Adaptive positioning</li>
                    <li>• Cross-browser compatibility</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedFeaturesDemo;
