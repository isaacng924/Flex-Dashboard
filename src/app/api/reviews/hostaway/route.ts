import { NextResponse } from 'next/server';
import { HostawayClient, normalizeReview } from '@/lib/hostaway';
import { NormalizedReview } from '@/types';

export async function GET() {
  try {
    const client = new HostawayClient();
    const rawReviews = await client.fetchReviews();
    
    const normalizedReviews: NormalizedReview[] = rawReviews.map(normalizeReview);
    
    return NextResponse.json({
      success: true,
      data: normalizedReviews,
      count: normalizedReviews.length,
      message: 'Reviews fetched and normalized successfully'
    });
  } catch (error) {
    console.error('Error in /api/reviews/hostaway:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch reviews',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      },
      { status: 500 }
    );
  }
}