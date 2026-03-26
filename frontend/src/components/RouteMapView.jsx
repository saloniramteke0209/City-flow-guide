import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function RouteMapView({ routeData }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const [mapCenter] = useState([21.8767, 80.9449]); // Chhatrapati Sambhaji Nagar
  const [isMapReady, setIsMapReady] = useState(false);

  useEffect(() => {
    // Delay map initialization to ensure DOM is ready
    const timer = setTimeout(() => {
      initializeMap();
    }, 100);
    
    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const initializeMap = () => {
    try {
      // Check if map container exists
      if (!mapRef.current) {
        console.error('Map container not found');
        return;
      }

      // Check if map already exists
      if (mapInstanceRef.current) {
        console.log('Map already exists');
        return;
      }

      console.log('Initializing map...');
      
      // Create map with proper configuration
      const map = L.map(mapRef.current, {
        center: mapCenter,
        zoom: 12,
        zoomControl: true,
        attributionControl: true
      });

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        minZoom: 5,
        tileSize: 256,
        detectRetina: true
      }).addTo(map);

      mapInstanceRef.current = map;
      setIsMapReady(true);
      console.log('✅ Map initialized successfully');

      // Force map to render properly
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 200);

    } catch (error) {
      console.error('Map initialization error:', error);
    }
  };

  const clearMarkers = () => {
    if (mapInstanceRef.current && markersRef.current.length > 0) {
      markersRef.current.forEach(marker => {
        mapInstanceRef.current.removeLayer(marker);
      });
      markersRef.current = [];
    }
  };

  const addMarker = (coords, title, type) => {
    if (!mapInstanceRef.current) return;

    const color = type === 'origin' ? '#22c55e' : '#ef4444';
    const marker = L.circleMarker(coords, {
      radius: 8,
      fillColor: color,
      color: '#ffffff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.9
    }).addTo(mapInstanceRef.current);

    marker.bindPopup(`<strong>${title}</strong>`);
    markersRef.current.push(marker);
    return marker;
  };

  const drawRoute = (originCoords, destCoords) => {
    if (!mapInstanceRef.current) return;

    const routeLine = L.polyline([originCoords, destCoords], {
      color: '#3b82f6',
      weight: 4,
      opacity: 0.8,
      smoothFactor: 1
    }).addTo(mapInstanceRef.current);

    markersRef.current.push(routeLine);
    
    // Fit map to show both markers
    const bounds = L.latLngBounds([originCoords, destCoords]);
    mapInstanceRef.current.fitBounds(bounds, { 
      padding: [50, 50],
      maxZoom: 15 
    });
  };

  const displayRoute = (data) => {
    if (!data || !data.originCoords || !data.destCoords) {
      console.log('Invalid route data:', data);
      return;
    }

    try {
      clearMarkers();
      
      // Add markers
      addMarker(data.originCoords, data.origin, 'origin');
      addMarker(data.destCoords, data.destination, 'destination');
      
      // Draw route line
      drawRoute(data.originCoords, data.destCoords);
      
      console.log('✅ Route displayed successfully');
    } catch (error) {
      console.error('Error displaying route:', error);
    }
  };

  // Update map when route data changes
  useEffect(() => {
    if (routeData && isMapReady && mapInstanceRef.current) {
      displayRoute(routeData);
    }
  }, [routeData, isMapReady]);

  return (
    <div className="w-full h-full relative">
      <div 
        ref={mapRef} 
        className="w-full h-full border-2 border-gray-300 rounded-lg"
        style={{ 
          backgroundColor: '#f8f9fa',
          minHeight: '400px'
        }}
      />
      
      {!isMapReady && (
        <div className="absolute inset-0 bg-gray-100 bg-opacity-90 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-3"></div>
            <p className="text-gray-600 text-sm">Loading map...</p>
          </div>
        </div>
      )}
      
      {isMapReady && !routeData && (
        <div className="absolute top-4 left-4 bg-white bg-opacity-90 px-3 py-2 rounded-lg shadow-md z-10">
          <p className="text-gray-600 text-sm">🗺️ Enter route details to see map</p>
        </div>
      )}
    </div>
  );
}

export default RouteMapView;
