import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Esta función puede ser marcada como `async` si usas `await` dentro
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Lógica de protección de rutas de onboarding
  // Aquí se necesitaría obtener el estado del usuario (ej. desde un token JWT o una cookie de sesión)
  // Por ahora, es un placeholder que no bloquea la navegación para permitir el desarrollo.
  const userOnboardingStatus = 'PENDING_IDENTITY'; // Simulación. En una app real, se obtendría dinámicamente.

  const onboardingSteps = [
    '/onboarding/identidad',
    '/onboarding/documentos',
    '/onboarding/legal',
  ];

  if (onboardingSteps.includes(pathname)) {
    console.log(`Accediendo a ruta de onboarding: ${pathname} con estado (simulado): ${userOnboardingStatus}`);

    // Ejemplo de lógica de protección real que se podría implementar:
    // const { cookies } = request;
    // const token = cookies.get('session_token');
    // const user = await getUserFromToken(token); // Función para decodificar token y obtener datos de usuario
    // const status = user.onboardingStatus;
    //
    // if (pathname === '/onboarding/documentos' && status !== 'PENDING_DOCUMENTS') {
    //   // Si el usuario no está en el paso correcto, redirigirlo al que le corresponde.
    //   const correctPath = getOnboardingPathFromStatus(status); // ej. '/onboarding/identidad'
    //   return NextResponse.redirect(new URL(correctPath, request.url));
    // }
  }

  return NextResponse.next();
}

export const config = {
  // Se aplica a todas las rutas bajo /onboarding/
  matcher: '/onboarding/:path*',
};
