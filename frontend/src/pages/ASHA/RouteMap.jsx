import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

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
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans">
      {/* HUD Header */}
      <div className="p-6 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 flex items-center justify-between z-[1000] sticky top-0 shadow-2xl">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/asha/plan')} 
            className="p-4 bg-slate-800 text-white rounded-[1.5rem] hover:bg-slate-700 transition-all hover:scale-110 active:scale-95 shadow-lg border border-slate-700"
          >
            <span className="text-xl font-bold">←</span>
          </button>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">Live Decision Navigator</h1>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
              <span className="text-emerald-400">●</span> 4.2 km Total • Ward 12 • Bangalore Urban
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-emerald-500/10 px-6 py-3 rounded-2xl border border-emerald-500/20">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_12px_#10b981]"></div>
          <span className="text-emerald-400 font-black text-xs tracking-widest uppercase">GPS Synced</span>
        </div>
      </div>

      {/* Interactive Map Interface */}
      <div className="flex-1 relative">
        <MapContainer 
          center={currentPos} 
          zoom={13} 
          className="w-full h-full z-0"
          zoomControl={false}
        >
          <ChangeView center={currentPos} />
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {/* Real-time Path */}
          <Polyline 
            positions={[currentPos, ...patients.map(p => p.pos)]} 
            color="#4f46e5" 
            weight={6}
            opacity={0.6}
            dashArray="10, 15"
          />

          {/* Current Location Marker */}
          <Marker position={currentPos} icon={currentLocIcon}>
            <Popup className="custom-popup">
              <div className="p-2 font-black text-xs uppercase">Your Location</div>
            </Popup>
          </Marker>

          {/* Patient Markers */}
          {patients.map(p => (
            <Marker key={p.id} position={p.pos} icon={patientIcon(p.risk)}>
              <Popup>
                <div className="p-4 min-w-[200px] font-sans">
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${p.risk === 'HIGH' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                    {p.risk} RISK
                  </span>
                  <h3 className="text-lg font-black text-slate-800 mt-2">{p.name}</h3>
                  <p className="text-xs text-slate-500 font-bold mb-3">{p.address}</p>
                  <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-[10px] font-black uppercase tracking-widest">
                    Open Digital Chart
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Floating Navigation Card */}
        <div className="absolute bottom-10 left-6 right-6 z-[1000] animate-slide-up">
          <div className="max-w-xl mx-auto bg-white/95 backdrop-blur-2xl p-8 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/50 flex items-center justify-between gap-8 group">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex flex-col items-center justify-center text-white shadow-xl shadow-indigo-200 group-hover:scale-105 transition-transform">
                <span className="text-3xl font-black italic tracking-tighter">800</span>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Meters</span>
              </div>
              <div>
                <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[10px] mb-1.5">Next Decision Visit</p>
                <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight">
                  Lakshmi Devi <br/>
                  <span className="text-indigo-600 text-lg font-bold">HSR Layout • Plot #242</span>
                </h3>
              </div>
            </div>
            <button className="bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-lg hover:bg-black hover:scale-[1.05] active:scale-95 transition-all shadow-2xl flex items-center gap-3">
              <span>START</span>
              <span className="text-2xl">➔</span>
            </button>
          </div>
        </div>

        {/* Real-time Traffic Overlay Button */}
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
    </div>
  );
};

export default RouteMap;

