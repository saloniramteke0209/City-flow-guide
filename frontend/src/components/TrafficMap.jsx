import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import { Icon, LatLngBounds } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, AlertTriangle, Activity, MapPin } from 'lucide-react';

// Fix for default Leaflet icon issue
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different violation types
const createCustomIcon = (type) => {
  const iconConfig = {
    speeding: { color: '#3B82F6', icon: '🚗' },
    parking: { color: '#10B981', icon: '🅿️' },
    signal: { color: '#F59E0B', icon: '🚦' },
    accident: { color: '#EF4444', icon: '⚠️' },
    other: { color: '#6B7280', icon: '📍' }
  };

  const config = iconConfig[type] || iconConfig.other;

  return new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="12" fill="${config.color}" stroke="white" stroke-width="2"/>
        <text x="16" y="20" text-anchor="middle" fill="white" font-size="14">${config.icon}</text>
      </svg>
    `)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    shadowSize: [41, 41],
    shadowAnchor: [12, 41]
  });
};

// Map controller component for bounds and zoom
const MapController = ({ violations, selectedCity }) => {
  const map = useMap();

  useEffect(() => {
    if (violations.length > 0) {
      const bounds = new LatLngBounds(
        violations.map(v => [v.latitude, v.longitude])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [violations, map]);

  useEffect(() => {
    // Center on selected city
    const cityCoordinates = {
      'Mumbai': [19.0760, 72.8777],
      'Delhi': [28.6139, 77.2090],
      'Bangalore': [12.9716, 77.5946],
      'Pune': [18.5204, 73.8567],
      'Chennai': [13.0827, 80.2707],
      'Kolkata': [22.5726, 88.3639]
    };

    if (cityCoordinates[selectedCity]) {
      map.setView(cityCoordinates[selectedCity], 13);
    }
  }, [selectedCity, map]);

  return null;
};

const TrafficMap = ({ violations, selectedCity, onViolationClick }) => {
  const [mapCenter, setMapCenter] = useState([19.0760, 72.8777]); // Default to Mumbai
  const [mapKey, setMapKey] = useState(0); // Force re-render when needed

  // Mock violation data
  const mockViolations = [
    {
      id: 1,
      type: 'speeding',
      latitude: 19.0760,
      longitude: 72.8777,
      description: 'Speeding violation detected',
      severity: 'high',
      time: '2024-03-15 10:30:00',
      vehicleNumber: 'MH-12-AB-1234',
      fine: 2000
    },
    {
      id: 2,
      type: 'parking',
      latitude: 19.0800,
      longitude: 72.8800,
      description: 'Illegal parking detected',
      severity: 'medium',
      time: '2024-03-15 11:15:00',
      vehicleNumber: 'MH-12-XY-5678',
      fine: 500
    },
    {
      id: 3,
      type: 'signal',
      latitude: 19.0740,
      longitude: 72.8750,
      description: 'Signal jump detected',
      severity: 'high',
      time: '2024-03-15 12:00:00',
      vehicleNumber: 'MH-12-PQ-9012',
      fine: 1500
    },
    {
      id: 4,
      type: 'accident',
      latitude: 19.0780,
      longitude: 72.8785,
      description: 'Traffic violation near accident zone',
      severity: 'critical',
      time: '2024-03-15 13:30:00',
      vehicleNumber: 'MH-12-RS-3456',
      fine: 3000
    }
  ];

  const violationData = violations.length > 0 ? violations : mockViolations;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return '#DC2626';
      case 'high': return '#F59E0B';
      case 'medium': return '#3B82F6';
      case 'low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const handleViolationClick = (violation) => {
    if (onViolationClick) {
      onViolationClick(violation);
    }
  };

  return (
    <div className="h-full w-full relative">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-white rounded-lg shadow-lg p-3 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2">Violations</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Critical</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-700">High</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Medium</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700">Low</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-3 border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2">Types</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-sm">🚗</span>
              <span className="text-sm text-gray-700">Speeding</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm">🅿️</span>
              <span className="text-sm text-gray-700">Parking</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm">🚦</span>
              <span className="text-sm text-gray-700">Signal</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm">⚠️</span>
              <span className="text-sm text-gray-700">Accident</span>
            </div>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <MapContainer
        key={mapKey}
        center={mapCenter}
        zoom={13}
        className="h-full w-full"
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {/* Map Controller */}
        <MapController violations={violationData} selectedCity={selectedCity} />

        {/* Violation Markers */}
        {violationData.map((violation) => (
          <Marker
            key={violation.id}
            position={[violation.latitude, violation.longitude]}
            icon={createCustomIcon(violation.type)}
            eventHandlers={{
              click: () => handleViolationClick(violation)
            }}
          >
            <Popup>
              <div className="p-3 min-w-[200px]">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">Violation #{violation.id}</h4>
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getSeverityColor(violation.severity) }}
                  ></div>
                </div>
                
                <p className="text-sm text-gray-700 mb-2">{violation.description}</p>
                
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Type:</span>
                    <span className="font-medium capitalize">{violation.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Vehicle:</span>
                    <span className="font-medium">{violation.vehicleNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-medium">{violation.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Fine:</span>
                    <span className="font-medium text-red-600">₹{violation.fine}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleViolationClick(violation)}
                  className="mt-3 w-full bg-blue-500 text-white text-sm py-2 px-3 rounded hover:bg-blue-600 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Critical violation zones (circles) */}
        {violationData
          .filter(v => v.severity === 'critical')
          .map((violation) => (
            <Circle
              key={`circle-${violation.id}`}
              center={[violation.latitude, violation.longitude]}
              radius={500}
              pathOptions={{
                color: '#DC2626',
                fillColor: '#DC2626',
                fillOpacity: 0.2,
                weight: 2
              }}
            />
          ))}
      </MapContainer>
    </div>
  );
};

export default TrafficMap;
