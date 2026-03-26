import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { issueAPI } from '../services/api';

function IssueBox() {
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchIssues();
    // Refresh issues every 30 seconds
    const interval = setInterval(fetchIssues, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await issueAPI.getActiveIssues();
      setIssues(response.data || []);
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

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const displayIssues = showAll ? issues : issues.slice(0, 3);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">🚨 Road Issues on Your Route</h3>
        <button
          onClick={() => navigate('/issues')}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          View All →
        </button>
      </div>

      {loading ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 text-sm">Loading issues...</p>
        </div>
      ) : displayIssues.length === 0 ? (
        <div className="text-center py-4">
          <div className="text-2xl mb-2">🎉</div>
          <p className="text-gray-600 text-sm">No active issues on your route!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {displayIssues.map((issue) => (
            <div
              key={issue._id}
              className={`border rounded-lg p-3 ${getSeverityColor(issue.severity)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getCategoryIcon(issue.category)}</span>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">{issue.title}</h4>
                    <p className="text-xs text-gray-600">{issue.location}</p>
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
              
              <p className="text-gray-700 text-sm mt-2">{issue.description}</p>
              
              <div className="flex justify-between items-center text-xs text-gray-500 mt-2">
                <span>{formatTime(issue.createdAt)}</span>
                <span>Reported by {issue.reportedBy}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {issues.length > 3 && !showAll && (
        <div className="text-center mt-4">
          <button
            onClick={() => setShowAll(true)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Show {issues.length - 3} more issues
          </button>
        </div>
      )}
    </div>
  );
}

export default IssueBox;
