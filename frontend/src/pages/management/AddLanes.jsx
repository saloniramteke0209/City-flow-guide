import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Save,
  X,
  MapPin,
  Navigation,
  Car,
  AlertTriangle,
  Trash2,
  Edit
} from 'lucide-react';

const AddLanes = () => {
  const navigate = useNavigate();
  const [lanes, setLanes] = useState([
    {
      id: 1,
      name: 'Lane 1 - Main Street',
      type: 'traffic',
      status: 'active',
      speedLimit: '60 km/h',
      direction: 'northbound',
      capacity: 200,
      currentLoad: 145,
      restrictions: 'None'
    }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLane, setNewLane] = useState({
    name: '',
    type: 'traffic',
    speedLimit: '',
    direction: 'northbound',
    capacity: '',
    restrictions: ''
  });

  const laneTypes = ['traffic', 'bus', 'cyclist', 'pedestrian', 'emergency'];
  const directions = ['northbound', 'southbound', 'eastbound', 'westbound'];

  const handleAddLane = () => {
    if (newLane.name && newLane.speedLimit && newLane.capacity) {
      const lane = {
        id: lanes.length + 1,
        ...newLane,
        status: 'active',
        currentLoad: 0
      };
      setLanes([...lanes, lane]);
      setNewLane({
        name: '',
        type: 'traffic',
        speedLimit: '',
        direction: 'northbound',
        capacity: '',
        restrictions: ''
      });
      setShowAddForm(false);
    }
  };

  const handleDeleteLane = (id) => {
    setLanes(lanes.filter(lane => lane.id !== id));
  };

  const handleEditLane = (id) => {
    // Edit functionality can be implemented here
    console.log('Edit lane:', id);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLoadPercentage = (current, capacity) => {
    return Math.round((current / capacity) * 100);
  };

  const getLoadColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Navigation className="text-purple-600 mr-3" size={24} />
              <h1 className="text-xl font-bold text-gray-900">Traffic Lanes Management</h1>
            </div>
            <button
              onClick={() => navigate('/management-home')}
              className="text-gray-600 hover:text-gray-900"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Lane Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            <Plus size={16} className="mr-2" />
            Add New Lane
          </button>
        </div>

        {/* Add Lane Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow mb-6">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Add New Lane</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lane Name *
                  </label>
                  <input
                    type="text"
                    value={newLane.name}
                    onChange={(e) => setNewLane({...newLane, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="e.g., Lane 1 - Main Street"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lane Type *
                  </label>
                  <select
                    value={newLane.type}
                    onChange={(e) => setNewLane({...newLane, type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {laneTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Direction *
                  </label>
                  <select
                    value={newLane.direction}
                    onChange={(e) => setNewLane({...newLane, direction: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    {directions.map(dir => (
                      <option key={dir} value={dir}>{dir}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Speed Limit *
                  </label>
                  <input
                    type="text"
                    value={newLane.speedLimit}
                    onChange={(e) => setNewLane({...newLane, speedLimit: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="e.g., 60 km/h"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Capacity *
                  </label>
                  <input
                    type="number"
                    value={newLane.capacity}
                    onChange={(e) => setNewLane({...newLane, capacity: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Vehicles per hour"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Restrictions
                  </label>
                  <input
                    type="text"
                    value={newLane.restrictions}
                    onChange={(e) => setNewLane({...newLane, restrictions: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="e.g., Heavy vehicles only"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-4 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddLane}
                  className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  <Save size={16} className="mr-2" />
                  Add Lane
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lanes List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Traffic Lanes ({lanes.length})
            </h2>
          </div>

          {lanes.length === 0 ? (
            <div className="p-8 text-center">
              <Navigation className="text-gray-400 mx-auto mb-4" size={48} />
              <p className="text-gray-600">No lanes configured yet</p>
              <p className="text-gray-500 text-sm">Add your first traffic lane to get started</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Lane Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Direction
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Speed Limit
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Current Load
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {lanes.map((lane) => {
                    const loadPercentage = getLoadPercentage(lane.currentLoad, lane.capacity);
                    return (
                      <tr key={lane.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Navigation className="text-gray-400 mr-2" size={16} />
                            <span className="text-sm font-medium text-gray-900">{lane.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {lane.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {lane.direction}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {lane.speedLimit}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-1 mr-2">
                              <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                <span>{lane.currentLoad}/{lane.capacity}</span>
                                <span>{loadPercentage}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className={`h-2 rounded-full ${getLoadColor(loadPercentage)}`}
                                  style={{ width: `${loadPercentage}%` }}
                                ></div>
                              </div>
                            </div>
                            <Car className="text-gray-400" size={16} />
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lane.status)}`}>
                            {lane.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleEditLane(lane.id)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Edit"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteLane(lane.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-3 mr-4">
                <Navigation className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{lanes.length}</p>
                <p className="text-gray-600">Total Lanes</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <Car className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {lanes.reduce((sum, lane) => sum + lane.currentLoad, 0)}
                </p>
                <p className="text-gray-600">Current Load</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 rounded-full p-3 mr-4">
                <AlertTriangle className="text-yellow-600" size={24} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {lanes.filter(lane => lane.status === 'maintenance').length}
                </p>
                <p className="text-gray-600">Under Maintenance</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddLanes;
