"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AxiosError } from 'axios';
import { User, Store, Mail, Lock, UserCircle, ArrowRight, Loader2 } from 'lucide-react';
import API from '../../services/api';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<'client' | 'institut'>('client');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await API.post('/auth/register', { ...formData, role });
      const data = response.data;

      alert(`Bienvenue ${data.user.name} !`);

      if (data.user.role === 'INSTITUT') {
        router.push('/dashboard/institut');
      } else if (data.user.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    } catch (error) {
      const err = error as AxiosError<{ msg?: string }>;
      alert(err.response?.data?.msg || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-gray-800">Inscription</h1>
          <p className="text-gray-500 text-sm">Choisissez votre type de compte</p>
        </div>

        <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-8">
          <button
            type="button"
            onClick={() => setRole('client')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
              role === 'client' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500'
            }`}
          >
            <User size={18} /> Client
          </button>
          <button
            type="button"
            onClick={() => setRole('institut')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${
              role === 'institut' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'
            }`}
          >
            <Store size={18} /> Institut
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Nom complet</label>
            <div className="relative">
              <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                required
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-gray-900 outline-none"
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                required
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-gray-900 outline-none"
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Telephone</label>
            <div className="relative">
              <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="tel"
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-gray-900 outline-none"
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase ml-1">Mot de passe</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 rounded-2xl focus:ring-2 focus:ring-gray-900 outline-none"
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 mt-4 ${
              role === 'client' ? 'bg-pink-600 hover:bg-pink-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <>S'inscrire <ArrowRight size={20} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
