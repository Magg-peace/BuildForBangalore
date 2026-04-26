import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function EmergencyActions() {
  const { t } = useLanguage();
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    loadEmergencyData();
    getUserLocation();
  }, []);

  const loadEmergencyData = async () => {
    const savedContacts = localStorage.getItem('emergencyContacts');
    if (savedContacts) {
      try {
        setEmergencyContacts(JSON.parse(savedContacts));
      } catch (err) {
        console.error('Error loading emergency contacts:', err);
      }
    } else {
      // Default emergency contacts
      setEmergencyContacts([
        { name: 'Emergency', phone: '911/108', type: 'emergency' },
        { name: 'Local Hospital', phone: 'Add your hospital contact', type: 'hospital' },
        { name: 'Doctor', phone: 'Add your doctor contact', type: 'doctor' }
      ]);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        err => console.error('Error getting location:', err)
      );
    }
  };

  const callEmergency = (phone) => {
    if (phone && !phone.includes('Add')) {
      window.location.href = `tel:${phone.replace(/[^\d+]/g, '')}`;
    } else {
      alert('Please update this contact number first');
    }
  };

  const getDirections = () => {
    if (userLocation && nearbyHospitals.length > 0) {
      const hospital = nearbyHospitals[0];
      window.open(
        `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${hospital.lat},${hospital.lng}`,
        '_blank'
      );
    } else {
      alert('Could not find nearby hospital or location');
    }
  };

  const sendSOS = () => {
    const message = 'EMERGENCY: I need immediate medical assistance. This is an SOS message from MediNest Health App.';
    if (navigator.share) {
      navigator.share({
        title: 'Emergency SOS',
        text: message
      });
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(message);
      alert('SOS message copied to clipboard. Share it with your emergency contacts.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Critical Alert Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-3xl shadow-2xl p-8 mb-8 text-white slide-up">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
            <span className="text-5xl animate-pulse">🚨</span> {t('emergencyActions')}
          </h1>
          <p className="text-red-100">Immediate help when you need it most</p>
        </div>

        {/* Main Emergency Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Call Emergency */}
          <button
            onClick={() => callEmergency('911')}
            className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-red-500 to-red-700 text-white shadow-2xl hover:scale-105 transition-transform duration-300 slide-up"
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition"></div>
            <div className="relative text-center">
              <div className="text-6xl mb-4 group-hover:scale-125 transition-transform">📞</div>
              <h3 className="text-2xl font-bold mb-2">{t('callEmergency')}</h3>
              <p className="text-sm text-red-100 mb-4">Immediate ambulance</p>
              <div className="text-3xl font-bold">911/108</div>
            </div>
          </button>

          {/* Get Directions */}
          <button
            onClick={getDirections}
            className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-2xl hover:scale-105 transition-transform duration-300 slide-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition"></div>
            <div className="relative text-center">
              <div className="text-6xl mb-4 group-hover:scale-125 transition-transform">🗺️</div>
              <h3 className="text-2xl font-bold mb-2">{t('getEmergencyDirections')}</h3>
              <p className="text-sm text-blue-100 mb-4">Nearest hospital</p>
              <div className="text-sm font-bold">GPS Enabled</div>
            </div>
          </button>

          {/* SOS Signal */}
          <button
            onClick={sendSOS}
            className="group relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-2xl hover:scale-105 transition-transform duration-300 slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition"></div>
            <div className="relative text-center">
              <div className="text-6xl mb-4 group-hover:scale-125 transition-transform">🆘</div>
              <h3 className="text-2xl font-bold mb-2">{t('sosSignal')}</h3>
              <p className="text-sm text-orange-100 mb-4">{t('alertEmergency')}</p>
              <div className="text-sm font-bold">{t('shareAlert')}</div>
            </div>
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="text-4xl">📱</span> {t('emergencyContacts')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border-l-4 hover:shadow-lg transition-all cursor-pointer group ${
                  contact.type === 'emergency'
                    ? 'bg-red-50 border-red-500'
                    : contact.type === 'hospital'
                    ? 'bg-blue-50 border-blue-500'
                    : 'bg-green-50 border-green-500'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{contact.name}</h3>
                    <p className="text-sm text-gray-600 font-mono">{contact.phone}</p>
                  </div>
                  {contact.type === 'emergency' && <span className="text-2xl">🚨</span>}
                  {contact.type === 'hospital' && <span className="text-2xl">🏥</span>}
                  {contact.type === 'doctor' && <span className="text-2xl">👨‍⚕️</span>}
                </div>
                <button
                  onClick={() => callEmergency(contact.phone)}
                  className={`w-full py-2 rounded-lg font-semibold transition-all group-hover:scale-105 ${
                    contact.type === 'emergency'
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : contact.type === 'hospital'
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {t('callNow')}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Signs - Warning */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl shadow-xl p-8 mb-8 border-l-8 border-yellow-600 slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-yellow-900">
            <span className="text-4xl">⚠️</span> {t('emergencyWarning')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              '🩸 Heavy vaginal bleeding (soaking more than one pad per hour)',
              '🤕 Severe headache with visual changes or dizziness',
              '🫀 Chest pain or difficulty breathing',
              '🔥 High fever (>101°F / 38.3°C)',
              '💔 Severe abdominal pain or cramping',
              '👂 Ringing in ears or sudden hearing loss',
              '🚫 Loss of consciousness or seizures',
              '⏱️ Signs of preterm labor before 37 weeks',
              '🌬️ Water breaking (even if painless)',
              '🎯 Severe swelling in face, hands, or legs'
            ].map((sign, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-lg hover:bg-red-50 transition">
                <span className="text-2xl flex-shrink-0">{sign.split(' ')[0]}</span>
                <span className="text-gray-800 text-sm">{sign.substring(2)}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-red-100 border-2 border-red-500 rounded-xl">
            <p className="text-red-900 font-bold">
              ⚠️ If you experience any of these signs, DO NOT WAIT. Call emergency immediately: 911 or 108
            </p>
          </div>
        </div>

        {/* First Aid Quick Guide */}
        <div className="bg-white rounded-3xl shadow-xl p-8 slide-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <span className="text-4xl">🏥</span> {t('firstAidGuide')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'Severe Bleeding',
                steps: [
                  'Call 911/108 immediately',
                  'Lie down and keep legs elevated',
                  'Apply pressure with clean cloth',
                  'Note color and amount for medical team'
                ]
              },
              {
                title: 'Chest Pain',
                steps: [
                  'Stop all activity immediately',
                  'Call 911/108',
                  'Sit or lie down in comfortable position',
                  'Loosen tight clothing'
                ]
              },
              {
                title: 'High Fever',
                steps: [
                  'Take temperature',
                  'Drink water to stay hydrated',
                  'Cool compress on forehead',
                  'Call doctor if >101°F'
                ]
              },
              {
                title: 'Severe Headache',
                steps: [
                  'Rest in dark, quiet room',
                  'Apply cold compress',
                  'Stay hydrated',
                  'Call doctor if vision changes'
                ]
              }
            ].map((guide, idx) => (
              <div key={idx} className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border-l-4 border-blue-500">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{guide.title}</h3>
                <ol className="space-y-2">
                  {guide.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex gap-3">
                      <span className="flex-shrink-0 font-bold text-blue-600">{stepIdx + 1}.</span>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
