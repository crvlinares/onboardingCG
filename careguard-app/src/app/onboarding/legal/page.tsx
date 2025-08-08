'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LegalPage() {
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
    backgroundCheck: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setAgreements((prev) => ({ ...prev, [name]: checked }));
  };

  const allChecked = Object.values(agreements).every(Boolean);

  const handleActivation = async () => {
    if (!allChecked) return;

    setIsLoading(true);
    setError(null);
    setMessage(null);

    const userId = localStorage.getItem('userId');
    if (!userId) {
        setError("Error: No se encontró el ID de usuario. Por favor, regístrese de nuevo.");
        setIsLoading(false);
        return;
    }

    try {
      const res = await fetch('/api/onboarding/activate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Error al activar el perfil.');
      }

      setMessage("¡Perfil activado con éxito! Serás redirigido a tu panel.");
      // In a real app, redirect to a dashboard page, e.g., /dashboard
      setTimeout(() => router.push('/'), 3000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">Paso 3: Acuerdos Legales</h1>
      <p className="text-gray-600 mb-6">
        Por favor, lee y acepta los siguientes términos para completar tu perfil.
      </p>

      <div className="space-y-4">
        <label className="flex items-center">
          <input type="checkbox" name="terms" checked={agreements.terms} onChange={handleCheckboxChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
          <span className="ml-2 text-gray-700">Acepto los Términos y Condiciones.</span>
        </label>
        <label className="flex items-center">
          <input type="checkbox" name="privacy" checked={agreements.privacy} onChange={handleCheckboxChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
          <span className="ml-2 text-gray-700">Acepto la Política de Privacidad.</span>
        </label>
        <label className="flex items-center">
          <input type="checkbox" name="backgroundCheck" checked={agreements.backgroundCheck} onChange={handleCheckboxChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
          <span className="ml-2 text-gray-700">Autorizo la verificación de antecedentes.</span>
        </label>
      </div>

      <button
        onClick={handleActivation}
        disabled={!allChecked || isLoading}
        className="mt-8 w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400"
      >
        {isLoading ? 'Activando...' : 'Activar Perfil'}
      </button>

      {message && <p className="text-green-500 text-center mt-4">{message}</p>}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}
