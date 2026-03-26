import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const SignalLog = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('24h');
  const [currentPage, setCurrentPage] = useState(1);
  const [exporting, setExporting] = useState(false);

  const logsPerPage = 20;

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    filterLogs();
  }, [logs, filter]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/signals/log');
      setLogs(response.data);
    } catch (error) {
      console.error('Error fetching signal log:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterLogs = () => {
    const now = new Date();
    let filterTime;

    switch (filter) {
      case '1h':
        filterTime = new Date(now.getTime() - 60 * 60 * 1000);
        break;
      case '6h':
        filterTime = new Date(now.getTime() - 6 * 60 * 60 * 1000);
        break;
      case '24h':
        filterTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      default:
        filterTime = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    }

    const filtered = logs.filter(log => new Date(log.timestamp) >= filterTime);
    setFilteredLogs(filtered);
    setCurrentPage(1);
  };

  const exportToCSV = () => {
    setExporting(true);
    
    try {
      // Create CSV content
      const headers = ['Signal Name', 'Action', 'Done By', 'Time', 'Reason'];
      const csvContent = [
        headers.join(','),
        ...filteredLogs.map(log => [
          `"${log.signalName}"`,
          `"${log.action}"`,
          `"${log.doneBy}"`,
          `"${formatDateTime(log.timestamp)}"`,
          `"${log.reason || 'N/A'}"`
        ].join(','))
      ].join('\n');

      // Create blob and download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `signal-log-${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error exporting CSV:', error);
    } finally {
      setExporting(false);
    }
  };

  const formatDateTime = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  const getActionColor = (action) => {
    switch (action.toLowerCase()) {
      case 'enabled':
        return 'text-green-400';
      case 'disabled':
        return 'text-red-400';
      case 'priority mode':
        return 'text-cyan-400';
      case 'manual override':
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  const getActionIcon = (action) => {
    switch (action.toLowerCase()) {
      case 'enabled':
        return '✅';
      case 'disabled':
        return '❌';
      case 'priority mode':
        return '🚨';
      case 'manual override':
        return '👤';
      default:
        return '📝';
    }
  };

  // Pagination
  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-cyan-400">📝 Signal Override Log</h2>
        <button
          onClick={exportToCSV}
          disabled={exporting || filteredLogs.length === 0}
          className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {exporting ? 'Exporting...' : '📥 Export CSV'}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-300">Time Period:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-400"
          >
            <option value="1h">Last 1 hour</option>
            <option value="6h">Last 6 hours</option>
            <option value="24h">Last 24 hours</option>
          </select>
        </div>
        
        <div className="text-sm text-gray-400">
          {filteredLogs.length} entries found
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden">
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
            <p className="text-gray-400 mt-2">Loading signal log...</p>
          </div>
        ) : filteredLogs.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No signal changes in this period
          </div>
        ) : (
          <>
            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 pb-3 border-b border-white/10 text-sm font-semibold text-gray-300">
              <div>Signal Name</div>
              <div>Action</div>
              <div>Done By</div>
              <div>Time</div>
            </div>

            {/* Table Body */}
            <div className="max-h-96 overflow-y-auto">
              {currentLogs.map((log, index) => (
                <div
                  key={log.id || index}
                  className={`grid grid-cols-4 gap-4 py-3 text-sm ${
                    index % 2 === 0 ? 'bg-white/5' : 'bg-transparent'
                  } hover:bg-white/10 transition-colors`}
                >
                  <div className="text-white font-medium">
                    {log.signalName}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span>{getActionIcon(log.action)}</span>
                    <span className={getActionColor(log.action)}>
                      {log.action}
                    </span>
                  </div>
                  
                  <div className="text-gray-300">
                    {log.doneBy}
                  </div>
                  
                  <div className="text-gray-400">
                    {formatTime(log.timestamp)}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center pt-4 border-t border-white/10 mt-4">
                <div className="text-sm text-gray-400">
                  Showing {indexOfFirstLog + 1} to {Math.min(indexOfLastLog, filteredLogs.length)} of {filteredLogs.length}
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 bg-white/10 border border-white/20 rounded text-white text-sm hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  <span className="px-3 py-1 text-white text-sm">
                    {currentPage} / {totalPages}
                  </span>
                  
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 bg-white/10 border border-white/20 rounded text-white text-sm hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Reason Details (shown on hover or click) */}
      {currentLogs.some(log => log.reason) && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="text-xs text-gray-400">
            💡 Tip: Some entries have additional reason details. Hover over rows to see more information.
          </div>
        </div>
      )}
    </div>
  );
};
