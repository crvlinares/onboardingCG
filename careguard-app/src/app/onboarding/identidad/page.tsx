'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function IdentityPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleVerification = async () => {
    setIsLoading(true);
    setError(null);
    setMessage(null);

    // In a real app, userId would come from a secure context (e.g., auth session)
    const userId = localStorage.getItem('userId');
    if (!userId) {
        setError("Error: No se encontró el ID de usuario. Por favor, regístrese de nuevo.");
        setIsLoading(false);
        return;
    }

    try {
      const res = await fetch('/api/onboarding/identity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Falló la verificación de identidad.');
      }

      setMessage('¡Verificación exitosa! Redirigiendo al siguiente paso...');
      setTimeout(() => router.push('/onboarding/documentos'), 2000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">Paso 1: Verificación de Identidad</h1>
      <p className="text-gray-600 mb-6 text-center">
        Para garantizar la seguridad de nuestra plataforma, necesitamos verificar tu identidad. Este proceso es rápido y seguro.
      </p>

      <button
        onClick={handleVerification}
        disabled={isLoading}
        className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400"
      >
        {isLoading ? 'Verificando...' : 'Iniciar Verificación'}
      </button>

      {message && <p className="text-green-500 text-center mt-4">{message}</p>}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}
