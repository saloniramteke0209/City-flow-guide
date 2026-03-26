import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, MapPin, Navigation, Car, Bike, FootprintsIcon, Clock, Route, Layers, ZoomIn, ZoomOut, Navigation2 } from 'lucide-react';

function RoutePage() {
  const navigate = useNavigate();
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [travelMode, setTravelMode] = useState('car');
  const [isSearching, setIsSearching] = useState(false);
  const [routeData, setRouteData] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  }, []);

  const handleSearch = async () => {
    if (!startLocation || !destination) return;
    
    setIsSearching(true);
    
    // Simulate API call to get route data
    setTimeout(() => {
      const mockRoutes = [
        {
          name: 'Fastest Route',
          distance: 12.5,
          duration: '25 mins',
          traffic: 'moderate',
          coordinates: [
            [40.7128, -74.0060], // NYC (start)
            [40.7580, -73.9855], // Times Square
            [40.7831, -73.9712]  // Central Park (end)
          ]
        },
        {
          name: 'Scenic Route',
          distance: 15.2,
          duration: '35 mins',
          traffic: 'light',
          coordinates: [
            [40.7128, -74.0060], // NYC (start)
            [40.7489, -73.9680], // Empire State Building
            [40.7831, -73.9712]  // Central Park (end)
          ]
        },
        {
          name: 'Highway Route',
          distance: 18.7,
          duration: '20 mins',
          traffic: 'heavy',
          coordinates: [
            [40.7128, -74.0060], // NYC (start)
            [40.6892, -74.0445], // Liberty Island
            [40.7831, -73.9712]  // Central Park (end)
          ]
        }
      ];
      
      setRouteData(mockRoutes);
      setIsSearching(false);
    }, 1500);
  };

  const getTrafficColor = (traffic) => {
    switch (traffic) {
      case 'light': return 'bg-green-500';
      case 'moderate': return 'bg-yellow-500';
      case 'heavy': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getTravelModeIcon = (mode) => {
    switch (mode) {
      case 'car': return <Car className="w-5 h-5" />;
      case 'bike': return <Bike className="w-5 h-5" />;
      case 'walk': return <FootprintsIcon className="w-5 h-5" />;
      default: return <Car className="w-5 h-5" />;
    }
  };

  const mapCenter = userLocation ? [userLocation.lat, userLocation.lng] : [40.7128, -74.0060];

  // Simple map placeholder component
  const MapPlaceholder = () => (
    <div className="h-full bg-gray-100 rounded-lg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Route className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Interactive Map</h3>
            <p className="text-gray-500 mb-4">Enter locations to see your route</p>
            
            {routeData && (
              <div className="bg-white rounded-lg p-4 shadow-sm max-w-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Route: {routeData[selectedRoute].name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getTrafficColor(routeData[selectedRoute].traffic)} text-white`}>
                    {routeData[selectedRoute].traffic}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">Distance:</span>
                    <span className="font-medium ml-1">{routeData[selectedRoute].distance} km</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-medium ml-1">{routeData[selectedRoute].duration}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Mock route visualization */}
      {routeData && (
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            
            {/* Route line */}
            <path
              d="M 50 150 Q 200 50 350 150"
              stroke="url(#routeGradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
            
            {/* Start point */}
            <circle cx="50" cy="150" r="8" fill="#3B82F6" />
            <text x="50" y="135" textAnchor="middle" fill="#1F2937" fontSize="12" fontWeight="bold">START</text>
            
            {/* Destination point */}
            <circle cx="350" cy="150" r="8" fill="#10B981" />
            <text x="350" y="135" textAnchor="middle" fill="#1F2937" fontSize="12" fontWeight="bold">END</text>
            
            {/* Car icon */}
            <text x="200" y="80" textAnchor="middle" fontSize="24">🚗</text>
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen relative bg-gray-50">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/home')}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Route className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">Route Planner</h1>
                  <p className="text-xs text-gray-500">Find your best route</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search Section - Floating Card */}
      <div className="absolute top-20 left-4 right-4 z-10 md:left-auto md:right-4 md:w-96">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Search Route</h2>
          
          <div className="space-y-4">
            {/* Start Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPin className="w-4 h-4 inline mr-1" />
                Start Location
              </label>
              <input
                type="text"
                value={startLocation}
                onChange={(e) => setStartLocation(e.target.value)}
                placeholder="Enter starting point"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {/* Destination */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <MapPin className="w-4 h-4 inline mr-1" />
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {/* Travel Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Travel Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {['car', 'bike', 'walk'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTravelMode(mode)}
                    className={`flex items-center justify-center space-x-1 px-3 py-2 rounded-lg border transition-colors ${
                      travelMode === mode
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {getTravelModeIcon(mode)}
                    <span className="capitalize text-sm">{mode}</span>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Search Button */}
            <button
              onClick={handleSearch}
              disabled={isSearching || !startLocation || !destination}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {isSearching ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Get Route</span>
                </>
              )}
            </button>
          </div>
          
          {/* Map View Toggle */}
          <div className="mt-4 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Interactive Map View</span>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="h-screen pt-16">
        <MapPlaceholder />
      </div>

      {/* Route Info Card - Bottom */}
      {routeData && (
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-white/95 backdrop-blur-sm border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            {/* Route Tabs */}
            <div className="flex space-x-2 mb-4">
              {routeData.map((route, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedRoute(index)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedRoute === index
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {route.name}
                </button>
              ))}
            </div>
            
            {/* Route Details */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-3">
                <Route className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Distance</p>
                  <p className="font-semibold text-gray-900">{routeData[selectedRoute].distance} km</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Duration</p>
                  <p className="font-semibold text-gray-900">{routeData[selectedRoute].duration}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${getTrafficColor(routeData[selectedRoute].traffic)}`}></div>
                <div>
                  <p className="text-sm text-gray-500">Traffic</p>
                  <p className="font-semibold text-gray-900 capitalize">{routeData[selectedRoute].traffic}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                {getTravelModeIcon(travelMode)}
                <div>
                  <p className="text-sm text-gray-500">Mode</p>
                  <p className="font-semibold text-gray-900 capitalize">{travelMode}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoutePage;
