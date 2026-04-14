import express from 'express';

const router = express.Router();

// Government schemes database
const schemes = [
  {
    id: 1,
    name: 'Janani Suraksha Yojana',
    description: 'Free delivery services and maternity benefits',
    eligibility: {
      age: '18+',
      category: 'All pregnant women',
      income: 'No income limit'
    },
    benefits: [
      'Free hospitalization',
      'Cash assistance for cesarean delivery',
      'Transport facility for referral cases',
      'Safe delivery practices'
    ],
    applicationFee: 0,
    state: 'National',
    website: 'https://jananisurakshayojana.in',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Pradhan Mantri Matru Vandana Yojana',
    description: 'Cash assistance for pregnant and lactating mothers',
    eligibility: {
      age: '19+',
      category: 'First pregnancy & lactating mothers',
      income: 'No income criterion'
    },
    benefits: [
      '₹5,000 cash assistance in installments',
      'Nutrition support',
      'Health checkups',
      'Immunization services'
    ],
    applicationFee: 0,
    state: 'National',
    website: 'https://pmmvy.gov.in',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Rashtriya Bal Swasthya Karyakaram',
    description: 'Child health screening and treatment program',
    eligibility: {
      age: '6 months - 18 years',
      category: 'All children',
      income: 'No income limit'
    },
    benefits: [
      'Free health screening camps',
      'Free OPD services',
      'Free hospitalization',
      'Health counseling'
    ],
    applicationFee: 0,
    state: 'National',
    website: 'https://www.indiastack.org/nrhm',
    status: 'Active'
  },
  {
    id: 4,
    name: 'Integrated Child Development Services',
    description: 'Nutrition and learning support for children',
    eligibility: {
      age: '0-6 years',
      category: 'Pregnant women, lactating mothers, children',
      income: 'Priority to BPL families'
    },
    benefits: [
      'Supplementary nutrition',
      'Pre-school education',
      'Health checkups',
      'Growth monitoring'
    ],
    applicationFee: 0,
    state: 'National',
    website: 'https://icds.gov.in',
    status: 'Active'
  }
];

// GET all schemes
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: schemes.length,
    schemes: schemes
  });
});

// GET scheme by ID
router.get('/:id', (req, res) => {
  const scheme = schemes.find(s => s.id === parseInt(req.params.id));
  
  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  res.json({
    success: true,
    scheme: scheme
  });
});

// POST check eligibility
router.post('/eligibility-check', (req, res) => {
  const { schemeId, age, category, income } = req.body;
  
  const scheme = schemes.find(s => s.id === schemeId);
  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  // Simple eligibility check logic
  let eligible = true;
  const reasons = [];

  // Check age if applicable
  if (scheme.eligibility.age.includes('+')) {
    const minAge = parseInt(scheme.eligibility.age);
    if (age < minAge) {
      eligible = false;
      reasons.push(`Age must be ${minAge} or above`);
    }
  }

  // Check category
  if (category && !scheme.eligibility.category.toLowerCase().includes(category.toLowerCase())) {
    eligible = false;
    reasons.push('Does not match target category');
  }

  res.json({
    success: true,
    schemeId: schemeId,
    schemeName: scheme.name,
    eligible: eligible,
    eligibilityDetails: scheme.eligibility,
    reasons: eligible ? [] : reasons,
    nextSteps: eligible ? ['Gather required documents', 'Apply at local government office', 'Upload documents online'] : []
  });
});

// POST apply for scheme
router.post('/:id/apply', (req, res) => {
  const { userEmail, userName, phone, documents } = req.body;
  const scheme = schemes.find(s => s.id === parseInt(req.params.id));
  
  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  res.json({
    success: true,
    message: 'Application submitted successfully',
    application: {
      id: `APP${Date.now()}`,
      schemeName: scheme.name,
      applicantName: userName,
      email: userEmail,
      phone: phone,
      submittedDate: new Date().toISOString(),
      status: 'Under Review',
      expectedDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      trackingUrl: `https://schemes.example.com/track/${Date.now()}`
    }
  });
});

export default router;
