import { NextResponse } from 'next/server';
import crypto from 'crypto';

const SECRET_KEY = 'SYzlUEh4G-RHTn-EAZV16_JyLxA_jfhxSDJ-rcKqxDI';

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Generate HMAC hash
    const hash = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(userId.toString())
      .digest('hex');

    return NextResponse.json({ user_hash: hash });
  } catch (error) {
    console.error('Error generating Intercom hash:', error);
    return NextResponse.json(
      { error: 'Failed to generate hash' },
      { status: 500 }
    );
  }
} 