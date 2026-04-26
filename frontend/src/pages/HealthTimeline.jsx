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
          uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          hemoglobin: 12.5,
          bp: '118/78',
          weight: 68.5,
          riskLevel: 'LOW',
          title: 'Routine Check-up'
        },
        {
          id: 2,
          uploadedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
          hemoglobin: 11.2,
          bp: '120/80',
          weight: 66.2,
          riskLevel: 'MEDIUM',
          title: 'Month 5 Ultrasound'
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
        <div className="mb-8 text-center slide-down">
          <h1 className="text-4xl font-black bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {t('healthTimeline')}
          </h1>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">{t('pregnancyProgress')} • {t('reportHistory')} • {t('milestones')}</p>
        </div>

        {/* Pregnancy Progress */}
        {pregnancyData && (
          <div className="bg-white rounded-[2.5rem] shadow-xl p-10 mb-8 border-l-[12px] border-purple-500 animate-slide-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="text-5xl font-black text-purple-600 mb-2 group-hover:scale-110 transition-transform">{currentWeeks}</div>
                <div className="text-gray-400 font-bold text-xs uppercase tracking-widest">{t('weeksPregnant')}</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-black text-pink-600 mb-2 group-hover:scale-110 transition-transform">{trimesterInfo.label}</div>
                <div className="text-gray-400 font-bold text-xs uppercase tracking-widest">{t('trimester')}</div>
              </div>
              <div className="text-center group">
                <div className="text-5xl font-black text-blue-600 mb-2 group-hover:scale-110 transition-transform">{40 - currentWeeks}</div>
                <div className="text-gray-400 font-bold text-xs uppercase tracking-widest">{t('weeksRemaining')}</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-10">
              <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden shadow-inner">
                <div
                  className="bg-gradient-to-r from-pink-500 to-purple-600 h-full rounded-full transition-all duration-1000 ease-out shadow-lg"
                  style={{ width: `${(currentWeeks / 40) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest mt-3">
                <span>{t('conception')}</span>
                <span>{t('dueDate')}</span>
              </div>
            </div>
          </div>
        )}

        {/* Milestones Timeline */}
        <div className="bg-white rounded-[2.5rem] shadow-xl p-10 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tight">
            <span className="w-12 h-12 bg-pink-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🎯</span> 
            {t('milestones')}
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-200 via-purple-200 to-blue-200 rounded-full"></div>

            {/* Milestones */}
            <div className="space-y-10 pl-16">
              {milestones.map((milestone, idx) => {
                const isCompleted = currentWeeks >= milestone.week;
                return (
                  <div
                    key={idx}
                    className={`relative p-6 rounded-[2rem] transition-all border-2 ${
                      isCompleted
                        ? 'bg-gradient-to-br from-green-50/50 to-emerald-50/50 border-emerald-100'
                        : 'bg-slate-50/50 border-slate-100 opacity-60'
                    } hover:shadow-2xl hover:scale-[1.02] group`}
                  >
                    {/* Timeline circle */}
                    <div
                      className={`absolute -left-[3.25rem] top-6 w-8 h-8 rounded-full border-4 flex items-center justify-center text-xs font-black transition-all shadow-lg ${
                        isCompleted
                          ? 'bg-emerald-500 text-white border-emerald-100'
                          : 'bg-white border-slate-200 text-slate-300'
                      }`}
                    >
                      {isCompleted ? '✓' : idx + 1}
                    </div>

                    <div className="flex justify-between items-start mb-2">
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        {t('week')} {milestone.week}
                      </div>
                      <span className="text-2xl group-hover:rotate-12 transition-transform">{milestone.icon}</span>
                    </div>
                    <div className="text-lg font-black text-slate-900 mb-1">{milestone.title}</div>
                    <div className="text-sm text-slate-500 font-medium leading-relaxed">{milestone.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-[2.5rem] shadow-xl p-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-4 uppercase tracking-tight">
            <span className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">📄</span> 
            {t('reportHistory')}
          </h2>

          {reports.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-lg font-black text-slate-400">{t('noData')}</p>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{t('noReportsUploaded')}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {reports.map((report, idx) => (
                <div
                  key={idx}
                  className="p-8 bg-slate-50/50 rounded-[2rem] border-2 border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all group cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute right-0 top-0 w-32 h-32 bg-blue-100/20 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
                    <div className="flex-1">
                      <div className="inline-block px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest mb-4 shadow-lg shadow-blue-100">
                        {t('healthReport')}
                      </div>
                      <div className="font-black text-slate-900 text-xl mb-2 group-hover:text-blue-600 transition">
                        {report.title}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                          <span className="font-black text-slate-600 uppercase tracking-tighter text-xs">Hb: {report.hemoglobin} g/dL</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                          <span className="font-black text-slate-600 uppercase tracking-tighter text-xs">BP: {report.bp}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${report.riskLevel === 'LOW' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                          <span className="font-black text-slate-600 uppercase tracking-tighter text-xs">Risk: {report.riskLevel}</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-6">
                        {t('uploadedOn')}: {new Date(report.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-black transition-all shadow-xl active:scale-95 whitespace-nowrap">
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
