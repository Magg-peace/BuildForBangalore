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
      loadProfileData();
    }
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
      console.log('Profile data endpoint not available');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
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
        setSuccess(`✅ ${t('profileUpdated') || 'Profile updated!'}`);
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
      setError('❌ Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/auth/change-password`,
        { currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );

      if (response.data.success) {
        setSuccess('✅ Password changed!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordChange(false);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError('❌ ' + (err.response?.data?.message || 'Failed to change password'));
    }
    setLoading(false);
  };

  const addMedicalEntry = async () => {
    if (newMedicalEntry.trim()) {
      const entry = { id: Date.now(), text: newMedicalEntry, date: new Date().toLocaleDateString() };
      const updated = [...medicalHistory, entry];
      setMedicalHistory(updated);
      setNewMedicalEntry('');
      try {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
          { type: 'medical', data: updated },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      } catch (err) { console.error('Failed to save medical history'); }
    }
  };

  const removeMedicalEntry = async (id) => {
    const updated = medicalHistory.filter(e => e.id !== id);
    setMedicalHistory(updated);
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
        { type: 'medical', data: updated },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
    } catch (err) { console.error('Failed to update medical history'); }
  };

  const addFamilyMember = async () => {
    if (newFamilyMember.name && newFamilyMember.relation) {
      const member = { id: Date.now(), ...newFamilyMember };
      const updated = [...familyMembers, member];
      setFamilyMembers(updated);
      setNewFamilyMember({ name: '', relation: '', age: '', health_notes: '' });
      try {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
          { type: 'family', data: updated },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      } catch (err) { console.error('Failed to save family members'); }
    }
  };

  const removeFamilyMember = async (id) => {
    const updated = familyMembers.filter(m => m.id !== id);
    setFamilyMembers(updated);
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
        { type: 'family', data: updated },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
    } catch (err) { console.error('Failed to update family members'); }
  };

  const addEmergencyContact = async () => {
    if (newEmergencyContact.name && newEmergencyContact.phone) {
      const contact = { id: Date.now(), ...newEmergencyContact };
      const updated = [...emergencyContacts, contact];
      setEmergencyContacts(updated);
      setNewEmergencyContact({ name: '', relationship: '', phone: '' });
      try {
        await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
          { type: 'emergency', data: updated },
          { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
        );
      } catch (err) { console.error('Failed to save emergency contacts'); }
    }
  };

  const removeEmergencyContact = async (id) => {
    const updated = emergencyContacts.filter(c => c.id !== id);
    setEmergencyContacts(updated);
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/save-extra`, 
        { type: 'emergency', data: updated },
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
    } catch (err) { console.error('Failed to update emergency contacts'); }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 bg-slate-50 min-h-screen font-sans">
      {/* Header Card */}
      <div className="bg-white rounded-[3rem] shadow-2xl p-12 mb-12 border-2 border-slate-50 animate-slide-down">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] flex items-center justify-center text-white text-5xl shadow-2xl group hover:rotate-12 transition-all">
              👤
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-2">{profile.name || 'User'}</h1>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-4">📧 {profile.email}</p>
              <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                {t('memberSince')} {profile.created_at ? new Date(profile.created_at).toLocaleDateString() : '2025'}
              </div>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl hover:bg-black hover:scale-105 active:scale-95 transition-all"
          >
            {editing ? '✕ ' + t('cancel') : '✏️ ' + t('editProfile')}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border-2 border-slate-50 animate-slide-up">
        {/* Tabs Bar */}
        <div className="flex flex-wrap bg-slate-900 p-4">
          {[
            { id: 'basic', label: t('basicInfo'), icon: '👤' },
            { id: 'medical', label: t('medical'), icon: '🏥' },
            { id: 'family', label: t('family'), icon: '👨‍👩‍👧' },
            { id: 'emergency', label: t('emergency'), icon: '🚨' },
            { id: 'settings', label: t('settings'), icon: '⚙️' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setEditing(false); }}
              className={`flex-1 min-w-[120px] px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                activeTab === tab.id 
                  ? 'bg-white text-slate-900 shadow-xl scale-105' 
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span className="text-xl">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        <div className="p-12 lg:p-16">
          {activeTab === 'basic' && (
            <div className="max-w-3xl mx-auto">
              {!editing ? (
                <div className="grid md:grid-cols-2 gap-10">
                  {[
                    { label: t('fullName'), value: profile.name },
                    { label: t('email'), value: profile.email },
                    { label: t('phone'), value: profile.phone || t('noData') },
                    { label: t('bloodGroup'), value: profile.user_type }
                  ].map((field, i) => (
                    <div key={i} className="bg-slate-50 p-8 rounded-[2rem] border-2 border-slate-100 shadow-inner">
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{field.label}</label>
                      <p className="text-xl font-black text-slate-900 uppercase tracking-tight">{field.value || '-'}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{t('fullName')} *</label>
                      <input type="text" name="name" value={formData.name || ''} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-sm tracking-tight outline-none shadow-inner" required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{t('email')} *</label>
                      <input type="email" name="email" value={formData.email || ''} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-sm tracking-tight outline-none shadow-inner" required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{t('phone')}</label>
                      <input type="tel" name="phone" value={formData.phone || ''} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-sm tracking-tight outline-none shadow-inner" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{t('bloodGroup')}</label>
                      <select name="user_type" value={formData.user_type || 'mother'} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-sm tracking-tight outline-none shadow-inner">
                        <option value="mother">{t('expectingMother')}</option>
                        <option value="parent">{t('parentGuardian')}</option>
                        <option value="healthworker">{t('healthWorker')}</option>
                        <option value="doctor">{t('doctorProvider')}</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" disabled={loading} className="w-full py-6 bg-blue-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-700 transition-all active:scale-95">{loading ? t('savingProfile') : t('saveChanges')}</button>
                </form>
              )}
            </div>
          )}

          {activeTab === 'medical' && (
            <div className="max-w-3xl mx-auto space-y-10">
              <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-6">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">📋</div>
                {t('medicalHistory')}
              </h3>
              <div className="flex gap-4">
                <input type="text" value={newMedicalEntry} onChange={(e) => setNewMedicalEntry(e.target.value)} placeholder="E.g., Vaccination, Checkup..." className="flex-1 px-8 py-5 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-emerald-500 font-black uppercase text-xs tracking-widest outline-none shadow-inner" />
                <button onClick={addMedicalEntry} className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-emerald-700 active:scale-95 transition-all">{t('add')}</button>
              </div>
              <div className="space-y-4">
                {medicalHistory.length > 0 ? medicalHistory.map(entry => (
                  <div key={entry.id} className="flex justify-between items-center p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100 group hover:border-emerald-200 transition-all">
                    <div>
                      <p className="font-black text-slate-900 uppercase tracking-tight text-lg">{entry.text}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">📅 {entry.date}</p>
                    </div>
                    <button onClick={() => removeMedicalEntry(entry.id)} className="w-12 h-12 bg-white text-rose-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-rose-600 hover:text-white transition-all">🗑️</button>
                  </div>
                )) : <div className="text-center py-12 text-slate-400 font-black uppercase tracking-widest text-[10px] bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-100">{t('noData')}</div>}
              </div>
            </div>
          )}

          {activeTab === 'family' && (
            <div className="max-w-3xl mx-auto space-y-10">
              <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-6">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">👨‍👩‍👧</div>
                {t('familyMembers')}
              </h3>
              <div className="grid md:grid-cols-2 gap-6 p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 shadow-inner">
                <input type="text" value={newFamilyMember.name} onChange={(e) => setNewFamilyMember({...newFamilyMember, name: e.target.value})} placeholder="NAME" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <input type="text" value={newFamilyMember.relation} onChange={(e) => setNewFamilyMember({...newFamilyMember, relation: e.target.value})} placeholder="RELATION" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <input type="number" value={newFamilyMember.age} onChange={(e) => setNewFamilyMember({...newFamilyMember, age: e.target.value})} placeholder="AGE" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-blue-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <button onClick={addFamilyMember} className="md:col-span-2 py-5 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-blue-700 active:scale-95 transition-all">➕ {t('add')}</button>
              </div>
              <div className="space-y-4">
                {familyMembers.length > 0 ? familyMembers.map(member => (
                  <div key={member.id} className="flex justify-between items-center p-6 bg-slate-50 rounded-[2rem] border-2 border-slate-100 group hover:border-blue-200 transition-all">
                    <div>
                      <p className="font-black text-slate-900 uppercase tracking-tight text-lg">{member.name}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">👤 {member.relation} • {member.age} Yrs</p>
                    </div>
                    <button onClick={() => removeFamilyMember(member.id)} className="w-12 h-12 bg-white text-rose-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-rose-600 hover:text-white transition-all">🗑️</button>
                  </div>
                )) : <div className="text-center py-12 text-slate-400 font-black uppercase tracking-widest text-[10px] bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-100">{t('noData')}</div>}
              </div>
            </div>
          )}

          {activeTab === 'emergency' && (
            <div className="max-w-3xl mx-auto space-y-10">
              <h3 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-6">
                <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-2xl shadow-inner">🚨</div>
                {t('emergencyContacts')}
              </h3>
              <div className="grid md:grid-cols-3 gap-6 p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 shadow-inner">
                <input type="text" value={newEmergencyContact.name} onChange={(e) => setNewEmergencyContact({...newEmergencyContact, name: e.target.value})} placeholder="NAME" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-rose-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <input type="text" value={newEmergencyContact.relationship} onChange={(e) => setNewEmergencyContact({...newEmergencyContact, relationship: e.target.value})} placeholder="RELATION" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-rose-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <input type="tel" value={newEmergencyContact.phone} onChange={(e) => setNewEmergencyContact({...newEmergencyContact, phone: e.target.value})} placeholder="PHONE" className="px-6 py-4 bg-white rounded-2xl border-2 border-slate-100 focus:border-rose-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" />
                <button onClick={addEmergencyContact} className="md:col-span-3 py-5 bg-rose-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-rose-700 active:scale-95 transition-all">➕ {t('add')}</button>
              </div>
              <div className="space-y-4">
                {emergencyContacts.map(contact => (
                  <div key={contact.id} className="flex justify-between items-center p-8 bg-white rounded-[2.5rem] border-2 border-rose-50 shadow-xl shadow-rose-50 hover:scale-[1.02] transition-all">
                    <div>
                      <p className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{contact.name}</p>
                      <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mt-1">{contact.relationship} • 📞 {contact.phone}</p>
                    </div>
                    <div className="flex gap-4">
                      <a href={`tel:${contact.phone}`} className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg hover:bg-indigo-700 active:scale-95 transition-all">📞</a>
                      <button onClick={() => removeEmergencyContact(contact.id)} className="w-14 h-14 bg-white text-rose-600 rounded-2xl border-2 border-rose-50 shadow-sm hover:bg-rose-600 hover:text-white transition-all">🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto space-y-12">
              <div className="p-10 bg-indigo-50 rounded-[3.5rem] border-4 border-indigo-100">
                <h3 className="text-2xl font-black text-indigo-900 uppercase tracking-tight mb-8 flex items-center gap-4">🔑 {t('changePassword')}</h3>
                {!showPasswordChange ? (
                  <button onClick={() => setShowPasswordChange(true)} className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-700 active:scale-95 transition-all">{t('changePassword')}</button>
                ) : (
                  <form onSubmit={handlePasswordChange} className="space-y-6 animate-slide-up">
                    <input type="password" placeholder="CURRENT PASSWORD" value={passwordData.currentPassword} onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})} className="w-full px-6 py-4 bg-white rounded-2xl border-2 border-indigo-100 focus:border-indigo-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" required />
                    <input type="password" placeholder="NEW PASSWORD" value={passwordData.newPassword} onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} className="w-full px-6 py-4 bg-white rounded-2xl border-2 border-indigo-100 focus:border-indigo-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" required />
                    <input type="password" placeholder="CONFIRM PASSWORD" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} className="w-full px-6 py-4 bg-white rounded-2xl border-2 border-indigo-100 focus:border-indigo-500 font-black uppercase text-[10px] tracking-widest outline-none shadow-sm" required />
                    <div className="flex gap-4">
                      <button type="submit" disabled={loading} className="flex-1 py-5 bg-emerald-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-emerald-700 active:scale-95 transition-all">✓ {t('saveChanges')}</button>
                      <button type="button" onClick={() => setShowPasswordChange(false)} className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-black active:scale-95 transition-all">{t('cancel')}</button>
                    </div>
                  </form>
                )}
              </div>

              <div className="p-10 bg-amber-50 rounded-[3.5rem] border-4 border-amber-100">
                <h3 className="text-2xl font-black text-amber-900 uppercase tracking-tight mb-8 flex items-center gap-4">⚙️ {t('accountPreferences')}</h3>
                <div className="space-y-6">
                  {[
                    { id: 'health_notif', label: t('receiveHealthNotifications'), icon: '🔔' },
                    { id: 'email_remind', label: t('emailRemindersAppointments'), icon: '📧' },
                    { id: 'sms_notif', label: t('smsNotifications'), icon: '📱' }
                  ].map(pref => (
                    <label key={pref.id} className="flex items-center justify-between p-6 bg-white rounded-2xl border-2 border-amber-100 cursor-pointer hover:border-amber-400 transition-all group">
                      <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest flex items-center gap-4">
                        <span className="text-2xl group-hover:rotate-12 transition-transform">{pref.icon}</span> {pref.label}
                      </span>
                      <input type="checkbox" className="w-6 h-6 rounded-lg border-2 border-slate-200 text-amber-600 focus:ring-amber-500" defaultChecked />
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-10 bg-rose-50 rounded-[3.5rem] border-4 border-rose-100">
                <h3 className="text-2xl font-black text-rose-900 uppercase tracking-tight mb-4 flex items-center gap-4">🗑️ {t('dangerZone')}</h3>
                <p className="text-[10px] font-black text-rose-800 uppercase tracking-widest leading-loose mb-8">{t('deleteAccountWarning')}</p>
                <button className="px-10 py-5 bg-rose-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:bg-rose-700 active:scale-95 transition-all">🗑️ {t('deleteAccount')}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
