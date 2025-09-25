import { NextRequest, NextResponse } from 'next/server';
import { initializeFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function GET(req: NextRequest) {
  const { firestore } = initializeFirebase();
  const checkoutUrl = process.env.CHECKOUT_URL;

  if (!checkoutUrl) {
    console.error('CHECKOUT_URL is not defined in environment variables.');
    // Redirect to a fallback or error page
    return NextResponse.redirect(new URL('/error', req.url));
  }
  
  const { searchParams } = new URL(req.url);
  const utmParams: { [key: string]: string } = {};
  searchParams.forEach((value, key) => {
    if (key.startsWith('utm_')) {
      utmParams[key] = value;
    }
  });

  const ip = req.headers.get('x-forwarded-for') ?? req.ip ?? 'unknown';
  const ua = req.headers.get('user-agent') ?? 'unknown';

  try {
    const leadsCollection = collection(firestore, 'leads');
    await addDoc(leadsCollection, {
      utm: JSON.stringify(utmParams),
      ip: ip,
      ua: ua,
      ts: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error saving lead to Firestore:', error);
    // Even if saving fails, we still redirect to checkout
  }
  
  const destination = new URL(checkoutUrl);
  searchParams.forEach((value, key) => {
      destination.searchParams.append(key, value);
  });

  return NextResponse.redirect(destination.toString(), 302);
}
