"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Search, Store, User } from 'lucide-react';
import api from '../../../services/api';

type AdminUser = {
  id: string;
  name?: string | null;
  email: string;
  role: 'CLIENT' | 'INSTITUT' | 'ADMIN';
  status?: string | null;
  createdAt?: string;
};

const formatDate = (value?: string) => {
  if (!value) return '-';
  return new Date(value).toLocaleDateString('fr-FR');
};

export default function UsersAdminPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<AdminUser[]>('/admin/users');
      setUsers(response.data);
    } catch {
      setError("Impossible de charger les utilisateurs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return users;
    return users.filter((user) => {
      const name = (user.name || '').toLowerCase();
      const email = user.email.toLowerCase();
      return name.includes(term) || email.includes(term);
    });
  }, [searchTerm, users]);

  const handleSuspend = async (id: string) => {
    if (!confirm("Suspendre cet utilisateur ?")) return;

    try {
      await api.delete(`/admin/users/${id}`);
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, status: 'SUSPENDED' } : user))
      );
    } catch {
      setError("La suspension a echoue.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Base Utilisateurs</h1>
          <p className="text-gray-500 text-sm">Gestion des comptes clients, instituts et admins.</p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl w-full md:w-64 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr className="text-xs font-bold text-gray-400 uppercase">
              <th className="px-6 py-4">Nom & Email</th>
              <th className="px-6 py-4">Type de compte</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Date d&apos;inscription</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading && (
              <tr>
                <td className="px-6 py-6 text-sm text-gray-500" colSpan={5}>Chargement...</td>
              </tr>
            )}

            {!loading &&
              filteredUsers.map((user) => {
                const isInstitut = user.role === 'INSTITUT';
                const isSuspended = (user.status || '').toUpperCase() === 'SUSPENDED';

                return (
                  <tr key={user.id} className="hover:bg-gray-50/50 transition group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          isInstitut ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'
                        }`}>
                          {(user.name || user.email).charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 text-sm">{user.name || '-'}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        isInstitut ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'
                      }`}>
                        {isInstitut ? <Store size={12} /> : <User size={12} />}
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm font-medium">
                      <span className={isSuspended ? 'text-red-600' : 'text-green-600'}>
                        {isSuspended ? 'SUSPENDED' : 'ACTIVE'}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                      {formatDate(user.createdAt)}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleSuspend(user.id)}
                        disabled={isSuspended}
                        className="px-3 py-2 text-xs font-bold rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Suspendre l&apos;utilisateur"
                      >
                        Suspendre
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>

        {!loading && filteredUsers.length === 0 && (
          <div className="p-20 text-center">
            <AlertTriangle className="mx-auto text-gray-200 mb-4" size={48} />
            <p className="text-gray-400">Aucun utilisateur trouve.</p>
          </div>
        )}
      </div>
    </div>
  );
}
