import React from 'react';
import {
  TrendingUp,
  Activity,
  Users,
  AlertTriangle,
  Clock,
  Navigation
} from 'lucide-react';

const ManagementStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Active Incidents',
      value: stats.activeIncidents || 12,
      subtitle: '3 require immediate attention',
      icon: AlertTriangle,
      color: 'red',
      bgColor: 'bg-red-100',
      textColor: 'text-red-600'
    },
    {
      title: 'Avg Response Time',
      value: `${stats.avgResponseTime || 8.2}m`,
      subtitle: '-0.9m from last period',
      icon: Clock,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Incidents',
      value: stats.totalIncidents || 127,
      subtitle: '-18 from last period',
      icon: Activity,
      color: 'purple',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      title: 'Staff Utilization',
      value: `${stats.staffUtilization || 94}%`,
      subtitle: '+3% from last period',
      icon: Users,
      color: 'orange',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-600'
    }
  ];

  const getTrendIcon = (subtitle) => {
    if (subtitle.includes('+')) return '↗️';
    if (subtitle.includes('-')) return '↘️';
    return '→';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
              <stat.icon className={`text-${stat.color}`} size={24} />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              <span className="text-sm text-gray-500">{getTrendIcon(stat.subtitle)}</span>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-700">{stat.title}</h3>
          <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
        </div>
      ))}
    </div>
  );
};

export default ManagementStats;
