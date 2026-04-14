import express from 'express';
import axios from 'axios';

const router = express.Router();

// Mock hospital database
const hospitals = [
  {
    id: 1,
    name: 'City Maternity Hospital',
    latitude: 28.6139,
    longitude: 77.2090,
    distance: 2.5,
    rating: 4.8,
    available: true,
    timings: '24/7',
    services: ['Pregnancy Care', 'Delivery', 'NICU'],
    phone: '+91-9876543210',
    address: '123 Medical Lane, City Center',
    website: 'https://www.citymaternityhospital.com',
    bookingUrl: 'https://www.citymaternityhospital.com/appointments',
    email: 'appointments@citymaternity.com'
  },
  {
    id: 2,
    name: 'St. Mary\'s Medical Center',
    latitude: 28.6250,
    longitude: 77.2300,
    distance: 4.2,
    rating: 4.6,
    available: true,
    timings: '9 AM - 9 PM',
    services: ['Gynecology', 'Pediatrics', 'USG'],
    phone: '+91-9876543211',
    address: '456 Health Plaza',
    website: 'https://www.stmaryshospital.com',
    bookingUrl: 'https://www.stmaryshospital.com/book-appointment',
    email: 'booking@stmarys.com'
  },
  {
    id: 3,
    name: 'Apollo Children\'s Hospital',
    latitude: 28.5900,
    longitude: 77.2100,
    distance: 5.1,
    rating: 4.9,
    available: true,
    timings: '10 AM - 8 PM',
    services: ['Child Specialist', 'Vaccination', 'Growth Monitoring'],
    phone: '+91-9876543212',
    address: '789 Health Square',
    website: 'https://www.apollohospitals.com/children',
    bookingUrl: 'https://www.apollohospitals.com/book-appointment',
    email: 'appointments@apollohospitals.com'
  }
];

// GET all hospitals (with optional city filter)
router.get('/', (req, res) => {
  const { city } = req.query;
  
  let filtered = hospitals;
  if (city) {
    // You could filter by city here if hospitals had city field
    // For now, return all hospitals
  }
  
  res.json({
    success: true,
    count: filtered.length,
    hospitals: filtered
  });
});

// GET nearby hospitals
router.get('/nearby', (req, res) => {
  const { latitude, longitude, radius = 50 } = req.query;
  
  // If no coordinates provided, return all hospitals
  if (!latitude || !longitude) {
    return res.json({
      success: true,
      count: hospitals.length,
      hospitals: hospitals
    });
  }

  const userLat = parseFloat(latitude);
  const userLng = parseFloat(longitude);

  // Calculate distance using Haversine formula
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(1));
  };

  // Calculate distances for all hospitals and filter by radius
  const filtered = hospitals
    .map(h => ({
      ...h,
      distance: calculateDistance(userLat, userLng, h.latitude, h.longitude)
    }))
    .filter(h => h.distance <= parseFloat(radius))
    .sort((a, b) => a.distance - b.distance);
  
  res.json({
    success: true,
    count: filtered.length,
    hospitals: filtered
  });
});

// GET single hospital details
router.get('/:id', (req, res) => {
  const hospital = hospitals.find(h => h.id === parseInt(req.params.id));
  
  if (!hospital) {
    return res.status(404).json({ error: 'Hospital not found' });
  }

  res.json({
    success: true,
    hospital: hospital
  });
});

// POST book appointment
router.post('/:id/appointment', (req, res) => {
  const { patientName, email, phone, appointmentDate, reason } = req.body;
  
  const hospital = hospitals.find(h => h.id === parseInt(req.params.id));
  if (!hospital) {
    return res.status(404).json({ error: 'Hospital not found' });
  }

  // Mock booking confirmation
  res.json({
    success: true,
    message: 'Appointment booked successfully',
    appointment: {
      id: Math.random().toString(36).substr(2, 9),
      hospital: hospital.name,
      patientName,
      email,
      phone,
      appointmentDate,
      reason,
      status: 'Confirmed',
      confirmationCode: `APT${Date.now()}`
    }
  });
});

export default router;
