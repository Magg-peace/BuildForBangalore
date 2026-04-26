import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function ASHAWorker() {
  const { t } = useLanguage();
  const [selectedTab, setSelectedTab] = useState('today');
  const [visitedToday, setVisitedToday] = useState([]);
  const [filterRisk, setFilterRisk] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [callLog, setCallLog] = useState([]);

  // Sample ASHA Worker Data
  const ashaWorkerData = {
    name: 'Priya Sharma',
    area: 'Ward 12, Block 3',
    performanceMetrics: {
      patientsUnderCare: 42,
      visitedThisWeek: 15,
      completionRate: 92,
      criticalAlerts: 3
    },
    todaySchedule: [
      { 
        id: 1, 
        patientName: 'Neha Patel', 
        age: 28, 
        riskLevel: 'HIGH', 
        reason: 'High BP monitoring',  
        address: '12, New Colony, Ward 12',
        phone: '9876543210',
        lastVisit: '2025-04-10',
        status: 'pending',
        priority: 1
      },
      { 
        id: 2, 
        patientName: 'Anjali Singh', 
        age: 24, 
        riskLevel: 'MODERATE', 
        reason: 'Checkup + medicine counseling',
        address: '45, Rajendra Nagar, Ward 12',
        phone: '9876543211',
        lastVisit: '2025-04-08',
        status: 'pending',
        priority: 2
      },
      { 
        id: 3, 
        patientName: 'Renu Gupta', 
        age: 26, 
        riskLevel: 'LOW', 
        reason: 'Routine follow-up',
        address: '78, Green Apartments, Ward 12',
        phone: '9876543212',
        lastVisit: '2025-04-09',
        status: 'pending',
        priority: 3
      },
      { 
        id: 4, 
        patientName: 'Meera Verma', 
        age: 30, 
        riskLevel: 'HIGH', 
        reason: 'Anemia check + diet counseling',
        address: '34, Market Street, Ward 12',
        phone: '9876543213',
        lastVisit: '2025-04-06',
        status: 'pending',
        priority: 1
      },
      { 
        id: 5, 
        patientName: 'Sunita Das', 
        age: 25, 
        riskLevel: 'LOW', 
        reason: 'Vaccination reminder',
        address: '56, Shanti Vihar, Ward 12',
        phone: '9876543214',
        lastVisit: '2025-04-11',
        status: 'completed',
        priority: 3
      }
    ]
  };

  // Filter patients based on risk level
  const filteredSchedule = filterRisk === 'all' 
    ? ashaWorkerData.todaySchedule 
    : ashaWorkerData.todaySchedule.filter(p => p.riskLevel === filterRisk);

  // Get high-risk patients
  const criticalPatients = filteredSchedule.filter(p => p.riskLevel === 'HIGH' && p.status === 'pending');

  // Get completed visits
  const completedVisits = filteredSchedule.filter(p => p.status === 'completed' || visitedToday.includes(p.id));

  // Get pending visits (those not completed)
  const pendingVisits = filteredSchedule.filter(p => p.status === 'pending' && !visitedToday.includes(p.id));

  // Mark visit as completed
  const markVisitComplete = (patientId) => {
    if (!visitedToday.includes(patientId)) {
      setVisitedToday([...visitedToday, patientId]);
      alert('✅ Visit marked as completed for patient!');
    }
  };

  // Log a call
  const logCall = (patientName, patientPhone) => {
    const newCall = {
      id: callLog.length + 1,
      patientName,
      patientPhone,
      timestamp: new Date(),
      status: 'completed'
    };
    setCallLog([...callLog, newCall]);
    alert(`📞 Call logged for ${patientName}`);
  };

  // View patient details
  const viewPatientDetails = (patient) => {
    setSelectedPatient(patient);
    setShowPatientModal(true);
  };

  // Patient Modal Component
  const PatientModal = ({ patient, onClose }) => {
    if (!patient) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{patient.patientName}</h2>
            <button onClick={onClose} className="text-3xl font-bold text-gray-500 hover:text-gray-700">✕</button>
          </div>
          
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-gray-600 text-sm">{t('age')}</p>
              <p className="font-bold text-lg text-gray-800">{patient.age} years</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">{t('riskLevel')}</p>
              <p className={`font-bold text-lg px-3 py-1 rounded w-fit ${
                patient.riskLevel === 'HIGH' ? 'bg-red-100 text-red-800' :
                patient.riskLevel === 'MODERATE' ? 'bg-yellow-100 text-yellow-800' :
                'bg-green-100 text-green-800'
              }`}>{patient.riskLevel}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600 text-sm">{t('reasonForVisit')}</p>
              <p className="font-semibold text-gray-800">{patient.reason}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600 text-sm">{t('address')}</p>
              <p className="font-semibold text-gray-800">{patient.address}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">{t('phone')}</p>
              <p className="font-semibold text-gray-800">{patient.phone}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">{t('lastVisit')}</p>
              <p className="font-semibold text-gray-800">{patient.lastVisit}</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-blue-900 mb-2">💡 {t('visitNotes')}</h3>
            <p className="text-blue-800 text-sm">
              {patient.riskLevel === 'HIGH' && `⚠️ ${t('thisPatientRequiresUrgent')}`}
              {patient.riskLevel === 'MODERATE' && `📋 ${t('standardVisit')}`}
              {patient.riskLevel === 'LOW' && `✅ ${t('routineFollowUp')}`}
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href={`tel:${patient.phone}`}
              className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition text-center"
            >
              📞 {t('callPatient')}
            </a>
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-400 text-white rounded-lg font-semibold hover:bg-gray-500 transition"
            >
              {t('close')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Get patient details
  const getPatientDetails = (patientId) => {
    return ashaWorkerData.todaySchedule.find(p => p.id === patientId);
  };

  // Get risk color
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'HIGH':
        return 'bg-red-100 border-red-300 text-red-800';
      case 'MODERATE':
        return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 border-green-300 text-green-800';
      default:
        return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getRiskBadgeColor = (risk) => {
    switch (risk) {
      case 'HIGH':
        return 'bg-red-500 text-white';
      case 'MODERATE':
        return 'bg-yellow-500 text-white';
      case 'LOW':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl">👩‍⚕️</div>
            <div>
              <h1 className="text-4xl font-bold text-gray-800">{ashaWorkerData.name}</h1>
              <p className="text-gray-600">ASHA Worker | {ashaWorkerData.area}</p>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-gray-600 text-sm font-semibold">{t('patientsUnderCare')}</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{ashaWorkerData.performanceMetrics.patientsUnderCare}</p>
            <p className="text-xs text-gray-500 mt-1">👥 Total beneficiaries</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-gray-600 text-sm font-semibold">{t('visitedThisWeek')}</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{ashaWorkerData.performanceMetrics.visitedThisWeek}</p>
            <p className="text-xs text-gray-500 mt-1">📍 Field visits completed</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-gray-600 text-sm font-semibold">{t('completionRate')}</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">{ashaWorkerData.performanceMetrics.completionRate}%</p>
            <p className="text-xs text-gray-500 mt-1">✅ Visit adherence</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
            <p className="text-gray-600 text-sm font-semibold">{t('criticalAlerts')}</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{criticalPatients.length}</p>
            <p className="text-xs text-gray-500 mt-1">🚨 Urgent visits needed</p>
          </div>
        </div>

        {/* Critical Alerts Section */}
        {criticalPatients.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">🚨</span>
              <h2 className="text-xl font-bold text-red-900">{t('criticalAlertsPriority')}</h2>
            </div>
            <div className="space-y-3">
              {criticalPatients.map((patient) => (
                <div key={patient.id} className="bg-white border-l-4 border-red-500 p-4 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">{patient.patientName} ({patient.age}y)</h3>
                      <p className="text-red-700 font-semibold text-sm mt-1">⚠️ {patient.reason}</p>
                      <p className="text-gray-600 text-sm mt-2">📍 {patient.address}</p>
                      <p className="text-gray-600 text-sm">📞 {patient.phone}</p>
                      <p className="text-gray-500 text-xs mt-2">Last visit: {patient.lastVisit}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRiskBadgeColor(patient.riskLevel)}`}>
                        {patient.riskLevel}
                      </span>
                      <span className="text-lg">🔴 Priority {patient.priority}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => viewPatientDetails(patient)}
                      className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-center text-sm"
                    >
                      ℹ️ Details
                    </button>
                    <a
                      href={`tel:${patient.phone}`}
                      className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition text-center text-sm"
                    >
                      📞 Call Now
                    </a>
                    <button
                      onClick={() => markVisitComplete(patient.id)}
                      className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition text-center text-sm"
                    >
                      ✅ Visit Done
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b bg-white rounded-t-lg px-6">
          <button
            onClick={() => setSelectedTab('today')}
            className={`px-6 py-4 font-semibold transition ${
              selectedTab === 'today' 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📅 Today's Schedule ({pendingVisits.length})
          </button>
          <button
            onClick={() => setSelectedTab('completed')}
            className={`px-6 py-4 font-semibold transition ${
              selectedTab === 'completed' 
                ? 'border-b-2 border-green-500 text-green-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            ✅ Completed Today ({completedVisits.length})
          </button>
          <button
            onClick={() => setSelectedTab('performance')}
            className={`px-6 py-4 font-semibold transition ${
              selectedTab === 'performance' 
                ? 'border-b-2 border-purple-500 text-purple-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            📊 Performance
          </button>
        </div>

        {/* Today's Schedule Tab */}
        {selectedTab === 'today' && (
          <div className="bg-white rounded-b-lg shadow-md p-6">
            {/* Filter */}
            <div className="flex gap-2 mb-6 flex-wrap">
              <button
                onClick={() => setFilterRisk('all')}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  filterRisk === 'all' 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                All ({filteredSchedule.length})
              </button>
              <button
                onClick={() => setFilterRisk('HIGH')}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  filterRisk === 'HIGH' 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                🔴 High Risk
              </button>
              <button
                onClick={() => setFilterRisk('MODERATE')}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  filterRisk === 'MODERATE' 
                    ? 'bg-yellow-500 text-white' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                🟡 Moderate
              </button>
              <button
                onClick={() => setFilterRisk('LOW')}
                className={`px-4 py-2 rounded-full font-semibold transition ${
                  filterRisk === 'LOW' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                🟢 Low Risk
              </button>
            </div>

            {/* Patient List */}
            <div className="space-y-4">
              {pendingVisits.map((patient, idx) => (
                <div
                  key={patient.id}
                  className={`border-l-4 p-6 rounded-lg ${getRiskColor(patient.riskLevel)}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">
                        {idx + 1}. {patient.patientName} ({patient.age}y)
                      </h3>
                      <p className="font-semibold text-sm mt-1">{patient.reason}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getRiskBadgeColor(patient.riskLevel)}`}>
                      {patient.riskLevel}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                    <div>
                      <p className="text-gray-600">📍 Address</p>
                      <p className="font-semibold">{patient.address}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">📞 Contact</p>
                      <p className="font-semibold">{patient.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">📅 Last Visit</p>
                      <p className="font-semibold">{patient.lastVisit}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">⏰ Days Since</p>
                      <p className="font-semibold">
                        {Math.floor((new Date() - new Date(patient.lastVisit)) / (1000 * 60 * 60 * 24))} days
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => viewPatientDetails(patient)}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-center text-sm"
                    >
                      ℹ️ Details
                    </button>
                    <a
                      href={`tel:${patient.phone}`}
                      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition text-center text-sm"
                    >
                      📞 Call
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${patient.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition text-center text-sm"
                    >
                      🗺️ Navigate
                    </a>
                    <button
                      onClick={() => markVisitComplete(patient.id)}
                      className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition text-center text-sm"
                    >
                      ✅ Mark Done
                    </button>
                  </div>
                </div>
              ))}

              {pendingVisits.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-600 text-lg">No pending visits in this category</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Completed Today Tab */}
        {selectedTab === 'completed' && (
          <div className="bg-white rounded-b-lg shadow-md p-6">
            {completedVisits.length > 0 ? (
              <div className="space-y-3">
                {completedVisits.map((patient) => (
                  <div key={patient.id} className="border-l-4 border-green-500 bg-green-50 p-4 rounded-lg flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-gray-800">{patient.patientName}</h3>
                      <p className="text-gray-600 text-sm">{patient.reason}</p>
                    </div>
                    <span className="text-green-600 font-bold text-lg">✅ Done</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">No visits completed yet</p>
              </div>
            )}
          </div>
        )}

        {/* Performance Tab */}
        {selectedTab === 'performance' && (
          <div className="bg-white rounded-b-lg shadow-md p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Weekly Performance */}
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">📈 Weekly Performance</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-gray-600">Visits Completed</p>
                      <p className="font-bold text-blue-600">15/18</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '83%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-gray-600">Counseling Sessions</p>
                      <p className="font-bold text-green-600">12/15</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <p className="text-gray-600">Reports Submitted</p>
                      <p className="font-bold text-purple-600">14/15</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '93%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recognition & Incentives */}
              <div className="border rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">🏆 This Month</h3>
                <div className="space-y-3">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-gray-600 text-sm">Performance Bonus</p>
                    <p className="text-2xl font-bold text-blue-600">₹ 500</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-gray-600 text-sm">Referral Incentive</p>
                    <p className="text-2xl font-bold text-green-600">₹ 200</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-gray-600 text-sm">Attendance Bonus</p>
                    <p className="text-2xl font-bold text-purple-600">✅ Eligible</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-yellow-900 mb-4">💡 Quick Tips for This Week</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Focus on high-risk patient follow-ups - Complete remaining 3 critical visits</li>
                <li>• Schedule vaccination reminders for 5 low-risk patients</li>
                <li>• Submit pending counseling reports before Friday</li>
                <li>• Door-to-door screening in new area on Wednesday morning</li>
              </ul>
            </div>
          </div>
        )}

        {/* Patient Details Modal */}
        {showPatientModal && (
          <PatientModal patient={selectedPatient} onClose={() => setShowPatientModal(false)} />
        )}
      </div>
    </div>
  );
}
