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
  const [useTestData, setUseTestData] = useState(false);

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
        { metric: 'Hemoglobin', status: 'normal', value: '10.2 g/dL', normal_range: '10.5-13.5 g/dL', interpretation: 'Slightly low, slightly at risk for anemia' },
        { metric: 'Blood Pressure', status: 'normal', value: '120/80 mmHg', normal_range: '<140/90 mmHg', interpretation: 'Optimal for pregnancy' },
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
        { metric: 'Hemoglobin', status: 'normal', value: '11.5 g/dL', normal_range: '11.5-15.5 g/dL', interpretation: 'Healthy levels' },
        { metric: 'Weight', status: 'normal', value: '15 kg', normal_range: '14-18 kg', interpretation: 'Within normal range for age' },
        { metric: 'Height', status: 'normal', value: '105 cm', normal_range: '103-110 cm', interpretation: 'Normal growth pattern' },
        { metric: 'BMI', status: 'normal', value: '13.6', normal_range: '13.0-16.5', interpretation: 'Healthy weight for height' },
        { metric: 'Blood Pressure', status: 'normal', value: '98/62 mmHg', normal_range: '<100/65 mmHg', interpretation: 'Age-appropriate' }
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
        { metric: 'Hemoglobin', status: 'normal', value: '13.2 g/dL', normal_range: '13.0-17.0 g/dL', interpretation: 'Healthy oxygen-carrying capacity' },
        { metric: 'Blood Pressure', status: 'normal', value: '118/76 mmHg', normal_range: '<120/80 mmHg', interpretation: 'Excellent cardiovascular health' },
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
      case 'low': return 'bg-green-50 border-green-200 text-green-800';
      case 'moderate': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'high': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  // Get metric status color
  const getMetricStatusColor = (status) => {
    switch (status) {
      case 'normal': return 'text-green-600 bg-green-50';
      case 'caution': return 'text-yellow-600 bg-yellow-50';
      case 'critical': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  // Get metric status icon
  const getMetricStatusIcon = (status) => {
    switch (status) {
      case 'normal': return '✓';
      case 'caution': return '⚠';
      case 'critical': return '✕';
      default: return '?';
    }
  };

  // Validate if file is health-related
  const isHealthRelatedFile = (filename) => {
    const healthKeywords = ['medical', 'health', 'report', 'lab', 'test', 'prescription', 'diagnosis', 'hospital', 'clinic', 'checkup', 'scan', 'xray', 'blood', 'glucose', 'hemoglobin'];
    const filename_lower = filename.toLowerCase();
    return healthKeywords.some(keyword => filename_lower.includes(keyword));
  };

  // Handle file change with validation
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }
    
    // Validate file type
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('❌ Invalid file type. Please upload PDF, JPG, or PNG files only.');
      return;
    }
    
    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (selectedFile.size > maxSize) {
      setError('❌ File is too large. Please upload a file smaller than 5MB.');
      return;
    }
    
    // Warn if filename doesn't seem health-related (but allow it)
    if (!isHealthRelatedFile(selectedFile.name)) {
      console.warn('File name does not appear health-related, but proceeding...');
    }
    
    setFile(selectedFile);
    setError('');
  };

  // Handle upload with health report detection
  const handleUpload = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file');
      return;
    }

    // Check if file seems health-related (Optional warning only)
    if (!isHealthRelatedFile(file.name)) {
      console.log('File name does not appear health-related, proceeding anyway...');
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      // Use MediNest backend API
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/reports/analyze`,
        formData,
        { 
          headers: { 'Content-Type': 'multipart/form-data' },
          timeout: 15000 
        }
      );

      // Check if response has the expected structure
      const analysis = response.data.analysis || response.data;
      
      // If basic response, create a comprehensive analysis
      const processedResult = {
        ...analysis,
        filename: file.name,
        uploadedAt: new Date(),
        overview: analysis.overview || `Health Report - ${file.name}`,
        analysis: analysis.analysis || [{
          metric: 'File Uploaded',
          status: 'processed',
          value: file.name,
          interpretation: 'Report received for analysis'
        }],
        recommendations: analysis.recommendations || [
          'Consult with your healthcare provider about these results',
          'Keep all health records in one accessible location',
          'Follow up on any recommended tests or treatments'
        ]
      };
      
      setResult(processedResult);
      setReportHistory([...reportHistory, processedResult]);
      setError('');
      setFile(null);
    } catch (err) {
      console.error('Analysis error:', err);
      
      // Provide more specific error messages
      if (err.response && err.response.status === 400) {
        setError('❌ Invalid health report format. Please ensure the document contains medical information (PDF, JPG, or PNG).');
      } else if (err.message.includes('timeout')) {
        setError('❌ Request timed out. Please try with a smaller file or check your connection.');
      } else {
        setError('❌ Error analyzing report. Please try again or use sample data to see how analysis works.');
        console.log('Note: To use file upload, ensure backend server is running on port 5000');
      }
      
      // Allow user to still see sample functionality
      setUseTestData(false);
    }
    setLoading(false);
  };

  // Show test data
  const showTestData = (reportType = 'pregnancy') => {
    const analysis = sampleResults[reportType];
    const reportNames = {
      'pregnancy': 'Sample Pregnancy Report (24 weeks)',
      'child': 'Sample Child Health Report (Age 6)',
      'general': 'Sample General Health Report (Age 32)'
    };
    setResult(analysis);
    setReportHistory([...reportHistory, { ...analysis, uploadedAt: new Date(), filename: reportNames[reportType] }]);
    setError('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">📊 {t('medicalReportAnalyzer')}</h1>
        <p className="text-gray-600">{t('reportAnalyzerSubtitle')}</p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section - Left Column */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
            <h3 className="text-lg font-bold text-gray-800 mb-4">{t('clickToUpload')}</h3>
            
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-500 transition cursor-pointer">
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input"
                  accept=".pdf,.jpg,.jpeg,.png"
                />
                <label htmlFor="file-input" className="cursor-pointer block">
                  <div className="text-3xl mb-2">📄</div>
                  <p className="text-sm font-semibold text-gray-800 mb-1">
                    {file ? file.name : t('clickToUpload')}
                  </p>
                  <p className="text-xs text-gray-600">{t('pdfPngJpg')}</p>
                </label>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !file}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 font-semibold transition text-sm"
              >
                {loading ? t('analyzing') : t('analyze')}
              </button>

              {/* Sample Reports Section */}
              <div className="border-t pt-4">
                <p className="text-xs font-semibold text-gray-800 mb-3">{t('uploadOrTrySample')}:</p>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => showTestData('pregnancy')}
                    className="w-full px-3 py-2 bg-pink-400 text-white rounded-lg hover:bg-pink-500 font-semibold transition text-xs"
                  >
                    👶 {t('pregnancyReportSample')}
                  </button>
                  <button
                    type="button"
                    onClick={() => showTestData('child')}
                    className="w-full px-3 py-2 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 font-semibold transition text-xs"
                  >
                    👧 {t('childHealthReportSample')}
                  </button>
                  <button
                    type="button"
                    onClick={() => showTestData('general')}
                    className="w-full px-3 py-2 bg-green-400 text-white rounded-lg hover:bg-green-500 font-semibold transition text-xs"
                  >
                    👤 {t('generalHealthReportSample')}
                  </button>
                </div>
              </div>
            </form>

            {/* Report History */}
            {reportHistory.length > 0 && (
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm font-semibold text-gray-800 mb-3">{t('recentReports')}</p>
                <div className="space-y-2">
                  {reportHistory.slice(-3).map((report, i) => (
                    <button
                      key={i}
                      onClick={() => setResult(report)}
                      className="text-left text-xs bg-gray-50 p-2 rounded hover:bg-gray-100 truncate w-full text-gray-700"
                    >
                      {report.filename}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Right Column */}
        <div className="lg:col-span-2">
          {result && (
            <div className="space-y-6">
              {/* AI Insight Summary */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-md p-6">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🧠</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2">{t('aiInsightSummary')}</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">
                      {result.overview || (
                        <>
                          {result.risk_level === 'low' && `${t('excellentResults')}. ${t('importantHealthcareTips')}.`}
                          {result.risk_level === 'moderate' && `${t('attentionNeeded')}. ${t('importantHealthcareTips')}.`}
                          {result.risk_level === 'high' && `${t('concerningFindings')}. ${t('importantHealthcareTips')}.`}
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Report Overview */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{result.report_type || result.overview || "Health Report Analysis"}</h2>
                <div className={`p-4 rounded-lg border-2 flex items-center justify-between ${getRiskColor(result.risk_level)}`}>
                  <div>
                    <p className="font-semibold text-sm">{t('overallRiskLevel')}</p>
                    <p className="text-lg font-bold uppercase">{result.risk_level || 'Unknown'}</p>
                  </div>
                  <div className="text-4xl">
                    {result.risk_level === 'low' && '✅'}
                    {result.risk_level === 'moderate' && '⚠️'}
                    {result.risk_level === 'high' && '🔴'}
                    {!['low', 'moderate', 'high'].includes(result.risk_level) && '📋'}
                  </div>
                </div>
              </div>

              {/* Key Findings */}
              {Array.isArray(result.analysis) && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 {t('keyFindings')}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {result.analysis.slice(0, 4).map((item, i) => (
                      <div key={i} className={`p-4 rounded-lg border-l-4 ${
                        item.status === 'normal' ? 'border-green-500 bg-green-50' :
                        item.status === 'caution' ? 'border-yellow-500 bg-yellow-50' :
                        'border-red-500 bg-red-50'
                      }`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800 text-sm">{item.metric}</p>
                            <p className="text-gray-700 font-bold text-lg">{item.value}</p>
                          </div>
                          <span className={`text-xl ${
                            item.status === 'normal' ? 'text-green-600' :
                            item.status === 'caution' ? 'text-yellow-600' :
                            'text-red-600'
                          }`}>
                            {item.status === 'normal' && '✓'}
                            {item.status === 'caution' && '⚠'}
                            {item.status === 'critical' && '✕'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-2">{item.interpretation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {/* Metrics Analysis */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">📊 {t('detailedMetrics')}</h3>
                <div className="space-y-3">
                  {Array.isArray(result.analysis) && result.analysis.length > 0 ? (
                    result.analysis.map((item, i) => (
                      <div key={i} className="border rounded-lg p-4 hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{item.metric}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${getMetricStatusColor(item.status)}`}>
                            {getMetricStatusIcon(item.status)} {(item.status || 'INFO').toUpperCase()}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm mb-2">
                          <div>
                            <p className="text-gray-600 text-xs font-semibold">Your Value</p>
                            <p className="font-semibold text-gray-800 text-base">{item.value || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-xs font-semibold">Normal Range</p>
                            <p className="text-gray-700 text-sm">{item.normal_range || 'Not specified'}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-xs font-semibold">Interpretation</p>
                            <p className="text-gray-700 text-sm">{item.interpretation || 'No interpretation provided'}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm text-center py-4 italic">Detailed metrics could not be extracted. Please see the summary above.</p>
                  )}
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Action Items & Recommendations</h3>
                <ul className="space-y-2">
                  {Array.isArray(result.recommendations) && result.recommendations.length > 0 ? (
                    result.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start text-gray-700 text-sm bg-blue-50 p-3 rounded-lg">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-500 text-white text-xs font-bold rounded-full mr-3 flex-shrink-0">{i + 1}</span>
                        <span>{rec}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-gray-500 text-sm p-3">No specific recommendations provided. Consult your doctor for next steps.</li>
                  )}
                </ul>
              </div>

              {/* Healthcare Tips */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-900 mb-4">🏥 Important Healthcare Tips</h3>
                <ul className="space-y-2">
                  {Array.isArray(result.healthcare_tips) && result.healthcare_tips.length > 0 ? (
                    result.healthcare_tips.map((tip, i) => (
                      <li key={i} className="flex items-start text-green-900 text-sm">
                        <span className="text-green-600 mr-3 font-bold text-lg">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))
                  ) : (
                    <li className="text-green-800 text-sm italic">General Tip: Always discuss AI-generated summaries with a qualified medical professional.</li>
                  )}
                </ul>
              </div>

              {/* Disclaimer */}
              <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
                <p className="text-sm text-orange-900">
                  <strong>⚠️ Important Disclaimer:</strong> This analysis is AI-powered and for informational purposes only. It does not replace professional medical diagnosis or treatment. Please consult your healthcare provider for personalized medical advice and confirmation of findings.
                </p>
              </div>
            </div>
          )}

          {!result && !useTestData && (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No Report Analyzed Yet</h3>
              <p className="text-gray-600 text-sm">Upload a medical report or try the sample data to see detailed analysis</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
