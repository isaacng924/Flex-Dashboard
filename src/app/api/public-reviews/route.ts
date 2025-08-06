import { NextRequest, NextResponse } from 'next/server';
import { reviewStorage } from '@/lib/storage';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyName = searchParams.get('property');
    
    const reviews = reviewStorage.getPublicReviews(propertyName || undefined);

    return NextResponse.json({
      success: true,
      data: reviews,
      count: reviews.length,
    });
  } catch (error) {
    console.error('Error in public-reviews API:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch public reviews',
        data: [],
        count: 0,
      },
      { status: 500 }
    );
  }
}