"use client";
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, User, CheckCircle2 } from 'lucide-react';

export default function PlanningPage() {
  // Simulation des jours de la semaine
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  const [selectedDay, setSelectedDay] = useState('Jeu');

  // Simulation des rendez-vous
  const appointments = [
    { time: "09:00", client: "Afi Togo", service: "Tresses", apprenti: "Abla", status: "Terminé" },
    { time: "11:30", client: "Mme Lawson", service: "Pédicure", apprenti: "Kodjo", status: "En cours" },
    { time: "14:00", client: "Sika Mensah", service: "Maquillage", apprenti: "Abla", status: "À venir" },
    { time: "16:30", client: "Jean-Paul", service: "Coupe Homme", apprenti: "Kodjo", status: "À venir" },
  ];

  return (
    <div className="space-y-6">
      {/* HEADER DU PLANNING */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Planning des RDV</h1>
          <p className="text-gray-500 text-sm">Gérez l'emploi du temps de votre salon.</p>
        </div>
        
        <div className="flex items-center bg-white border border-gray-100 rounded-xl p-1 shadow-sm">
          <button className="p-2 hover:bg-gray-50 rounded-lg transition"><ChevronLeft size={20} /></button>
          <span className="px-4 font-bold text-gray-700 text-sm">29 Janv - 04 Févr</span>
          <button className="p-2 hover:bg-gray-50 rounded-lg transition"><ChevronRight size={20} /></button>
        </div>
      </div>

      {/* SÉLECTEUR DE JOURS */}
      <div className="flex justify-between gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`flex-1 min-w-[80px] py-4 rounded-2xl flex flex-col items-center transition-all ${
              selectedDay === day 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
              : 'bg-white text-gray-500 border border-gray-50 hover:border-blue-200'
            }`}
          >
            <span className="text-xs uppercase font-bold opacity-80">{day}</span>
            <span className="text-lg font-bold">29</span>
          </button>
        ))}
      </div>

      {/* TIMELINE DES RENDEZ-VOUS */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 relative">
        <div className="space-y-8">
          {appointments.map((apt, index) => (
            <div key={index} className="flex gap-6 relative group">
              {/* Ligne verticale de temps */}
              <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-gray-400 w-12">{apt.time}</span>
                <div className="w-0.5 h-full bg-gray-50 mt-2 group-last:hidden"></div>
              </div>

              {/* Carte du RDV */}
              <div className={`flex-1 p-4 rounded-2xl border-l-4 transition-all ${
                apt.status === 'Terminé' ? 'bg-gray-50 border-gray-300' :
                apt.status === 'En cours' ? 'bg-blue-50 border-blue-500' :
                'bg-white border-blue-200 shadow-sm'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-gray-800">{apt.client}</h4>
                    <p className="text-xs text-blue-600 font-semibold">{apt.service}</p>
                  </div>
                  {apt.status === 'Terminé' && <CheckCircle2 size={18} className="text-gray-400" />}
                </div>

                <div className="flex items-center justify-between mt-4 text-xs">
                  <div className="flex items-center gap-1 text-gray-500">
                    <User size={14} />
                    <span>Apprenti: <span className="font-bold">{apt.apprenti}</span></span>
                  </div>
                  <span className={`px-2 py-1 rounded-md font-bold uppercase tracking-tighter ${
                    apt.status === 'En cours' ? 'text-blue-600 animate-pulse' : 'text-gray-400'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}