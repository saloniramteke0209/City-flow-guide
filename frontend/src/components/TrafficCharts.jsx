import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const TrafficCharts = ({ data }) => {
  // Mock data for monthly violations
  const monthlyViolations = [
    { month: 'Jan', violations: 45, resolved: 38, pending: 7 },
    { month: 'Feb', violations: 52, resolved: 45, pending: 7 },
    { month: 'Mar', violations: 38, resolved: 32, pending: 6 },
    { month: 'Apr', violations: 65, resolved: 58, pending: 7 },
    { month: 'May', violations: 48, resolved: 42, pending: 6 },
    { month: 'Jun', violations: 72, resolved: 65, pending: 7 },
    { month: 'Jul', violations: 58, resolved: 52, pending: 6 },
    { month: 'Aug', violations: 63, resolved: 56, pending: 7 },
    { month: 'Sep', violations: 55, resolved: 48, pending: 7 },
    { month: 'Oct', violations: 68, resolved: 60, pending: 8 },
    { month: 'Nov', violations: 42, resolved: 36, pending: 6 },
    { month: 'Dec', violations: 38, resolved: 32, pending: 6 }
  ];

  // Mock data for violation types
  const violationTypes = [
    { name: 'Speeding', value: 35, color: '#3B82F6' },
    { name: 'Parking', value: 28, color: '#10B981' },
    { name: 'Signal Jump', value: 20, color: '#F59E0B' },
    { name: 'Wrong Lane', value: 12, color: '#EF4444' },
    { name: 'Others', value: 5, color: '#6B7280' }
  ];

  // Mock data for daily trends
  const dailyTrends = [
    { day: 'Mon', incidents: 12, resolved: 10 },
    { day: 'Tue', incidents: 15, resolved: 13 },
    { day: 'Wed', incidents: 18, resolved: 16 },
    { day: 'Thu', incidents: 14, resolved: 12 },
    { day: 'Fri', incidents: 22, resolved: 20 },
    { day: 'Sat', incidents: 8, resolved: 7 },
    { day: 'Sun', incidents: 6, resolved: 5 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Monthly Violations Bar Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Violations Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyViolations}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="rect"
            />
            <Bar 
              dataKey="resolved" 
              fill="#10B981" 
              name="Resolved"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="pending" 
              fill="#F59E0B" 
              name="Pending"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Violation Types Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Violation Types Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={violationTypes}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {violationTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {violationTypes.map((type, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: type.color }}
                ></div>
                <span className="text-sm text-gray-600">{type.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Trends Line Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Incident Trends</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={dailyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                tick={{ fill: '#6B7280', fontSize: 12 }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <YAxis 
                tick={{ fill: '#6B7280', fontSize: 12 }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
              />
              <Line 
                type="monotone" 
                dataKey="incidents" 
                stroke="#3B82F6" 
                strokeWidth={2}
                name="Total Incidents"
                dot={{ fill: '#3B82F6', r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="resolved" 
                stroke="#10B981" 
                strokeWidth={2}
                name="Resolved"
                dot={{ fill: '#10B981', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <div className="text-2xl font-bold">642</div>
          <div className="text-blue-100 text-sm">Total Violations</div>
          <div className="text-blue-200 text-xs mt-1">↑ 12% from last month</div>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
          <div className="text-2xl font-bold">524</div>
          <div className="text-green-100 text-sm">Resolved</div>
          <div className="text-green-200 text-xs mt-1">81.6% resolution rate</div>
        </div>
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-4 text-white">
          <div className="text-2xl font-bold">118</div>
          <div className="text-orange-100 text-sm">Pending</div>
          <div className="text-orange-200 text-xs mt-1">↓ 5% from last month</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-4 text-white">
          <div className="text-2xl font-bold">94%</div>
          <div className="text-purple-100 text-sm">Compliance Rate</div>
          <div className="text-purple-200 text-xs mt-1">↑ 3% improvement</div>
        </div>
      </div>
    </div>
  );
};

export default TrafficCharts;
