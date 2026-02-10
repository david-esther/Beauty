"use client";
import React from 'react';
import { ShieldCheck, Store, Users, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function AdminDashboard() {
  // Stats globales pour le Togo
  const globalStats = [
    { label: "Salons Partenaires", value: "24", icon: <Store size={20} />, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Utilisateurs Inscrits", value: "1,250", icon: <Users size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "En attente de validation", value: "5", icon: <AlertCircle size={20} />, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  // Liste des salons qui attendent ton feu vert
  const pendingSalons = [
    { id: 1, name: "Lomé Beauty Palace", owner: "Mme. Azia", location: "Hédzranawoé", date: "Il y a 2h" },
    { id: 2, name: "Le Ciseau d'Or", owner: "Mr. Koffi", location: "Baguidà", date: "Il y a 5h" },
  ];

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Vue Globale Admin</h1>
        <p className="text-gray-500">Supervision de l'activité BeautyCenter au Togo.</p>
      </div>

      {/* STATS CARDS */}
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

      {/* SECTION VALIDATION DES SALONS */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex items-center gap-2">
          <ShieldCheck className="text-indigo-600" size={24} />
          <h2 className="text-lg font-bold text-gray-800">Demandes d'inscription en attente</h2>
        </div>

        <div className="divide-y divide-gray-50">
          {pendingSalons.map((salon) => (
            <div key={salon.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/50 transition">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                  {salon.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{salon.name}</h3>
                  <p className="text-sm text-gray-500">{salon.owner} • <span className="text-indigo-600 font-medium">{salon.location}</span></p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400 mr-2">{salon.date}</span>
                <button className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-xl font-bold text-sm hover:bg-green-100 transition">
                  <CheckCircle size={16} />
                  Valider
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition">
                  <XCircle size={16} />
                  Refuser
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}