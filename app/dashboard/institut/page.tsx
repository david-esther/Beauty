"use client";
import React from 'react';
import { Users, Calendar, TrendingUp, Star } from 'lucide-react';

export default function InstitutDashboard() {
  // Données fictives pour la démo
  const stats = [
    { label: "Apprentis actifs", value: "8", icon: <Users className="text-blue-600" />, bg: "bg-blue-50" },
    { label: "RDV aujourd'hui", value: "12", icon: <Calendar className="text-green-600" />, bg: "bg-green-50" },

  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500">Bienvenue dans votre espace de gestion BeautyCenter.</p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Section Rendez-vous récents */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Prochains Rendez-vous</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm uppercase">
                <th className="pb-4 font-medium">Client</th>
                <th className="pb-4 font-medium">Service</th>
                <th className="pb-4 font-medium">Heure</th>
                <th className="pb-4 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody className="text-gray-600">
              <tr className="border-t border-gray-50">
                <td className="py-4 font-medium">Afi de Lomé</td>
                <td className="py-4">Tresses Africaines</td>
                <td className="py-4">14:30</td>
                <td className="py-4"><span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">Confirmé</span></td>
              </tr>
              <tr className="border-t border-gray-50">
                <td className="py-4 font-medium">Koffi Mensah</td>
                <td className="py-4">Coupe Homme</td>
                <td className="py-4">16:00</td>
                <td className="py-4"><span className="px-3 py-1 bg-yellow-50 text-yellow-600 rounded-full text-xs font-bold">En attente</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}