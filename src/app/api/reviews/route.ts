import { NextRequest, NextResponse } from 'next/server';
import { reviewStorage } from '@/lib/storage';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const filters = {
    property: searchParams.get('property') || undefined,
    rating: searchParams.get('rating') ? parseInt(searchParams.get('rating')!) : undefined,
    status: searchParams.get('status') as 'approved' | 'pending' | 'rejected' | undefined,
    dateFrom: searchParams.get('dateFrom') ? new Date(searchParams.get('dateFrom')!) : undefined,
    dateTo: searchParams.get('dateTo') ? new Date(searchParams.get('dateTo')!) : undefined,
  };

  const reviews = reviewStorage.getFilteredReviews(filters);

  return NextResponse.json({
    success: true,
    data: reviews,
    count: reviews.length,
  });
}

export async function PATCH(request: NextRequest) {
  try {
    const { reviewId, isApproved, isPublic } = await request.json();

    if (!reviewId || typeof isApproved !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'Invalid request data' },
        { status: 400 }
      );
    }

    const success = reviewStorage.updateReviewStatus(reviewId, isApproved, isPublic || false);

    if (success) {
      return NextResponse.json({
        success: true,
        message: 'Review status updated successfully'
      });
    } else {
      return NextResponse.json(
        { success: false, error: 'Review not found' },
        { status: 404 }
      );
    }
  } catch {
    return NextResponse.json(
      { success: false, error: 'Failed to update review status' },
      { status: 500 }
    );
  }
}