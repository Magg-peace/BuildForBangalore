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
        { name: 'Emergency Services', phone: '108', type: 'emergency' },
        { name: 'ASHA Worker', phone: '7019882423', type: 'asha' },
        { name: 'Police Help', phone: '100', type: 'emergency' },
        { name: 'Women Helpline', phone: '1091', type: 'emergency' }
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
    if (userLocation) {
      window.open(
        `https://www.google.com/maps/search/hospital/@${userLocation.lat},${userLocation.lng},14z`,
        '_blank'
      );
    } else {
      window.open(`https://www.google.com/maps/search/hospital+near+me`, '_blank');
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
    <div className="min-h-screen bg-[#fef2f2] pb-20 font-sans">
      <div className="max-w-4xl mx-auto px-6 pt-10">
        {/* Critical Alert Header */}
        <div className="bg-gradient-to-br from-red-600 to-rose-700 rounded-[3rem] shadow-2xl p-10 mb-10 text-white relative overflow-hidden animate-slide-down">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-4xl animate-pulse shadow-lg">🚨</div>
              <h1 className="text-4xl font-black tracking-tight uppercase">
                {t('emergencyActions')}
              </h1>
            </div>
            <p className="text-red-100 font-bold text-lg">{t('immediateHelp')}</p>
          </div>
        </div>

        {/* Main Emergency Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Call Emergency */}
          <button
            onClick={() => callEmergency('108')}
            className="group relative overflow-hidden rounded-[2.5rem] p-8 bg-white border-2 border-red-100 text-slate-900 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-slide-up"
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 group-hover:rotate-12 transition-transform">📞</div>
              <h3 className="text-xl font-black mb-2 uppercase tracking-tight">{t('callEmergency')}</h3>
              <p className="text-xs text-slate-400 font-bold mb-6 uppercase tracking-widest">{t('immediateAmbulance')}</p>
              <div className="text-3xl font-black text-red-600 tracking-tighter">108 / 112</div>
            </div>
          </button>

          {/* Get Directions */}
          <button
            onClick={getDirections}
            className="group relative overflow-hidden rounded-[2.5rem] p-8 bg-white border-2 border-blue-100 text-slate-900 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-slide-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 group-hover:rotate-12 transition-transform">🗺️</div>
              <h3 className="text-xl font-black mb-2 uppercase tracking-tight">{t('getEmergencyDirections')}</h3>
              <p className="text-xs text-slate-400 font-bold mb-6 uppercase tracking-widest">{t('nearestHospital')}</p>
              <div className="text-[10px] font-black bg-blue-600 text-white px-4 py-2 rounded-full inline-block shadow-lg shadow-blue-100 uppercase tracking-[0.2em]">
                {t('gpsEnabled')}
              </div>
            </div>
          </button>

          {/* SOS Signal */}
          <button
            onClick={sendSOS}
            className="group relative overflow-hidden rounded-[2.5rem] p-8 bg-white border-2 border-amber-100 text-slate-900 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 animate-slide-up"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-6 group-hover:rotate-12 transition-transform">🆘</div>
              <h3 className="text-xl font-black mb-2 uppercase tracking-tight">{t('sosSignal')}</h3>
              <p className="text-xs text-slate-400 font-bold mb-6 uppercase tracking-widest">{t('alertEmergency')}</p>
              <div className="text-[10px] font-black bg-amber-500 text-white px-4 py-2 rounded-full inline-block shadow-lg shadow-amber-100 uppercase tracking-[0.2em]">
                {t('shareAlert')}
              </div>
            </div>
          </button>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-[3rem] shadow-xl p-10 mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tight">
            <span className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">📱</span> 
            {t('emergencyContacts')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {emergencyContacts.map((contact, idx) => (
              <div
                key={idx}
                className="p-6 rounded-[2rem] bg-slate-50 border-2 border-slate-100 hover:border-red-200 transition-all group flex items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-slate-100">
                    {contact.type === 'emergency' ? '🚨' : contact.type === 'hospital' ? '🏥' : '👨‍⚕️'}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900">{contact.name}</h3>
                    <p className="text-xs font-black text-red-600 tracking-wider mt-1">{contact.phone}</p>
                  </div>
                </div>
                <button
                  onClick={() => callEmergency(contact.phone)}
                  className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-red-100 hover:scale-110 active:scale-95 transition-all"
                >
                  📞
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Signs - Warning */}
        <div className="bg-white rounded-[3rem] shadow-xl p-10 mb-10 border-l-[12px] border-amber-500 animate-slide-up relative overflow-hidden" style={{ animationDelay: '0.4s' }}>
          <div className="absolute right-0 top-0 w-64 h-64 bg-amber-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-0"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-black text-amber-900 mb-8 flex items-center gap-4 uppercase tracking-tight">
              <span className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">⚠️</span> 
              {t('emergencyWarning')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: '🩸', label: t('heavyBleeding') },
                { icon: '🤕', label: t('severeHeadache') },
                { icon: '🫀', label: t('chestPain') },
                { icon: '🔥', label: t('highFever') },
                { icon: '💔', label: t('severeAbdominalPain') },
                { icon: '👂', label: t('visionChanges') },
                { icon: '🚫', label: t('lossOfConsciousness') },
                { icon: '🌬️', label: t('waterBreaking') },
                { icon: '🎯', label: t('severeSwelling') }
              ].map((sign, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl hover:bg-red-50 transition-all border border-slate-100">
                  <span className="text-3xl flex-shrink-0">{sign.icon}</span>
                  <span className="text-slate-800 text-xs font-black uppercase tracking-tight leading-tight">{sign.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-red-600 rounded-3xl shadow-xl shadow-red-100">
              <p className="text-white font-black text-center text-sm uppercase tracking-widest leading-relaxed">
                {t('doNotWait')}
              </p>
            </div>
          </div>
        </div>

        {/* First Aid Quick Guide */}
        <div className="bg-white rounded-[3rem] shadow-xl p-10 animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tight">
            <span className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🏥</span> 
            {t('firstAidGuide')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: t('heavyBleeding'),
                steps: [
                  t('call911'),
                  t('lieDownElevate'),
                  t('applyPressure')
                ]
              },
              {
                title: t('highFever'),
                steps: [
                  t('stayHydrated'),
                  t('applyPressure'),
                  t('call911')
                ]
              },
              {
                title: t('severeHeadache'),
                steps: [
                  t('restDarkRoom'),
                  t('applyPressure'),
                  t('visionChanges')
                ]
              },
              {
                title: t('chestPain'),
                steps: [
                  t('call911'),
                  t('lieDownElevate'),
                  t('stayHydrated')
                ]
              }
            ].map((guide, idx) => (
              <div key={idx} className="p-8 bg-blue-50/50 rounded-[2.5rem] border-2 border-blue-100 hover:border-blue-300 transition-all">
                <h3 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
                  <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                  {guide.title}
                </h3>
                <ol className="space-y-4">
                  {guide.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex gap-4 items-start">
                      <span className="w-6 h-6 bg-white rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black text-blue-600 shadow-sm border border-blue-100">{stepIdx + 1}</span>
                      <span className="text-slate-600 font-bold text-xs uppercase tracking-tight">{step}</span>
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
