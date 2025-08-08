import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    // In a real app, you'd get the userId from the session/token
    const { userId } = await req.json(); // Simulating getting userId
    if (!userId) {
      return new NextResponse('User ID is required', { status: 400 });
    }

    await db.user.update({
      where: { id: userId },
      data: {
        onboardingStatus: 'ACTIVE',
        legalAcceptedAt: new Date(),
      },
    });

    return NextResponse.json({ message: 'Profile activated successfully! Redirecting...' }, { status: 200 });
  } catch (error) {
    console.error('[ACTIVATE_POST]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
