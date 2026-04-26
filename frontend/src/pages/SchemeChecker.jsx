import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function SchemeChecker() {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterState, setFilterState] = useState('Karnataka');
  const [filterType, setFilterType] = useState('all');
  const [selectedScheme, setSelectedScheme] = useState(null);

  // Complete scheme database with English and Kannada names/descriptions
  const schemes = [
    {
      id: 1,
      name: 'Janani Suraksha Yojana (JSY)',
      nameKn: 'ಜನನಿ ಸುರಕ್ಷೆ ಯೋಜನೆ',
      description: 'Promotes institutional delivery and reduces maternal mortality',
      descriptionKn: 'ಸಾಂಸ್ಥೆಯ ಸುಲಭ ಹೆರುವಿಕೆ ಹೆಚ್ಚಿಸುತ್ತದೆ ಮತ್ತು ತಾಯಿ ಸಾವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ',
      type: 'Maternal Health',
      typeKn: 'ತಾಯಿ ಆರೋಗ್ಯ',
      amount: 'Variable (up to ₹1,400)',
      states: ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu'],
      eligibility: {
        criteria: 'All pregnant women, especially in rural areas',
        criteriaKn: 'ಎಲ್ಲಾ ಗರ್ಭವತಿ ಮಹಿಳೆಗಳು, ವಿಶೇಷವಾಗಿ ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಲ್ಲಿ'
      },
      benefits: ['Free hospitalization during delivery', 'Cash assistance (₹600 mother, ₹200 ASHA worker)', 'Free transport to hospital', 'Free meals during hospital stay'],
      benefitsKn: ['ಹೆರುವಿಕೆಯ ಸಮಯದಲ್ಲಿ ಉಚಿತ ಆಸ್ಪತ್ರೆ', 'ನಗದು ಸಹಾಯ (₹600 ತಾಯಿ, ₹200 ASHA)', 'ಆಸ್ಪತ್ರೆಗೆ ಉಚಿತ ಸಾರಿಗೆ', 'ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಉಚಿತ ಭೋಜನ'],
      authority: 'Ministry of Health & Family Welfare',
      authorityKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ',
      documents: ['Aadhar card', 'Pregnancy certificate'],
      documentsKn: ['ಆಧಾರ ಕಾರ್ಡ್', 'ಗರ್ಭಾವಸ್ಥೆ ಪ್ರಮಾಣಪತ್ರ'],
      website: 'https://www.pib.gov.in',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
      nameKn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾತೃ ವಂದನೆ ಯೋಜನೆ',
      description: 'Direct cash transfer to pregnant and lactating mothers',
      descriptionKn: 'ಗರ್ಭವತಿ ಮತ್ತು ಹಾಲುಣಿಸುವ ತಾಯಿಗಳಿಗೆ ನೇರ ನಗದು ವರ್ಗಾವಣೆ',
      type: 'Cash Assistance',
      typeKn: 'ನಗದು ಸಹಾಯ',
      amount: '₹5,000 total',
      states: ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu'],
      eligibility: {
        criteria: 'Pregnant women ≥19 years, for first child only',
        criteriaKn: 'ಗರ್ಭವತಿ ಮಹಿಳೆಗಳು ≥19 ವರ್ಷ, ಮೊದಲ ಮಗುವಿಗೆ ಮಾತ್ರ'
      },
      benefits: ['₹5,000 cash assistance in installments', 'Nutrition support advice', 'Health checkups', 'Digital health records'],
      benefitsKn: ['₹5,000 ನಗದು ಸಹಾಯ ಕಂತುಗಳಲ್ಲಿ', 'ಪೋಷಣೆ ಸಮರ್ಥನ ಸಲಹೆ', 'ಆರೋಗ್ಯ ಪರೀಕ್ಷೆಗಳು', 'ಡಿಜಿಟಲ್ ಆರೋಗ್ಯ ರೆಕಾರ್ಡ್'],
      authority: 'Ministry of Women & Child Development',
      authorityKn: 'ಮಹಿಳೆ ಮತ್ತು ಮಗುವಿನ ಅಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ',
      documents: ['Aadhar card', 'Bank account details', 'Pregnancy certificate'],
      documentsKn: ['ಆಧಾರ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ', 'ಗರ್ಭಾವಸ್ಥೆ ಪ್ರಮಾಣಪತ್ರ'],
      website: 'https://www.pmmvy.nic.in',
      status: 'Active'
    },
    {
      id: 11,
      name: 'Indira Gandhi Matritva Sahyog Yojana - Karnataka',
      nameKn: 'ಇಂದಿರಾ ಗಾಂಧಿ ಮಾತೃತ್ವ ಸಹಾಯ ಯೋಜನೆ - ಕರ್ನಾಟಕ',
      description: 'Conditional cash transfer for pregnant women in Karnataka',
      descriptionKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಗರ್ಭವತಿ ಮಹಿಳೆಗಳಿಗೆ ಷರತ್ತುಬದ್ಧ ನಗದು ವರ್ಗಾವಣೆ',
      type: 'Cash Assistance',
      typeKn: 'ನಗದು ಸಹಾಯ',
      amount: '₹4,000-6,000',
      states: ['Karnataka'],
      eligibility: {
        criteria: 'Pregnant women ≥19 years, BPL/SC/ST, first two pregnancies',
        criteriaKn: '≥19 ವರ್ಷ ಗರ್ಭವತಿ, BPL/SC/ST, ಮೊದಲ ಎರಡು ಗರ್ಭಾವಸ್ಥೆ'
      },
      benefits: ['Cash assistance in installments', 'Incentive for immunization', 'Nutritional support', 'Health monitoring'],
      benefitsKn: ['ಕಂತುಗಳಲ್ಲಿ ನಗದು ಸಹಾಯ', 'ಲಸಿಕರಣ ಪ್ರೋತ್ಸಾಹ', 'ಪೋಷಣೆ ಸಮರ್ಥನ', 'ಆರೋಗ್ಯ ಮೇಲ್ವಾಚನ'],
      authority: 'Department of Health & Family Welfare, Karnataka',
      authorityKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ವಿಭಾಗ, ಕರ್ನಾಟಕ',
      documents: ['Aadhar', 'BPL card if BPL', 'Caste certificate if SC/ST'],
      documentsKn: ['ಆಧಾರ', 'BPL ಕಾರ್ಡ್ ಬೇಕಾದಲ್ಲಿ', 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಬೇಕಾದಲ್ಲಿ'],
      website: 'https://www.wcd.nic.in',
      status: 'Active'
    },
    {
      id: 12,
      name: 'Matru Poorna Maternity Assistance - Karnataka',
      nameKn: 'ಮಾತೃ ಪೂರ್ಣ ಪ್ರೇತತ್ವ ಸಹಾಯ - ಕರ್ನಾಟಕ',
      description: 'Complete maternal support scheme for pregnant and lactating women',
      descriptionKn: 'ಗರ್ಭವತಿ ಮತ್ತು ಹಾಲುಣಿಸುವ ಮಹಿಳೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಮಾತೃತ್ವ ಸಹಾಯ',
      type: 'Maternal Health',
      typeKn: 'ತಾಯಿ ಆರೋಗ್ಯ',
      amount: '₹4,000 + Nutrition',
      states: ['Karnataka'],
      eligibility: {
        criteria: 'Pregnant or lactating mothers, registered with health services',
        criteriaKn: 'ಗರ್ಭವತಿ ಅಥವಾ ಹಾಲುಣಿಸುವ ತಾಯಿಗಳು, ಆರೋಗ್ಯ ಸೇವೆಯೊಂದಿಗೆ ನೋಂದಾಯಿತ'
      },
      benefits: ['Cash assistance', 'Supplementary nutrition (Protein-rich foods)', 'Medical supervision', 'Health counseling', 'Immunization support'],
      benefitsKn: ['ನಗದು ಸಹಾಯ', 'ಪೂರಕ ಪೋಷಣೆ (ಪ್ರೋಟೀನ್-ಸಮೃದ್ಧ ಆಹಾರ)', 'ವೈದ್ಯಕೀಯ ಮೇಲ್ವಾಚನ', 'ಆರೋಗ್ಯ ಸಂಪರ್ಕ', 'ಲಸಿಕರಣ ಸಮರ್ಥನ'],
      authority: 'Department of Health & Family Welfare, Karnataka',
      authorityKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ವಿಭಾಗ, ಕರ್ನಾಟಕ',
      documents: ['Aadhar', 'Pregnancy certificate', 'ASHA registration proof'],
      documentsKn: ['ಆಧಾರ', 'ಗರ್ಭಾವಸ್ಥೆ ಪ್ರಮಾಣಪತ್ರ', 'ASHA ನೋಂದಾಯನ ಪುರಾವೆ'],
      website: 'https://www.karnataka.gov.in',
      status: 'Active'
    },
    {
      id: 13,
      name: 'Rajyotsava Maternity Benefit - Karnataka',
      nameKn: 'ರಾಜ್ಯೋತ್ಸವ ಪ್ರೇತತ್ವ ಲಾಭ - ಕರ್ನಾಟಕ',
      description: 'State-specific maternal benefit scheme for Karnataka residents',
      descriptionKn: 'ಕರ್ನಾಟಕ ನಿವಾಸಿಗಳಿಗೆ ರಾಜ್ಯ-ನಿರ್ದಿಷ್ಟ ತಾಯಿ ಲಾಭ ಯೋಜನೆ',
      type: 'Cash Assistance',
      typeKn: 'ನಗದು ಸಹಾಯ',
      amount: '₹5,000',
      states: ['Karnataka'],
      eligibility: {
        criteria: 'Karnataka domicile, registered pregnant women',
        criteriaKn: 'ಕರ್ನಾಟಕ ನಿವಾಸಸ್ಥಾನ, ನೋಂದಾಯಿತ ಗರ್ಭವತಿ ಮಹಿಳೆಗಳು'
      },
      benefits: ['One-time cash benefit of ₹5,000', 'Free delivery services', 'Antenatal care support', 'Postnatal care'],
      benefitsKn: ['₹5,000 ಏಕ-ಸಮಯ ನಗದು ಲಾಭ', 'ಉಚಿತ ಹೆರುವಿಕೆ ಸೇವೆಗಳು', 'ಪ್ರಸವ ಪೂರ್ವ ಕಾಳಜಿ ಸಮರ್ಥನ', 'ಪ್ರಸವ ಮಾತ್ರ ಕಾಳಜಿ'],
      authority: 'Government of Karnataka',
      authorityKn: 'ಕರ್ನಾಟಕ ಸರಕಾರ',
      documents: ['Karnataka domicile certificate', 'Aadhar', 'Health facility registration'],
      documentsKn: ['ಕರ್ನಾಟಕ ನಿವಾಸಸ್ಥಾನ ಪ್ರಮಾಣಪತ್ರ', 'ಆಧಾರ', 'ಆರೋಗ್ಯ ಸಾಧನ ನೋಂದಾಯನ'],
      website: 'https://www.karnataka.gov.in',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Rashtriya Bal Swasthya Karyakaram (RBSK)',
      nameKn: 'ರಾಷ್ಟ್ರೀಯ ಬಾಲ ಸ್ವಾಸ್ಥ್ಯ ಕಾರ್ಯಕ್ರಮ',
      description: 'Comprehensive screening for children 6 months to 18 years',
      descriptionKn: '6 ತಿಂಗಳು ರಿಂದ 18 ವರ್ಷಗಳ ಮಕ್ಕಳ ಸಮಗ್ರ ಸ್ಕ್ರೀನಿಂಗ್',
      type: 'Child Health',
      typeKn: 'ಮಗುವಿನ ಆರೋಗ್ಯ',
      amount: 'Free services',
      states: ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu'],
      eligibility: {
        criteria: 'All children 6 months to 18 years',
        criteriaKn: '6 ತಿಂಗಳು ರಿಂದ 18 ವರ್ಷ ಎಲ್ಲಾ ಮಕ್ಕಳು'
      },
      benefits: ['Free health screening camps', 'Free treatment for detected defects', 'Health counseling', 'Vaccination support'],
      benefitsKn: ['ಉಚಿತ ಆರೋಗ್ಯ ಪರೀಕ್ಷೆ ಶಿಬಿರ', 'ಪತ್ತೆಯಾದ ವಿರೂಪತೆಗಳ ಉಚಿತ ಚಿಕಿತ್ಸೆ', 'ಆರೋಗ್ಯ ಸಂಪರ್ಕ', 'ಲಸಿಕರಣ ಸಮರ್ಥನ'],
      authority: 'Ministry of Health & Family Welfare',
      authorityKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ',
      documents: ['Child\'s birth certificate', 'Parent ID'],
      documentsKn: ['ಮಗುವಿನ ಜನ್ಮ ಪ್ರಮಾಣಪತ್ರ', 'ಪೋಷಕ ID'],
      website: 'https://rbsk.gov.in',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Integrated Child Development Services (ICDS)',
      nameKn: 'ಸಮಗ್ರ ಮಗುವಿನ ಅಭಿವೃದ್ಧಿ ಸೇವೆಗಳು',
      description: 'Nutritional and developmental support for young children',
      descriptionKn: 'ಚಿಕ್ಕ ಮಕ್ಕಳ ಪೋಷಣೆ ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಸಹಾಯ',
      type: 'Child Nutrition',
      typeKn: 'ಮಗುವಿನ ಪೋಷಣೆ',
      amount: '₹450-600 monthly',
      states: ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu'],
      eligibility: {
        criteria: 'Children <6 years, pregnant and lactating mothers',
        criteriaKn: '6 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಮಕ್ಕಳು, ಗರ್ಭವತಿ ಮತ್ತು ಹಾಲುಣಿಸುವ ತಾಯಿಗಳು'
      },
      benefits: ['Supplementary nutrition', 'Pre-school education', 'Health checkups', 'Immunization support', 'Growth monitoring'],
      benefitsKn: ['ಪೂರಕ ಪೋಷಣೆ', 'ಪೂರ್ವ ಶಾಲಾ ಶಿಕ್ಷೆ', 'ಆರೋಗ್ಯ ಪರೀಕ್ಷೆಗಳು', 'ಲಸಿಕರಣ ಸಮರ್ಥನ', 'ಬೆಳವಣಿಗೆ ಮೇಲ್ವಾಚನ'],
      authority: 'Ministry of Women & Child Development',
      authorityKn: 'ಮಹಿಳೆ ಮತ್ತು ಮಗುವಿನ ಅಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ',
      documents: ['Birth certificate', 'Residence proof'],
      documentsKn: ['ಜನ್ಮ ಪ್ರಮಾಣಪತ್ರ', 'ನಿವಾಸ ಪುರಾವೆ'],
      website: 'https://icds-wcd.nic.in',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Ayushman Bharat - PMJAY',
      nameKn: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ - PMJAY',
      description: 'Health insurance for poor and vulnerable families',
      descriptionKn: 'ಬಡ ಮತ್ತು ದುರ್ಬಲ ಕುಟುಂಬಗಳಿಗೆ ಆರೋಗ್ಯ ವಿಮೆ',
      type: 'Health Insurance',
      typeKn: 'ಆರೋಗ್ಯ ವಿಮೆ',
      amount: '₹5 lakh annual',
      states: ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu'],
      eligibility: {
        criteria: 'BPL families, identified vulnerable groups',
        criteriaKn: 'BPL ಕುಟುಂಬಗಳು, ಗುರುತಿಸಿದ ದುರ್ಬಲ ವರ್ಗಗಳು'
      },
      benefits: ['₹5 lakh health insurance per year', 'Free hospitalization', 'Free medicines and diagnostics', 'Emergency transport', 'Covers 1,393 procedures'],
      benefitsKn: ['ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ವಿಮೆ', 'ಉಚಿತ ಆಸ್ಪತ್ರೆ', 'ಉಚಿತ ಔಷಧ ಮತ್ತು ರೋಗನಿರ್ಣಯ', 'ತುರ್ತು ಸಾರಿಗೆ', '1,393 ವಿಧಿಗಳನ್ನು ಕವರ್'],
      authority: 'Ministry of Labour & Employment',
      authorityKn: 'ಕಾರ್ಮಿಕ ಮತ್ತು ಕೆಲಸ ಸಚಿವಾಲಯ',
      documents: ['BPL card', 'Aadhar', 'Income certificate'],
      documentsKn: ['BPL ಕಾರ್ಡ್', 'ಆಧಾರ', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ'],
      website: 'https://pmjay.gov.in',
      status: 'Active'
    }
  ];

  // Filter schemes
  const filteredSchemes = useMemo(() => {
    return schemes.filter(scheme => {
      const schemeName = language === 'kn' ? scheme.nameKn : scheme.name;
      const schemeType = language === 'kn' ? scheme.typeKn : scheme.type;
      
      const matchesSearch = schemeName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           schemeType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           scheme.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesState = filterState === 'all' ? true : scheme.states.includes(filterState) || scheme.states.includes('all');
      const matchesType = filterType === 'all' || scheme.type === filterType;
      
      return matchesSearch && matchesState && matchesType;
    });
  }, [searchQuery, filterState, filterType, language]);

  const schemeTypes = [
    { en: 'Maternal Health', kn: 'ತಾಯಿ ಆರೋಗ್ಯ' },
    { en: 'Cash Assistance', kn: 'ನಗದು ಸಹಾಯ' },
    { en: 'Child Health', kn: 'ಮಗುವಿನ ಆರೋಗ್ಯ' },
    { en: 'Child Nutrition', kn: 'ಮಗುವಿನ ಪೋಷಣೆ' },
    { en: 'Health Insurance', kn: 'ಆರೋಗ್ಯ ವಿಮೆ' }
  ];

  const states = ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu', 'West Bengal', 'Rajasthan', 'Madhya Pradesh'];

  const getDisplayName = (enName, knName) => {
    return language === 'kn' ? knName : enName;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">💰 {t('schemeChecker')}</h1>
        <p className="text-gray-600 text-lg">{t('findSchemes')}</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="mb-4">
          <input
            type="text"
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">{t('schemeType')}</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">{t('allTypes')}</option>
              {schemeTypes.map(type => (
                <option key={type.en} value={type.en}>{getDisplayName(type.en, type.kn)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">{t('state')}</label>
            <select
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {states.map(state => (
                <option key={state} value={state}>
                  {state === 'all' ? t('allStates') : state}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="mb-6 text-sm text-gray-600">
        {t('foundSchemes')} <strong>{filteredSchemes.length}</strong> {filteredSchemes.length === 1 ? t('scheme') : `${t('scheme')}s`}
      </div>

      {/* Schemes Grid */}
      <div className="space-y-4 mb-8">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{getDisplayName(scheme.name, scheme.nameKn)}</h3>
              <p className="text-gray-600 text-sm mb-3">{getDisplayName(scheme.description, scheme.descriptionKn)}</p>
              
              <div className="flex gap-2 flex-wrap mb-3">
                <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {getDisplayName(scheme.type, scheme.typeKn)}
                </span>
                <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {scheme.amount}
                </span>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>{t('eligibleSchemes')}:</strong> {getDisplayName(scheme.eligibility.criteria, scheme.eligibility.criteriaKn)}
                </p>
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setSelectedScheme(scheme)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold text-sm"
                >
                  {t('viewDetails')}
                </button>
                <a
                  href={scheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition font-semibold text-sm"
                >
                  {t('applyOnline')}
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">{t('noSchemesFound')}</p>
          </div>
        )}
      </div>

      {/* Scheme Details Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-screen overflow-y-auto">
            <div className="p-8">
              {/* Close Button */}
              <button
                onClick={() => setSelectedScheme(null)}
                className="float-right text-gray-500 text-3xl hover:text-gray-700"
              >
                ×
              </button>

              {/* Scheme Name */}
              <h2 className="text-3xl font-bold text-gray-800 mb-4">{getDisplayName(selectedScheme.name, selectedScheme.nameKn)}</h2>

              {/* Scheme Type & Amount */}
              <div className="flex gap-2 flex-wrap mb-6">
                <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                  {getDisplayName(selectedScheme.type, selectedScheme.typeKn)}
                </span>
                <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                  {selectedScheme.amount}
                </span>
              </div>

              {/* Description */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700">{getDisplayName(selectedScheme.description, selectedScheme.descriptionKn)}</p>
              </div>

              {/* Eligibility */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{t('eligibleSchemes')}</h3>
                <p className="text-gray-700">{getDisplayName(selectedScheme.eligibility.criteria, selectedScheme.eligibility.criteriaKn)}</p>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{t('benefits')}</h3>
                <ul className="space-y-2">
                  {selectedScheme.benefits.map((benefit, i) => (
                    <li key={i} className="text-gray-700 flex items-start">
                      <span className="text-green-500 mr-3 font-bold">✓</span>
                      <span>{language === 'kn' ? selectedScheme.benefitsKn[i] : benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documents Required */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{t('documentsRequired')}</h3>
                <ul className="space-y-2">
                  {selectedScheme.documents.map((doc, i) => (
                    <li key={i} className="text-gray-700 flex items-start">
                      <span className="text-blue-500 mr-3 font-bold">•</span>
                      <span>{language === 'kn' ? selectedScheme.documentsKn[i] : doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Authority */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>{t('authority')}:</strong> {getDisplayName(selectedScheme.authority, selectedScheme.authorityKn)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="flex-1 px-4 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 font-semibold"
                >
                  {t('close')}
                </button>
                <a
                  href={selectedScheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold text-center"
                >
                  {t('applyOnline')}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
