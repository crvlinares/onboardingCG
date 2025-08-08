'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function DocumentsPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Por favor, selecciona un archivo.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setMessage(null);

    const userId = localStorage.getItem('userId');
     if (!userId) {
        setError("Error: No se encontró el ID de usuario. Por favor, regístrese de nuevo.");
        setIsLoading(false);
        return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', userId);

    try {
      const res = await fetch('/api/onboarding/documents', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Error al subir el documento.');
      }

      setMessage('Documento verificado. Redirigiendo...');
      setTimeout(() => router.push('/onboarding/legal'), 2000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">Paso 2: Subir Certificado</h1>
      <p className="text-gray-600 mb-6 text-center">
        Por favor, sube tu Certificado Único Laboral en formato PDF.
      </p>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="document">
            Certificado (PDF)
          </label>
          <input
            id="document"
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !file}
          className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:bg-gray-400"
        >
          {isLoading ? 'Procesando...' : 'Subir y Verificar'}
        </button>
      </form>
      {message && <p className="text-green-500 text-center mt-4">{message}</p>}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}
