"use client";
import { CheckCircle, Star, RotateCcw } from 'lucide-react';


export default function HistoryPage() {
  const history = [
    { id: 101, salon: "Tresses d'Or", service: "Rasta", date: "15 Janvier 2026", price: "12.000 FCFA" },
    { id: 102, salon: "Nail Art Studio", service: "Pédicure", date: "05 Janvier 2026", price: "5000 FCFA" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Historique des soins</h1>
      <div className="space-y-4">
        {history.map(item => (
          <div key={item.id} className="bg-gray-50 rounded-2xl p-5 flex justify-between items-center border border-gray-100">
            <div className="flex gap-4 items-center">
              <div className="bg-green-100 p-2 rounded-full text-green-600">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{item.salon}</h3>
                <p className="text-sm text-gray-500">{item.service} • {item.date}</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-2 items-end">
              <span className="font-bold text-gray-700">{item.price}</span>
              <button className="text-xs flex items-center gap-1 text-pink-600 font-bold hover:bg-pink-50 p-1 rounded">
                <RotateCcw size={14}/> Reprendre
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}