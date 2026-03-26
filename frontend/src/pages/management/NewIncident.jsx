
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  RotateCcw,
  Satellite,
  Car,
  AlertTriangle,
  Wrench,
  TrafficCone,
  CloudRain,
  Ambulance,
  Clock,
  Bell,
  Send,
  X,
  ChevronDown,
  Navigation
} from 'lucide-react';

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const NewIncident = () => {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const laneLinesRef = useRef([]);

  const [selectedLocation, setSelectedLocation] = useState('');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [incidentPin, setIncidentPin] = useState(null);
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [incidentType, setIncidentType] = useState('');

  // Chhatrapati Sambhajinagar locations
  const sambhajinagar_locations = [
    // Main Roads
    "Aurangabad Road, Sambhajinagar",
    "Jalna Road, Sambhajinagar",
    "Solapur Road, Sambhajinagar",
    "Paithan Road, Sambhajinagar",
    "Beed Bypass Road, Sambhajinagar",

    // Major Junctions
    "Kranti Chowk, Sambhajinagar",
    "Osmanpura Circle, Sambhajinagar",
    "Padegaon Junction, Sambhajinagar",
    "MIDC Waluj Junction, Sambhajinagar",
    "Garkheda Junction, Sambhajinagar",
    "Cidco Junction, Sambhajinagar",
    "TV Centre Chowk, Sambhajinagar",
    "Nirala Bazar, Sambhajinagar",
    "Gulmandi, Sambhajinagar",

    // Landmarks
    "Bibi Ka Maqbara, Sambhajinagar",
    "Dr. Babasaheb Ambedkar Marathon Chowk",
    "Prozone Mall Junction",
    "Aurangabad Railway Station",
    "MGM Hospital Junction",
    "Government Medical College Junction",

    // Areas
    "Cantonment Area, Sambhajinagar",
    "Cidco N-1, Sambhajinagar",
    "Cidco N-6, Sambhajinagar",
    "Hudco Colony, Sambhajinagar",
    "Garkheda, Sambhajinagar",
    "Waluj MIDC, Sambhajinagar",
    "Mukundwadi, Sambhajinagar",
    "Satara Parisar, Sambhajinagar"
  ];

  // Coordinates for Sambhajinagar (approximate)
  const sambhajinagar_coords = {
    "Aurangabad Road, Sambhajinagar": [19.8762, 75.3433],
    "Jalna Road, Sambhajinagar": [19.8762, 75.3433],
    "Solapur Road, Sambhajinagar": [19.8762, 75.3433],
    "Paithan Road, Sambhajinagar": [19.8762, 75.3433],
    "Beed Bypass Road, Sambhajinagar": [19.8762, 75.3433],
    "Kranti Chowk, Sambhajinagar": [19.8762, 75.3433],
    "Osmanpura Circle, Sambhajinagar": [19.8762, 75.3433],
    "Padegaon Junction, Sambhajinagar": [19.8762, 75.3433],
    "MIDC Waluj Junction, Sambhajinagar": [19.8762, 75.3433],
    "Garkheda Junction, Sambhajinagar": [19.8762, 75.3433],
    "Cidco Junction, Sambhajinagar": [19.8762, 75.3433],
    "TV Centre Chowk, Sambhajinagar": [19.8762, 75.3433],
    "Nirala Bazar, Sambhajinagar": [19.8762, 75.3433],
    "Gulmandi, Sambhajinagar": [19.8762, 75.3433],
    "Bibi Ka Maqbara, Sambhajinagar": [19.8762, 75.3433],
    "Dr. Babasaheb Ambedkar Marathon Chowk": [19.8762, 75.3433],
    "Prozone Mall Junction": [19.8762, 75.3433],
    "Aurangabad Railway Station": [19.8762, 75.3433],
    "MGM Hospital Junction": [19.8762, 75.3433],
    "Government Medical College Junction": [19.8762, 75.3433],
    "Cantonment Area, Sambhajinagar": [19.8762, 75.3433],
    "Cidco N-1, Sambhajinagar": [19.8762, 75.3433],
    "Cidco N-6, Sambhajinagar": [19.8762, 75.3433],
    "Hudco Colony, Sambhajinagar": [19.8762, 75.3433],
    "Garkheda, Sambhajinagar": [19.8762, 75.3433],
    "Waluj MIDC, Sambhajinagar": [19.8762, 75.3433],
    "Mukundwadi, Sambhajinagar": [19.8762, 75.3433],
    "Satara Parisar, Sambhajinagar": [19.8762, 75.3433]
  };

  const [severity, setSeverity] = useState('');
  const [description, setDescription] = useState('');
  const [estimatedClearance, setEstimatedClearance] = useState('30 mins');
  const [notifyCommuters, setNotifyCommuters] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSatellite, setIsSatellite] = useState(false);
  const [laneStatus, setLaneStatus] = useState({
    lane1: 'clear',
    lane2: 'clear',
    lane3: 'clear',
    lane4: 'clear'
  });

  // Incident types
  const incidentTypes = [
    { id: 'accident', icon: Car, label: 'Accident', color: 'red' },
    { id: 'roadblock', icon: AlertTriangle, label: 'Roadblock', color: 'orange' },
    { id: 'breakdown', icon: Wrench, label: 'Breakdown', color: 'yellow' },
    { id: 'signal', icon: TrafficCone, label: 'Signal Failure', color: 'blue' },
    { id: 'weather', icon: CloudRain, label: 'Weather Hazard', color: 'cyan' },
    { id: 'medical', icon: Ambulance, label: 'Medical Emergency', color: 'pink' }
  ];

  // Severity levels
  const severityLevels = [
    { id: 'critical', label: 'Critical', color: 'red', emoji: '🔴' },
    { id: 'moderate', label: 'Moderate', color: 'yellow', emoji: '🟡' },
    { id: 'minor', label: 'Minor', color: 'green', emoji: '🟢' }
  ];

  // Clearance times
  const clearanceTimes = ['15 mins', '30 mins', '1 hour', '2+ hours', 'Unknown'];

  // Initialize map
  useEffect(() => {
    if (!mapInstanceRef.current) {
      const map = L.map('map').setView([19.8762, 75.3433], 13);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      mapInstanceRef.current = map;
    }
  }, []);

  // Location search handlers
  const handleLocationInput = (value) => {
    setSelectedLocation(value);

    if (value.length > 2) {
      const filtered = sambhajinagar_locations.filter(location =>
        location.toLowerCase().includes(value.toLowerCase())
      );
      setLocationSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
    setShowSuggestions(false);

    if (mapInstanceRef.current && sambhajinagar_coords[location]) {
      const coords = sambhajinagar_coords[location];
      mapInstanceRef.current.flyTo(coords, 15);

      if (markerRef.current) {
        mapInstanceRef.current.removeLayer(markerRef.current);
      }

      const icon = L.divIcon({
        html: '<div style="background: #dc2626; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>',
        iconSize: [16, 16],
        className: ''
      });

      markerRef.current = L.marker(coords, { icon }).addTo(mapInstanceRef.current);
      setIncidentPin({
        coordinates: coords,
        location: location
      });
      setCoordinates(coords);
    }
  };

  // Map controls
  const centerOnUser = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          mapInstanceRef.current.setView([latitude, longitude], 17);
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  const resetPin = () => {
    if (markerRef.current) {
      mapInstanceRef.current.removeLayer(markerRef.current);
      markerRef.current = null;
    }
    laneLinesRef.current.forEach(line => mapInstanceRef.current.removeLayer(line));
    laneLinesRef.current = [];
    setSelectedLocation(null);
    setCoordinates(null);
    setLaneStatus({
      lane1: 'clear',
      lane2: 'clear',
      lane3: 'clear',
      lane4: 'clear'
    });
  };

  const toggleSatellite = () => {
    setIsSatellite(!isSatellite);
  };

  const toggleLaneStatus = (laneId) => {
    setLaneStatus(prev => {
      const currentStatus = prev[laneId];
      let newStatus;
      if (currentStatus === 'clear') {
        newStatus = 'slow';
      } else if (currentStatus === 'slow') {
        newStatus = 'blocked';
      } else {
        newStatus = 'clear';
      }
      return { ...prev, [laneId]: newStatus };
    });
  };

  // Calculate affected lanes
  const affectedLanes = Object.entries(laneStatus)
    .filter(([_, status]) => status !== 'clear')
    .map(([lane, _]) => lane);

  // Submit incident
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLocation || !incidentType || !severity) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('managementToken');

      const incidentData = {
        location: selectedLocation,
        coordinates: coordinates,
        type: incidentType,
        affectedLanes: affectedLanes,
        laneStatus: laneStatus,
        severity: severity,
        description: description,
        estimatedClearance: estimatedClearance,
        notifyCommuters: notifyCommuters,
        reportedBy: 'Admin',
        timestamp: new Date().toISOString()
      };

      const response = await fetch(`${API_BASE}/api/incidents`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(incidentData)
      });

      if (response.ok) {
        // Show success message and redirect
        alert('Incident reported successfully!');
        navigate('/management-home');
      } else {
        throw new Error('Failed to submit incident');
      }
    } catch (error) {
      console.error('Error submitting incident:', error);
      alert('Error submitting incident. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Main Content */}
      <div className="relative z-10 flex h-screen">
        {/* Left Side - Map (55%) */}
        <div className="w-[55%] relative">
          {/* Map Container */}
          <div id="map" className="w-full h-full" />

          {/* Floating Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2">
            <button
              onClick={centerOnUser}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-3 text-white hover:bg-white/20 transition-all"
              title="My Location"
            >
              <Navigation size={20} />
            </button>
            <button
              onClick={resetPin}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-3 text-white hover:bg-white/20 transition-all"
              title="Reset Pin"
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={toggleSatellite}
              className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-3 text-white hover:bg-white/20 transition-all"
              title="Satellite Toggle"
            >
              <Satellite size={20} />
            </button>
          </div>
        </div>

        {/* Right Side - Form (45%) */}
        <div className="w-[45%] p-6 overflow-y-auto">
          {/* Header */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 mb-6">
            <h1 className="text-2xl font-bold text-white mb-2">New Incident Report</h1>
            <p className="text-white/70">Click on the map to select incident location</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1 - Location */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <MapPin className="mr-2" size={20} />
                Location
              </h3>
              <div className="space-y-3">
                <div className="relative">
                  <label className="text-white/70 text-sm">Type location</label>
                  <input
                    type="text"
                    value={selectedLocation}
                    onChange={(e) => handleLocationInput(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    placeholder="Start typing a location in Sambhajinagar..."
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-cyan-400"
                  />

                  {/* Location suggestions dropdown */}
                  {showSuggestions && locationSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-black/90 border border-white/20 rounded-lg max-h-48 overflow-y-auto">
                      {locationSuggestions.map((location, index) => (
                        <div
                          key={index}
                          onClick={() => handleLocationSelect(location)}
                          className="px-4 py-3 text-white hover:bg-white/10 cursor-pointer border-b border-white/10 last:border-b-0"
                        >
                          <div className="flex items-center">
                            <MapPin className="mr-2" size={14} />
                            {location}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-white/70 text-sm">Selected Location</label>
                  <div className="text-white font-medium">{selectedLocation || 'No location selected'}</div>
                </div>

                <div>
                  <label className="text-white/70 text-sm">Coordinates</label>
                  <div className="text-white/70 text-sm">
                    {coordinates ? `${coordinates[0].toFixed(6)}, ${coordinates[1].toFixed(6)}` : 'Not selected'}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 - Incident Type */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Incident Type</h3>
              <div className="grid grid-cols-2 gap-3">
                {incidentTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setIncidentType(type.id)}
                      className={`p-4 rounded-xl border-2 transition-all ${incidentType === type.id
                        ? 'border-cyan-400 bg-cyan-400/20'
                        : 'border-white/20 bg-white/5 hover:border-white/40'
                        }`}
                    >
                      <Icon className={`mx-auto mb-2 ${incidentType === type.id ? 'text-cyan-400' : 'text-white/70'}`} size={24} />
                      <div className={`text-sm font-medium ${incidentType === type.id ? 'text-cyan-400' : 'text-white'}`}>
                        {type.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 3 - Lane Details */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <Car className="mr-2" size={20} />
                Lane Details
              </h3>
              <div className="space-y-3">
                {Object.entries(laneStatus).map(([laneId, status]) => (
                  <div key={laneId} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all">
                    <div>
                      <span className="text-white font-bold text-lg">Lane {laneId.replace('lane', '')}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleLaneStatus(laneId)}
                      className={`flex items-center space-x-2 px-5 py-2 rounded-lg font-semibold transition-all ${status === 'clear'
                          ? 'bg-green-500/30 border border-green-500/50 text-green-300 hover:bg-green-500/50'
                          : status === 'slow'
                            ? 'bg-yellow-500/30 border border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/50'
                            : 'bg-red-500/30 border border-red-500/50 text-red-300 hover:bg-red-500/50'
                        }`}
                    >
                      <span className="text-xl">
                        {status === 'clear' && '🟢'}
                        {status === 'slow' && '🟡'}
                        {status === 'blocked' && '🔴'}
                      </span>
                      <span className="capitalize text-sm font-bold">{status}</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-cyan-400/20 rounded-lg border border-cyan-400/30">
                <div className="text-cyan-400 font-bold text-center">
                  Affected Lanes: {affectedLanes.length}
                </div>
              </div>
            </div>

            {/* Section 4 - Severity Level */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Severity Level</h3>
              <div className="flex space-x-3">
                {severityLevels.map((level) => (
                  <button
                    key={level.id}
                    type="button"
                    onClick={() => setSeverity(level.id)}
                    className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${severity === level.id
                      ? `bg-${level.color}-500 text-white`
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                      }`}
                  >
                    <span className="mr-2">{level.emoji}</span>
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 5 - Description */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Description</h3>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the incident..."
                className="w-full h-32 p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 resize-none focus:outline-none focus:border-cyan-400"
                maxLength={500}
              />
              <div className="text-right text-white/50 text-sm mt-2">
                {description.length}/500
              </div>
            </div>

            {/* Section 6 - Additional Info */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Additional Info</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/70 text-sm block mb-2">Estimated Clearance Time</label>
                  <div className="relative">
                    <select
                      value={estimatedClearance}
                      onChange={(e) => setEstimatedClearance(e.target.value)}
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-xl text-white appearance-none focus:outline-none focus:border-cyan-400"
                    >
                      {clearanceTimes.map(time => (
                        <option key={time} value={time} className="bg-gray-800">{time}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 pointer-events-none" size={20} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Notify Commuters</div>
                    <div className="text-white/50 text-sm">Send notification to commuter app</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNotifyCommuters(!notifyCommuters)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifyCommuters ? 'bg-cyan-400' : 'bg-gray-600'
                      }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifyCommuters ? 'translate-x-6' : 'translate-x-1'
                        }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              ) : (
                <Send className="mr-2" size={20} />
              )}
              {isSubmitting ? 'Submitting...' : 'Submit Incident Report'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewIncident;