import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  AlertTriangle, 
  Car, 
  Bike,
  Users, 
  TrendingUp, 
  TrendingDown, 
  X, 
  Plus, 
  FootprintsIcon, 
  Route, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  Navigation2,
  LocateFixed,
  RotateCcw,
  MapPinOff,
  Satellite,
  ArrowLeft,
  Search
} from 'lucide-react';
import RouteNav from './components/navbars/RouteNav';

function RoutePage() {
  const navigate = useNavigate();
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [travelMode, setTravelMode] = useState('car');
  const [isSearching, setIsSearching] = useState(false);
  const [routeData, setRouteData] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [mapType, setMapType] = useState('street');

  // Traffic signals data for Chhatrapati Sambhajinagar
  const trafficSignals = [
    { id: 'CSB001', name: 'Railway Station Signal', location: 'Chhatrapati Sambhajinagar Railway Station', status: 'operational', timer: 120, coords: [19.8762, 75.3433] },
    { id: 'CSB002', name: 'CIDCO Crossing Signal', location: 'CIDCO, Chhatrapati Sambhajinagar', status: 'operational', timer: 90, coords: [19.8667, 75.3208] },
    { id: 'CSB003', name: 'Jalna Road Signal', location: 'Jalna Road, Chhatrapati Sambhajinagar', status: 'operational', timer: 60, coords: [19.8517, 75.3639] },
    { id: 'CSB004', name: 'Kranjikar Chowk Signal', location: 'Kranjikar Chowk, Chhatrapati Sambhajinagar', status: 'maintenance', timer: 45, coords: [19.8962, 75.3224] },
    { id: 'CSB005', name: 'Station Road Signal', location: 'Station Road, Chhatrapati Sambhajinagar', status: 'operational', timer: 80, coords: [19.8890, 75.3456] },
    { id: 'CSB006', name: 'Main Market Signal', location: 'Main Market, Chhatrapati Sambhajinagar', status: 'operational', timer: 100, coords: [19.8456, 75.3789] },
    { id: 'CSB007', name: 'Civic Center Signal', location: 'Civic Center, Chhatrapati Sambhajinagar', status: 'operational', timer: 70, coords: [19.8123, 75.3567] },
    { id: 'CSB008', name: 'Hospital Area Signal', location: 'Hospital Area, Chhatrapati Sambhajinagar', status: 'operational', timer: 110, coords: [19.8234, 75.3678] },
    { id: 'CSB009', name: 'Industrial Area Signal', location: 'Industrial Area, Chhatrapati Sambhajinagar', status: 'operational', timer: 85, coords: [19.9234, 75.3123] }
  ];

  // Real-time traffic simulation
  const [liveTrafficData, setLiveTrafficData] = useState({
    congestionLevel: 'moderate',
    averageSpeed: 35,
    incidents: [
      { id: 'INC001', type: 'accident', location: 'Jalna Road', severity: 'minor', estimatedClear: '15 mins' },
      { id: 'INC002', type: 'roadwork', location: 'Kranjikar Chowk', severity: 'moderate', estimatedClear: '45 mins' }
    ],
    lastUpdated: new Date()
  });

  const [trafficPlan, setTrafficPlan] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMapLoading, setIsMapLoading] = useState(true);

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time traffic updates
  useEffect(() => {
    const trafficUpdateInterval = setInterval(() => {
      const congestionLevels = ['light', 'moderate', 'heavy'];
      const randomCongestion = congestionLevels[Math.floor(Math.random() * congestionLevels.length)];
      
      const updatedIncidents = liveTrafficData.incidents.map(incident => ({
        ...incident,
        estimatedClear: Math.max(5, parseInt(incident.estimatedClear) - 5)
      }));

      setLiveTrafficData(prev => ({
        ...prev,
        congestionLevel: randomCongestion,
        averageSpeed: randomCongestion === 'heavy' ? 20 : randomCongestion === 'moderate' ? 35 : 45,
        incidents: updatedIncidents,
        lastUpdated: new Date()
      }));
    }, 30000);

    return () => clearInterval(trafficUpdateInterval);
  }, []);

  const [startSuggestions, setStartSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [showStartSuggestions, setShowStartSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // Indian locations data
  const indianSuggestions = [
    // Maharashtra
    { name: "Pune Railway Station", coords: [18.5284, 73.8742] },
    { name: "Mumbai CST", coords: [18.9750, 72.8258] },
    { name: "Chhatrapati Sambhajinagar Railway Station", coords: [19.8762, 75.3433] },
    { name: "CIDCO, Chhatrapati Sambhajinagar", coords: [19.8667, 75.3208] },
    { name: "Jalna Road, Chhatrapati Sambhajinagar", coords: [19.8517, 75.3639] },
    { name: "Kranjikar Chowk, Chhatrapati Sambhajinagar", coords: [19.8962, 75.3224] },
    { name: "Nagpur Railway Station", coords: [21.1458, 79.0882] },
    { name: "Nashik Road", coords: [19.9975, 73.7898] },
    { name: "Bandra, Mumbai", coords: [19.0596, 72.8295] },

    // Delhi
    { name: "Connaught Place, Delhi", coords: [28.6315, 77.2167] },
    { name: "India Gate, Delhi", coords: [28.6129, 77.2295] },
    { name: "IGI Airport, Delhi", coords: [28.5562, 77.1000] },

    // Bangalore
    { name: "MG Road, Bangalore", coords: [12.9757, 77.6011] },
    { name: "Electronic City, Bangalore", coords: [12.8399, 77.6770] },
    { name: "Koramangala, Bangalore", coords: [12.9352, 77.6245] },

    // Chennai
    { name: "Chennai Central", coords: [13.0827, 80.2707] },
    { name: "T Nagar, Chennai", coords: [13.0418, 80.2341] },

    // Hyderabad
    { name: "Hitech City, Hyderabad", coords: [17.4435, 78.3772] },
    { name: "Charminar, Hyderabad", coords: [17.3616, 78.4747] },

    // Other Major Cities
    { name: "Lal Chowk, Srinagar", coords: [34.0837, 74.7973] },
    { name: "Varanasi Ghats", coords: [25.3176, 83.0130] },
    { name: "Jaipur Railway Station", coords: [26.9197, 75.7882] },
    { name: "Ahmedabad Station", coords: [23.0225, 72.5714] },
    { name: "Kolkata Howrah Bridge", coords: [22.5851, 88.3468] }
  ];

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          
          const inIndia = userLat >= 6.4627 && userLat <= 35.5133 && 
                       userLng >= 68.1097 && userLng <= 97.3953;
          
          if (inIndia) {
            setUserLocation({ lat: userLat, lng: userLng });
          } else {
            setUserLocation({ lat: 18.5204, lng: 73.8567 });
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation({ lat: 18.5204, lng: 73.8567 });
        }
      );
    } else {
      setUserLocation({ lat: 18.5204, lng: 73.8567 });
    }
  }, []);

  // Initialize Leaflet map
  useEffect(() => {
    if (typeof window !== 'undefined' && !mapInstanceRef.current) {
      import('leaflet').then((L) => {
        const mapContainer = document.getElementById('route-map');
        if (!mapContainer) {
          console.error('Map container not found');
          return;
        }
        
        try {
          const map = L.map('route-map', {
            center: userLocation ? [userLocation.lat, userLocation.lng] : [19.8762, 75.3433],
            zoom: 5,
            maxZoom: 18,
            minZoom: 4,
            maxBounds: [[6.4627, 68.1097], [35.5133, 97.3953]],
            zoomControl: false
          });

          const darkTileLayer = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19
          });

          const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, and the GIS User Community',
            maxZoom: 19
          });

          darkTileLayer.addTo(map);
          setMapType('street');

          if (userLocation) {
            const userIcon = L.divIcon({
              html: `<div class="user-location-marker"></div>`,
              className: 'user-location-div-icon',
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            });
            
            L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
              .addTo(map)
              .bindPopup(userLocation.lat === 18.5204 && userLocation.lng === 73.8567 ? 'Pune, Maharashtra' : 'Your Location');
          }

          mapInstanceRef.current = map;
          mapRef.current = map;
          setIsMapLoading(false);

          addMapControls(map, L);

          if (routeData && routeData[selectedRoute]) {
            addRouteToMap(map, L, routeData[selectedRoute]);
          }

        } catch (error) {
          console.error('Error initializing map:', error);
          setIsMapLoading(false);
        }
      }).catch(err => {
        console.error('Failed to load Leaflet:', err);
        setIsMapLoading(false);
      });
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [userLocation, routeData, selectedRoute]);

  // Add controls to map
  const addMapControls = (map, L) => {
    const zoomControl = L.control({ position: 'bottomleft' });
    zoomControl.onAdd = function(map) {
      const div = L.DomUtil.create('div');
      div.className = 'leaflet-custom-zoom';
      div.innerHTML = `
        <button onclick="zoomIn()" class="zoom-btn">+</button>
        <button onclick="zoomOut()" class="zoom-btn">-</button>
      `;
      L.DomEvent.on(div, 'click', (e) => {
        if (e.target.closest('.zoom-in')) map.zoomIn();
        else if (e.target.closest('.zoom-out')) map.zoomOut();
      });
      return div;
    };
    zoomControl.addTo(map);

    window.zoomIn = () => map.zoomIn();
    window.zoomOut = () => map.zoomOut();
    window.toggleMapType = () => {
      setMapType(prev => prev === 'street' ? 'satellite' : 'street');
    };
  };

  // Add route to map
  const addRouteToMap = (map, L, route) => {
    map.eachLayer(layer => {
      if (layer instanceof L.Polyline) map.removeLayer(layer);
    });
    
    const routeCoordinates = route.coordinates.map(coord => [coord[0], coord[1]]);
    
    L.polyline(routeCoordinates, {
      color: route.trafficColor === 'green' ? '#10b981' : 
            route.trafficColor === 'yellow' ? '#f59e0b' : '#dc2626',
      weight: 4,
      opacity: 0.8,
      smoothFactor: 1
    }).addTo(map);
    
    routeCoordinates.forEach((coord, index) => {
      const isStart = index === 0;
      const isEnd = index === routeCoordinates.length - 1;
      
      let iconHtml = '';
      if (isStart) iconHtml = '<div class="route-marker start-marker">🚩</div>';
      else if (isEnd) iconHtml = '<div class="route-marker end-marker">🏁</div>';
      
      const icon = L.divIcon({
        html: iconHtml,
        className: 'route-marker-div-icon',
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      });
      
      L.marker(coord, { icon }).addTo(map);
    });
    
    if (route.signals && Array.isArray(route.signals)) {
      route.signals.forEach(signal => {
        if (signal.status === 'operational') {
          const signalIcon = L.divIcon({
            html: `<div class="traffic-signal">🚦</div>`,
            className: 'traffic-signal-icon',
            iconSize: [20, 20],
            iconAnchor: [10, 10]
          });
          L.marker(signal.coords, { icon: signalIcon }).addTo(map);
        }
      });
    }
    
    map.fitBounds(routeCoordinates, { padding: [50, 50] });
  };

  // Filter suggestions based on input
  const filterSuggestions = (input) => {
    if (!input) return [];
    return indianSuggestions
      .filter(location => location.name.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 5);
  };

  // Handle suggestion selection
  const handleSuggestionClick = (suggestion, isStart) => {
    if (isStart) {
      setStartLocation(suggestion.name);
      setShowStartSuggestions(false);
    } else {
      setDestination(suggestion.name);
      setShowDestinationSuggestions(false);
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(suggestion.coords, 14);
    }
  };

  const handleSearch = async () => {
    if (!startLocation || !destination) return;
    
    setIsSearching(true);
    
    setTimeout(() => {
      const baseRoutes = [
        {
          name: 'Chhatrapati Sambhajinagar City Route',
          distance: 8.5,
          baseDuration: '18 mins',
          coordinates: [
            [19.8762, 75.3433],
            [19.8667, 75.3208],
            [19.8517, 75.3639]
          ]
        },
        {
          name: 'Mumbai to Chhatrapati Sambhajinagar Highway',
          distance: 325.4,
          baseDuration: '6 hrs 15 mins',
          coordinates: [
            [18.9750, 72.8258],
            [19.8762, 75.3433],
          ]
        },
        {
          name: 'Pune to Chhatrapati Sambhajinagar Express',
          distance: 235.8,
          baseDuration: '4 hrs 30 mins',
          coordinates: [
            [18.5284, 73.8742],
            [19.8962, 75.3224],
          ]
        },
        {
          name: 'Nashik to Chhatrapati Sambhajinagar Local Route',
          distance: 145.2,
          baseDuration: '3 hrs 20 mins',
          coordinates: [
            [19.9975, 73.7898],
            [19.8517, 75.3639]
          ]
        }
      ];

      const mockRoutes = baseRoutes.map(route => {
        let trafficMultiplier = 1;
        let trafficColor = 'green';
        let signals = 3;
        let signalStatus = 'Free Flow';
        
        if (liveTrafficData.congestionLevel === 'heavy') {
          trafficMultiplier = 2.5;
          trafficColor = 'red';
          signals = Math.floor(signals * 1.8);
          signalStatus = 'Heavy Congestion';
        } else if (liveTrafficData.congestionLevel === 'moderate') {
          trafficMultiplier = 1.8;
          trafficColor = 'yellow';
          signals = Math.floor(signals * 1.3);
          signalStatus = 'Moderate Traffic';
        }

        const routeIncidents = liveTrafficData.incidents.filter(incident => 
          route.name.toLowerCase().includes(incident.location.toLowerCase())
        );
        
        if (routeIncidents.length > 0) {
          trafficMultiplier *= 1.5;
          trafficColor = 'red';
          signalStatus = 'Incident Detected';
        }

        const adjustedDuration = Math.ceil(parseInt(route.baseDuration) * trafficMultiplier);
        const adjustedSignals = Math.floor(signals * trafficMultiplier);

        return {
          ...route,
          duration: `${adjustedDuration} mins`,
          traffic: liveTrafficData.congestionLevel,
          trafficColor,
          signals: adjustedSignals,
          signalStatus,
          incidents: routeIncidents
        };
      });
      
      setRouteData(mockRoutes);
      setIsSearching(false);
      
      if (mapInstanceRef.current && mockRoutes[selectedRoute]) {
        addRouteToMap(mapInstanceRef.current, window.L, mockRoutes[selectedRoute]);
      }
    }, 1500);
  };

  const getTravelModeIcon = (mode) => {
    switch (mode) {
      case 'car': return <Car className="w-5 h-5" />;
      case 'bike': return <Bike className="w-5 h-5" />;
      case 'walk': return <FootprintsIcon className="w-5 h-5" />;
      default: return <Car className="w-5 h-5" />;
    }
  };

  const swapLocations = () => {
    setStartLocation(destination);
    setDestination(startLocation);
    setRouteData(null);
    setSelectedRoute(0);
  };

  const resetRoute = () => {
    setStartLocation('');
    setDestination('');
    setRouteData(null);
    setSelectedRoute(0);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.eachLayer(layer => {
        if (layer instanceof window.L.Polyline) {
          mapInstanceRef.current.removeLayer(layer);
        }
      });
    }
  };

  const centerOnUser = () => {
    if (userLocation && mapInstanceRef.current) {
      mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 16);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Dark aerial background with overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1511792442476-0e5f76f5c6b?auto=format&fit=crop&w=2000&q=80" 
          alt="Aerial highway view"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-40"></div>
      </div>

      {/* Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/home')}
                className="p-2 text-white/80 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3">
                <h1 className="text-xl font-bold text-white">Route Planner</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Attractive Logout Button */}
              <button
                onClick={() => {
                  localStorage.clear();
                  sessionStorage.clear();
                  navigate('/login');
                }}
                className="group relative px-4 py-2 bg-gradient-to-r from-red-500 via-pink-500 to-purple-600 text-white font-semibold rounded-full hover:from-red-600 hover:via-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-500/25"
              >
                <span className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4 4m4-4H9m15 0a7 7 0 0114 0 7 7 0 0114 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12a9 9 0 019 0 9 9 0 00-18 0z" />
                  </svg>
                  <span className="text-sm">Logout</span>
                </span>
                {/* Decorative glow effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/20 to-purple-600/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              {userLocation && (
                <div className="px-3 py-1 bg-cyan-500/20 backdrop-blur-sm rounded-full border border-cyan-400/30">
                  <div className="flex items-center space-x-2">
                    <LocateFixed className="w-4 h-4 text-cyan-300" />
                    <span className="text-xs text-cyan-200">
                      {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Half Width Map */}
      <div className="flex h-screen pt-20">
        {/* Left Side - Map (50% width) */}
        <div className="w-1/2 h-full relative">
          <div 
            id="route-map" 
            className=" h-full"
            style={{ minHeight: '150vh' }}
          />
          
          {isMapLoading && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-40">
              <div className="text-white text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                <p className="text-lg">Loading map...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Overlay Search Panel */}
      <div className="fixed top-0 right-0 w-1/2 h-full p-6 overflow-y-auto bg-black/80 backdrop-blur-lg border-l border-white/20 z-30">

        {/* Search Card */}
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center">
            <Search className="w-6 h-6 mr-3" />
            Find Your <span className="text-cyan-400 ml-1">Route</span>
          </h2>
          
          <div className="space-y-4">
            {/* Start Location Input */}
            <div className="relative">
              <label className="block text-sm font-medium text-white/80 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                Start Location
              </label>
              <input
                type="text"
                value={startLocation}
                onChange={(e) => {
                  setStartLocation(e.target.value);
                  setStartSuggestions(filterSuggestions(e.target.value));
                  setShowStartSuggestions(true);
                }}
                onFocus={() => setShowStartSuggestions(true)}
                onBlur={() => setTimeout(() => setShowStartSuggestions(false), 200)}
                placeholder="Enter starting point or use current location"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-lg text-white placeholder-white/40 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
              {showStartSuggestions && startSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 z-50 backdrop-blur-md bg-black/70 border border-white/20 rounded-xl max-h-48 overflow-y-auto">
                  {startSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setStartLocation(suggestion.name);
                        setStartSuggestions([]);
                        setShowStartSuggestions(false);
                      }}
                      className="w-full px-3 py-2 bg-white/5 backdrop-blur border border-white/20 rounded-lg text-left hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-white" />
                        <span className="text-sm text-white">{suggestion.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Destination Input */}
            <div className="relative">
              <label className="block text-sm font-medium text-white/80 mb-2">
                <MapPin className="w-4 h-4 inline mr-2" />
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  setDestinationSuggestions(filterSuggestions(e.target.value));
                  setShowDestinationSuggestions(true);
                }}
                onFocus={() => setShowDestinationSuggestions(true)}
                onBlur={() => setTimeout(() => setShowDestinationSuggestions(false), 200)}
                placeholder="Enter destination"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-lg text-white placeholder-white/40 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
              {showDestinationSuggestions && destinationSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 z-50 backdrop-blur-md bg-black/70 border border-white/20 rounded-xl max-h-48 overflow-y-auto">
                  {destinationSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setDestination(suggestion.name);
                        setDestinationSuggestions([]);
                        setShowDestinationSuggestions(false);
                      }}
                      className="w-full px-3 py-2 bg-white/5 backdrop-blur border border-white/20 rounded-lg text-left hover:bg-white/10 transition-all"
                    >
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-white" />
                        <span className="text-sm text-white">{suggestion.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Travel Mode Selection */}
            <div>
              <label className="block text-sm font-medium text-white/80 mb-3">Travel Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {['car', 'bike', 'walk'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTravelMode(mode)}
                    className={`px-3 py-2 rounded-lg border transition-all flex flex-col items-center space-y-1 ${
                      travelMode === mode
                        ? 'bg-cyan-500 text-white border-cyan-500 shadow-lg'
                        : 'bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white/20'
                    }`}
                  >
                    {getTravelModeIcon(mode)}
                    <span className="text-xs capitalize">{mode}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={swapLocations}
                className="p-3 bg-white/10 backdrop-blur border border-white/20 rounded-full hover:bg-white/20 transition-all group"
                title="Swap locations"
              >
                <RotateCcw className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
              </button>
            </div>

            {/* Get Route Button */}
            <button
              onClick={handleSearch}
              disabled={isSearching || !startLocation || !destination}
              className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2 font-semibold"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Get Route</span>
                </>
              )}
            </button>
          </div>
        </div>
        {/* ↑ Search Card closes here */}

        {/* Route Info Card */}
        {routeData && (
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 animate-slide-down">
            <h3 className="text-lg font-bold text-white mb-4">Available Routes</h3>
            
            {/* Route Tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {routeData.map((route, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedRoute(index)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedRoute === index
                      ? 'bg-cyan-500 text-white'
                      : 'bg-white/10 backdrop-blur border border-white/20 text-white/80 hover:bg-white/20'
                  }`}
                >
                  Route {index + 1}
                </button>
              ))}
            </div>

            {/* Route Details */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="flex items-center space-x-3">
                  <Route className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/60">Distance</p>
                    <p className="text-xl font-bold text-white">{routeData[selectedRoute].distance} km</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-white/60">Est. time</p>
                    <p className="text-xl font-bold text-white">{routeData[selectedRoute].duration}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full flex-shrink-0 ${
                    routeData[selectedRoute].trafficColor === 'green' ? 'bg-green-500' :
                    routeData[selectedRoute].trafficColor === 'yellow' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}></div>
                  <div>
                    <p className="text-sm text-white/60">Traffic</p>
                    <p className="text-sm font-semibold capitalize text-white">{routeData[selectedRoute].traffic}</p>
                    {routeData[selectedRoute].signals && (
                      <p className="text-xs text-white/70 mt-1">
                        🚦 {routeData[selectedRoute].signals} signals
                      </p>
                    )}
                    {routeData[selectedRoute].signalStatus && (
                      <p className="text-xs text-white/70">
                        {routeData[selectedRoute].signalStatus}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Route name */}
              <p className="text-sm text-cyan-300 font-medium">{routeData[selectedRoute].name}</p>

              {/* Alternative Routes */}
              <div className="mt-4">
                <h4 className="text-sm font-medium text-white/80 mb-3">Alternative Routes</h4>
                <div className="space-y-2">
                  {routeData.map((route, index) => (
                    index !== selectedRoute && (
                      <button
                        key={index}
                        onClick={() => setSelectedRoute(index)}
                        className="w-full px-3 py-2 bg-white/5 backdrop-blur border border-white/20 rounded-lg text-left hover:bg-white/10 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1 min-w-0 pr-2">
                            <span className="text-sm text-white/90 block truncate">{route.name}</span>
                            <span className="text-xs text-white/60">
                              {route.distance} km • {route.duration}
                              {route.signals && <span className="ml-2">🚦 {route.signals}</span>}
                            </span>
                          </div>
                          <div className={`w-3 h-3 rounded-full flex-shrink-0 ${
                            route.trafficColor === 'green' ? 'bg-green-500' :
                            route.trafficColor === 'yellow' ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}></div>
                        </div>
                      </button>
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        {/* ↑ Route Info Card closes here */}

      </div>
      {/* ↑ Right Panel closes here */}

      {/* Route Navigation */}
      <RouteNav />

    </div>
    // ↑ Root div closes here
  );
}

export default RoutePage;