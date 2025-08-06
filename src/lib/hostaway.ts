import { HostawayApiResponse, HostawayReview, NormalizedReview } from '@/types';

function parseDate(dateString: string): Date {
  try {
    // Handle format "2020-08-21 22:45:14" by converting to ISO format
    if (dateString.includes(' ') && !dateString.includes('T')) {
      const isoString = dateString.replace(' ', 'T') + 'Z';
      const date = new Date(isoString);
      if (!isNaN(date.getTime())) {
        return date;
      }
    }
    
    // Try parsing as-is
    const date = new Date(dateString);
    if (!isNaN(date.getTime())) {
      return date;
    }
    
    // Fallback to current date if parsing fails
    console.warn(`Failed to parse date: ${dateString}, using current date`);
    return new Date();
  } catch (error) {
    console.error(`Error parsing date: ${dateString}`, error);
    return new Date();
  }
}

const HOSTAWAY_API_BASE_URL = process.env.HOSTAWAY_API_BASE_URL || 'https://api.hostaway.com/v1';
const HOSTAWAY_ACCOUNT_ID = process.env.HOSTAWAY_ACCOUNT_ID;
const HOSTAWAY_API_KEY = process.env.HOSTAWAY_API_KEY;

export class HostawayClient {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    if (!HOSTAWAY_ACCOUNT_ID || !HOSTAWAY_API_KEY) {
      throw new Error('Hostaway API credentials are required');
    }
    
    this.baseUrl = HOSTAWAY_API_BASE_URL;
    this.apiKey = HOSTAWAY_API_KEY;
  }

  private getHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async fetchReviews(): Promise<HostawayReview[]> {
    try {
      const response = await fetch(`${this.baseUrl}/reviews`, {
        headers: this.getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`Hostaway API error: ${response.status} ${response.statusText}`);
      }

      const data: HostawayApiResponse = await response.json();
      
      if (data.status !== 'success') {
        throw new Error('Hostaway API returned error status');
      }

      return data.result;
    } catch (error) {
      console.error('Error fetching reviews from Hostaway:', error);
      // Return mock data for development
      return this.getMockData();
    }
  }

  private getMockData(): HostawayReview[] {
    return [
      {
        id: 7453,
        type: "host-to-guest",
        status: "published",
        rating: null,
        publicReview: "Shane and family are wonderful! Would definitely host again :)",
        reviewCategory: [
          { category: "cleanliness", rating: 10 },
          { category: "communication", rating: 10 },
          { category: "respect_house_rules", rating: 10 }
        ],
        submittedAt: "2020-08-21 22:45:14",
        guestName: "Shane Finkelstein",
        listingName: "2B N1 A - 29 Shoreditch Heights"
      },
      {
        id: 7454,
        type: "guest-to-host",
        status: "published",
        rating: 9,
        publicReview: "Great location and very clean apartment. Host was very responsive!",
        reviewCategory: [
          { category: "cleanliness", rating: 9 },
          { category: "communication", rating: 10 },
          { category: "respect_house_rules", rating: 9 }
        ],
        submittedAt: "2024-01-15 14:30:22",
        guestName: "Maria Garcia",
        listingName: "1B Modern Flat - Central London"
      },
      {
        id: 7455,
        type: "guest-to-host",
        status: "published",
        rating: 8,
        publicReview: "Nice place but could use better WiFi. Overall good experience.",
        reviewCategory: [
          { category: "cleanliness", rating: 8 },
          { category: "communication", rating: 9 },
          { category: "respect_house_rules", rating: 8 }
        ],
        submittedAt: "2024-02-03 09:15:45",
        guestName: "John Smith",
        listingName: "Studio Apartment - Camden"
      }
    ];
  }
}

export function normalizeReview(review: HostawayReview): NormalizedReview {
  const categoryRatings: { [key: string]: number } = {};
  review.reviewCategory.forEach(cat => {
    categoryRatings[cat.category] = cat.rating;
  });

  const overallRating = review.rating || 
    (review.reviewCategory.length > 0 
      ? Math.round(review.reviewCategory.reduce((sum, cat) => sum + cat.rating, 0) / review.reviewCategory.length)
      : null);

  return {
    id: `hostaway-${review.id}`,
    propertyName: review.listingName,
    guestName: review.guestName,
    reviewText: review.publicReview,
    overallRating,
    categoryRatings: {
      cleanliness: categoryRatings.cleanliness,
      communication: categoryRatings.communication,
      respect_house_rules: categoryRatings.respect_house_rules,
    },
    submittedDate: parseDate(review.submittedAt),
    reviewType: review.type,
    channel: 'hostaway',
    isApproved: false, // Default to false, managers need to approve
    isPublic: false,   // Default to false until approved
  };
}