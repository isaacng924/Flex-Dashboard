import { NextRequest, NextResponse } from 'next/server';
import { reviewStorage } from '@/lib/storage';
import { NormalizedReview } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const { reviews, clearExisting = false } = await request.json();
    
    if (!reviews || !Array.isArray(reviews)) {
      return NextResponse.json(
        { success: false, error: 'Invalid reviews data' },
        { status: 400 }
      );
    }

    // Clear existing reviews if requested
    if (clearExisting) {
      reviewStorage.clearReviews();
    }

    // Store the reviews
    reviewStorage.setReviews(reviews as NormalizedReview[]);

    return NextResponse.json({
      success: true,
      message: `Stored ${reviews.length} reviews successfully`,
    });
  } catch (error) {
    console.error('Error storing reviews:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to store reviews' },
      { status: 500 }
    );
  }
}