import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyCertificate } from '@/lib/services/documentOcr';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string; // Simulating getting userId

    if (!file || !userId) {
      return new NextResponse('File and User ID are required', { status: 400 });
    }

    const user = await db.user.findUnique({ where: { id: userId }});
    if (!user) {
        return new NextResponse('User not found', { status: 404 });
    }

    // In a real app, the user's full name would be stored in the DB
    const userNameFromDb = user.email; // Using email as a stand-in for name
    const verificationResult = await verifyCertificate(file, userNameFromDb);

    if (verificationResult.success) {
      await db.user.update({
        where: { id: userId },
        data: {
          onboardingStatus: 'PENDING_LEGAL',
          documentsVerifiedAt: new Date(),
        },
      });
      return NextResponse.json({ message: verificationResult.message }, { status: 200 });
    } else {
      return NextResponse.json({ message: verificationResult.message }, { status: 400 });
    }
  } catch (error) {
    console.error('[DOCUMENTS_POST]', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
