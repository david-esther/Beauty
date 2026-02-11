"use client";

import React, { useMemo, useState } from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface InstituteCardProps {
  id?: string;
  name: string;
  category?: string;
  address?: string;
  rating?: number;
  image?: string;
}

const defaultImages: Record<string, string> = {
  coiffure: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop',
  tresse: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=800&auto=format&fit=crop',
  manucure: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=800&auto=format&fit=crop',
  maquillage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop',
  soins: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop',
  beaute: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
};

export default function InstituteCard({
  id,
  name,
  category = 'Beaute',
  address = 'Adresse non renseignee',
  rating = 4.5,
  image,
}: InstituteCardProps) {
  const fallbackImage = useMemo(() => {
    const key = category.toLowerCase();
    return defaultImages[key] || defaultImages.beaute;
  }, [category]);

  const [imageSrc, setImageSrc] = useState(image || fallbackImage);

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={imageSrc}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => setImageSrc(fallbackImage)}
        />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="font-bold text-lg text-gray-800 group-hover:text-pink-600 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 text-yellow-500 shrink-0">
            <Star size={16} fill="currentColor" />
            <span className="text-sm font-medium text-gray-600">{rating}</span>
          </div>
        </div>

        <p className="text-xs uppercase tracking-wide text-pink-600 font-semibold mb-2">{category}</p>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
          <MapPin size={14} />
          <span className="truncate">{address}</span>
        </div>

        <Link
          href={id ? `/instituts/${id}` : '#'}
          className="flex items-center justify-center gap-2 w-full bg-gray-50 text-gray-700 font-semibold py-2.5 rounded-xl group-hover:bg-pink-600 group-hover:text-white transition-all"
        >
          Voir les services
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
