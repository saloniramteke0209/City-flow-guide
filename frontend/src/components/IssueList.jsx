import React, { useState, useEffect } from 'react';

function IssueList() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    category: 'all',
    severity: 'all',
    search: ''
  });

  const categories = [
    { value: 'all', label: 'All Issues' },
    { value: 'accident', label: '🚗 Accidents' },
    { value: 'construction', label: '🚧 Construction' },
    { value: 'traffic', label: '🚦 Traffic' },
    { value: 'weather', label: '🌧 Weather' },
    { value: 'roadblock', label: '🚫 Road Blocks' },
    { value: 'potholes', label: '🕳 Potholes' },
    { value: 'other', label: '⚠️ Other' }
  ];

  const severities = [
    { value: 'all', label: 'All Levels' },
    { value: 'critical', label: '🔴 Critical' },
    { value: 'high', label: '🟠 High' },
    { value: 'medium', label: '🟡 Medium' },
    { value: 'low', label: '🟢 Low' }
  ];

  useEffect(() => {
    fetchIssues();
    // Refresh issues every 30 seconds
    const interval = setInterval(fetchIssues, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchIssues = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filter.category !== 'all') queryParams.append('category', filter.category);
      if (filter.severity !== 'all') queryParams.append('severity', filter.severity);
      if (filter.search) queryParams.append('location', filter.search);

      const response = await fetch(`http://localhost:3000/api/issues/active?${queryParams.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setIssues(data.data);
      }
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'bg-red-100 text-red-800 border-red-200',
      high: 'bg-orange-100 text-orange-800 border-orange-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      low: 'bg-green-100 text-green-800 border-green-200'
    };
    return colors[severity] || colors.medium;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      accident: '🚗',
      construction: '🚧',
      traffic: '🚦',
      weather: '🌧',
      roadblock: '🚫',
      potholes: '🕳',
      other: '⚠️'
    };
    return icons[category] || '⚠️';
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const filteredIssues = issues.filter(issue => {
    const matchesCategory = filter.category === 'all' || issue.category === filter.category;
    const matchesSeverity = filter.severity === 'all' || issue.severity === filter.severity;
    const matchesSearch = !filter.search || 
      issue.location.toLowerCase().includes(filter.search.toLowerCase()) ||
      issue.title.toLowerCase().includes(filter.search.toLowerCase()) ||
      issue.description.toLowerCase().includes(filter.search.toLowerCase());
    
    return matchesCategory && matchesSeverity && matchesSearch;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">🚨 Active Road Issues</h2>
        <div className="text-sm text-gray-500">
          {filteredIssues.length} {filteredIssues.length === 1 ? 'issue' : 'issues'}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filter.category}
              onChange={(e) => setFilter(prev => ({ ...prev, category: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
            <select
              value={filter.severity}
              onChange={(e) => setFilter(prev => ({ ...prev, severity: e.target.value }))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {severities.map(sev => (
                <option key={sev.value} value={sev.value}>
                  {sev.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <input
              type="text"
              value={filter.search}
              onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
              placeholder="Search by location or description..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Issues List */}
      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading issues...</p>
        </div>
      ) : filteredIssues.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-4xl mb-4">🎉</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Issues</h3>
          <p className="text-gray-600">
            No road issues found matching your filters. Great job on road safety!
          </p>
        </div>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredIssues.map((issue) => (
            <div
              key={issue._id}
              className={`border rounded-lg p-4 ${getSeverityColor(issue.severity)}`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{getCategoryIcon(issue.category)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{issue.title}</h3>
                    <p className="text-sm text-gray-600">{issue.location}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  issue.severity === 'critical' ? 'bg-red-600 text-white' :
                  issue.severity === 'high' ? 'bg-orange-600 text-white' :
                  issue.severity === 'medium' ? 'bg-yellow-600 text-white' :
                  'bg-green-600 text-white'
                }`}>
                  {issue.severity.toUpperCase()}
                </span>
              </div>
              
              <p className="text-gray-700 mb-3">{issue.description}</p>
              
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div className="flex items-center space-x-4">
                  <span>Reported by {issue.reportedBy}</span>
                  <span>{formatTime(issue.createdAt)}</span>
                </div>
                {issue.images && issue.images.length > 0 && (
                  <span className="text-blue-600">{issue.images.length} images</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default IssueList;
