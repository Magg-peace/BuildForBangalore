import React, { useState, useMemo } from 'react';

export default function SchemeChecker() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterState, setFilterState] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [eligibilityAnswers, setEligibilityAnswers] = useState({});

  // Comprehensive Scheme Database
  const schemes = [
    {
      id: 1,
      name: 'Janani Suraksha Yojana (JSY)',
      description: 'Promotes institutional delivery and reduces maternal mortality',
      type: 'Maternal Health',
      amount: 'Variable (up to ₹1,400)',
      states: ['all states'],
      eligibility: {
        questions: ['Is the mother pregnant?', 'Does she plan to deliver in a hospital?'],
        criteria: 'All pregnant women, especially in rural areas'
      },
      benefits: [
        'Free hospitalization during delivery',
        'Cash assistance (₹600 mother, ₹200 ASHA worker)',
        'Free transport to hospital',
        'Free meals during hospital stay'
      ],
      authority: 'Ministry of Health & Family Welfare',
      documents: ['Aadhar card', 'Pregnancy certificate'],
      website: 'https://www.pib.gov.in',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
      description: 'Direct cash transfer to pregnant and lactating mothers',
      type: 'Cash Assistance',
      amount: '₹5,000 total',
      states: ['all states'],
      eligibility: {
        questions: ['Is mother aged ≥19 years?', 'Is this the first pregnancy?', 'Has mother registered with ASHA in first trimester?'],
        criteria: 'Pregnant women ≥19 years, for first child only'
      },
      benefits: [
        '₹5,000 cash assistance in installments',
        'Nutrition support advice',
        'Health checkups',
        'Digital health records'
      ],
      authority: 'Ministry of Women & Child Development',
      documents: ['Aadhar card', 'Bank account details', 'Pregnancy certificate'],
      website: 'https://www.pmmvy.nic.in',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Rashtriya Bal Swasthya Karyakaram (RBSK)',
      description: 'Comprehensive screening, prevention and management of diseases for children',
      type: 'Child Health',
      amount: 'Free services',
      states: ['all states'],
      eligibility: {
        questions: ['Is child between 6 months and 18 years?'],
        criteria: 'All children 6 months to 18 years'
      },
      benefits: [
        'Free health screening camps',
        'Free treatment for detected defects',
        'Health counseling',
        'Vaccination support',
        'Nutritional assessment'
      ],
      authority: 'Ministry of Health & Family Welfare',
      documents: ['Child\'s birth certificate', 'Parent ID'],
      website: 'https://rbsk.gov.in',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Integrated Child Development Services (ICDS)',
      description: 'Comprehensive nutritional and developmental support for young children',
      type: 'Child Nutrition',
      amount: '₹450-600 monthly (food)',
      states: ['all states'],
      eligibility: {
        questions: ['Child aged <6 years OR mother pregnant/lactating?', 'Lives in rural/urban slum?'],
        criteria: 'Children <6 years, pregnant and lactating mothers'
      },
      benefits: [
        'Supplementary nutrition (THR)',
        'Pre-school education',
        'Health checkups',
        'Immunization support',
        'Growth monitoring'
      ],
      authority: 'Ministry of Women & Child Development',
      documents: ['Birth certificate', 'Residence proof', 'Mother\'s ID'],
      website: 'https://icds-wcd.nic.in',
      status: 'Active'
    },
    {
      id: 5,
      name: 'Scheme for Protection and Empowerment of Persons with Disabilities',
      description: 'Support for children with congenital/developmental disabilities',
      type: 'Special Support',
      amount: '₹600-900 monthly (varies)',
      states: ['all states'],
      eligibility: {
        questions: ['Child aged <18 years with disability?', 'Disability >40%?'],
        criteria: 'Children with recognized disabilities affecting >40% functioning'
      },
      benefits: [
        'Monthly cash assistance',
        'Free therapy services',
        'Assistive devices (hearing aids, glasses, etc)',
        'Educational support',
        'Skill development support'
      ],
      authority: 'Ministry of Social Justice & Empowerment',
      documents: ['Disability certificate', 'Birth certificate', 'Parent ID'],
      website: 'https://disabilityaffairs.gov.in',
      status: 'Active'
    },
    {
      id: 6,
      name: 'Ayushman Bharat - PMJAY',
      description: 'Health insurance coverage for poor and vulnerable families',
      type: 'Health Insurance',
      amount: '₹5 lakh annual coverage',
      states: ['all states'],
      eligibility: {
        questions: ['BPL family?', 'Family income <specified limit for state?', 'Member <60 years and pregnant?'],
        criteria: 'BPL families, identified vulnerable groups, annual income <specified limit'
      },
      benefits: [
        '₹5 lakh health insurance per year',
        'Free hospitalization',
        'Free medicines and diagnostics',
        'Emergency transport',
        'Covers 1,393 procedures'
      ],
      authority: 'Ministry of Labour & Employment',
      documents: ['BPL card/status proof', 'Aadhar', 'Income certificate'],
      website: 'https://pmjay.gov.in',
      status: 'Active'
    },
    {
      id: 7,
      name: 'Poshan Abhiyaan (POSHAN 2.0)',
      description: 'Nutrition Mission to improve nutritional outcomes',
      type: 'Nutrition',
      amount: 'Variable assistance',
      states: ['all states'],
      eligibility: {
        questions: ['Pregnant woman OR lactating mother OR malnourished child <6 years?'],
        criteria: 'Pregnant/lactating mothers, children <6 years, especially in high-burden districts'
      },
      benefits: [
        'Nutrition counseling',
        'Food supplements',
        'Health awareness programs',
        'Fortified food provision',
        'Community cooking demonstrations'
      ],
      authority: 'Ministry of Women & Child Development',
      documents: ['Pregnancy/lactation proof', 'Child health card'],
      website: 'https://poshanabhiyaan.gov.in',
      status: 'Active'
    },
    {
      id: 8,
      name: 'Mid Day Meal Scheme (MDMS)',
      description: 'Free meal for school children to improve nutrition and attendance',
      type: 'Child Nutrition',
      amount: 'Free meals (estimated ₹2,000+ per year)',
      states: ['all states'],
      eligibility: {
        questions: ['Child studying in government school?', 'Age 6-14 years?'],
        criteria: 'All children in government and aided schools, Classes I-VIII'
      },
      benefits: [
        'Free nutritious meal daily',
        'Improved school attendance',
        'Better academic performance',
        'Nutritional development',
        'Reduced dropout rates'
      ],
      authority: 'Ministry of Education',
      documents: ['School enrollment proof'],
      website: 'https://mdms.nic.gov.in',
      status: 'Active'
    },
    {
      id: 9,
      name: 'Indira Gandhi Matritva Sahyog Yojana (IGMSY)',
      description: 'Conditional cash transfer for maternal and child nutrition',
      type: 'Cash Assistance',
      amount: '₹4,000-6,000',
      states: ['selected states'],
      eligibility: {
        questions: ['Pregnant woman aged ≥19 years?', 'Family BPL or SC/ST?', 'First two pregnancies?'],
        criteria: 'Pregnant women ≥19 years, BPL/SC/ST, first two pregnancies'
      },
      benefits: [
        'Cash assistance in installments',
        'Incentive for immunization',
        'Nutritional support',
        'Health monitoring'
      ],
      authority: 'Ministry of Women & Child Development',
      documents: ['Aadhar', 'BPL card if BPL', 'Caste certificate if SC/ST'],
      website: 'https://www.wcd.nic.in',
      status: 'Active'
    },
    {
      id: 10,
      name: 'Lactation Hospitalization Scheme',
      description: 'Support for breastfeeding mothers',
      type: 'Maternal Health',
      amount: 'Variable cash assistance',
      states: ['all states'],
      eligibility: {
        questions: ['Is mother currently breastfeeding (up to 6 months post-delivery)?'],
        criteria: 'Lactating mothers within 6 months of delivery'
      },
      benefits: [
        'Nutrition support',
        'Health counseling',
        'Free medical checkups',
        'Mental health support',
        'Legal support if needed'
      ],
      authority: 'Ministry of Health & Family Welfare',
      documents: ['Delivery proof', 'Child\'s birth certificate'],
      website: 'https://nhm.gov.in',
      status: 'Active'
    }
  ];

  // Filter schemes
  const filteredSchemes = useMemo(() => {
    return schemes.filter(scheme => {
      const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           scheme.type.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesState = filterState === 'all' || scheme.states.includes(filterState) || scheme.states.includes('all states');
      const matchesType = filterType === 'all' || scheme.type === filterType;
      
      return matchesSearch && matchesState && matchesType;
    });
  }, [searchQuery, filterState, filterType]);

  // Get unique types
  const schemeTypes = ['Maternal Health', 'Cash Assistance', 'Child Health', 'Child Nutrition', 'Special Support', 'Health Insurance', 'Nutrition'];

  // Get unique states
  const states = ['all', 'Karnataka', 'Delhi', 'Maharashtra', 'Tamil Nadu', 'West Bengal', 'Rajasthan', 'Madhya Pradesh'];

  // Check eligibility
  const checkEligibility = (scheme) => {
    const answers = eligibilityAnswers[scheme.id] || {};
    const eligibleQuestions = Object.keys(answers).length;
    const percentage = (eligibleQuestions / scheme.eligibility.questions.length) * 100;
    
    return {
      questions: scheme.eligibility.questions,
      answers: answers,
      percentage: Math.min(100, percentage)
    };
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">💰 Government Schemes Finder</h1>
        <p className="text-gray-600">Discover and apply for maternal and child health benefits</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search schemes by name or type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Scheme Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              {schemeTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">State</label>
            <select
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {states.map(state => (
                <option key={state} value={state}>
                  {state === 'all' ? 'All States' : state}
                </option>
              ))}
            </select>
          </div>
        </div>

        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="mt-4 text-sm text-blue-500 hover:text-blue-700"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Results Summary */}
      <div className="mb-6 text-sm text-gray-600">
        Found <strong>{filteredSchemes.length}</strong> scheme{filteredSchemes.length !== 1 ? 's' : ''}
      </div>

      {/* Schemes Grid */}
      <div className="space-y-4 mb-8">
        {filteredSchemes.length > 0 ? (
          filteredSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-l-4 border-blue-500">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{scheme.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{scheme.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {scheme.type}
                    </span>
                    <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {scheme.amount}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong>Eligibility:</strong> {scheme.eligibility.criteria}
                </p>
              </div>

              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-800 mb-2">Key Benefits:</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {scheme.benefits.slice(0, 4).map((benefit, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setSelectedScheme(scheme);
                    setShowEligibilityModal(true);
                  }}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold text-sm"
                >
                  Check Eligibility
                </button>
                <button
                  onClick={() => setSelectedScheme(scheme)}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition font-semibold text-sm"
                >
                  View Details
                </button>
                <a
                  href={scheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition font-semibold text-sm"
                >
                  Apply Online
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No schemes found matching your criteria. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Info Box */}
      <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>ℹ️ Information:</strong> Schemes may vary by state and district. Please verify with your local government health/social welfare office for exact eligibility, recent updates, and application procedures. Some schemes may have specific documentation requirements.
        </p>
      </div>

      {/* Eligibility Modal */}
      {showEligibilityModal && selectedScheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Check Eligibility</h2>
                <button
                  onClick={() => setShowEligibilityModal(false)}
                  className="text-gray-500 text-2xl hover:text-gray-700"
                >
                  ×
                </button>
              </div>

              <h3 className="text-lg font-semibold text-gray-800 mb-4">{selectedScheme.name}</h3>

              <div className="space-y-4 mb-6">
                {selectedScheme.eligibility.questions.map((q, i) => (
                  <label key={i} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={eligibilityAnswers[selectedScheme.id]?.[i] || false}
                      onChange={(e) => setEligibilityAnswers({
                        ...eligibilityAnswers,
                        [selectedScheme.id]: {
                          ...eligibilityAnswers[selectedScheme.id],
                          [i]: e.target.checked
                        }
                      })}
                      className="w-5 h-5 text-blue-500 rounded focus:ring-2"
                    />
                    <span className="ml-3 text-gray-800">{q}</span>
                  </label>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-700 mb-2"><strong>Requirements:</strong></p>
                <ul className="text-sm text-gray-700 space-y-1">
                  {selectedScheme.documents.map((doc, i) => (
                    <li key={i} className="flex items-center">
                      <span className="text-blue-500 mr-2">•</span>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowEligibilityModal(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 font-semibold"
                >
                  Close
                </button>
                <a
                  href={selectedScheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold text-center"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
