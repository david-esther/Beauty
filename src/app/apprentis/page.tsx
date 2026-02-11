"use client";
import { useEffect, useMemo, useState } from 'react';
import { UserPlus, GraduationCap, X, Edit2, Trash2, Loader2 } from 'lucide-react';
import type { AxiosError } from 'axios';
import api from '../../services/api';
import { getCurrentInstitute } from '../../services/currentInstitute';

interface ApprentiItem {
  id: string;
  name: string;
  specialty?: string;
  bio?: string;
  experienceYears?: number;
}

export default function ApprentisPage() {
  const [apprentis, setApprentis] = useState<ApprentiItem[]>([]);
  const [instituteId, setInstituteId] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showInstituteForm, setShowInstituteForm] = useState(false);
  const [creatingInstitute, setCreatingInstitute] = useState(false);
  const [form, setForm] = useState({ name: '', specialty: '', bio: '', experienceYears: '' });
  const [instituteForm, setInstituteForm] = useState({
    name: '',
    address: '',
    city: '',
    description: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  const loadApprentis = async () => {
    setLoading(true);
    try {
      const currentInstitute = await getCurrentInstitute();
      if (!currentInstitute) {
        setInstituteId('');
        setApprentis([]);
        setErrorMessage('Aucun institut lie a ce compte. Creez d abord votre institut.');
        return;
      }

      setInstituteId(currentInstitute.id);
      setErrorMessage('');
      const response = await api.get(`/apprentis?institutId=${currentInstitute.id}`);
      setApprentis(response.data || []);
    } catch (error) {
      console.error('Erreur de chargement apprentis:', error);
      setErrorMessage('Impossible de charger les apprentis.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApprentis();
  }, []);

  const resetForm = () => {
    setForm({ name: '', specialty: '', bio: '', experienceYears: '' });
    setEditingId(null);
  };

  const openCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (item: ApprentiItem) => {
    setEditingId(item.id);
    setForm({
      name: item.name || '',
      specialty: item.specialty || '',
      bio: item.bio || '',
      experienceYears: item.experienceYears ? String(item.experienceYears) : '',
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name) return;
    if (!instituteId) {
      setErrorMessage('Aucun institut detecte pour ce compte.');
      return;
    }

    const payload = {
      institutId: instituteId,
      name: form.name,
      specialty: form.specialty || undefined,
      bio: form.bio || undefined,
      experienceYears: form.experienceYears ? Number(form.experienceYears) : undefined,
    };

    try {
      if (editingId) {
        const response = await api.put(`/apprentis/${editingId}`, payload);
        setApprentis((prev) => prev.map((a) => (a.id === editingId ? response.data : a)));
      } else {
        const response = await api.post('/apprentis', payload);
        setApprentis((prev) => [response.data, ...prev]);
      }

      setShowForm(false);
      resetForm();
      setErrorMessage('');
    } catch (error) {
      console.error('Erreur sauvegarde apprenti:', error);
      const err = error as AxiosError<{ msg?: string }>;
      setErrorMessage(err.response?.data?.msg || "Impossible d'enregistrer l'apprenti.");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/apprentis/${id}`);
      setApprentis((prev) => prev.filter((a) => a.id !== id));
      setErrorMessage('');
    } catch (error) {
      console.error('Erreur suppression apprenti:', error);
      setErrorMessage('Impossible de supprimer cet apprenti.');
    }
  };

  const handleCreateInstitute = async () => {
    if (!instituteForm.name || !instituteForm.address || !instituteForm.city) {
      setErrorMessage('Nom, adresse et ville sont obligatoires pour creer un institut.');
      return;
    }

    setCreatingInstitute(true);
    try {
      await api.post('/institutes', {
        name: instituteForm.name,
        address: instituteForm.address,
        city: instituteForm.city,
        description: instituteForm.description || undefined,
      });

      setShowInstituteForm(false);
      setInstituteForm({ name: '', address: '', city: '', description: '' });
      setErrorMessage('');
      await loadApprentis();
    } catch (error) {
      console.error('Erreur creation institut:', error);
      const err = error as AxiosError<{ msg?: string; error?: string }>;
      setErrorMessage(err.response?.data?.msg || err.response?.data?.error || 'Impossible de creer votre institut.');
    } finally {
      setCreatingInstitute(false);
    }
  };

  const sortedApprentis = useMemo(
    () => [...apprentis].sort((a, b) => a.name.localeCompare(b.name)),
    [apprentis]
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mes Apprentis</h1>
          <p className="text-gray-500 text-sm">Gerez l&apos;equipe de votre institut et leurs specialites.</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 font-bold"
        >
          <UserPlus size={20} />
          Ajouter un apprenti
        </button>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-medium">
          {errorMessage}
          {!instituteId && (
            <div className="mt-3">
              <button
                onClick={() => setShowInstituteForm(true)}
                className="px-3 py-2 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition"
              >
                Creer mon institut
              </button>
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-3 bg-white rounded-2xl border border-gray-100">
          <Loader2 className="animate-spin text-blue-600" size={24} />
          Chargement des apprentis...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedApprentis.map((app) => (
            <div key={app.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{app.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-md font-semibold">
                      {app.specialty || 'Generaliste'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(app)} className="p-1 text-gray-400 hover:text-blue-600"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(app.id)} className="p-1 text-gray-400 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-gray-400" />
                  <span>{app.experienceYears ? `${app.experienceYears} ans d'experience` : 'Experience non precisee'}</span>
                </div>
                <p className="text-xs text-gray-500">{app.bio || 'Pas de bio pour cet apprenti.'}</p>
              </div>
            </div>
          ))}

          {!sortedApprentis.length && (
            <div className="col-span-full p-10 text-center text-gray-500 bg-white border rounded-2xl">Aucun apprenti enregistre.</div>
          )}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-6">{editingId ? 'Modifier apprenti' : 'Nouvel Apprenti'}</h2>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nom complet</label>
                <input value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Specialite</label>
                <input value={form.specialty} onChange={(e) => setForm((p) => ({ ...p, specialty: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Annees d&apos;experience</label>
                <input value={form.experienceYears} onChange={(e) => setForm((p) => ({ ...p, experienceYears: e.target.value }))} type="number" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
                <textarea value={form.bio} onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" rows={3} />
              </div>

              <button
                type="button"
                onClick={handleSave}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition mt-4"
              >
                {editingId ? 'Enregistrer les modifications' : "Enregistrer l'apprenti"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showInstituteForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setShowInstituteForm(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-6">Creer mon institut</h2>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nom</label>
                <input value={instituteForm.name} onChange={(e) => setInstituteForm((p) => ({ ...p, name: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Adresse</label>
                <input value={instituteForm.address} onChange={(e) => setInstituteForm((p) => ({ ...p, address: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Ville</label>
                <input value={instituteForm.city} onChange={(e) => setInstituteForm((p) => ({ ...p, city: e.target.value }))} type="text" className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea value={instituteForm.description} onChange={(e) => setInstituteForm((p) => ({ ...p, description: e.target.value }))} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" rows={3} />
              </div>

              <button
                type="button"
                onClick={handleCreateInstitute}
                disabled={creatingInstitute}
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition mt-4 disabled:opacity-60"
              >
                {creatingInstitute ? 'Creation en cours...' : 'Creer l institut'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
