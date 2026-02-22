"use client";

import React, { useEffect, useState } from 'react';
import { ProfileInputData } from '@/types/profile';
import { User, Calendar, MapPin, Phone, ShieldCheck, Loader2, Home, Save, Edit2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { profileService } from '@/services/profile.service';
import { useParams, useRouter } from 'next/navigation';

export default function SingleProfilePage() {
  const { lang } = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | string | null>(null);

  const [formData, setFormData] = useState<Partial<ProfileInputData>>({
    date_of_birth: '',
    gender: 0,
    mobile: '',
    address: '',
    country: '',
    city: '',
    state: '',
    zip_code: '',
    timezone: '',
    is_public: true,
    is_default: true,
  });

   useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const user = JSON.parse(userData);
      setUserId(user.id);
    } else {
       setLoading(false);
      setError("Please login to view your profile");
    }
  }, []);

   useEffect(() => {
    if (userId) {
      fetchProfile();
    }
  }, [userId]);  

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await profileService.getProfileById(userId!);
      if (res.status && res.data) {
        setProfile(res.data);
        setFormData({
          date_of_birth: res.data.date_of_birth || '',
          gender: res.data.gender || 0,
          mobile: res.data.mobile || '',
          address: res.data.address || '',
          country: res.data.country || '',
          city: res.data.city || '',
          state: res.data.state || '',
          zip_code: res.data.zip_code || '',
          timezone: res.data.timezone || '',
          is_public: res.data.is_public ?? true,
          is_default: res.data.is_default ?? true,
        });
        setIsEditing(false);
      } else {
        setProfile(null);
        setIsEditing(true);
      }
    } catch (err: any) {
      console.error("Error fetching profile", err);
       setProfile(null);
      setIsEditing(true);
      if (err.response?.status === 403) {
           console.log("No profile yet, ready to create.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'gender') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    try {
      setSaving(true);
      setError(null);

       const res = await profileService.updateProfile(userId, formData);

      if (res.status) {
        setProfile({ ...formData, id: userId }); 
        setIsEditing(false);
      } else {
        setError(res.message || 'Failed to update profile');
      }
    } catch (err: any) {
      console.error("Error updating profile", err);
      setError(err.response?.data?.message || 'Permission denied or server error (403)');
    } finally {
      setSaving(false);
    }
  };

  const cancelEdit = () => {
    if (profile) {
      setFormData({ ...profile });
      setIsEditing(false);
      setError(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f0f1e] flex justify-center items-center">
        <Loader2 className="animate-spin text-purple-500" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f1e] p-4 pt-28 text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
            My Profile
          </h1>
          {profile && !isEditing && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-medium"
            >
              <Edit2 size={18} />
              Edit Profile
            </motion.button>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-200">
            {error}
          </div>
        )}

        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-xl">
          <div className="h-32 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 relative overflow-hidden"></div>

          <div className="px-8 pb-8">
            <div className="relative -mt-12 mb-8 flex items-end justify-between">
              <div className="flex items-end gap-4">
                <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 border-4 border-[#0f0f1e] flex items-center justify-center">
                  <User size={48} className="text-white/80" />
                </div>
                {userId && (
                  <div className="mb-2">
                    <p className="text-sm text-gray-400">User ID</p>
                    <p className="text-xs text-gray-500">#{userId}</p>
                  </div>
                )}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {(!profile || isEditing) ? (
                <motion.form key="form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <Calendar size={16} className="inline mr-2" /> Date of Birth
                      </label>
                      <input type="date" name="date_of_birth" value={formData.date_of_birth || ''} onChange={handleInputChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <User size={16} className="inline mr-2" /> Gender
                      </label>
                      <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors">
                        <option value={0}>Prefer not to say</option>
                        <option value={1}>Male</option>
                        <option value={2}>Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <Phone size={16} className="inline mr-2" /> Mobile Number
                      </label>
                      <input type="tel" name="mobile" value={formData.mobile || ''} onChange={handleInputChange} placeholder="+1234567890" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <Globe size={16} className="inline mr-2" /> Country
                      </label>
                      <input type="text" name="country" value={formData.country || ''} onChange={handleInputChange} placeholder="Your country" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <MapPin size={16} className="inline mr-2" /> City
                      </label>
                      <input type="text" name="city" value={formData.city || ''} onChange={handleInputChange} placeholder="Your city" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">State</label>
                      <input type="text" name="state" value={formData.state || ''} onChange={handleInputChange} placeholder="State / Province" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Zip Code</label>
                      <input type="text" name="zip_code" value={formData.zip_code || ''} onChange={handleInputChange} placeholder="Zip / Postal code" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        <Home size={16} className="inline mr-2" /> Full Address
                      </label>
                      <input type="text" name="address" value={formData.address || ''} onChange={handleInputChange} placeholder="Street address, P.O. box, etc." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Timezone</label>
                      <input type="text" name="timezone" value={formData.timezone || ''} onChange={handleInputChange} placeholder="e.g. UTC+3" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-purple-500 transition-colors" />
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="is_public" checked={formData.is_public} onChange={handleInputChange} className="w-5 h-5 rounded border-white/10 bg-white/5 checked:bg-purple-500" />
                        <span className="text-sm text-gray-300">Public Profile</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="is_default" checked={formData.is_default} onChange={handleInputChange} className="w-5 h-5 rounded border-white/10 bg-white/5 checked:bg-purple-500" />
                        <span className="text-sm text-gray-300">Set as Default</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button type="submit" disabled={saving} className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-bold flex justify-center items-center gap-2">
                      {saving ? <Loader2 className="animate-spin" size={20}/> : <Save size={20}/>}
                      {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                    {profile && (
                      <button type="button" onClick={cancelEdit} className="px-8 py-3 bg-white/10 rounded-xl font-bold">Cancel</button>
                    )}
                  </div>
                </motion.form>
              ) : (
                <motion.div key="view" className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <InfoItem icon={<Calendar size={20}/>} label="Birthday" value={profile.date_of_birth} />
                   <InfoItem icon={<Phone size={20}/>} label="Mobile" value={profile.mobile} />
                   <InfoItem icon={<MapPin size={20}/>} label="Location" value={`${profile.city || ''} ${profile.country || ''}`} />
                   <InfoItem icon={<ShieldCheck size={20}/>} label="Privacy" value={profile.is_public ? 'Public' : 'Private'} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: any, label: string, value: any }) {
  return (
    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
      <div className="text-purple-400">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-gray-200">{value || 'Not set'}</p>
      </div>
    </div>
  );
}