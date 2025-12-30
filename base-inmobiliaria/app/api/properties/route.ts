import { NextResponse } from 'next/server';
import { getAllProperties } from '@/lib/properties';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const properties = await getAllProperties();
  return NextResponse.json(properties);
}



