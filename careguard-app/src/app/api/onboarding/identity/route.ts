import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyIdentity } from '@/lib/services/identityVerification';

export async function POST(req: Request) {
  try {
    // In a real app, you'd get the userId from the session/token
    const { userId } = await req.json(); // Simulating getting userId
    if (!userId) {
      return new NextResponse('User ID is required', { status: 400 });
    }

    const verificationResult = await verifyIdentity(userId);

    if (verificationResult.success) {
      await db.user.update({
        where: { id: userId },
        data: {
          onboardingStatus: 'PENDING_DOCUMENTS',
          identityVerifiedAt: new Date(),
        },
      });
      return NextResponse.json({ message: verificationResult.message }, { status: 200 });
    } else {
      return NextResponse.json({ message: verificationResult.message }, { status: 400 });
    }
  } catch (error) {
    console.error('[IDENTITY_POST]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
