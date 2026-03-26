import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function Map({ onRouteData, onDistance, routeData }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicleType, setVehicleType] = useState('4-wheeler');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mapCenter] = useState([19.0760, 72.8777]);

  useEffect(() => {
    initializeMap();
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, []);

  const initializeMap = () => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      const map = L.map(mapRef.current).setView(mapCenter, 12);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map);

      mapInstanceRef.current = map;
      console.log('✅ Map created successfully');
    } catch (error) {
      console.error('Map error:', error);
      setError('Map loading failed: ' + error.message);
    }
  };

  const handleOriginChange = (e) => {
    const value = e.target.value;
    setOrigin(value);
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
  };

  const geocodeAddress = async (address) => {
    const mockCoords = {
      'Bandra, Mumbai': [19.0596, 72.8295],
      'Andheri, Mumbai': [19.1199, 72.8464],
      'Dadar, Mumbai': [19.0170, 72.8428],
      'Churchgate, Mumbai': [18.9330, 72.8266],
      'Chhatrapati Sambhaji Nagar': [21.8767, 80.9449],
      'Bandra': [19.0596, 72.8295],
      'Andheri': [19.1199, 72.8464],
      'Dadar': [19.0170, 72.8428],
      'Churchgate': [18.9330, 72.8266]
    };
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const coords = mockCoords[address] || [19.0760 + Math.random() * 0.1, 72.8777 + Math.random() * 0.1];
        resolve(coords);
      }, 300);
    });
  };

  const addSimpleMarker = (coords, title, type) => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current.removeLayer(marker);
    });
    markersRef.current = [];

    const color = type === 'origin' ? '#22c55e' : '#ef4444';
    const circleMarker = L.circleMarker(coords, {
      radius: 8,
      fillColor: color,
      color: '#ffffff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    }).addTo(mapInstanceRef.current);

    circleMarker.bindPopup(`<strong>${title}</strong>`);
    markersRef.current.push(circleMarker);
  };

  const drawSimpleRoute = (originCoords, destCoords) => {
    if (!mapInstanceRef.current) return;

    // Remove existing route lines
    markersRef.current.forEach(marker => {
      if (marker instanceof L.Polyline) {
        mapInstanceRef.current.removeLayer(marker);
      }
    });

    const routeLine = L.polyline([originCoords, destCoords], {
      color: '#3b82f6',
      weight: 4,
      opacity: 0.8
    }).addTo(mapInstanceRef.current);

    markersRef.current.push(routeLine);
    
    const bounds = L.latLngBounds([originCoords, destCoords]);
    mapInstanceRef.current.fitBounds(bounds, { padding: [20, 20] });
  };

  const calculateRoute = async () => {
    if (!origin || !destination) {
      setError('Please enter both locations');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const [originLat, originLng] = await geocodeAddress(origin);
      const [destLat, destLng] = await geocodeAddress(destination);

      addSimpleMarker([originLat, originLng], origin, 'origin');
      addSimpleMarker([destLat, destLng], destination, 'destination');
      drawSimpleRoute([originLat, originLng], [destLat, destLng]);

      // Calculate distance using Haversine formula
      const R = 6371; // Earth's radius in km
      const dLat = ((destLat - originLat) * Math.PI) / 180;
      const dLon = ((destLng - originLng) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((originLat * Math.PI) / 180) *
          Math.cos((destLat * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = R * c;

      const time = Math.round(distance * 3); // Rough time estimate

      const routeData = {
        distance: `${distance.toFixed(1)} km`,
        duration: `${time} min`,
        durationInTraffic: `${Math.round(time * 1.2)} min`,
        origin,
        destination,
        vehicleType
      };

      // Pass data to parent components
      if (onRouteData) {
        onRouteData(routeData);
      }
      if (onDistance) {
        onDistance(originLat, originLng, destLat, destLng);
      }

    } catch (err) {
      console.error('Route error:', err);
      setError('Route calculation failed');
    } finally {
      setLoading(false);
    }
  };

  // If this is the map view component (right side), just show the map
  if (routeData && !onRouteData) {
    return (
      <div className="w-full h-full relative">
        <div 
          ref={mapRef} 
          className="w-full h-full border-2 border-gray-300"
          style={{ backgroundColor: '#f0f0f0' }}
        />
        {loading && (
          <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center z-10">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Calculating route...</p>
            </div>
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-4 right-4 bg-red-100 border border-red-300 text-red-700 px-4 py-2 rounded-lg z-10">
            {error}
          </div>
        )}
      </div>
    );
  }

  // If this is the input component (left side), show the form
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
        <input
          type="text"
          value={origin}
          onChange={handleOriginChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Enter starting location"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
        <input
          type="text"
          value={destination}
          onChange={handleDestinationChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Enter destination"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setVehicleType('2-wheeler')}
            className={`p-3 rounded-lg border-2 ${
              vehicleType === '2-wheeler' 
                ? 'border-blue-500 bg-blue-50 text-blue-700' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            🏍️ 2-Wheeler
          </button>
          <button
            onClick={() => setVehicleType('4-wheeler')}
            className={`p-3 rounded-lg border-2 ${
              vehicleType === '4-wheeler' 
                ? 'border-blue-500 bg-blue-50 text-blue-700' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            🚗 4-Wheeler
          </button>
        </div>
      </div>

      <button
        onClick={calculateRoute}
        disabled={loading || !origin || !destination}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Calculating...' : '🚀 Calculate Route'}
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
    </div>
  );
}

export default Map;
