import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

const MotherReportAnalyzer = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock Gemini analysis
    setTimeout(() => {
      setResult({
        riskLevel: 'HIGH',
        explanation: t('severeAnemiaDetected'),
        action: t('ashaNotified'),
        vitals: [
          { name: 'Hb', value: '8.5 g/dL', status: 'LOW' },
          { name: 'BP', value: '145/95', status: 'HIGH' }
        ]
      });
      setLoading(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-pink-50/30 pb-12">
      <div className="max-w-2xl mx-auto px-4 pt-12">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/mother/home')} className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all">
            <span className="text-xl">←</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">{t('uploadYourHealthReport')}</h1>
            <p className="text-slate-500">{t('aiAnalyzeExplanation')}</p>
          </div>
        </div>

        {!result ? (
          <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-pink-100 border border-pink-100 animate-slide-up">
            <form onSubmit={handleUpload} className="space-y-6">
              <div className="border-4 border-dashed border-pink-100 rounded-[2rem] p-12 text-center hover:border-pink-300 transition-all cursor-pointer relative group">
                <input 
                  type="file" 
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">📄</div>
                <p className="text-xl font-bold text-slate-700">{file ? file.name : t('tapToSelectReport')}</p>
                <p className="text-slate-400 mt-2 text-sm">{t('pdfOrImageMax5MB')}</p>
              </div>

              <button 
                type="submit"
                disabled={!file || loading}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:shadow-pink-200 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>{t('aiIsAnalyzing')}</span>
                  </div>
                ) : t('analyzeMyReport')}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6 animate-slide-up">
            {/* Risk Card */}
            <div className={`p-8 rounded-[2rem] shadow-xl border-t-8 ${
              result.riskLevel === 'HIGH' ? 'bg-red-50 border-red-500 shadow-red-100' : 'bg-green-50 border-green-500 shadow-green-100'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-slate-500 font-bold uppercase tracking-wider text-sm mb-1">{t('yourRiskLevel')}</p>
                  <h2 className={`text-4xl font-black ${result.riskLevel === 'HIGH' ? 'text-red-600' : 'text-green-600'}`}>
                    {result.riskLevel === 'HIGH' ? t('highRisk') : t('lowRisk')}
                  </h2>
                </div>
                <div className="text-5xl">{result.riskLevel === 'HIGH' ? '🚨' : '✅'}</div>
              </div>
              
              <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl mb-6">
                <p className="text-slate-800 font-bold text-lg mb-2">{t('whyThisLevel')}</p>
                <p className="text-slate-600 leading-relaxed">{result.explanation}</p>
              </div>

              <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl">
                <p className="text-slate-800 font-bold text-lg mb-2">{t('nextStep')}</p>
                <p className="text-slate-600 font-medium">{result.action}</p>
              </div>
            </div>

            {/* Vitals Summary */}
            <div className="grid grid-cols-2 gap-4">
              {result.vitals.map((v, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <p className="text-slate-400 font-bold text-xs uppercase mb-1">{v.name}</p>
                  <p className={`text-2xl font-black ${v.status === 'HIGH' || v.status === 'LOW' ? 'text-rose-600' : 'text-slate-800'}`}>
                    {v.value}
                  </p>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                    v.status === 'NORMAL' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {v.status === 'NORMAL' ? t('normal') : v.status}
                  </span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setResult(null)}
              className="w-full py-4 text-slate-500 font-bold hover:text-slate-800 transition-colors"
            >
              {t('uploadAnotherReport')}
            </button>

            {/* Emergency Button */}
            <a 
              href="tel:108"
              className="flex items-center justify-center gap-3 bg-red-600 text-white py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-red-700 transition-all"
            >
              <span>🚨</span>
              <span>{t('emergencyCall108')}</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default MotherReportAnalyzer;
