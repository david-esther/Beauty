"use client";
import React, { useState } from 'react';
import { Plus, Scissors, Clock, Banknote, Edit2, Trash2, X } from 'lucide-react';

export default function ServicesPage() {
  // 1. Liste des services par défaut
  const [services, setServices] = useState([
    { id: 1, nom: "Tresses Africaines", prix: "5.000 F", duree: "2h30", categorie: "Coiffure" },
    { id: 2, nom: "Manucure Simple", prix: "3.000 F", duree: "45min", categorie: "Esthétique" },
    { id: 3, nom: "Pédicure Spa", prix: "7.000 F", duree: "1h15", categorie: "Esthétique" },
  ]);

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-8">
      {/* EN-TÊTE */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Services & Tarifs</h1>
          <p className="text-gray-500 text-sm">Définissez vos prestations et vos prix pour vos clients.</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 font-bold"
        >
          <Plus size={20} />
          Nouveau Service
        </button>
      </div>

      {/* TABLEAU DES SERVICES */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Service</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Catégorie</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Durée</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Tarif</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50/50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <Scissors size={18} />
                    </div>
                    <span className="font-bold text-gray-700">{service.nom}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                    {service.categorie}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Clock size={14} />
                    {service.duree}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 font-bold text-blue-600">
                    <Banknote size={16} />
                    {service.prix}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-gray-400 hover:text-blue-600 transition"><Edit2 size={18} /></button>
                    <button className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FORMULAIRE D'AJOUT (MODAL) */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-400"><X size={24} /></button>
            
            <h2 className="text-xl font-bold text-gray-800 mb-6">Ajouter une prestation</h2>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nom du service</label>
                <input type="text"  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Prix (FCFA)</label>
                  <input type="text"  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Durée</label>
                  <input type="text"  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <button 
                type="button" 
                onClick={() => setShowForm(false)}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition mt-4"
              >
                Enregistrer le service
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}