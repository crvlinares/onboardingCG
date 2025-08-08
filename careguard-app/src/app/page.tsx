import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-4">Bienvenido a CareGuard</h1>
      <p className="mb-6">La plataforma para cuidadores de confianza.</p>
      <Link href="/registro" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Iniciar Registro
      </Link>
    </div>
  );
}
