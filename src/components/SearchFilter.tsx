"use client";

import React from 'react';
import { Scissors, Sparkles, Flower2, Paintbrush } from 'lucide-react';

interface SearchFilterProps {
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string | null;
  showCategories?: boolean;
}

interface CategoryType {
  id: string;
  label: string;
  icon: React.ReactNode;
  image: string;
}

export default function SearchFilter({
  onSearchChange,
  onCategoryChange,
  selectedCategory,
  showCategories = true,
}: SearchFilterProps) {
  const categories: CategoryType[] = [
    {
      id: 'Coiffure',
      label: 'Coiffure',
      icon: <Scissors size={20} />,
      image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=400&auto=format&fit=crop',
    },
    {
      id: 'Tresse',
      label: 'Tresse',
      icon: <Sparkles size={20} />,
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&auto=format&fit=crop',
    },
    {
      id: 'Manucure',
      label: 'Manucure',
      icon: <Paintbrush size={20} />,
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=400&auto=format&fit=crop',
    },
    {
      id: 'Maquillage',
      label: 'Maquillage',
      icon: <Sparkles size={20} />,
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400&auto=format&fit=crop',
    },
    {
      id: 'Soins',
      label: 'Soins',
      icon: <Flower2 size={20} />,
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=400&auto=format&fit=crop',
    },
  ];

  return (
    <div className="w-full space-y-8">
      <div className="max-w-md mx-auto">
        <input
          type="text"
          placeholder="Rechercher par nom d'institut..."
          className="w-full px-5 py-3 rounded-full border border-gray-200 focus:ring-2 focus:ring-pink-500 outline-none shadow-sm transition-all"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {showCategories && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(selectedCategory === cat.id ? '' : cat.id)}
              className={`relative group h-40 overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all active:scale-95 ${
                selectedCategory === cat.id ? 'ring-4 ring-pink-500' : ''
              }`}
            >
              <img
                src={cat.image}
                alt={cat.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-pink-600/40 transition-colors" />

              <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
                <span className="p-2 bg-white/20 backdrop-blur-md rounded-full mb-2">{cat.icon}</span>
                <span className="font-bold text-lg tracking-wide">{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
