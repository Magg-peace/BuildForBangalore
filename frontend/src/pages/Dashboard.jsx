import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

// Simple Chart Component (no external library)
const SimpleChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#ef4444', '#f59e0b', '#10b981'];
  
  return (
    <div className="flex items-center justify-center gap-8">
      <div className="flex gap-6">
        {data.map((item, i) => (
          <div key={i} className="text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: colors[i] }}>
              {Math.round((item.value / total) * 100)}%
            </div>
            <p className="text-xs text-gray-600 mt-2">{item.label}</p>
            <p className="font-bold text-gray-800">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Alert Panel Component
const AlertPanel = ({ alerts }) => {
  if (alerts.length === 0) return null;
  
  return (
    <div className="bg-red-50 border-l-4 border-red-500 rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-2xl">🚨</div>
        <h3 className="text-lg font-bold text-red-900">{alerts.length} Critical Alerts Today</h3>
      </div>
      <ul className="space-y-2">
        {alerts.map((alert, i) => (
          <li key={i} className="flex items-start gap-2 text-red-800">
            <span className="text-red-600 font-bold">•</span>
            <span>{alert}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Patient Details Drawer Component
const PatientDetailsDrawer = ({ patient, isOpen, onClose, aiExplanation }) => {
  if (!isOpen || !patient) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      {/* Drawer */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/3 bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Patient Details</h2>
          <button onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">👤 Personal Information</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> {patient.name}</p>
              <p><strong>Age:</strong> {patient.age} years</p>
              <p><strong>ID:</strong> PAT-{String(patient.id).padStart(4, '0')}</p>
            </div>
          </div>

          {/* Health Metrics */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3">📊 Health Metrics</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Hemoglobin:</strong> {patient.hemoglobin} g/dL</p>
              <p><strong>Blood Pressure:</strong> {patient.bp} mmHg</p>
              <p><strong>Risk Level:</strong> 
                <span className={`ml-2 px-2 py-1 rounded text-white text-sm font-bold ${patient.risk === 'HIGH' ? 'bg-red-500' : patient.risk === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                  {patient.risk}
                </span>
              </p>
            </div>
          </div>

          {/* AI Explanation */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-bold text-blue-900 mb-3">🤖 Why This Risk Level?</h3>
            <ul className="space-y-2 text-sm text-blue-900">
              {aiExplanation.map((reason, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">→</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-bold text-green-900 mb-3">💡 Recommendations</h3>
            <ul className="space-y-2 text-sm text-green-900">
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Schedule immediate checkup</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Monitor vital signs daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                <span>Increase iron supplementation</span>
              </li>
            </ul>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const [patients, setPatients] = useState([
    { 
      id: 1, 
      name: 'Priya Sharma', 
      age: 28, 
      risk: 'HIGH', 
      hemoglobin: 10.2, 
      bp: '140/95', 
      alerts: 3,
      trend: 'up',
      trendValue: '+3 today',
      previousRisk: 9,
      status: 'needs_attention'
    },
    { 
      id: 2, 
      name: 'Anjali Patel', 
      age: 32, 
      risk: 'MODERATE', 
      hemoglobin: 11.5, 
      bp: '130/85', 
      alerts: 1,
      trend: 'down',
      trendValue: '-1 today',
      previousRisk: 10,
      status: 'stable'
    },
    { 
      id: 3, 
      name: 'Kavya Singh', 
      age: 26, 
      risk: 'LOW', 
      hemoglobin: 12.8, 
      bp: '120/80', 
      alerts: 0,
      trend: 'stable',
      trendValue: '—',
      previousRisk: 4,
      status: 'healthy'
    },
    { 
      id: 4, 
      name: 'Deepika Verma', 
      age: 29, 
      risk: 'HIGH', 
      hemoglobin: 9.8, 
      bp: '145/100', 
      alerts: 5,
      trend: 'up',
      trendValue: '+5 today',
      previousRisk: 8,
      status: 'critical'
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);

  // Filter and search patients
  const filteredPatients = useMemo(() => {
    return patients.filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRisk = riskFilter === 'all' || patient.risk === riskFilter;
      return matchesSearch && matchesRisk;
    });
  }, [patients, searchQuery, riskFilter]);

  // Generate alerts
  const criticalAlerts = useMemo(() => {
    const alerts = [];
    patients.forEach(p => {
      if (p.risk === 'HIGH' && p.alerts > 2) {
        alerts.push(`${p.name} needs immediate checkup (${p.alerts} alerts)`);
      }
      if (p.status === 'critical') {
        alerts.push(`${p.name} is in critical condition - urgent intervention needed`);
      }
    });
    return alerts.slice(0, 3); // Top 3 alerts
  }, [patients]);

  // Risk distribution data
  const riskDistribution = [
    { label: 'High Risk', value: patients.filter(p => p.risk === 'HIGH').length },
    { label: 'Moderate', value: patients.filter(p => p.risk === 'MODERATE').length },
    { label: 'Low Risk', value: patients.filter(p => p.risk === 'LOW').length },
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'HIGH': return { bg: 'bg-red-50', border: 'border-l-4 border-red-500', text: 'text-red-600', glow: 'shadow-lg shadow-red-200' };
      case 'MODERATE': return { bg: 'bg-yellow-50', border: 'border-l-4 border-yellow-500', text: 'text-yellow-600', glow: 'shadow-lg shadow-yellow-200' };
      case 'LOW': return { bg: 'bg-green-50', border: 'border-l-4 border-green-500', text: 'text-green-600', glow: 'shadow-lg shadow-green-200' };
      default: return { bg: 'bg-gray-50', border: '', text: 'text-gray-600', glow: '' };
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setShowDetailsDrawer(true);
  };

  const getAIExplanation = (patient) => {
    const explanations = {
      1: [
        '🔴 Low Hemoglobin (10.2 g/dL) - Indicates anemia risk',
        '⚠️ High Blood Pressure (140/95) - Above safe pregnancy range',
        '📊 Age factor (28) - Combined with other metrics increases risk',
        '🔄 Worsening trend (↑ +3 today) - Situation deteriorating'
      ],
      2: [
        '🟡 Borderline Hemoglobin (11.5 g/dL) - Slightly low',
        '⚖️ Elevated BP (130/85) - Monitor closely',
        '📈 Improving trend (↓ -1 today) - Situation improving',
        '✅ Age and general health stable'
      ],
      3: [
        '✅ Healthy Hemoglobin (12.8 g/dL)',
        '✅ Normal Blood Pressure (120/80)',
        '✅ Young and healthy profile',
        '➡️ Stable trend - continue prenatal care'
      ],
      4: [
        '🔴 Critical Hemoglobin (9.8 g/dL) - Severe anemia',
        '🔴 Dangerous BP (145/100) - Risk of complications',
        '📊 Rapid deterioration (↑ +5 today) - URGENT',
        '⚠️ Multiple critical alerts - Immediate intervention needed'
      ]
    };
    return explanations[patient.id] || [];
  };

  const testPrediction = async (patientId) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/predict-risk', {
        age: 28,
        hemoglobin: 10.2,
        blood_pressure_systolic: 140,
        blood_pressure_diastolic: 95,
        bmi: 26.5,
        trimester: 2,
      }, { timeout: 5000 });
      alert(`Risk Assessment:\n\n${response.data.risk_level}\nScore: ${response.data.risk_score}`);
    } catch (error) {
      alert('AI Service: Ensure FastAPI is running on port 8000.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">🏥 Patient Dashboard</h1>
        <p className="text-gray-600">AI-powered maternal and child health monitoring</p>
      </div>

      {/* Critical Alerts Panel */}
      <AlertPanel alerts={criticalAlerts} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Patients</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">234</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>
        <div className="bg-red-50 rounded-lg shadow border-l-4 border-red-500 p-6 hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-semibold">High Risk</p>
              <p className="text-3xl font-bold text-red-700 mt-2">
                12 <span className="text-lg">📈</span>
              </p>
            </div>
            <div className="text-4xl">🚨</div>
          </div>
        </div>
        <div className="bg-yellow-50 rounded-lg shadow border-l-4 border-yellow-500 p-6 hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-semibold">Moderate Risk</p>
              <p className="text-3xl font-bold text-yellow-700 mt-2">
                28 <span className="text-lg">➡️</span>
              </p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>
        <div className="bg-green-50 rounded-lg shadow border-l-4 border-green-500 p-6 hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold">Low Risk</p>
              <p className="text-3xl font-bold text-green-700 mt-2">
                194 <span className="text-lg">📉</span>
              </p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>
      </div>

      {/* Risk Distribution Chart */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">📊 Risk Distribution</h2>
        <SimpleChart data={riskDistribution} />
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">🔍 Search Patient</label>
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">⚡ Filter by Risk</label>
            <div className="flex gap-2">
              {['all', 'HIGH', 'MODERATE', 'LOW'].map(risk => (
                <button
                  key={risk}
                  onClick={() => setRiskFilter(risk)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    riskFilter === risk
                      ? risk === 'HIGH' ? 'bg-red-500 text-white' : risk === 'MODERATE' ? 'bg-yellow-500 text-white' : risk === 'LOW' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {risk === 'all' ? 'All' : risk}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Patient Risk Assessment</h2>
          <span className="text-sm text-gray-600">{filteredPatients.length} patient{filteredPatients.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Patient</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Age</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Hemoglobin</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">BP</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Risk & Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Last Checkup</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => {
                const colors = getRiskColor(patient.risk);
                const isCritical = patient.status === 'critical';
                
                return (
                  <tr 
                    key={patient.id} 
                    className={`border-b transition hover:bg-gray-50 ${isCritical ? colors.bg + ' ' + colors.border : ''} ${isCritical ? colors.glow : ''}`}
                  >
                    <td className={`px-6 py-4 font-bold text-gray-800 ${isCritical ? '🔴' : ''}`}>
                      {isCritical && '🔴 '} {patient.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{patient.age}</td>
                    <td className="px-6 py-4 text-gray-600">{patient.hemoglobin} g/dL</td>
                    <td className="px-6 py-4 text-gray-600">{patient.bp}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold text-white ${patient.risk === 'HIGH' ? 'bg-red-500' : patient.risk === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                          {patient.risk === 'HIGH' && '⚠️'} {patient.risk}
                        </span>
                        {patient.status === 'critical' && <span className="px-2 py-1 bg-red-600 text-white text-xs font-bold rounded-full animate-pulse">CRITICAL</span>}
                        {patient.trend === 'up' && <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">📈 Worsening</span>}
                        {patient.trend === 'down' && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">📉 Improving</span>}
                        {patient.trend === 'stable' && <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">➡️ Stable</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">
                        {patient.checkupDate && <p>📅 {patient.checkupDate}</p>}
                        {!patient.checkupDate && <p className="text-gray-400">No recent checkup</p>}
                      </div>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleViewDetails(patient)}
                        className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm font-semibold transition"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => testPrediction(patient.id)}
                        disabled={loading}
                        className="px-3 py-1 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 text-sm font-semibold disabled:opacity-50 transition"
                      >
                        {loading ? '...' : 'AI Test'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Details Drawer */}
      <PatientDetailsDrawer 
        patient={selectedPatient}
        isOpen={showDetailsDrawer}
        onClose={() => setShowDetailsDrawer(false)}
        aiExplanation={selectedPatient ? getAIExplanation(selectedPatient) : []}
      />
    </div>
  );
}
