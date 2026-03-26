import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  PieChart,
  Activity,
  Clock,
  Users,
  AlertTriangle,
  Navigation,
  Calendar,
  Download,
  Filter,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

const Analytics = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [selectedMetric, setSelectedMetric] = useState('all');

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('managementToken');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  // Mock data for demonstration
  const performanceData = [
    { day: 'Mon', incidents: 12, responseTime: 8.5, resolved: 10 },
    { day: 'Tue', incidents: 15, responseTime: 9.2, resolved: 13 },
    { day: 'Wed', incidents: 8, responseTime: 7.8, resolved: 8 },
    { day: 'Thu', incidents: 18, responseTime: 10.1, resolved: 15 },
    { day: 'Fri', incidents: 22, responseTime: 11.3, resolved: 18 },
    { day: 'Sat', incidents: 6, responseTime: 6.5, resolved: 6 },
    { day: 'Sun', incidents: 4, responseTime: 5.8, resolved: 4 }
  ];

  const incidentTypes = [
    { type: 'Accident', count: 45, percentage: 35, color: 'bg-red-500' },
    { type: 'Roadwork', count: 28, percentage: 22, color: 'bg-orange-500' },
    { type: 'Signal', count: 32, percentage: 25, color: 'bg-yellow-500' },
    { type: 'Police', count: 24, percentage: 18, color: 'bg-blue-500' }
  ];

  const zonePerformance = [
    { zone: 'Zone A', incidents: 12, avgResponse: 7.2, efficiency: 92 },
    { zone: 'Zone B', incidents: 8, avgResponse: 8.5, efficiency: 88 },
    { zone: 'Zone C', incidents: 15, avgResponse: 9.1, efficiency: 85 },
    { zone: 'Central', incidents: 18, avgResponse: 6.8, efficiency: 94 },
    { zone: 'North', incidents: 6, avgResponse: 7.5, efficiency: 90 },
    { zone: 'South', incidents: 10, avgResponse: 8.2, efficiency: 87 }
  ];

  const getTrendIcon = (current, previous) => {
    if (current > previous) return <ArrowUp className="w-4 h-4 text-green-500" />;
    if (current < previous) return <ArrowDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-500" />;
  };

  const getTrendColor = (current, previous) => {
    if (current > previous) return 'text-green-600';
    if (current < previous) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/management-home')}
                className="mr-4 p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
              >
                ← Back
              </button>
              <h1 className="text-xl font-bold text-gray-900">Analytics Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="24hours">Last 24 Hours</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </select>
              <button className="flex items-center px-3 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Activity className="text-blue-600" size={24} />
              </div>
              <div className="flex items-center">
                {getTrendIcon(85, 82)}
                <span className={`ml-1 text-sm font-medium ${getTrendColor(85, 82)}`}>85%</span>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-700">Overall Efficiency</h3>
            <p className="text-xs text-gray-500 mt-1">+3% from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Clock className="text-green-600" size={24} />
              </div>
              <div className="flex items-center">
                {getTrendIcon(8.2, 9.1)}
                <span className={`ml-1 text-sm font-medium ${getTrendColor(8.2, 9.1)}`}>8.2m</span>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-700">Avg Response Time</h3>
            <p className="text-xs text-gray-500 mt-1">-0.9m from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="text-purple-600" size={24} />
              </div>
              <div className="flex items-center">
                {getTrendIcon(127, 145)}
                <span className={`ml-1 text-sm font-medium ${getTrendColor(127, 145)}`}>127</span>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-700">Total Incidents</h3>
            <p className="text-xs text-gray-500 mt-1">-18 from last period</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Users className="text-orange-600" size={24} />
              </div>
              <div className="flex items-center">
                {getTrendIcon(94, 91)}
                <span className={`ml-1 text-sm font-medium ${getTrendColor(94, 91)}`}>94%</span>
              </div>
            </div>
            <h3 className="text-sm font-medium text-gray-700">Staff Utilization</h3>
            <p className="text-xs text-gray-500 mt-1">+3% from last period</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Incident Trends */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Incident Trends</h3>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <Filter size={16} />
                </button>
              </div>
            </div>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Chart visualization would go here</p>
                <p className="text-xs text-gray-400 mt-1">Showing 7-day incident trends</p>
              </div>
            </div>
          </div>

          {/* Incident Types Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Incident Types</h3>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <PieChart size={16} />
                </button>
              </div>
            </div>
            <div className="space-y-3">
              {incidentTypes.map((type, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${type.color}`}></div>
                    <span className="text-sm font-medium text-gray-700">{type.type}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{type.count}</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className={`${type.color} h-2 rounded-full`}
                        style={{ width: `${type.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">{type.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Zone Performance Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Zone Performance</h3>
            <button className="flex items-center px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={16} className="mr-2" />
              Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Zone</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Incidents</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Response</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Efficiency</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {zonePerformance.map((zone, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Navigation className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">{zone.zone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{zone.incidents}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{zone.avgResponse}m</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-sm text-gray-900 mr-2">{zone.efficiency}%</span>
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              zone.efficiency >= 90 ? 'bg-green-500' :
                              zone.efficiency >= 80 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${zone.efficiency}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 text-xs rounded-full ${
                        zone.efficiency >= 90 ? 'bg-green-100 text-green-800' :
                        zone.efficiency >= 80 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {zone.efficiency >= 90 ? 'Excellent' :
                         zone.efficiency >= 80 ? 'Good' :
                         'Needs Attention'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;
