"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle, ShieldCheck, Store, Users } from 'lucide-react';
import api from '../../services/api';

type AdminUser = {
  id: string;
  role: 'CLIENT' | 'INSTITUT' | 'ADMIN';
};

type Institute = {
  id: string;
  name: string;
  city?: string | null;
  status?: string | null;
  user?: {
    name?: string | null;
  } | null;
};

export default function AdminDashboard() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [usersRes, institutesRes] = await Promise.all([
        api.get<AdminUser[]>('/admin/users'),
        api.get<Institute[]>('/institutes'),
      ]);
      setUsers(usersRes.data);
      setInstitutes(institutesRes.data);
    } catch {
      setError("Impossible de charger les donnees admin.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const pendingInstitutes = useMemo(
    () => institutes.filter((institute) => (institute.status || '').toUpperCase() === 'PENDING'),
    [institutes]
  );

  const approvedInstitutesCount = useMemo(
    () => institutes.filter((institute) => (institute.status || '').toUpperCase() === 'APPROVED').length,
    [institutes]
  );

  const globalStats = [
    {
      label: "Salons Partenaires",
      value: String(approvedInstitutesCount),
      icon: <Store size={20} />,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      label: "Utilisateurs Inscrits",
      value: String(users.length),
      icon: <Users size={20} />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "En attente de validation",
      value: String(pendingInstitutes.length),
      icon: <AlertCircle size={20} />,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  const handleValidate = async (id: string) => {
    try {
      await api.put(`/admin/instituts/${id}/validate`);
      setInstitutes((prev) =>
        prev.map((institute) =>
          institute.id === id ? { ...institute, status: 'APPROVED' } : institute
        )
      );
    } catch {
      setError("Impossible de valider cet institut.");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Vue Globale Admin</h1>
        <p className="text-gray-500">Supervision de l&apos;activite BeautyCenter.</p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {globalStats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 ${stat.bg} ${stat.color} rounded-2xl`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-black text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center gap-2">
          <ShieldCheck className="text-indigo-600" size={24} />
          <h2 className="text-lg font-bold text-gray-800">Demandes d&apos;inscription en attente</h2>
        </div>

        <div className="divide-y divide-gray-50">
          {loading && <div className="p-6 text-sm text-gray-500">Chargement...</div>}
          {!loading && pendingInstitutes.length === 0 && (
            <div className="p-6 text-sm text-gray-500">Aucune demande en attente.</div>
          )}
          {!loading &&
            pendingInstitutes.map((institute) => (
              <div
                key={institute.id}
                className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/50 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                    {institute.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{institute.name}</h3>
                    <p className="text-sm text-gray-500">
                      {institute.user?.name || 'Gerant non renseigne'} •{' '}
                      <span className="text-indigo-600 font-medium">{institute.city || 'Ville non renseignee'}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleValidate(institute.id)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-xl font-bold text-sm hover:bg-green-100 transition"
                >
                  <CheckCircle size={16} />
                  Valider
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
