"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { Check, MapPin, ShieldCheck, User } from 'lucide-react';
import api from '../../../services/api';

type Institute = {
  id: string;
  name: string;
  city?: string | null;
  address?: string | null;
  status?: string | null;
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
};

export default function ValidationPage() {
  const [institutes, setInstitutes] = useState<Institute[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPendingInstitutes = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<Institute[]>('/institutes');
      setInstitutes(response.data);
    } catch {
      setError("Impossible de charger les demandes d'instituts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPendingInstitutes();
  }, []);

  const pendingRequests = useMemo(
    () => institutes.filter((institute) => (institute.status || '').toUpperCase() === 'PENDING'),
    [institutes]
  );

  const handleApprove = async (id: string) => {
    try {
      await api.put(`/admin/instituts/${id}/validate`);
      setInstitutes((prev) =>
        prev.map((institute) =>
          institute.id === id ? { ...institute, status: 'APPROVED' } : institute
        )
      );
    } catch {
      setError("La validation a echoue.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase">Securite</span>
            <h1 className="text-2xl font-bold text-gray-800">Validation des Instituts</h1>
          </div>
          <p className="text-gray-500 text-sm">Verifiez et approuvez les nouveaux salons partenaires.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-400">En attente : </span>
          <span className="font-bold text-indigo-600">{pendingRequests.length}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {loading && <div className="text-sm text-gray-500">Chargement...</div>}

        {!loading &&
          pendingRequests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
                <div className="flex-1 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800 mb-1">{request.name}</h2>
                      <p className="text-indigo-600 font-medium text-sm">{request.user?.email || 'Email non renseigne'}</p>
                    </div>
                    <span className="text-xs text-amber-600 font-bold">PENDING</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <User size={16} className="text-gray-400" />
                      <span>Gerant: <strong>{request.user?.name || 'Non renseigne'}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 md:col-span-2">
                      <MapPin size={16} className="text-gray-400" />
                      <span>{request.address || request.city || 'Adresse non renseignee'}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col justify-center gap-3 border-t lg:border-t-0 lg:border-l border-gray-50 pt-6 lg:pt-0 lg:pl-8">
                  <button
                    className="flex-1 lg:w-40 flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition shadow-lg shadow-green-100"
                    onClick={() => handleApprove(request.id)}
                  >
                    <Check size={20} />
                    Approuver
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {!loading && pendingRequests.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <ShieldCheck size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-medium">Toutes les demandes ont ete traitees.</p>
        </div>
      )}
    </div>
  );
}
