import React, { useState } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function ReportAnalyzer() {
  const { t } = useLanguage();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Get risk level color
  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return 'bg-emerald-50 border-emerald-100 text-emerald-800';
      case 'moderate': return 'bg-amber-50 border-amber-100 text-amber-800';
      case 'high': return 'bg-rose-50 border-rose-100 text-rose-800';
      default: return 'bg-slate-50 border-slate-100 text-slate-800';
    }
  };

  // Get metric status color
  const getMetricStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'caution': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'critical': return 'text-rose-600 bg-rose-50 border-rose-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a file first.');
      return;
    }

    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'}/api/reports/analyze`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
          timeout: 45000
        }
      );

      if (response.data.success) {
        setResult(response.data.analysis);
      } else {
        setError(response.data.error || 'Failed to analyze report.');
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.error || 'Could not connect to AI service. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 font-sans antialiased">
      {/* Header Section */}
      <div className="bg-slate-900 pt-32 pb-48 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent opacity-50"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-none">
            {t('aiReportAnalyzer')}
          </h1>
          <p className="text-indigo-200 text-lg lg:text-xl font-bold uppercase tracking-[0.2em] max-w-2xl mx-auto">
            {t('reportAnalyzerSubtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-20">
        {/* Upload Card */}
        <div className="bg-white rounded-[4rem] shadow-2xl p-12 lg:p-20 border-2 border-slate-50 mb-16 animate-slide-up">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-4">{t('uploadMedicalReport')}</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] leading-relaxed mb-10">
                {t('uploadGuideline')}
              </p>
              
              <div className="relative group cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-50"
                />
                <div className={`p-10 rounded-[2.5rem] border-4 border-dashed transition-all flex flex-col items-center justify-center text-center ${file ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50 group-hover:bg-indigo-50 group-hover:border-indigo-200'}`}>
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">
                    {file ? '📄' : '📤'}
                  </div>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-widest">
                    {file ? file.name : t('clickToUpload')}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-2">PDF, PNG, JPG (MAX 10MB)</p>
                </div>
              </div>

              {error && (
                <div className="mt-8 p-6 bg-rose-50 border-2 border-rose-100 rounded-3xl flex items-center gap-4 animate-shake">
                  <span className="text-2xl">⚠️</span>
                  <p className="text-xs font-black text-rose-700 uppercase tracking-widest">{error}</p>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={loading || !file}
                className={`w-full mt-10 py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm transition-all shadow-2xl ${loading || !file ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 shadow-indigo-100'}`}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>{t('analyzing')}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-4">
                    <span>{t('startAnalysis')}</span>
                    <span className="text-xl">➔</span>
                  </div>
                )}
              </button>
            </div>

            <div className="lg:w-1/2 flex flex-col gap-6">
              {[
                { icon: '🔒', title: t('dataPrivacy'), desc: t('dataPrivacyDesc') },
                { icon: '⚡', title: t('instantResults'), desc: t('instantResultsDesc') },
                { icon: '🤖', title: t('aiIntelligence'), desc: t('aiIntelligenceDesc') }
              ].map((feature, i) => (
                <div key={i} className="flex gap-6 p-6 bg-slate-50/50 rounded-3xl border-2 border-slate-50">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-3xl shrink-0">{feature.icon}</div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tighter mb-1">{feature.title}</h4>
                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-700">
          {result ? (
            <>
              {/* Summary Hero */}
              <div className={`rounded-[4rem] p-12 lg:p-20 shadow-2xl border-2 flex flex-col lg:flex-row items-center justify-between gap-12 ${getRiskColor(result.risk_level)}`}>
                <div className="text-center lg:text-left flex-1">
                  <h3 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-4 leading-none">
                    {result.status || result.overview || "Health Overview"}
                  </h3>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
                     <span className="px-6 py-2 bg-white/50 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest">{t('riskLevel')}: {result.risk_level}</span>
                  </div>
                  <p className="text-sm lg:text-lg font-black uppercase tracking-widest opacity-80 leading-relaxed">
                    {result.overview}
                  </p>
                </div>
                <div className="w-48 h-48 lg:w-64 lg:h-64 bg-white rounded-full flex items-center justify-center text-7xl lg:text-9xl shadow-2xl animate-float">
                  {result.risk_level === 'low' ? '✅' : result.risk_level === 'moderate' ? '⚠️' : '🚨'}
                </div>
              </div>

              {/* Metrics Section */}
              <div className="bg-white rounded-[4rem] shadow-2xl border-2 border-slate-50 overflow-hidden">
                <div className="p-12 border-b-2 border-slate-50 flex items-center justify-between">
                  <h3 className="text-2xl font-black uppercase tracking-tight">{t('detailedMetrics')}</h3>
                </div>
                <div className="p-10 space-y-6">
                  {result.analysis && result.analysis.map((item, i) => (
                    <div key={i} className="group p-8 rounded-[2.5rem] border-2 border-slate-50 hover:border-blue-100 hover:bg-blue-50/20 transition-all flex flex-col lg:flex-row items-center justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">{item.metric}</h4>
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${getMetricStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose italic">"{item.interpretation}"</p>
                      </div>
                      <div className="flex gap-10">
                        <div className="text-center">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('yourValue')}</p>
                          <p className="text-2xl font-black text-slate-900 tracking-tighter">{item.value}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('normalRange')}</p>
                          <p className="text-sm font-black text-slate-600">{item.normal_range || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-[3.5rem] shadow-2xl p-12 border-2 border-slate-50">
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-10 flex items-center gap-6">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">💡</div>
                  {t('recommendations')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {result.recommendations && result.recommendations.slice(0, 6).map((rec, i) => (
                    <div key={i} className="flex items-start gap-6 p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100 hover:bg-indigo-50 hover:border-indigo-100 transition-all group">
                      <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-xs shadow-lg group-hover:scale-110 transition-transform">{i + 1}</div>
                      <p className="text-[11px] font-black text-slate-600 uppercase tracking-tight leading-relaxed">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-amber-50 border-4 border-amber-100 rounded-[2.5rem] p-10 flex items-center gap-8 shadow-xl">
                <div className="text-5xl animate-pulse">⚠️</div>
                <p className="text-[10px] font-black text-amber-900 uppercase tracking-widest leading-loose">
                  {t('disclaimer')}
                </p>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-[4rem] shadow-2xl p-24 text-center border-2 border-slate-50">
              <div className="text-9xl mb-12 animate-float">📄</div>
              <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-4">{t('noReportAnalyzed')}</h3>
              <p className="text-slate-400 font-black uppercase tracking-widest text-xs">{t('reportAnalyzerSubtitle')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
