import React, { useState } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function ReportAnalyzer() {
  const { t } = useLanguage();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [reportHistory, setReportHistory] = useState([]);

  // Sample test data for demonstration
  const sampleResults = {
    'pregnancy': {
      extracted_metrics: {
        'hemoglobin': '10.2 g/dL',
        'blood_pressure': '120/80 mmHg',
        'glucose': '95 mg/dL',
        'weight': '68 kg',
        'gestational_age': '24 weeks',
        'fetal_heartbeat': '155 bpm'
      },
      overview: 'Routine Pregnancy Report - 24 Weeks Gestation',
      analysis: [
        { metric: t('hemoglobin'), status: 'normal', value: '10.2 g/dL', normal_range: '10.5-13.5 g/dL', interpretation: 'Slightly low, slightly at risk for anemia' },
        { metric: t('bloodPressure'), status: 'normal', value: '120/80 mmHg', normal_range: '<140/90 mmHg', interpretation: 'Optimal for pregnancy' },
        { metric: 'Glucose (Fasting)', status: 'normal', value: '95 mg/dL', normal_range: '<95 mg/dL', interpretation: 'Within normal limits' },
        { metric: 'Fetal Heartbeat', status: 'normal', value: '155 bpm', normal_range: '120-160 bpm', interpretation: 'Healthy range' },
        { metric: 'Weight Gain', status: 'normal', value: '10 kg', normal_range: '11-15 kg (2nd trim)', interpretation: 'Adequate for 24 weeks' }
      ],
      risk_level: 'low',
      recommendations: [
        'Continue taking folic acid and iron supplements daily',
        'Maintain hemoglobin level - increase iron-rich foods (red meat, spinach, lentils)',
        'Continue regular check-ups every 2 weeks',
        'Monitor for gestational diabetes - repeat glucose test in 4 weeks',
        'Increase calcium intake for fetal bone development',
        'Maintain moderate exercise (walking, swimming, yoga)',
        'Ensure adequate sleep (8-10 hours daily)',
        'Stay hydrated - drink at least 8 glasses of water daily'
      ],
      healthcare_tips: [
        'Keep a log of fetal movements - should feel movement several times daily',
        'Monitor blood pressure at home if available',
        'Attend prenatal classes for birth preparation',
        'Discuss delivery options with your doctor'
      ]
    },
    'child': {
      extracted_metrics: {
        'hemoglobin': '11.5 g/dL',
        'weight': '15 kg',
        'height': '105 cm',
        'blood_pressure': '98/62 mmHg',
        'glucose': '88 mg/dL',
        'age': '6 years'
      },
      overview: 'Child Health Report - Age 6 Years',
      analysis: [
        { metric: t('hemoglobin'), status: 'normal', value: '11.5 g/dL', normal_range: '11.5-15.5 g/dL', interpretation: 'Healthy levels' },
        { metric: t('weight'), status: 'normal', value: '15 kg', normal_range: '14-18 kg', interpretation: 'Within normal range for age' },
        { metric: 'Height', status: 'normal', value: '105 cm', normal_range: '103-110 cm', interpretation: 'Normal growth pattern' },
        { metric: 'BMI', status: 'normal', value: '13.6', normal_range: '13.0-16.5', interpretation: 'Healthy weight for height' },
        { metric: t('bloodPressure'), status: 'normal', value: '98/62 mmHg', normal_range: '<100/65 mmHg', interpretation: 'Age-appropriate' }
      ],
      risk_level: 'low',
      recommendations: [
        'Continue balanced diet with adequate calcium and vitamin D for bone growth',
        'Ensure 8-10 hours of sleep daily for proper development',
        'Encourage physical activity - aim for 60 minutes daily',
        'Monitor for proper dental development - regular dentist checkups',
        'Keep immunizations up-to-date',
        'Limit screen time to 1-2 hours per day',
        'Ensure safe play environment for accident prevention',
        'Monitor school readiness and cognitive development'
      ],
      healthcare_tips: [
        'Schedule annual health checkups',
        'Maintain growth chart records',
        'Report any vision or hearing concerns promptly',
        'Ensure safe nutrition - avoid choking hazards'
      ]
    },
    'general': {
      extracted_metrics: {
        'hemoglobin': '13.2 g/dL',
        'blood_pressure': '118/76 mmHg',
        'glucose': '92 mg/dL',
        'cholesterol': '185 mg/dL',
        'age': '32 years'
      },
      overview: 'General Health Report - Age 32 Years',
      analysis: [
        { metric: t('hemoglobin'), status: 'normal', value: '13.2 g/dL', normal_range: '13.0-17.0 g/dL', interpretation: 'Healthy oxygen-carrying capacity' },
        { metric: t('bloodPressure'), status: 'normal', value: '118/76 mmHg', normal_range: '<120/80 mmHg', interpretation: 'Excellent cardiovascular health' },
        { metric: 'Glucose (Fasting)', status: 'normal', value: '92 mg/dL', normal_range: '70-100 mg/dL', interpretation: 'Excellent metabolic health' },
        { metric: 'Total Cholesterol', status: 'normal', value: '185 mg/dL', normal_range: '<200 mg/dL', interpretation: 'Desirable levels' },
        { metric: 'Overall Health', status: 'normal', value: 'Excellent', normal_range: 'All metrics within healthy range', interpretation: 'Overall excellent health status' }
      ],
      risk_level: 'low',
      recommendations: [
        'Continue current healthy lifestyle habits',
        'Maintain regular exercise routine (cardio and strength training)',
        'Eat heart-healthy diet rich in fruits, vegetables, and whole grains',
        'Limit salt and added sugars in diet',
        'Stay hydrated - drink 8-10 glasses of water daily',
        'Manage stress through meditation, yoga, or other relaxation techniques',
        'Get 7-9 hours of quality sleep each night',
        'Avoid smoking and limit alcohol consumption'
      ],
      healthcare_tips: [
        'Schedule annual health checkups and preventive screenings',
        'Track health metrics at home if available',
        'Maintain a healthy weight through balanced diet and exercise',
        'Keep all vaccinations up-to-date'
      ]
    }
  };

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
      case 'normal': return 'text-emerald-600 bg-emerald-50';
      case 'caution': return 'text-amber-600 bg-amber-50';
      case 'critical': return 'text-rose-600 bg-rose-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const isHealthRelatedFile = (filename) => {
    const healthKeywords = ['medical', 'health', 'report', 'lab', 'test', 'prescription', 'diagnosis', 'hospital', 'clinic', 'checkup', 'scan', 'xray', 'blood', 'glucose', 'hemoglobin'];
    const filename_lower = filename.toLowerCase();
    return healthKeywords.some(keyword => filename_lower.includes(keyword));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('❌ Invalid file type. PDF, JPG, PNG only.');
      return;
    }
    
    setFile(selectedFile);
    setError('');
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    if (!isHealthRelatedFile(file.name)) {
      setError('⚠️ This file doesn\'t appear to be health-related.');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/reports/analyze`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' }, timeout: 15000 }
      );

      const analysis = response.data.analysis || response.data;
      const processedResult = {
        ...analysis,
        filename: file.name,
        uploadedAt: new Date(),
        overview: analysis.overview || `${t('medicalReportAnalysis')} - ${file.name}`,
        analysis: analysis.analysis || [{ metric: t('extractedMetrics'), status: 'normal', value: file.name, interpretation: t('reportReceived') }],
        recommendations: analysis.recommendations || [t('consultProvider'), t('keepRecords'), t('followUp')]
      };
      
      setResult(processedResult);
      setReportHistory([...reportHistory, processedResult]);
      setError('');
      setFile(null);
    } catch (err) {
      setError('❌ Error analyzing report. Use sample data for demo.');
      console.error(err);
    }
    setLoading(false);
  };

  const showTestData = (reportType = 'pregnancy') => {
    const analysis = sampleResults[reportType];
    const reportNames = {
      'pregnancy': t('pregnancyReportSample'),
      'child': t('childHealthReportSample'),
      'general': t('generalHealthReportSample')
    };
    setResult(analysis);
    setReportHistory([...reportHistory, { ...analysis, uploadedAt: new Date(), filename: reportNames[reportType] }]);
    setError('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 bg-slate-50 min-h-screen font-sans">
      {/* Header */}
      <div className="mb-12 animate-slide-down">
        <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter mb-4">{t('medicalReportAnalyzer')}</h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">{t('reportAnalyzerSubtitle')}</p>
        <div className="h-1.5 w-24 bg-blue-600 rounded-full mt-6"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Upload Section */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-[3rem] shadow-2xl p-10 border-2 border-slate-50 sticky top-28">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">{t('clickToUpload')}</h3>
            
            <form onSubmit={handleUpload} className="space-y-6">
              <div className="group relative border-4 border-dashed border-slate-100 rounded-[2.5rem] p-12 text-center hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer shadow-inner overflow-hidden">
                <input type="file" onChange={handleFileChange} className="hidden" id="file-input" accept=".pdf,.jpg,.jpeg,.png" />
                <label htmlFor="file-input" className="cursor-pointer block relative z-10">
                  <div className="text-6xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">📄</div>
                  <p className="text-xs font-black text-slate-900 uppercase tracking-widest mb-2 truncate">
                    {file ? file.name : t('clickToUpload')}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{t('pdfPngJpg')}</p>
                </label>
                <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {error && <div className="bg-rose-50 border-2 border-rose-100 text-rose-700 px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest">{error}</div>}

              <button
                type="submit"
                disabled={loading || !file}
                className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? t('analyzing') : t('analyze')}
              </button>

              <div className="border-t-2 border-slate-50 pt-8">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{t('uploadOrTrySample')}:</p>
                <div className="space-y-4">
                  {[
                    { type: 'pregnancy', icon: '👶', color: 'bg-rose-600', label: t('pregnancyReportSample') },
                    { type: 'child', icon: '👧', color: 'bg-amber-500', label: t('childHealthReportSample') },
                    { type: 'general', icon: '👤', color: 'bg-emerald-600', label: t('generalHealthReportSample') }
                  ].map((sample) => (
                    <button
                      key={sample.type}
                      type="button"
                      onClick={() => showTestData(sample.type)}
                      className={`w-full py-4 ${sample.color} text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-${sample.color.split('-')[1]}-100 flex items-center justify-center gap-3`}
                    >
                      <span className="text-lg">{sample.icon}</span> {sample.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-8 space-y-10 animate-slide-up">
          {result ? (
            <>
              {/* AI Insight Summary */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white rounded-[3rem] shadow-2xl p-12 relative overflow-hidden group">
                <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                <div className="flex items-start gap-8 relative z-10">
                  <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-5xl shadow-2xl backdrop-blur-xl">🧠</div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{t('aiInsightSummary')}</h3>
                    <p className="text-blue-100 font-bold text-sm leading-relaxed uppercase tracking-tight">
                      {result.risk_level === 'low' && `${t('excellentResults')}. ${t('importantHealthcareTips')}.`}
                      {result.risk_level === 'moderate' && `${t('attentionNeeded')}. ${t('importantHealthcareTips')}.`}
                      {result.risk_level === 'high' && `${t('concerningFindings')}. ${t('importantHealthcareTips')}.`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Overview & Risk */}
              <div className="bg-white rounded-[3rem] shadow-2xl p-12 border-2 border-slate-50 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{t('reportOverview')}</p>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight">{result.overview}</h2>
                </div>
                <div className={`px-10 py-6 rounded-[2.5rem] border-4 flex items-center gap-8 shadow-xl ${getRiskColor(result.risk_level)}`}>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70">{t('overallRiskLevel')}</p>
                    <p className="text-2xl font-black uppercase tracking-tight">{result.risk_level}</p>
                  </div>
                  <div className="text-5xl animate-bounce">
                    {result.risk_level === 'low' ? '✅' : result.risk_level === 'moderate' ? '⚠️' : '🔴'}
                  </div>
                </div>
              </div>

              {/* Detailed Metrics */}
              <div className="bg-white rounded-[4rem] shadow-2xl border-2 border-slate-50 overflow-hidden">
                <div className="p-10 bg-slate-900 text-white flex items-center gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">📊</div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">{t('detailedMetrics')}</h3>
                </div>
                <div className="p-10 space-y-6">
                  {result.analysis.map((item, i) => (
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
                          <p className="text-sm font-black text-slate-600">{item.normal_range}</p>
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
                  {result.recommendations.slice(0, 6).map((rec, i) => (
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
