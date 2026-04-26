import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function UserProfile({ user, setUser }) {
  const { t } = useLanguage();
  const [profile, setProfile] = useState(user || {});
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(user || {});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('basic');
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [newMedicalEntry, setNewMedicalEntry] = useState('');
  const [newFamilyMember, setNewFamilyMember] = useState({ name: '', relation: '', age: '', health_notes: '' });
  const [newEmergencyContact, setNewEmergencyContact] = useState({ name: '', relationship: '', phone: '' });

  useEffect(() => {
    if (user) {
      setProfile(user);
      setFormData(user);
      // Load additional profile data
      loadProfileData();
    }
    // Load persisted data from localStorage
    const savedMedicalHistory = localStorage.getItem(`medicalHistory_${user?.id}`);
    const savedFamilyMembers = localStorage.getItem(`familyMembers_${user?.id}`);
    const savedEmergencyContacts = localStorage.getItem(`emergencyContacts_${user?.id}`);
    
    if (savedMedicalHistory) setMedicalHistory(JSON.parse(savedMedicalHistory));
    if (savedFamilyMembers) setFamilyMembers(JSON.parse(savedFamilyMembers));
    if (savedEmergencyContacts) setEmergencyContacts(JSON.parse(savedEmergencyContacts));
  }, [user]);

  const loadProfileData = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/auth/profile-data`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      if (response.data.success) {
        setMedicalHistory(response.data.medicalHistory || []);
        setFamilyMembers(response.data.familyMembers || []);
        setEmergencyContacts(response.data.emergencyContacts || []);
      }
    } catch (err) {
      // Silently fail if endpoint doesn't exist
      console.log('Profile data endpoint not available');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/auth/profile`,
        formData,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );

      if (response.data.success) {
        setProfile(response.data.user);
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        setSuccess('✅ Profile updated successfully!');
        setEditing(false);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('❌ ' + (err.response?.data?.message || 'Failed to update profile'));
    }
    setLoading(false);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('❌ New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('❌ New password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/auth/change-password`,
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );

      if (response.data.success) {
        setSuccess('✅ Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordChange(false);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('❌ ' + (err.response?.data?.message || 'Failed to change password'));
    }
    setLoading(false);
  };

  const addMedicalEntry = () => {
    if (newMedicalEntry.trim()) {
      const entry = {
        id: Date.now(),
        text: newMedicalEntry,
        date: new Date().toLocaleDateString()
      };
      const updatedHistory = [...medicalHistory, entry];
      setMedicalHistory(updatedHistory);
      // Save to localStorage
      localStorage.setItem(`medicalHistory_${profile.id}`, JSON.stringify(updatedHistory));
      setNewMedicalEntry('');
      setSuccess('✅ Medical history entry added');
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const removeMedicalEntry = (id) => {
    const updatedHistory = medicalHistory.filter(entry => entry.id !== id);
    setMedicalHistory(updatedHistory);
    // Save to localStorage
    localStorage.setItem(`medicalHistory_${profile.id}`, JSON.stringify(updatedHistory));
  };

  const addFamilyMember = () => {
    if (newFamilyMember.name && newFamilyMember.relation) {
      const member = {
        id: Date.now(),
        ...newFamilyMember
      };
      const updatedMembers = [...familyMembers, member];
      setFamilyMembers(updatedMembers);
      // Save to localStorage
      localStorage.setItem(`familyMembers_${profile.id}`, JSON.stringify(updatedMembers));
      setNewFamilyMember({ name: '', relation: '', age: '', health_notes: '' });
      setSuccess('✅ Family member added');
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const removeFamilyMember = (id) => {
    const updatedMembers = familyMembers.filter(member => member.id !== id);
    setFamilyMembers(updatedMembers);
    // Save to localStorage
    localStorage.setItem(`familyMembers_${profile.id}`, JSON.stringify(updatedMembers));
  };

  const addEmergencyContact = () => {
    if (newEmergencyContact.name && newEmergencyContact.phone) {
      const contact = {
        id: Date.now(),
        ...newEmergencyContact
      };
      const updatedContacts = [...emergencyContacts, contact];
      setEmergencyContacts(updatedContacts);
      // Save to localStorage
      localStorage.setItem(`emergencyContacts_${profile.id}`, JSON.stringify(updatedContacts));
      setNewEmergencyContact({ name: '', relationship: '', phone: '' });
      setSuccess('✅ Emergency contact added');
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const removeEmergencyContact = (id) => {
    const updatedContacts = emergencyContacts.filter(contact => contact.id !== id);
    setEmergencyContacts(updatedContacts);
    // Save to localStorage
    localStorage.setItem(`emergencyContacts_${profile.id}`, JSON.stringify(updatedContacts));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-4xl shadow-lg">
                👤
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">{profile.name || 'User'}</h1>
                <p className="text-gray-600 mt-1">📧 {profile.email}</p>
                <p className="text-sm text-gray-500 mt-2">Member since {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : 'Unknown'}</p>
              </div>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition shadow-md"
            >
              {editing ? '❌ ' + t('cancel') : '✏️ ' + t('editProfile')}
            </button>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-lg flex items-start">
            <span className="mr-3">⚠️</span>
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded-lg flex items-start">
            <span className="mr-3">✓</span>
            <span>{success}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="flex flex-wrap border-b">
            <button
              onClick={() => { setActiveTab('basic'); setEditing(false); }}
              className={`flex-1 px-6 py-4 font-semibold transition text-center ${
                activeTab === 'basic' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              👤 {t('basicInfo')}
            </button>
            <button
              onClick={() => { setActiveTab('medical'); setEditing(false); }}
              className={`flex-1 px-6 py-4 font-semibold transition text-center ${
                activeTab === 'medical' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🏥 {t('medical')}
            </button>
            <button
              onClick={() => { setActiveTab('family'); setEditing(false); }}
              className={`flex-1 px-6 py-4 font-semibold transition text-center ${
                activeTab === 'family' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              👨‍👩‍👧 {t('family')}
            </button>
            <button
              onClick={() => { setActiveTab('emergency'); setEditing(false); }}
              className={`flex-1 px-6 py-4 font-semibold transition text-center ${
                activeTab === 'emergency' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🚨 {t('emergency')}
            </button>
            <button
              onClick={() => { setActiveTab('settings'); setEditing(false); }}
              className={`flex-1 px-6 py-4 font-semibold transition text-center ${
                activeTab === 'settings' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ⚙️ {t('settings')}
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {/* Basic Info Tab */}
            {activeTab === 'basic' && (
              <>
                {!editing ? (
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('fullName')}</label>
                        <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">{profile.name || '-'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('email')}</label>
                        <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">{profile.email || '-'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('phone')}</label>
                        <p className="text-gray-600 p-3 bg-gray-50 rounded-lg">{profile.phone || t('noData')}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('bloodGroup')}</label>
                        <p className="text-gray-600 p-3 bg-gray-50 rounded-lg capitalize">
                          {profile.user_type?.charAt(0).toUpperCase() + profile.user_type?.slice(1) || '-'}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSaveProfile} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('fullName')} *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('email')} *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('phone')}</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t('bloodGroup')}</label>
                        <select
                          name="user_type"
                          value={formData.user_type || 'mother'}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="mother">{t('expectingMother')}</option>
                          <option value="parent">{t('parentGuardian')}</option>
                          <option value="healthworker">{t('healthWorker')}</option>
                          <option value="doctor">{t('doctorProvider')}</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50 transition"
                    >
                      {loading ? '💾 ' + t('savingProfile') : '💾 ' + t('saveChanges')}
                    </button>
                  </form>
                )}
              </>
            )}

            {/* Medical History Tab */}
            {activeTab === 'medical' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">📋 {t('medicalHistory')}</h3>
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={newMedicalEntry}
                      onChange={(e) => setNewMedicalEntry(e.target.value)}
                      placeholder="E.g., Vaccination, Checkup, Condition..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onKeyPress={(e) => e.key === 'Enter' && addMedicalEntry()}
                    />
                    <button
                      onClick={addMedicalEntry}
                      className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold transition"
                    >
                      ➡️ {t('add')}
                    </button>
                  </div>

                  {medicalHistory.length > 0 ? (
                    <div className="space-y-3">
                      {medicalHistory.map(entry => (
                        <div key={entry.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div>
                            <p className="text-gray-800 font-semibold">{entry.text}</p>
                            <p className="text-sm text-gray-500">📅 {entry.date}</p>
                          </div>
                          <button
                            onClick={() => removeMedicalEntry(entry.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
                          >
                            🗑️ {t('delete')}
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-6">{t('noData')}</p>
                  )}
                </div>
              </div>
            )}

            {/* Family Members Tab */}
            {activeTab === 'family' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">👨‍👩‍👧 Family Members</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="text"
                      value={newFamilyMember.name}
                      onChange={(e) => setNewFamilyMember({...newFamilyMember, name: e.target.value})}
                      placeholder="Name"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={newFamilyMember.relation}
                      onChange={(e) => setNewFamilyMember({...newFamilyMember, relation: e.target.value})}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Relation</option>
                      <option value="spouse">Spouse</option>
                      <option value="child">Child</option>
                      <option value="parent">Parent</option>
                      <option value="sibling">Sibling</option>
                      <option value="grandparent">Grandparent</option>
                      <option value="other">Other</option>
                    </select>
                    <input
                      type="number"
                      value={newFamilyMember.age}
                      onChange={(e) => setNewFamilyMember({...newFamilyMember, age: e.target.value})}
                      placeholder="Age"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={addFamilyMember}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold transition"
                    >
                      ➕ Add Member
                    </button>
                  </div>
                  <textarea
                    value={newFamilyMember.health_notes}
                    onChange={(e) => setNewFamilyMember({...newFamilyMember, health_notes: e.target.value})}
                    placeholder="Health notes (optional)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
                    rows="2"
                  />

                  {familyMembers.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {familyMembers.map(member => (
                        <div key={member.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-lg font-bold text-gray-800">{member.name}</h4>
                            <button
                              onClick={() => removeFamilyMember(member.id)}
                              className="text-red-500 hover:text-red-700 text-xl"
                            >
                              ✕
                            </button>
                          </div>
                          <p className="text-sm text-gray-600">🔗 {member.relation} {member.age && `| Age: ${member.age}`}</p>
                          {member.health_notes && <p className="text-sm text-gray-700 mt-2">📝 {member.health_notes}</p>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-6">{t('noData')}</p>
                  )}
                </div>
              </div>
            )}

            {/* Emergency Contacts Tab */}
            {activeTab === 'emergency' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">🚨 {t('emergencyContacts')}</h3>
                  <div className="grid md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <input
                      type="text"
                      value={newEmergencyContact.name}
                      onChange={(e) => setNewEmergencyContact({...newEmergencyContact, name: e.target.value})}
                      placeholder="Name"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      value={newEmergencyContact.relationship}
                      onChange={(e) => setNewEmergencyContact({...newEmergencyContact, relationship: e.target.value})}
                      placeholder="Relationship"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="tel"
                      value={newEmergencyContact.phone}
                      onChange={(e) => setNewEmergencyContact({...newEmergencyContact, phone: e.target.value})}
                      placeholder="Phone"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={addEmergencyContact}
                    className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-semibold transition mb-4"
                  >
                    ➕ Add Emergency Contact
                  </button>

                  {emergencyContacts.length > 0 ? (
                    <div className="space-y-3">
                      {emergencyContacts.map(contact => (
                        <div key={contact.id} className="flex justify-between items-center p-4 bg-red-50 rounded-lg border border-red-200">
                          <div>
                            <p className="text-lg font-bold text-red-800">{contact.name}</p>
                            <p className="text-sm text-red-700">{contact.relationship} | 📞 {contact.phone}</p>
                          </div>
                          <div className="flex gap-2">
                            <a
                              href={`tel:${contact.phone}`}
                              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 font-semibold transition"
                            >
                              📞 Call
                            </a>
                            <button
                              onClick={() => removeEmergencyContact(contact.id)}
                              className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-6">No emergency contacts added yet</p>
                  )}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="text-lg font-bold text-blue-900 mb-4">🔐 {t('changePassword')}</h3>
                  {!showPasswordChange ? (
                    <button
                      onClick={() => setShowPasswordChange(true)}
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
                    >
                      🔑 Change Password
                    </button>
                  ) : (
                    <form onSubmit={handlePasswordChange} className="space-y-4">
                      <input
                        type="password"
                        placeholder="Current Password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <input
                        type="password"
                        placeholder="New Password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <input
                        type="password"
                        placeholder="Confirm New Password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={loading}
                          className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 font-semibold transition"
                        >
                          {loading ? '⏳ Updating...' : '✓ Update Password'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowPasswordChange(false);
                            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                          }}
                          className="flex-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold transition"
                        >
                          ✕ Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h3 className="text-lg font-bold text-yellow-900 mb-4">⚠️ {t('accountPreferences')}</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5" defaultChecked />
                      <span>🔔 {t('receiveHealthNotifications')}</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5" defaultChecked />
                      <span>📧 {t('emailRemindersAppointments')}</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" className="w-5 h-5" />
                      <span>📱 {t('smsNotifications')}</span>
                    </label>
                  </div>
                </div>

                <div className="p-6 bg-red-50 rounded-lg border border-red-200">
                  <h3 className="text-lg font-bold text-red-900 mb-4">🗑️ {t('dangerZone')}</h3>
                  <p className="text-red-800 mb-4">{t('deleteAccountWarning')}</p>
                  <button
                    className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-semibold transition"
                  >
                    🗑️ {t('deleteAccount')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
