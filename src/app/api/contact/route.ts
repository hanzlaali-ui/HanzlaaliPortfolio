import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { sendContactEmail } from '@/server/email';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const subject = formData.get('subject') as string;
    const message = formData.get('message') as string;
    const date = formData.get('date') as string;
    const file = formData.get('file') as File | null;

    await sendContactEmail({ name, email, phone, subject, message, date, file: file || undefined });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
