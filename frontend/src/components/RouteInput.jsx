import React, { useState } from 'react';

function RouteInput({ onRouteData, onDistance }) {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [vehicleType, setVehicleType] = useState('4-wheeler');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleOriginChange = (e) => {
    const value = e.target.value;
    setOrigin(value);
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
    // Clear error when user starts typing
    if (error) setError('');
  };

  const geocodeAddress = async (address) => {
    const mockCoords = {
      // Maharashtra Cities
      'Chhatrapati Sambhaji Nagar': [21.8767, 80.9449],
      'Pune': [18.5204, 73.8567],
      'Nashik': [19.9975, 73.7898],
      'Aurangabad': [19.8762, 75.3433],
      'Nagpur': [21.1458, 79.0882],
      'Solapur': [17.6599, 75.9064],
      'Kolhapur': [16.7050, 74.2433],
      'Sangli': [16.8524, 74.5815],
      'Latur': [18.4087, 76.5604],
      'Ahmednagar': [19.0948, 77.3423],
      
      // Mumbai Locations
      'Bandra, Mumbai': [19.0596, 72.8295],
      'Andheri, Mumbai': [19.1199, 72.8464],
      'Dadar, Mumbai': [19.0170, 72.8428],
      'Churchgate, Mumbai': [18.9330, 72.8266],
      'Bandra': [19.0596, 72.8295],
      'Andheri': [19.1199, 72.8464],
      'Dadar': [19.0170, 72.8428],
      'Churchgate': [18.9330, 72.8266],
      'Mumbai': [19.0760, 72.8777],
      
      // Other Major Cities
      'Delhi': [28.7041, 77.1025],
      'Bangalore': [12.9716, 77.5946],
      'Hyderabad': [17.3850, 78.4867],
      'Chennai': [13.0827, 80.2707],
      'Kolkata': [22.5726, 88.3639],
      'Jaipur': [26.9124, 75.7873],
      'Lucknow': [26.8467, 80.9462],
      'Indore': [22.7196, 75.8577],
      'Bhopal': [23.2599, 77.4126],
      'Chandigarh': [30.7333, 76.7794],
      'Surat': [21.1702, 72.8311],
      'Vadodara': [22.3072, 73.1812],
      'Agra': [27.1767, 78.0081],
      'Varanasi': [25.3176, 82.9739],
      'Kanpur': [26.4499, 80.3319],
      'Nagpur (Maharashtra)': [21.1458, 79.0882],
      'Goa': [15.4909, 73.8278],
      'Coimbatore': [11.0168, 76.9558],
      'Kochi': [9.9312, 76.2673],
      'Thiruvananthapuram': [8.5241, 76.9366],
      'Mysore': [12.2958, 76.6394],
      'Tirupur': [11.1085, 78.6569],
      'Salem': [11.6643, 78.1460],
      'Trichy': [10.7905, 78.7047],
      'Vijayawada': [16.5062, 80.6480],
      'Guntur': [16.3067, 80.4365],
      'Nellore': [14.4426, 79.9865],
      'Kurnool': [15.8281, 78.0373],
      'Anantapur': [14.6799, 77.5999],
      'Kadapa': [14.4760, 78.8234],
      'Kakinada': [16.9891, 82.2477],
      'Rajahmundry': [16.9911, 81.7738],
      'Nizamabad': [18.6725, 78.0941],
      'Karimnagar': [18.4386, 79.1285],
      'Ramagundam': [16.8265, 78.4169],
      'Mahabubnagar': [17.1855, 78.0539],
      'Medak': [18.0341, 78.2695],
      'Siddipet': [17.3840, 78.8567],
      'Warangal': [18.0000, 79.5833],
      'Khammam': [17.2473, 80.1514],
      'Bhadrachalam': [17.6497, 79.1456],
      'Nalgonda': [17.0583, 79.2677],
      'Miryalaguda': [16.8650, 78.8895],
      'Suryapet': [15.6131, 79.7590],
      'Ongole': [15.5058, 80.0494],
      'Narsaraopet': [15.6667, 79.8167],
      'Markapur': [15.7333, 79.2775],
      'Guntur (AP)': [16.3067, 80.4365],
      'Amaravati': [20.5375, 78.9619],
      'Shirdi': [19.7680, 74.3818],
      'Tirupati': [13.6586, 79.4191],
      'Sholapur': [17.6807, 75.9064]
    };
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const coords = mockCoords[address] || [21.8767 + Math.random() * 0.1, 80.9449 + Math.random() * 0.1];
        resolve(coords);
      }, 500);
    });
  };

  const calculateRoute = async () => {
    if (!origin.trim() || !destination.trim()) {
      setError('Please enter both origin and destination');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('Calculating route from', origin, 'to', destination);
      
      const [originLat, originLng] = await geocodeAddress(origin);
      const [destLat, destLng] = await geocodeAddress(destination);

      console.log('Coordinates:', { origin: [originLat, originLng], destination: [destLat, destLng] });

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
        origin: origin.trim(),
        destination: destination.trim(),
        vehicleType,
        originCoords: [originLat, originLng],
        destCoords: [destLat, destLng]
      };

      console.log('Route data calculated:', routeData);

      // Pass data to parent components
      if (onRouteData && typeof onRouteData === 'function') {
        onRouteData(routeData);
      }
      if (onDistance && typeof onDistance === 'function') {
        onDistance(originLat, originLng, destLat, destLng);
      }

    } catch (err) {
      console.error('Route calculation error:', err);
      setError('Failed to calculate route. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      calculateRoute();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          From <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={origin}
          onChange={handleOriginChange}
          onKeyPress={handleKeyPress}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            error && !origin.trim() ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter starting location (e.g., Chhatrapati Sambhaji Nagar)"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          To <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={destination}
          onChange={handleDestinationChange}
          onKeyPress={handleKeyPress}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
            error && !destination.trim() ? 'border-red-300' : 'border-gray-300'
          }`}
          placeholder="Enter destination (e.g., Pune, Delhi, Bangalore)"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setVehicleType('2-wheeler')}
            disabled={loading}
            className={`p-3 rounded-lg border-2 transition-all ${
              vehicleType === '2-wheeler' 
                ? 'border-blue-500 bg-blue-50 text-blue-700' 
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            🏍️ 2-Wheeler
          </button>
          <button
            onClick={() => setVehicleType('4-wheeler')}
            disabled={loading}
            className={`p-3 rounded-lg border-2 transition-all ${
              vehicleType === '4-wheeler' 
                ? 'border-blue-500 bg-blue-50 text-blue-700' 
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            🚗 4-Wheeler
          </button>
        </div>
      </div>

      <button
        onClick={calculateRoute}
        disabled={loading || !origin.trim() || !destination.trim()}
        className={`w-full py-3 rounded-lg font-medium transition-all ${
          loading || !origin.trim() || !destination.trim()
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white'
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Calculating...
          </span>
        ) : (
          '🚀 Calculate Route'
        )}
      </button>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <div className="flex items-center">
            <span className="mr-2">⚠️</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
        <p className="font-medium mb-1">💡 Popular Routes:</p>
        <div className="grid grid-cols-1 gap-2">
          <div>
            <p className="font-medium text-gray-700 mb-1">🏛️ Maharashtra Cities:</p>
            <ul className="space-y-1 text-xs">
              <li>• Chhatrapati Sambhaji Nagar → Pune</li>
              <li>• Nashik → Aurangabad</li>
              <li>• Nagpur → Solapur</li>
              <li>• Kolhapur → Sangli</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-700 mb-1">🌆 Major Cities:</p>
            <ul className="space-y-1 text-xs">
              <li>• Mumbai → Delhi</li>
              <li>• Bangalore → Hyderabad</li>
              <li>• Chennai → Kolkata</li>
              <li>• Pune → Goa</li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-gray-700 mb-1">🗺️ Local Mumbai:</p>
            <ul className="space-y-1 text-xs">
              <li>• Bandra → Andheri</li>
              <li>• Dadar → Churchgate</li>
              <li>• Andheri → Bandra</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RouteInput;
