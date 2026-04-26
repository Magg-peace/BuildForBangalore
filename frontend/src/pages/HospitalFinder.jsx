import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function HospitalFinder() {
  const { t } = useLanguage();
  const [hospitals, setHospitals] = useState([]);
  const [filteredHospitals, setFilteredHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationHospitals, setNotificationHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [filterArea, setFilterArea] = useState('all');
  const [filterDistance, setFilterDistance] = useState(100);
  const [filterType, setFilterType] = useState('all');
  const [filterService, setFilterService] = useState('all');

  // Calculate distance using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(1));
  };
  const showNotificationPopup = (hospitalsFound) => {
    setNotificationHospitals(hospitalsFound);
    setShowNotification(true);
    
    // Auto-dismiss after 8 seconds, but allow manual interaction
    const timer = setTimeout(() => {
      setShowNotification(false);
    }, 8000);
    
    return () => clearTimeout(timer);
  };

  // Get user location with real-time tracking
  // Fetch hospitals using local mock data (optimized for reliability)
  const fetchNearbyHospitals = (lat, lng) => {
    setLoading(true);
    try {
      // Use mock hospitals directly for consistent results
      const mockWithDist = getMockHospitals().map(h => ({
        ...h,
        dist: calculateDistance(lat, lng, h.latitude, h.longitude)
      })).sort((a, b) => a.dist - b.dist);
      
      setHospitals(mockWithDist);
      
      // Show notification popup with hospitals found
      if (mockWithDist.length > 0) {
        showNotificationPopup(mockWithDist.slice(0, 3)); // Show top 3 in notification
      }
    } catch (err) {
      console.error('Error processing hospitals:', err);
      setHospitals([]);
    }
    setLoading(false);
  };

  // Search hospitals by city
  const searchHospitalsByCity = (city) => {
    if (!city.trim()) {
      if (userLocation) {
        fetchNearbyHospitals(userLocation.lat, userLocation.lng);
      }
      return;
    }

    setLoading(true);
    try {
      // Filter mock hospitals by city name
      const mockHospitals = getMockHospitals().filter(h => 
        h.name.toLowerCase().includes(city.toLowerCase()) ||
        h.address.toLowerCase().includes(city.toLowerCase())
      );
      
      const withDistances = mockHospitals.map(h => ({
        ...h,
        dist: userLocation ? calculateDistance(userLocation.lat, userLocation.lng, h.latitude, h.longitude) : 'N/A'
      }));
      
      if (userLocation) {
        withDistances.sort((a, b) => (typeof a.dist === 'number' ? a.dist : 999) - (typeof b.dist === 'number' ? b.dist : 999));
      }
      
      setHospitals(withDistances);
      if (withDistances.length > 0) {
        showNotificationPopup(withDistances.slice(0, 3));
      }
    } catch (err) {
      console.error('Error searching hospitals:', err);
      setHospitals([]);
    }
    setLoading(false);
  };

  // Mock hospitals for demo - Real Bangalore Hospitals
  const getMockHospitals = () => [
    // North Bangalore
    {
      id: 1,
      name: 'Fortis Hospital Bangalore',
      address: 'Bannerghatta Road, Bangalore, Karnataka 560076',
      area: 'South Bangalore',
      rating: 4.8,
      latitude: 13.0351,
      longitude: 77.6145,
      phone: '+91-80-6693-3333',
      website: 'https://www.fortisescort.in/bangalore',
      bookingUrl: 'https://www.fortisescort.in/bangalore/appointment',
      email: 'appointments@fortisescort.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Fetal Surgery', 'High-Risk Pregnancy'],
      available: true,
      timings: '24/7',
      type: 'Private',
      recommended: true
    },
    {
      id: 2,
      name: 'Apollo Hospital Bangalore',
      address: 'Bannerghatta Road, Bangalore, Karnataka 560076',
      area: 'South Bangalore',
      rating: 4.9,
      latitude: 13.0340,
      longitude: 77.6130,
      phone: '+91-80-4000-8000',
      website: 'https://www.apollohospitals.com/bangalore',
      bookingUrl: 'https://www.apollohospitals.com/bangalore/book-appointment',
      email: 'appointments.bangalore@apollohospitals.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Maternal Health', 'Pediatrics'],
      available: true,
      timings: '24/7',
      type: 'Private',
      recommended: true
    },
    {
      id: 3,
      name: 'Manipal Hospital Bangalore',
      address: 'Airport Road, Bangalore, Karnataka 560017',
      area: 'Central Bangalore',
      rating: 4.7,
      latitude: 13.1939,
      longitude: 77.7064,
      phone: '+91-80-3000-0000',
      website: 'https://www.manipalhospitals.com/bangalore',
      bookingUrl: 'https://www.manipalhospitals.com/bangalore/appointments',
      email: 'appointments@manipalhospitals.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Maternal-Fetal Medicine'],
      available: true,
      timings: '24/7',
      type: 'Private'
    },
    {
      id: 4,
      name: 'Bangalore Medical College',
      address: 'Fort, Bangalore, Karnataka 560002',
      area: 'Central Bangalore',
      rating: 4.6,
      latitude: 13.0041,
      longitude: 77.5937,
      phone: '+91-80-2267-0000',
      website: 'https://www.bmcri.org',
      bookingUrl: 'https://www.bmcri.org/appointments',
      email: 'maternity@bmcri.org',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Antenatal Care'],
      available: true,
      timings: '24/7',
      type: 'Government'
    },
    {
      id: 5,
      name: 'Sakra World Hospital',
      address: 'Devarabesanahalli, Bangalore, Karnataka 560103',
      area: 'East Bangalore',
      rating: 4.8,
      latitude: 13.0272,
      longitude: 77.6835,
      phone: '+91-80-6800-6800',
      website: 'https://www.sakrahospitals.com',
      bookingUrl: 'https://www.sakrahospitals.com/appointments',
      email: 'appointments@sakrahospitals.com',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Fetal Monitoring'],
      available: true,
      timings: '24/7',
      type: 'Private'
    },
    {
      id: 6,
      name: 'Narayana Health Whitefield',
      address: 'Whitefield, Bangalore, Karnataka 560066',
      area: 'East Bangalore',
      rating: 4.5,
      latitude: 13.0328,
      longitude: 77.7411,
      phone: '+91-80-7777-7777',
      website: 'https://www.narayanahealth.org/bangalore',
      bookingUrl: 'https://www.narayanahealth.org/bangalore/appointments',
      email: 'appointments@narayanahealth.org',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Prenatal Care'],
      available: true,
      timings: '24/7',
      type: 'Private'
    },
    {
      id: 7,
      name: 'St. John\'s Medical College Hospital',
      address: 'Sarjapur Road, Bangalore, Karnataka 560034',
      area: 'South Bangalore',
      rating: 4.7,
      latitude: 12.9716,
      longitude: 77.6412,
      phone: '+91-80-4050-1000',
      website: 'https://www.sjmch.in',
      bookingUrl: 'https://www.sjmch.in/appointments',
      email: 'appointments@sjmch.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Maternal Health'],
      available: true,
      timings: '24/7',
      type: 'Private'
    },
    {
      id: 8,
      name: 'Victoria Hospital Bangalore',
      address: 'Oorgaum Tank, Bangalore, Karnataka 560002',
      area: 'Central Bangalore',
      rating: 4.4,
      latitude: 13.0045,
      longitude: 77.5910,
      phone: '+91-80-2297-9000',
      website: 'https://www.vhbangalore.gov.in',
      bookingUrl: 'https://www.vhbangalore.gov.in/appointments',
      email: 'maternity@victoria.gov.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Emergency Care'],
      available: true,
      timings: '24/7',
      type: 'Government'
    },
    {
      id: 9,
      name: 'Motherhood Hospital',
      address: 'Kaggadaspuram, Bangalore, Karnataka 560093',
      area: 'East Bangalore',
      rating: 4.8,
      latitude: 13.0445,
      longitude: 77.6780,
      phone: '+91-80-1234-5678',
      website: 'https://www.motherhoodhospital.com',
      bookingUrl: 'https://www.motherhoodhospital.com/book-appointment',
      email: 'appointments@motherhoodhospital.com',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Women\'s Health', 'Pediatrics'],
      available: true,
      timings: '24/7',
      type: 'Private',
      recommended: true
    },
    {
      id: 10,
      name: 'Cloudnine Fertility',
      address: 'Koramangala, Bangalore, Karnataka 560034',
      area: 'South Bangalore',
      rating: 4.9,
      latitude: 12.9352,
      longitude: 77.6245,
      phone: '+91-80-2560-2560',
      website: 'https://www.cloudninefertility.com',
      bookingUrl: 'https://www.cloudninefertility.com/appointments',
      email: 'appointments@cloudninefertility.com',
      services: ['Fertility Treatment', 'IVF', 'Gynecology', 'Pregnancy Care', 'Delivery'],
      available: true,
      timings: '9:00 AM - 9:00 PM',
      type: 'Private'
    },
    {
      id: 11,
      name: 'BGS Gleneagles Global Hospital',
      address: 'Richmond Road, Bangalore, Karnataka 560025',
      area: 'North Bangalore',
      rating: 4.7,
      latitude: 13.0070,
      longitude: 77.5995,
      phone: '+91-80-4122-4122',
      website: 'https://www.bgshospital.in',
      bookingUrl: 'https://www.bgshospital.in/appointments',
      email: 'appointments@bgshospital.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'Maternal-Fetal Medicine'],
      available: true,
      timings: '24/7',
      type: 'Private'
    },
    {
      id: 12,
      name: 'Aster CMI Hospital',
      address: 'Richmond Road, Bangalore, Karnataka 560025',
      area: 'North Bangalore',
      rating: 4.6,
      latitude: 13.0080,
      longitude: 77.5970,
      phone: '+91-80-2217-8888',
      website: 'https://www.astercmi.in',
      bookingUrl: 'https://www.astercmi.in/appointments',
      email: 'appointments@astercmi.in',
      services: ['Pregnancy Care', 'Delivery', 'NICU', 'Gynecology', 'High-Risk Pregnancy'],
      available: true,
      timings: '24/7',
      type: 'Private'
    }
  ];

  useEffect(() => {
    // Get initial location and set up real-time tracking
    setLocationLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError('Using Bangalore as default location.');
      setUserLocation({ lat: 13.0050, lng: 77.5850, name: 'Bangalore (Default)' });
      setLocationLoading(false);
      return;
    }

    // Use watchPosition for real-time tracking
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const loc = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          name: `Your Location (${position.coords.accuracy.toFixed(0)}m accuracy)`,
          accuracy: position.coords.accuracy
        };
        setUserLocation(loc);
        setLocationLoading(false);
        setLocationError(null);
      },
      (error) => {
        console.error('Geolocation error:', error);
        let errorMsg = 'Location access denied.';
        if (error.code === error.PERMISSION_DENIED) {
          errorMsg = 'Location permission denied.';
        }
        setLocationError(errorMsg + ' Using Bangalore as default.');
        setUserLocation({ lat: 13.0050, lng: 77.5850, name: 'Bangalore (Default)' });
        setLocationLoading(false);
      },
      { timeout: 8000, enableHighAccuracy: true, maximumAge: 0 }
    );

    // Cleanup: stop watching position when component unmounts
    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  useEffect(() => {
    if (userLocation && !searchQuery) {
      fetchNearbyHospitals(userLocation.lat, userLocation.lng);
    }
  }, [userLocation]);

  // Apply filters to hospitals
  useEffect(() => {
    let filtered = hospitals;

    // Filter by area
    if (filterArea !== 'all') {
      filtered = filtered.filter(h => h.area === filterArea);
    }

    // Filter by distance - be lenient with distance filtering
    filtered = filtered.filter(h => {
      const dist = h.dist;
      // If distance is a number, check if it's within range
      if (typeof dist === 'number') {
        return dist <= filterDistance;
      }
      // If distance is not available, still include the hospital
      return h.area !== undefined; // Just check it has basic properties
    });

    // Filter by hospital type (Private/Government)
    if (filterType !== 'all') {
      filtered = filtered.filter(h => h.type === filterType);
    }

    // Filter by specific services (Maternity, IVF, etc.)
    if (filterService !== 'all') {
      filtered = filtered.filter(h => {
        const services = Array.isArray(h.services) ? h.services : (h.services || '').split(',');
        const servicesStr = services.map(s => typeof s === 'string' ? s.toLowerCase().trim() : s).join(' ');
        return servicesStr.includes(filterService.toLowerCase());
      });
    }

    // Sort by recommended first, then by distance
    filtered.sort((a, b) => {
      if (a.recommended && !b.recommended) return -1;
      if (!a.recommended && b.recommended) return 1;
      if (typeof a.dist === 'number' && typeof b.dist === 'number') {
        return a.dist - b.dist;
      }
      return 0;
    });

    setFilteredHospitals(filtered);
  }, [hospitals, filterArea, filterDistance, filterType, filterService]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchHospitalsByCity(searchQuery);
    } else if (userLocation) {
      fetchNearbyHospitals(userLocation.lat, userLocation.lng);
    }
  };

  const handleClear = () => {
    setSearchQuery('');
    setShowNotification(false);
    setShowMap(false);
    if (userLocation) {
      fetchNearbyHospitals(userLocation.lat, userLocation.lng);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">🏥 {t('findNearbyHospitals')}</h1>
        <p className="text-gray-600 mb-8">{t('hospitalFinderSubtitle')}</p>

        {/* Real-Time Notification Popup */}
        {showNotification && notificationHospitals.length > 0 && (
          <div className="mb-6 animate-in fade-in slide-in-from-top-5 duration-300">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-xl shadow-2xl overflow-hidden">
              <div className="p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔔</span>
                    <h2 className="text-xl font-bold">{t('foundNearbyHospitals').replace('{count}', notificationHospitals.length)}</h2>
                  </div>
                  <button
                    onClick={() => setShowNotification(false)}
                    className="text-white hover:bg-white/20 rounded-full p-2 transition"
                  >
                    ✕
                  </button>
                </div>

                {/* Quick Hospital Cards in Notification */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {notificationHospitals.map((h) => (
                    <div
                      key={h.id}
                      className="bg-white/20 backdrop-blur rounded-lg p-4 hover:bg-white/30 transition cursor-pointer"
                      onClick={() => {
                        setSelectedHospital(h);
                        setShowNotification(false);
                      }}
                    >
                      <h3 className="font-bold text-lg line-clamp-2">{h.name}</h3>
                      <div className="mt-2 space-y-1 text-sm">
                        <p className="flex items-center gap-1">
                          <span>📏</span>
                          {typeof h.dist === 'number' ? t('kmAway').replace('{distance}', h.dist) : h.dist}
                        </p>
                        <p className="flex items-center gap-1">
                          <span>⭐</span>
                          {h.rating}
                        </p>
                        <p className="flex items-center gap-1">
                          <span>📞</span>
                          <a href={`tel:${h.phone}`} className="underline hover:opacity-80">
                            {h.phone}
                          </a>
                        </p>
                        <p className="flex items-center gap-1 text-sm">
                          <span>🌐</span>
                          <a href={h.website} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80 truncate">
                            {t('visitWebsite')}
                          </a>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-center">
                  <button
                    onClick={() => setShowNotification(false)}
                    className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition"
                  >
                    {t('viewAllHospitals')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <form onSubmit={handleSearch} className="flex gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchByCity')}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition whitespace-nowrap"
            >
              🔍 {t('search')}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition whitespace-nowrap"
            >
              {t('clear')}
            </button>
          </form>

          {locationLoading && (
            <div className="mt-4 flex items-center gap-2 text-blue-600">
              <div className="animate-spin h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
              <span>{t('gettingYourLocation')}</span>
            </div>
          )}
          {!locationLoading && userLocation && (
            <div className="mt-4 p-2 bg-green-50 text-green-700 rounded text-sm">
              ✅ {t('usingLocation')} {userLocation.name}
            </div>
          )}
          {locationError && (
            <div className="mt-4 p-2 bg-yellow-50 text-yellow-700 rounded text-sm">
              ⚠️ {locationError}
            </div>
          )}
        </div>

        {/* Map Toggle Button */}
        {hospitals.length > 0 && (
          <div className="mb-6 flex gap-2">
            <button
              onClick={() => setShowMap(!showMap)}
              className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
                showMap
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              <span>🗺️</span>
              {showMap ? t('hideMap') : t('viewMap')}
            </button>
            <a
              href={`https://www.google.com/maps/search/hospitals+in+bangalore/@13.0050,77.5850,12z`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-center flex items-center justify-center gap-2"
            >
              <span>🌍</span>
              {t('openInGoogleMaps')}
            </a>
            {userLocation && (
              <a
                href={`https://www.google.com/maps/search/hospitals+in+bangalore/@${userLocation.lat},${userLocation.lng},13z`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition text-center flex items-center justify-center gap-2"
              >
                <span>📍</span>
                {t('viewFromMyLocation')}
              </a>
            )}
          </div>
        )}

        {/* Real-Time Interactive Map */}
        {showMap && hospitals.length > 0 && (
          <div className="mb-8 rounded-xl overflow-hidden shadow-2xl border-4 border-blue-500">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 font-bold flex items-center gap-2">
              <span>🗺️</span>
              {t('hospitalLocationsMap')} ({hospitals.length} {t('hospitals')})
              {userLocation && <span className="ml-auto text-sm">📍 {userLocation.name}</span>}
            </div>
            
            {/* Custom Map Canvas */}
            <div className="w-full h-[600px] relative bg-gradient-to-b from-blue-100 to-blue-50">
              {/* Map Container */}
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 1000 600"
                className="absolute inset-0"
              >
                {/* Bangalore Streets Grid */}
                <defs>
                  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e0f2fe" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="1000" height="600" fill="url(#grid)" />
                
                {/* Hospital Markers */}
                {hospitals.slice(0, 12).map((hospital, idx) => {
                  // Normalize coordinates to fit in SVG (Bangalore area: 12.8-13.3 lat, 77.4-77.8 lng)
                  const svgX = ((hospital.longitude - 77.4) / 0.4) * 1000;
                  const svgY = ((13.3 - hospital.latitude) / 0.5) * 600;
                  const isRecommended = hospital.recommended || (hospital.rating >= 4.7 && typeof hospital.dist === 'number' && hospital.dist < 5);
                  
                  return (
                    <g key={hospital.id}>
                      {/* Hospital Circle */}
                      <circle
                        cx={svgX}
                        cy={svgY}
                        r={isRecommended ? 12 : 8}
                        fill={isRecommended ? '#10b981' : '#3b82f6'}
                        stroke="white"
                        strokeWidth="2"
                        className="hover:r-4 transition cursor-pointer"
                      />
                      {/* Hospital Label */}
                      <text
                        x={svgX}
                        y={svgY + 25}
                        textAnchor="middle"
                        className="text-xs fill-gray-700 font-bold pointer-events-none"
                        fontSize="10"
                      >
                        {hospital.name.split(' ')[0]}
                      </text>
                      {/* Distance Label */}
                      {typeof hospital.dist === 'number' && (
                        <text
                          x={svgX}
                          y={svgY + 38}
                          textAnchor="middle"
                          className="text-xs fill-blue-600 pointer-events-none"
                          fontSize="9"
                        >
                          {hospital.dist.toFixed(1)}km
                        </text>
                      )}
                    </g>
                  );
                })}
                
                {/* User Location */}
                {userLocation && (
                  <g>
                    {/* User Marker */}
                    <circle
                      cx={(userLocation.lng - 77.4) / 0.4 * 1000}
                      cy={(13.3 - userLocation.lat) / 0.5 * 600}
                      r="10"
                      fill="#ef4444"
                      stroke="white"
                      strokeWidth="3"
                    />
                    {/* Accuracy Circle */}
                    {userLocation.accuracy && (
                      <circle
                        cx={(userLocation.lng - 77.4) / 0.4 * 1000}
                        cy={(13.3 - userLocation.lat) / 0.5 * 600}
                        r={(userLocation.accuracy / 10000) * 1000}
                        fill="none"
                        stroke="#fca5a5"
                        strokeWidth="1"
                        strokeDasharray="5,5"
                      />
                    )}
                    <text
                      x={(userLocation.lng - 77.4) / 0.4 * 1000}
                      y={(13.3 - userLocation.lat) / 0.5 * 600 + 30}
                      textAnchor="middle"
                      className="text-xs fill-red-700 font-bold pointer-events-none"
                      fontSize="10"
                    >
                      {t('you')}
                    </text>
                  </g>
                )}
              </svg>

              {/* Map Legend */}
              <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 text-sm">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span>{t('yourLocation')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span>{t('recommended')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span>{t('hospitals')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Hospital Markers Info */}
            <div className="bg-white p-4 border-t max-h-48 overflow-y-auto">
              <h3 className="font-bold text-gray-800 mb-3">📍 {t('hospitalLocationsMap')}:</h3>
              <div className="space-y-2 text-sm">
                {hospitals.map((h, idx) => (
                  <div
                    key={h.id}
                    className="flex items-start gap-2 p-2 hover:bg-blue-50 rounded cursor-pointer transition"
                    onClick={() => {
                      setSelectedHospital(h);
                      setShowMap(false);
                    }}
                  >
                    <span className="font-bold text-blue-600 min-w-6">{idx + 1}.</span>
                    <div className="flex-1">
                      <p className="font-semibold">{h.name}</p>
                      <p className="text-gray-600 text-xs">{h.address}</p>
                      {typeof h.dist === 'number' && (
                        <p className="text-blue-600 font-bold text-xs">📏 {h.dist} km {t('away')}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Filter Controls */}
        {hospitals.length > 0 && (
          <div className="mb-6 bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 {t('filterSortHospitals')}</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {/* Distance Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  📏 {t('distanceLabel')}: {t('upTo')} {filterDistance} km
                </label>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={filterDistance}
                  onChange={(e) => setFilterDistance(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>5 km</span>
                  <span>100 km</span>
                </div>
              </div>

              {/* Area Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  📍 {t('areaFilter')}
                </label>
                <select
                  value={filterArea}
                  onChange={(e) => setFilterArea(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">{t('allAreas')}</option>
                  <option value="North Bangalore">{t('northBangalore')}</option>
                  <option value="South Bangalore">{t('southBangalore')}</option>
                  <option value="East Bangalore">{t('eastBangalore')}</option>
                  <option value="Central Bangalore">{t('centralBangalore')}</option>
                </select>
              </div>

              {/* Hospital Type Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🏢 {t('hospitalType')}
                </label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">{t('allTypes')}</option>
                  <option value="Private">{t('privateHospitals')}</option>
                  <option value="Government">{t('governmentHospitals')}</option>
                </select>
              </div>

              {/* Service Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  🏥 {t('specializedServicesLabel')}
                </label>
                <select
                  value={filterService}
                  onChange={(e) => setFilterService(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">{t('allServices')}</option>
                  <option value="pregnancy">👶 {t('pregnancycare')}</option>
                  <option value="delivery">👶 {t('delivery')}</option>
                  <option value="ivf">🔬 {t('ivf')}</option>
                  <option value="fertility">🔬 {t('fertilitytreatment')}</option>
                  <option value="nicu">🍼 {t('nicu')}</option>
                  <option value="gynecology">👩‍⚕️ {t('gynecology')}</option>
                </select>
              </div>
            </div>

            {/* Active Filters Info */}
            <div className="mt-4 pt-4 border-t flex items-center justify-between">
              <div className="text-sm text-gray-600">
                {t('showing')} <span className="font-bold text-blue-600">{filteredHospitals.length}</span> {t('of')} <span className="font-bold">{hospitals.length}</span> {t('hospitals')}
              </div>
              <button
                onClick={() => {
                  setFilterArea('all');
                  setFilterDistance(100);
                  setFilterType('all');
                  setFilterService('all');
                }}
                className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                🔄 {t('resetFilters')}
              </button>
            </div>
          </div>
        )}

        {/* Hospitals Grid */}
        {!loading && filteredHospitals.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map((h) => {
              // Smart recommendation logic
              const isCloseBy = typeof h.dist === 'number' && h.dist < 5;
              const isHighlyRated = h.rating >= 4.7;
              const isRecommended = isCloseBy && isHighlyRated || h.recommended;
              
              return (
              <div
                key={h.id}
                className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 border-l-4 overflow-hidden cursor-pointer ${
                  isRecommended ? 'border-green-500 ring-2 ring-green-300' : 'border-blue-500'
                }`}
                onClick={() => setSelectedHospital(h)}
              >
                {/* Recommended Badge */}
                {isRecommended && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-green-400 to-green-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg z-10">
                    ✅ {t('recommended')}
                  </div>
                )}

                {/* Header */}
                <div className={`bg-gradient-to-r ${isRecommended ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-purple-600'} text-white p-4 relative`}>
                  <h2 className="text-lg font-bold line-clamp-1 pr-20">{h.name}</h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="flex items-center gap-1">
                      <span>⭐</span>
                      <span className="font-semibold">{h.rating}</span>
                    </span>
                    {typeof h.dist === 'number' && (
                      <span className={`ml-auto text-sm ${isCloseBy ? 'bg-green-300/30' : 'bg-white/20'} px-2 py-1 rounded font-semibold`}>
                        📏 {h.dist.toFixed(1)} km
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="space-y-3">
                    {/* Address */}
                    <div className="flex gap-2 text-sm">
                      <span className="text-lg">📍</span>
                      <div className="flex-1">
                        <p className="text-gray-700 font-medium">{h.address}</p>
                      </div>
                    </div>

                    {/* Phone - Prominent */}
                    <div className={`flex gap-2 text-sm p-3 rounded-lg border ${isRecommended ? 'bg-green-50 border-green-200' : 'bg-blue-50 border-blue-200'}`}>
                      <span className="text-lg">📞</span>
                      <div className="flex-1">
                        <p className="text-gray-600 text-xs">{t('callNow')}</p>
                        <a href={`tel:${h.phone}`} className={`font-bold hover:underline block ${isRecommended ? 'text-green-600' : 'text-blue-600'}`}>
                          {h.phone}
                        </a>
                      </div>
                    </div>

                    {/* Timings */}
                    <div className="flex gap-2 text-sm">
                      <span className="text-lg">🕐</span>
                      <div>
                        <p className="text-gray-700 font-medium">{h.timings}</p>
                      </div>
                    </div>

    {/* Services */}
                    <div className="flex flex-wrap gap-1">
                      {(Array.isArray(h.services) ? h.services : h.services.split(',')).slice(0, 2).map((s, i) => {
                        const serviceName = typeof s === 'string' ? s.trim() : s;
                        const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '').replace(/\-/g, '');
                        const translatedService = t(serviceKey) || serviceName;
                        return (
                          <span key={i} className={`px-2 py-1 rounded text-xs font-medium ${isRecommended ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {translatedService}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-4 pb-4 space-y-2">
                  {/* Website Link */}
                  <a
                    href={h.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`block px-3 py-2 text-white rounded-lg font-semibold transition text-center text-sm bg-purple-500 hover:bg-purple-600`}
                  >
                    🌐 {t('visitWebsite')}
                  </a>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${h.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className={`px-3 py-2 text-white rounded-lg font-semibold transition text-center text-sm ${
                        isRecommended ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-500 hover:bg-blue-600'
                      }`}
                    >
                      📞 {t('call')}
                    </a>
                    <a
                      href={h.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`px-3 py-2 text-white rounded-lg font-semibold hover:opacity-90 transition text-center text-sm ${
                        isRecommended ? 'bg-emerald-500' : 'bg-green-500'
                      }`}
                    >
                      💻 {t('book')}
                    </a>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        ) : loading ? (
          <div className="text-center py-16">
            <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">{t('findingNearbyHospitals')}</p>
          </div>
        ) : hospitals.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow">
            <p className="text-2xl text-gray-600">🏥 {t('noHospitalsFound')}</p>
            <p className="text-gray-500 mt-2">{t('enableLocationOrSearch')}</p>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow">
            <p className="text-2xl text-gray-600">🔎 {t('noMatchFilters')}</p>
            <p className="text-gray-500 mt-2">{t('tryAdjustFilters')}</p>
            <button
              onClick={() => {
                setFilterArea('all');
                setFilterDistance(100);
                setFilterType('all');
                setFilterService('all');
              }}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
            >
              🔄 {t('resetFilters')}
            </button>
          </div>
        )}
      </div>

      {/* Hospital Details Modal */}
      {selectedHospital && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedHospital(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold">{selectedHospital.name}</h2>
                  {selectedHospital.type && (
                    <span className="inline-block mt-1 px-3 py-1 bg-white/20 rounded text-sm font-semibold">🏢 {t(selectedHospital.type.toLowerCase()) || selectedHospital.type}</span>
                  )}
                  {selectedHospital.area && (
                    <span className="inline-block mt-1 ml-2 px-3 py-1 bg-white/20 rounded text-sm font-semibold">📍 {t(selectedHospital.area.toLowerCase().replace(/\s+/g, '')) || selectedHospital.area}</span>
                  )}
                  <div className="flex items-center gap-3 mt-3">
                    <span className="flex items-center gap-1">
                      <span>⭐</span>
                      <span className="font-bold">{selectedHospital.rating}</span>
                    </span>
                    {typeof selectedHospital.dist === 'number' && (
                      <span className="bg-white/20 px-3 py-1 rounded">📏 {selectedHospital.dist} km</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedHospital(null)}
                  className="text-2xl hover:bg-white/20 rounded p-2 transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Contact Section */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <h3 className="font-bold text-gray-800 mb-3">📋 {t('contactInformation')}</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-gray-600">{t('phone')}</p>
                    <a href={`tel:${selectedHospital.phone}`} className="text-blue-600 font-bold text-lg hover:underline">
                      {selectedHospital.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-600">{t('email')}</p>
                    <a href={`mailto:${selectedHospital.email}`} className="text-blue-600 hover:underline">
                      {selectedHospital.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-gray-600">{t('website')}</p>
                    <a href={selectedHospital.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      {selectedHospital.website}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">📍 {t('location')}</h3>
                <p className="text-gray-700">{selectedHospital.address}</p>
                {selectedHospital.area && (
                  <p className="text-sm text-gray-600 mt-1">📌 {t('area')}: <span className="font-semibold">{t(selectedHospital.area.toLowerCase().replace(/\s+/g, '')) || selectedHospital.area}</span></p>
                )}
                {selectedHospital.type && (
                  <p className="text-sm text-gray-600">🏢 {t('type')}: <span className="font-semibold">{t(selectedHospital.type.toLowerCase()) || selectedHospital.type}</span></p>
                )}
              </div>

              {/* Timings */}
              <div>
                <h3 className="font-bold text-gray-800 mb-2">🕐 {t('timings')}</h3>
                <p className="text-gray-700">{selectedHospital.timings}</p>
              </div>

              {/* Services */}
              <div>
                <h3 className="font-bold text-gray-800 mb-3">🏥 {t('hospitals')}</h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(selectedHospital.services) ? selectedHospital.services : selectedHospital.services.split(',')).map((s, i) => {
                    const serviceName = typeof s === 'string' ? s.trim() : s;
                    const serviceKey = serviceName.toLowerCase().replace(/\s+/g, '').replace(/\-/g, '');
                    const translatedService = t(serviceKey) || serviceName;
                    return (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {translatedService}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="sticky bottom-0 bg-gray-50 border-t p-6 flex gap-3">
              <a
                href={`tel:${selectedHospital.phone}`}
                className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition text-center text-lg"
              >
                📞 {t('callNow')}
              </a>
              <a
                href={selectedHospital.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition text-center text-lg"
              >
                💻 {t('bookAppointment')}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
