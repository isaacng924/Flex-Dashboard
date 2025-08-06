// Google Places API integration for fetching reviews
// Note: This is an exploratory implementation for the assessment

export interface GoogleReview {
  author_name: string;
  author_url?: string;
  language: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

export interface GooglePlaceDetails {
  place_id: string;
  name: string;
  rating: number;
  user_ratings_total: number;
  reviews: GoogleReview[];
}

export class GooglePlacesClient {
  private apiKey: string;
  private baseUrl = 'https://maps.googleapis.com/maps/api/place';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  // Find place by name/address to get place_id
  async findPlace(query: string): Promise<string | null> {
    try {
      const response = await fetch(
        `${this.baseUrl}/findplacefromtext/json?input=${encodeURIComponent(query)}&inputtype=textquery&fields=place_id&key=${this.apiKey}`
      );
      
      const data = await response.json();
      
      if (data.status === 'OK' && data.candidates.length > 0) {
        return data.candidates[0].place_id;
      }
      
      return null;
    } catch (error) {
      console.error('Error finding place:', error);
      return null;
    }
  }

  // Get place details including reviews
  async getPlaceDetails(placeId: string): Promise<GooglePlaceDetails | null> {
    try {
      const response = await fetch(
        `${this.baseUrl}/details/json?place_id=${placeId}&fields=place_id,name,rating,user_ratings_total,reviews&key=${this.apiKey}`
      );
      
      const data = await response.json();
      
      if (data.status === 'OK') {
        return data.result;
      }
      
      return null;
    } catch (error) {
      console.error('Error fetching place details:', error);
      return null;
    }
  }

  // Get reviews for a property by name
  async getReviewsByPropertyName(propertyName: string): Promise<GoogleReview[]> {
    try {
      // First, find the place ID
      const placeId = await this.findPlace(propertyName);
      
      if (!placeId) {
        console.log(`No place found for: ${propertyName}`);
        return [];
      }

      // Then get the place details with reviews
      const placeDetails = await this.getPlaceDetails(placeId);
      
      return placeDetails?.reviews || [];
    } catch (error) {
      console.error('Error fetching Google reviews:', error);
      return [];
    }
  }
}

// Utility function to normalize Google reviews to our format
export function normalizeGoogleReview(review: GoogleReview, propertyName: string) {
  return {
    id: `google-${review.time}`,
    propertyName,
    guestName: review.author_name,
    reviewText: review.text,
    overallRating: review.rating * 2, // Convert 5-star to 10-point scale
    categoryRatings: {
      // Google doesn't provide category ratings, so we leave these empty
      cleanliness: undefined,
      communication: undefined,
      respect_house_rules: undefined,
    },
    submittedDate: new Date(review.time * 1000),
    reviewType: 'guest-review',
    channel: 'google',
    isApproved: false,
    isPublic: false,
  };
}

// Assessment findings documentation
export const GOOGLE_PLACES_FINDINGS = {
  feasibility: 'FEASIBLE',
  limitations: [
    'Google Places API only returns maximum 5 reviews per property',
    'Reviews are limited to those Google considers "Most Relevant"',
    'No category-specific ratings (cleanliness, communication, etc.)',
    'Requires Google Maps API key with Places API enabled',
    'Rate limiting applies (standard API quotas)',
    'CORS restrictions for client-side calls'
  ],
  benefits: [
    'Access to genuine Google Business reviews',
    'Reviews include author information and ratings',
    'API is well-documented and actively maintained',
    'TypeScript support available',
    'Can complement Hostaway reviews for broader coverage'
  ],
  implementation_notes: [
    'Best implemented as server-side API calls to avoid CORS issues',
    'Should be used as supplementary data source alongside Hostaway',
    'Reviews would need manual approval like other sources',
    'Place ID lookup required for each property (can be cached)',
    'Consider implementing caching to reduce API calls'
  ],
  cost_considerations: [
    'Places API charges per request',
    'Find Place requests: $17 per 1000 requests',
    'Place Details requests: $17 per 1000 requests',
    'Monthly quota limits apply'
  ]
};