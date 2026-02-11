"use client";
import { useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { AxiosError } from 'axios';
import { Calendar, Loader2, MapPin, User } from 'lucide-react';
import api from '../../../services/api';

interface ServiceItem {
  id: string;
  name: string;
  category?: string;
  price: number;
  duration?: string;
}

interface ApprentiItem {
  id: string;
  name: string;
  specialty?: string;
}

interface InstituteDetails {
  id: string;
  name: string;
  address: string;
  logo?: string;
  services: ServiceItem[];
  apprentis: ApprentiItem[];
}

const categoryCoverImages: Record<string, string> = {
  coiffure: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1400&auto=format&fit=crop',
  tresse: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1400&auto=format&fit=crop',
  manucure: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=1400&auto=format&fit=crop',
  maquillage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1400&auto=format&fit=crop',
  soins: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1400&auto=format&fit=crop',
  beaute: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop',
};

export default function DetailInstitut() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [institute, setInstitute] = useState<InstituteDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState('');
  const [selectedApprentiId, setSelectedApprentiId] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchInstituteDetails = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const response = await api.get(`/institutes/${id}`);
        setInstitute(response.data);
      } catch (error) {
        console.error("Erreur de recuperation des details de l'institut:", error);
        setErrorMessage('Impossible de charger les details de cet institut.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchInstituteDetails();
    }
  }, [id]);

  useEffect(() => {
    if (!institute) return;

    if (!selectedServiceId && institute.services.length > 0) {
      setSelectedServiceId(institute.services[0].id);
    }

    if (!selectedApprentiId && institute.apprentis.length > 0) {
      setSelectedApprentiId(institute.apprentis[0].id);
    }
  }, [institute, selectedApprentiId, selectedServiceId]);

  const selectedService = useMemo(
    () => institute?.services.find((s) => s.id === selectedServiceId),
    [institute, selectedServiceId]
  );

  const computedCoverImage = useMemo(() => {
    if (!institute) return categoryCoverImages.beaute;
    if (institute.logo) return institute.logo;

    const firstCategory = institute.services?.[0]?.category?.toLowerCase() || 'beaute';
    return categoryCoverImages[firstCategory] || categoryCoverImages.beaute;
  }, [institute]);

  const [coverImageSrc, setCoverImageSrc] = useState<string>(categoryCoverImages.beaute);

  useEffect(() => {
    setCoverImageSrc(computedCoverImage);
  }, [computedCoverImage]);

  const handleCreateReservation = async () => {
    if (!selectedServiceId || !selectedApprentiId || !dateTime) {
      setErrorMessage('Selectionne un service, un apprenti et une date.');
      return;
    }

    setSubmitting(true);
    setErrorMessage('');

    try {
      await api.post('/reservations', {
        serviceId: selectedServiceId,
        apprentiId: selectedApprentiId,
        dateTime: new Date(dateTime).toISOString(),
      });

      router.push('/rendez-vous');
    } catch (error) {
      const err = error as AxiosError<{ msg?: string }>;
      setErrorMessage(err.response?.data?.msg || 'Echec de creation du rendez-vous.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-20 text-center text-gray-500 flex flex-col items-center gap-3">
        <Loader2 className="animate-spin text-pink-600" size={28} />
        Chargement des details...
      </div>
    );
  }

  if (!institute) {
    return <div className="p-20 text-center text-red-500">{errorMessage || 'Institut introuvable.'}</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="h-72 w-full relative">
        <img
          src={coverImageSrc}
          alt={institute.name}
          className="w-full h-full object-cover"
          onError={() => setCoverImageSrc(categoryCoverImages.beaute)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-3xl font-black">{institute.name}</h1>
          <div className="flex items-center gap-2 opacity-90">
            <MapPin size={16} /> <span className="text-sm">{institute.address}</span>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-4xl mx-auto space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4">Services disponibles</h2>
          {institute.services.length === 0 ? (
            <div className="text-gray-500 bg-gray-50 border border-gray-100 rounded-2xl p-5">
              Aucun service disponible pour le moment.
            </div>
          ) : (
            <div className="grid gap-4">
              {institute.services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`text-left flex justify-between items-center p-5 rounded-[2rem] border transition-all ${
                    selectedServiceId === service.id
                      ? 'bg-pink-50 border-pink-300'
                      : 'bg-gray-50 border-gray-100 hover:border-pink-200'
                  }`}
                >
                  <div>
                    <p className="font-bold">{service.name}</p>
                    <p className="text-sm text-gray-500">
                      {(service.duration || 'Duree non precisee')} - {service.price} FCFA
                    </p>
                  </div>
                  {service.category && <span className="text-xs font-semibold text-pink-600">{service.category}</span>}
                </button>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">Choisir un apprenti</h2>
          {institute.apprentis.length === 0 ? (
            <div className="text-gray-500 bg-gray-50 border border-gray-100 rounded-2xl p-5">
              Aucun apprenti disponible pour ce salon.
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {institute.apprentis.map((apprenti) => (
                <button
                  key={apprenti.id}
                  onClick={() => setSelectedApprentiId(apprenti.id)}
                  className={`min-w-[170px] p-4 rounded-2xl border text-left transition-all ${
                    selectedApprentiId === apprenti.id
                      ? 'border-pink-300 bg-pink-50'
                      : 'border-gray-100 bg-white hover:border-pink-200'
                  }`}
                >
                  <div className="w-10 h-10 bg-pink-100 rounded-full mb-3 flex items-center justify-center text-pink-600">
                    <User size={18} />
                  </div>
                  <p className="font-bold text-gray-800">{apprenti.name}</p>
                  <p className="text-xs text-gray-500">{apprenti.specialty || 'Specialite generale'}</p>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Date et heure</h2>
          <input
            type="datetime-local"
            className="w-full md:w-[320px] p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-500 outline-none"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />
          {selectedService && (
            <p className="text-sm text-gray-500">
              Tu reserves: <span className="font-semibold text-gray-700">{selectedService.name}</span>
            </p>
          )}
        </section>

        {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}

        <button
          onClick={handleCreateReservation}
          disabled={submitting || !selectedServiceId || !selectedApprentiId || !dateTime}
          className="w-full bg-black text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 disabled:opacity-60"
        >
          {submitting ? <Loader2 className="animate-spin" size={20} /> : <Calendar size={20} />}
          Confirmer le rendez-vous
        </button>
      </div>
    </div>
  );
}
