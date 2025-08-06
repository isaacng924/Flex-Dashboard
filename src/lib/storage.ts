import { NormalizedReview, Property, ReviewStats } from '@/types';

// Simple in-memory storage for demo purposes
// In production, this would be replaced with a proper database
class ReviewStorage {
  private reviews: Map<string, NormalizedReview> = new Map();
  private properties: Map<string, Property> = new Map();

  // Store reviews
  setReviews(reviews: NormalizedReview[]) {
    reviews.forEach(review => {
      this.reviews.set(review.id, review);
    });
    this.updateProperties();
  }

  // Clear all reviews (useful for avoiding duplicates)
  clearReviews() {
    this.reviews.clear();
    this.properties.clear();
  }

  // Get all reviews
  getAllReviews(): NormalizedReview[] {
    return Array.from(this.reviews.values());
  }

  // Get reviews by filter
  getFilteredReviews(filters: {
    property?: string;
    rating?: number;
    status?: 'approved' | 'pending' | 'rejected';
    dateFrom?: Date;
    dateTo?: Date;
  }): NormalizedReview[] {
    let filtered = this.getAllReviews();

    if (filters.property) {
      filtered = filtered.filter(r => r.propertyName.toLowerCase().includes(filters.property!.toLowerCase()));
    }

    if (filters.rating) {
      filtered = filtered.filter(r => r.overallRating && r.overallRating >= filters.rating!);
    }

    if (filters.status) {
      if (filters.status === 'approved') {
        filtered = filtered.filter(r => r.isApproved);
      } else if (filters.status === 'pending') {
        filtered = filtered.filter(r => !r.isApproved);
      }
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(r => r.submittedDate >= filters.dateFrom!);
    }

    if (filters.dateTo) {
      filtered = filtered.filter(r => r.submittedDate <= filters.dateTo!);
    }

    return filtered;
  }

  // Update review approval status
  updateReviewStatus(reviewId: string, isApproved: boolean, isPublic: boolean = false): boolean {
    const review = this.reviews.get(reviewId);
    if (review) {
      review.isApproved = isApproved;
      review.isPublic = isPublic;
      this.reviews.set(reviewId, review);
      this.updateProperties();
      return true;
    }
    return false;
  }

  // Get approved reviews for public display
  getPublicReviews(propertyName?: string): NormalizedReview[] {
    let reviews = this.getAllReviews().filter(r => r.isApproved && r.isPublic);
    
    if (propertyName) {
      // More flexible matching - check if any part of the property name matches
      const searchTerm = propertyName.toLowerCase().trim();
      reviews = reviews.filter(r => {
        const reviewProperty = r.propertyName.toLowerCase().trim();
        return reviewProperty.includes(searchTerm) || searchTerm.includes(reviewProperty);
      });
    }

    return reviews.sort((a, b) => {
      const dateA = a.submittedDate instanceof Date ? a.submittedDate : new Date(a.submittedDate);
      const dateB = b.submittedDate instanceof Date ? b.submittedDate : new Date(b.submittedDate);
      return dateB.getTime() - dateA.getTime();
    });
  }

  // Get properties with stats
  getProperties(): Property[] {
    return Array.from(this.properties.values());
  }

  // Get review stats for a property
  getPropertyStats(propertyName: string): ReviewStats {
    const propertyReviews = this.getAllReviews().filter(r => 
      r.propertyName.toLowerCase() === propertyName.toLowerCase()
    );

    const totalReviews = propertyReviews.length;
    const ratingsSum = propertyReviews.reduce((sum, r) => sum + (r.overallRating || 0), 0);
    const averageRating = totalReviews > 0 ? ratingsSum / totalReviews : 0;

    // Calculate category averages
    const categoryAverages = {
      cleanliness: 0,
      communication: 0,
      respect_house_rules: 0,
    };

    const categoryCount = { cleanliness: 0, communication: 0, respect_house_rules: 0 };

    propertyReviews.forEach(review => {
      Object.entries(review.categoryRatings).forEach(([category, rating]) => {
        if (rating && category in categoryAverages) {
          categoryAverages[category as keyof typeof categoryAverages] += rating;
          categoryCount[category as keyof typeof categoryCount]++;
        }
      });
    });

    Object.keys(categoryAverages).forEach(category => {
      const key = category as keyof typeof categoryAverages;
      if (categoryCount[key] > 0) {
        categoryAverages[key] = categoryAverages[key] / categoryCount[key];
      }
    });

    return {
      totalReviews,
      averageRating,
      categoryAverages,
      recentTrends: [], // Simplified for demo
    };
  }

  private updateProperties() {
    const propertyMap = new Map<string, {
      totalReviews: number;
      approvedReviews: number;
      ratingsSum: number;
      ratingsCount: number;
    }>();

    this.getAllReviews().forEach(review => {
      const name = review.propertyName;
      const existing = propertyMap.get(name) || {
        totalReviews: 0,
        approvedReviews: 0,
        ratingsSum: 0,
        ratingsCount: 0,
      };

      existing.totalReviews++;
      if (review.isApproved) existing.approvedReviews++;
      if (review.overallRating) {
        existing.ratingsSum += review.overallRating;
        existing.ratingsCount++;
      }

      propertyMap.set(name, existing);
    });

    this.properties.clear();
    propertyMap.forEach((stats, name) => {
      const property: Property = {
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        averageRating: stats.ratingsCount > 0 ? stats.ratingsSum / stats.ratingsCount : 0,
        totalReviews: stats.totalReviews,
        approvedReviews: stats.approvedReviews,
      };
      this.properties.set(name, property);
    });
  }
}

// Singleton instance
export const reviewStorage = new ReviewStorage();