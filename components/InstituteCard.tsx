"use client";
import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

// 1. On ajoute "image" dans la définition des types (l'interface)
interface InstituteCardProps {
  id: number;
  name: string;
  category: string;
  address: string;
  rating?: number;
  image: string; // <-- IL FAUT AJOUTER CETTE LIGNE
}

// 2. On "réceptionne" l'image dans les parenthèses de la fonction
export default function InstituteCard({ 
  id, 
  name, 
  category, 
  address, 
  rating = 4.5, 
  image // <-- IL FAUT AJOUTER CETTE VARIABLE ICI
}: InstituteCardProps) {
  
  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {/* Maintenant, "image" ne sera plus souligné car il est reconnu */}
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
       
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 group-hover:text-pink-600 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-medium text-gray-600">{rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
          <MapPin size={14} />
          <span className="truncate">{address}</span>
        </div>

        <Link href={`/instituts/${id}`} className="flex items-center justify-center gap-2 w-full bg-gray-50 text-gray-700 font-semibold py-2.5 rounded-xl group-hover:bg-pink-600 group-hover:text-white transition-all">
          Voir les services
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}