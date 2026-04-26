import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '../../i18n/LanguageContext';

// Fix Leaflet marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom Icons
const currentLocIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse relative">
          <div class="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-50"></div>
         </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const patientIcon = (risk) => L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="w-10 h-10 ${risk === 'HIGH' ? 'bg-red-600' : 'bg-amber-500'} rounded-2xl border-4 border-white shadow-2xl flex items-center justify-center text-white text-xs font-black ring-4 ring-black/5 animate-bounce">
          ${risk === 'HIGH' ? '🚨' : '🤰'}
         </div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Component to handle map centering
function ChangeView({ center }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

const RouteMap = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [currentPos, setCurrentPos] = useState([12.9716, 77.5946]); // Bangalore Default
  const [patients] = useState([
    { id: 1, name: 'Lakshmi Devi', pos: [12.9352, 77.6245], risk: 'HIGH', address: 'HSR Layout Sector 2' },
    { id: 3, name: 'Asha Singh', pos: [12.8452, 77.6632], risk: 'HIGH', address: 'Electronic City' },
    { id: 2, name: 'Reena K.', pos: [12.9128, 77.6387], risk: 'MEDIUM', address: 'BTM 2nd Stage' },
  ]);

  useEffect(() => {
    // Real-time GPS Tracking
    if ("geolocation" in navigator) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setCurrentPos([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.error("GPS Error:", error),
        { enableHighAccuracy: true }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <div className="h-screen w-full relative bg-slate-50 overflow-hidden font-sans">
      {/* 1. PREMIUM HUD HEADER */}
      <div className="absolute top-0 left-0 right-0 z-[1000] p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/80 backdrop-blur-xl border border-slate-200 p-6 rounded-[2.5rem] shadow-2xl">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate('/asha/dashboard')}
              className="w-12 h-12 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full border border-slate-200 transition-all text-slate-900 font-bold"
            >
              ←
            </button>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t('liveDecisionNavigator')}</h1>
              <div className="flex items-center gap-4 mt-1">
                <span className="flex items-center gap-1.5 text-emerald-400 text-[10px] font-black uppercase tracking-widest bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                  {t('gpsSynced')}
                </span>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest border-l border-white/10 pl-4">
                  • 4.2 KM TOTAL • {t('ward')} 12 • {t('bangaloreUrban')}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] text-slate-900 font-bold">
                    {i === 1 ? 'L' : i === 2 ? 'S' : 'M'}
                  </div>
                ))}
              </div>
             <span className="text-slate-400 text-xs font-bold ml-2">3 {t('priorityPatients')}</span>
          </div>
        </div>
      </div>

      {/* 2. LEAFLET MAP CONTAINER */}
      <MapContainer 
        center={currentPos} 
        zoom={13} 
        className="h-full w-full z-0"
        zoomControl={false}
      >
        <ChangeView center={currentPos} />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* Real-time Path (Optimized by proximity) */}
        <Polyline 
          positions={[
            currentPos, 
            ...[...patients].sort((a, b) => {
              const distA = Math.sqrt(Math.pow(a.pos[0] - currentPos[0], 2) + Math.pow(a.pos[1] - currentPos[1], 2));
              const distB = Math.sqrt(Math.pow(b.pos[0] - currentPos[0], 2) + Math.pow(b.pos[1] - currentPos[1], 2));
              return distA - distB;
            }).map(p => p.pos)
          ]} 
          color="#4f46e5" 
          weight={6}
          opacity={0.6}
          dashArray="10, 15"
        />

        {/* Current Location Marker */}
        <Marker position={currentPos} icon={currentLocIcon}>
          <Popup className="custom-popup">
            <div className="p-2 font-black text-xs uppercase text-slate-800">{t('location')}</div>
          </Popup>
        </Marker>

        {/* Patient Markers */}
        {patients.map(p => (
          <Marker key={p.id} position={p.pos} icon={patientIcon(p.risk)}>
            <Popup>
              <div className="p-4 min-w-[200px] font-sans">
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${p.risk === 'HIGH' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                  {p.risk === 'HIGH' ? t('highRisk') : t('moderateRisk')}
                </span>
                <h3 className="text-lg font-black text-slate-800 mt-2">{p.name}</h3>
                <p className="text-xs text-slate-500 font-bold mb-3">{p.address}</p>
                <button 
                   onClick={() => navigate('/asha/plan')}
                   className="w-full py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest"
                >
                  {t('viewDetails')}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* 3. FLOATING ACTION PANEL (NEXT VISIT) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-lg px-6 animate-slide-up">
        <div className="bg-white rounded-[3.5rem] p-8 shadow-2xl border border-slate-100 flex items-center justify-between gap-8 group hover:scale-[1.02] transition-all">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2rem] flex flex-col items-center justify-center text-white shadow-xl shadow-indigo-200">
              <span className="text-2xl font-black leading-none">800</span>
              <span className="text-[10px] font-black uppercase tracking-widest mt-1">{t('meters')}</span>
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-1">{t('nextDecisionVisit')}</p>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">Lakshmi Devi</h3>
              <p className="text-slate-400 font-bold text-sm">HSR Layout • Plot #242</p>
            </div>
          </div>
          <button className="bg-slate-900 hover:bg-black text-white px-10 py-5 rounded-[2rem] font-black text-sm flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all active:scale-95 group">
            {t('start')} <span className="group-hover:translate-x-2 transition-transform">→</span>
          </button>
        </div>
      </div>

      {/* Controls Overlay */}
      <div className="absolute top-32 right-6 z-[1000] flex flex-col gap-3">
        <button className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center text-xl hover:bg-slate-50 transition-all border border-slate-100">📡</button>
        <button className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center text-xl hover:bg-slate-50 transition-all border border-slate-100">🚦</button>
        <button 
          onClick={() => setCurrentPos([12.9352, 77.6245])}
          className="w-14 h-14 bg-indigo-600 text-white rounded-2xl shadow-xl flex items-center justify-center text-xl hover:bg-indigo-700 transition-all"
        >
          🎯
        </button>
      </div>
    </div>
  );
};

export default RouteMap;
