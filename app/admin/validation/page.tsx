"use client";
import React, { useState } from 'react';
import { ShieldCheck, MapPin, Phone, User, FileText, Check, X, ExternalLink } from 'lucide-react';

export default function ValidationPage() {
  const [pendingRequests, setPendingRequests] = useState([
    {
      id: 1,
      salon: "Lomé Beauty Palace",
      manager: "Abla Azia",
      location: "Hédzranawoé, Boulevard de la Paix",
      phone: "+228 90 12 34 56",
      speciality: "Coiffure & Esthétique",
      date: "29 Janv 2026"
    },
    {
      id: 2,
      salon: "Le Ciseau d'Or",
      manager: "Koffi Mensah",
      location: "Baguidà, Rue du Marché",
      phone: "+228 91 88 77 66",
      speciality: "Barbier Pro",
      date: "28 Janv 2026"
    }
  ]);

  return (
    <div className="space-y-8">
      {/* HEADER AVEC BADGE */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase">Sécurité</span>
            <h1 className="text-2xl font-bold text-gray-800">Validation des Instituts</h1>
          </div>
          <p className="text-gray-500 text-sm">Vérifiez et approuvez les nouveaux salons partenaires au Togo.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm">
          <span className="text-sm text-gray-400">En attente : </span>
          <span className="font-bold text-indigo-600">{pendingRequests.length}</span>
        </div>
      </div>

      {/* LISTE DES DEMANDES */}
      <div className="grid grid-cols-1 gap-6">
        {pendingRequests.map((request) => (
          <div key={request.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-8">
              
              {/* Infos Salon */}
              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-1">{request.salon}</h2>
                    <p className="text-indigo-600 font-medium text-sm">{request.speciality}</p>
                  </div>
                  <span className="text-xs text-gray-400">{request.date}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User size={16} className="text-gray-400" />
                    <span>Gérant: <strong>{request.manager}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone size={16} className="text-gray-400" />
                    <span>{request.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 md:col-span-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{request.location}</span>
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-indigo-600 transition">
                    <FileText size={16} />
                    VOIR LES DOCUMENTS (PDF)
                  </button>
                  <button className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-indigo-600 transition">
                    <ExternalLink size={16} />
                    VOIR SUR LA CARTE
                  </button>
                </div>
              </div>

              {/* Actions de Validation */}
              <div className="flex flex-row lg:flex-col justify-center gap-3 border-t lg:border-t-0 lg:border-l border-gray-50 pt-6 lg:pt-0 lg:pl-8">
                <button 
                  className="flex-1 lg:w-40 flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition shadow-lg shadow-green-100"
                  onClick={() => setPendingRequests(prev => prev.filter(r => r.id !== request.id))}
                >
                  <Check size={20} />
                  Approuver
                </button>
                <button 
                  className="flex-1 lg:w-40 flex items-center justify-center gap-2 bg-red-50 text-red-600 font-bold py-3 rounded-xl hover:bg-red-100 transition"
                  onClick={() => setPendingRequests(prev => prev.filter(r => r.id !== request.id))}
                >
                  <X size={20} />
                  Rejeter
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {pendingRequests.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
          <ShieldCheck size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 font-medium">Toutes les demandes ont été traitées !</p>
        </div>
      )}
    </div>
  );
}