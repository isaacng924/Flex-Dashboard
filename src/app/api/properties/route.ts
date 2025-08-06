import { NextResponse } from 'next/server';
import { reviewStorage } from '@/lib/storage';

export async function GET() {
  const properties = reviewStorage.getProperties();

  return NextResponse.json({
    success: true,
    data: properties,
    count: properties.length,
  });
}