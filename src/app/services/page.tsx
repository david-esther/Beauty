"use client";
import { useEffect, useMemo, useState } from 'react';
import { Plus, Scissors, Clock, Banknote, Edit2, Trash2, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import { getCurrentInstitute } from '../../services/currentInstitute';

interface ServiceItem {
  id: string;
  name: string;
  category?: string;
  duration?: string;
  price: number;
  description?: string;
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [instituteId, setInstituteId] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', category: '', duration: '', price: '', description: '' });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const currentInstitute = await getCurrentInstitute();
        if (!currentInstitute) {
          setServices([]);
          return;
        }

        setInstituteId(currentInstitute.id);
        const response = await api.get(`/services?institutId=${currentInstitute.id}`);
        setServices(response.data || []);
      } catch (error) {
        console.error('Erreur de chargement services:', error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const resetForm = () => {
    setForm({ name: '', category: '', duration: '', price: '', description: '' });
    setEditingId(null);
  };

  const openCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (service: ServiceItem) => {
    setEditingId(service.id);
    setForm({
      name: service.name || '',
      category: service.category || '',
      duration: service.duration || '',
      price: String(service.price || ''),
      description: service.description || '',
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price) return;

    const payload = {
      institutId: instituteId,
      name: form.name,
      category: form.category || undefined,
      duration: form.duration || undefined,
      description: form.description || undefined,
      price: Number(form.price),
    };

    try {
      if (editingId) {
        const response = await api.put(`/services/${editingId}`, payload);
        setServices((prev) => prev.map((s) => (s.id === editingId ? response.data : s)));
      } else {
        const response = await api.post('/services', payload);
        setServices((prev) => [response.data, ...prev]);
      }
      setShowForm(false);
      resetForm();
    } catch (error) {
      console.error('Erreur sauvegarde service:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/services/${id}`);
      setServices((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error('Erreur suppression service:', error);
    }
  };

  const sortedServices = useMemo(
    () => [...services].sort((a, b) => a.name.localeCompare(b.name)),
    [services]
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Services & Tarifs</h1>
          <p className="text-gray-500 text-sm">Definissez vos prestations et vos prix pour vos clients.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 font-bold"
        >
          <Plus size={20} />
          Nouveau Service
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-3">
            <Loader2 className="animate-spin text-blue-600" size={24} />
            Chargement des services...
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Service</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Categorie</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Duree</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Tarif</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sortedServices.map((service) => (
                <tr key={service.id} className="hover:bg-gray-50/50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Scissors size={18} />
                      </div>
                      <span className="font-bold text-gray-700">{service.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      {service.category || 'General'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock size={14} />
                      {service.duration || '-'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 font-bold text-blue-600">
                      <Banknote size={16} />
                      {service.price} FCFA
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(service)} className="p-2 text-gray-400 hover:text-blue-600 transition"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(service.id)} className="p-2 text-gray-400 hover:text-red-500 transition"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!sortedServices.length && (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-gray-500">Aucun service configure.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-400"><X size={24} /></button>

            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {editingId ? 'Modifier la prestation' : 'Ajouter une prestation'}
            </h2>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nom du service</label>
                <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Categorie</label>
                <input value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Prix (FCFA)</label>
                  <input value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} type="number" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Duree</label>
                  <input value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" rows={3} />
              </div>

              <button
                type="button"
                onClick={handleSave}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition mt-4"
              >
                {editingId ? 'Enregistrer les modifications' : 'Enregistrer le service'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
