import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import axios from 'axios';

export default function HealthTimeline() {
  const { t } = useLanguage();
  const [reports, setReports] = useState([]);
  const [pregnancyData, setPregnancyData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealthData();
  }, []);

  const fetchHealthData = async () => {
    try {
      // Temporarily use robust mock data to prevent 404 network errors
      // until backend endpoints are fully implemented
      const mockPregnancyData = {
        weeks_pregnant: 24,
        due_date: new Date(Date.now() + 16 * 7 * 24 * 60 * 60 * 1000).toISOString(),
        last_check_up: new Date().toISOString(),
        baby_size: 'Ear of corn',
        weight_gain: '6.5 kg',
        blood_pressure_avg: '120/80',
        hemoglobin_status: 'Healthy'
      };
      
      const mockReports = [
        {
          id: 1,
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          hemoglobin: 12.5,
          bloodPressure: '118/78',
          weight: 68.5,
          notes: 'Fetal heart rate is strong. Continue prenatal yoga.',
          doctor: 'Dr. Sarah Smith'
        },
        {
          id: 2,
          date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          hemoglobin: 11.2,
          bloodPressure: '120/80',
          weight: 66.2,
          notes: 'Anatomy scan normal. Prescribed iron supplements.',
          doctor: 'Dr. Sarah Smith'
        },
        {
          id: 3,
          date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
          hemoglobin: 12.8,
          bloodPressure: '122/82',
          weight: 64.0,
          notes: 'First trimester screening complete. All parameters normal.',
          doctor: 'Dr. Emily Chen'
        }
      ];
      
      // Simulate network delay for realistic feel
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setPregnancyData(mockPregnancyData);
      setReports(mockReports);
    } finally {
      setLoading(false);
    }
  };

  const getTrimesterInfo = (weeks) => {
    if (weeks < 13) return { label: t('trimester1'), color: 'blue' };
    if (weeks < 27) return { label: t('trimester2'), color: 'purple' };
    if (weeks < 40) return { label: t('trimester3'), color: 'pink' };
    return { label: t('postpartum'), color: 'green' };
  };

  const milestones = [
    { week: 4, title: t('pregnancyConfirmed'), icon: '✅', description: t('positiveTestResult') },
    { week: 8, title: t('firstUltrasound'), icon: '📸', description: t('embryoVisibleOnScan') },
    { week: 12, title: t('firstTrimesterComplete'), icon: '🎉', description: t('endOfFirstTrimester') },
    { week: 16, title: t('quickening'), icon: '👶', description: t('fetalMovementsFelt') },
    { week: 20, title: t('midPregnancyScan'), icon: '📸', description: t('anatomyScanDetermineGender') },
    { week: 28, title: t('thirdTrimester'), icon: '🤰', description: t('thirdTrimesterBegins') },
    { week: 36, title: t('fullTerm'), icon: '🍼', description: t('babyReady') },
    { week: 40, title: t('expectedDelivery'), icon: '👶', description: t('preparationPhase') },
  ];

  if (loading) {
    return <div className="flex justify-center items-center h-96"><div className="animate-spin text-4xl">⏳</div></div>;
  }

  const currentWeeks = pregnancyData?.weeks_pregnant || 0;
  const trimesterInfo = getTrimesterInfo(currentWeeks);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {t('healthTimeline')}
          </h1>
          <p className="text-gray-600">{t('pregnancyProgress')} • {t('reportHistory')} • {t('milestones')}</p>
        </div>

        {/* Pregnancy Progress */}
        {pregnancyData && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-l-8 border-purple-500 slide-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">{currentWeeks}</div>
                <div className="text-gray-600">{t('weeksPregnant')}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-600 mb-2">{trimesterInfo.label}</div>
                <div className="text-gray-600">Current {t('trimester')}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{40 - currentWeeks}</div>
                <div className="text-gray-600">Weeks Remaining</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-pink-600 to-purple-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${(currentWeeks / 40) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>{t('conception')}</span>
                <span>{t('dueDate')}</span>
              </div>
            </div>
          </div>
        )}

        {/* Milestones Timeline */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="text-3xl">🎯</span> {t('milestones')}
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-400 via-purple-400 to-blue-400"></div>

            {/* Milestones */}
            <div className="space-y-6 pl-24">
              {milestones.map((milestone, idx) => {
                const isCompleted = currentWeeks >= milestone.week;
                return (
                  <div
                    key={idx}
                    className={`relative p-4 rounded-xl transition-all ${
                      isCompleted
                        ? 'bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500'
                        : 'bg-gray-50 border-l-4 border-gray-300'
                    } hover:shadow-lg`}
                  >
                    {/* Timeline circle */}
                    <div
                      className={`absolute -left-20 top-4 w-8 h-8 rounded-full border-4 flex items-center justify-center text-sm font-bold transition-all ${
                        isCompleted
                          ? 'bg-green-500 text-white border-green-600'
                          : 'bg-white border-gray-400'
                      }`}
                    >
                      {isCompleted ? '✓' : ' '}
                    </div>

                    <div className="text-sm font-semibold text-gray-500 mb-1">
                      {t('week')} {milestone.week}
                    </div>
                    <div className="text-lg font-bold text-gray-900 mb-1">{milestone.title}</div>
                    <div className="text-gray-600">{milestone.description}</div>
                    <div className="text-2xl mt-2">{milestone.icon}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-3xl shadow-xl p-8 slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="text-3xl">📄</span> {t('reportHistory')}
          </h2>

          {reports.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">{t('noData')}</p>
              <p className="text-sm mt-2">{t('noReportsUploaded')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reports.map((report, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500 hover:shadow-lg transition-all group cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-gray-900 group-hover:text-blue-600 transition">
                        {report.title || 'Health Report'}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {t('uploadedOn')}: {new Date(report.uploadedAt).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-600 mt-2 max-w-md">
                        Hemoglobin: {report.hemoglobin}g/dL | BP: {report.bp} | Risk: {report.riskLevel}
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                      {t('viewReport')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
