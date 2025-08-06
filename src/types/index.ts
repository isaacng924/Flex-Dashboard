export interface ReviewCategory {
  category: string;
  rating: number;
}

export interface HostawayReview {
  id: number;
  type: string;
  status: string;
  rating: number | null;
  publicReview: string;
  reviewCategory: ReviewCategory[];
  submittedAt: string;
  guestName: string;
  listingName: string;
}

export interface HostawayApiResponse {
  status: string;
  result: HostawayReview[];
}

export interface NormalizedReview {
  id: string;
  propertyName: string;
  guestName: string;
  reviewText: string;
  overallRating: number | null;
  categoryRatings: {
    cleanliness?: number;
    communication?: number;
    respect_house_rules?: number;
  };
  submittedDate: Date;
  reviewType: string;
  channel: string;
  isApproved: boolean;
  isPublic: boolean;
}

export interface Property {
  id: string;
  name: string;
  averageRating: number;
  totalReviews: number;
  approvedReviews: number;
}

export interface ReviewFilters {
  property?: string;
  rating?: number;
  category?: string;
  channel?: string;
  dateFrom?: Date;
  dateTo?: Date;
  status?: 'approved' | 'pending' | 'rejected';
}

export interface ReviewStats {
  totalReviews: number;
  averageRating: number;
  categoryAverages: {
    cleanliness: number;
    communication: number;
    respect_house_rules: number;
  };
  recentTrends: {
    period: string;
    averageRating: number;
    reviewCount: number;
  }[];
}