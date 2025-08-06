'use client';

import React, { useState, useEffect } from 'react';
import { NormalizedReview, Property } from '@/types';
import { ReviewCard } from '@/components/ReviewCard';
import { FilterPanel } from '@/components/FilterPanel';
import { PropertyStats } from '@/components/PropertyStats';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { RefreshCw, Download } from 'lucide-react';

export default function DashboardPage() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredReviews, setFilteredReviews] = useState<NormalizedReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      setRefreshing(true);
      
      // First, try to get existing reviews from storage (preserves approval status)
      const reviewsResponse = await fetch('/api/reviews');
      const reviewsData = await reviewsResponse.json();
      
      if (reviewsData.success && reviewsData.data.length > 0) {
        // Use existing reviews with preserved approval status
        setReviews(reviewsData.data);
        setFilteredReviews(reviewsData.data);
      } else {
        // If no reviews in storage, fetch from Hostaway API
        const hostawayResponse = await fetch('/api/reviews/hostaway');
        const hostawayData = await hostawayResponse.json();
        
        if (hostawayData.success) {
          // Store reviews in our storage system, clearing existing ones
          await fetch('/api/reviews/store', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reviews: hostawayData.data, clearExisting: true }),
          });
          
          setReviews(hostawayData.data);
          setFilteredReviews(hostawayData.data);
        }
      }
        
      // Fetch properties
      const propertiesResponse = await fetch('/api/properties');
      const propertiesData = await propertiesResponse.json();
      
      if (propertiesData.success) {
        setProperties(propertiesData.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const refreshFromHostaway = async () => {
    try {
      setRefreshing(true);
      
      // Get current reviews with approval status
      const currentReviews = await fetch('/api/reviews');
      const currentData = await currentReviews.json();
      const approvalStatusMap = new Map<string, { isApproved: boolean; isPublic: boolean }>();
      
      if (currentData.success) {
        currentData.data.forEach((review: NormalizedReview) => {
          approvalStatusMap.set(review.id, {
            isApproved: review.isApproved || false,
            isPublic: review.isPublic || false
          });
        });
      }
      
      // Fetch fresh data from Hostaway
      const hostawayResponse = await fetch('/api/reviews/hostaway');
      const hostawayData = await hostawayResponse.json();
      
      if (hostawayData.success) {
        // Preserve approval status for existing reviews
        const updatedReviews = hostawayData.data.map((review: NormalizedReview) => {
          const existingStatus = approvalStatusMap.get(review.id);
          if (existingStatus) {
            return {
              ...review,
              isApproved: existingStatus.isApproved,
              isPublic: existingStatus.isPublic
            };
          }
          return review;
        });
        
        // Store updated reviews
        await fetch('/api/reviews/store', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reviews: updatedReviews }),
        });
        
        setReviews(updatedReviews);
        setFilteredReviews(updatedReviews);
        
        // Refresh properties
        const propertiesResponse = await fetch('/api/properties');
        const propertiesData = await propertiesResponse.json();
        
        if (propertiesData.success) {
          setProperties(propertiesData.data);
        }
      }
    } catch (error) {
      console.error('Error refreshing from Hostaway:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleFilterChange = (filters: {
    property: string;
    rating: string;
    status: string;
    dateFrom: string;
    dateTo: string;
  }) => {
    let filtered = [...reviews];

    if (filters.property) {
      filtered = filtered.filter(r => 
        r.propertyName.toLowerCase().includes(filters.property.toLowerCase())
      );
    }

    if (filters.rating) {
      const minRating = parseInt(filters.rating);
      filtered = filtered.filter(r => r.overallRating && r.overallRating >= minRating);
    }

    if (filters.status) {
      if (filters.status === 'approved') {
        filtered = filtered.filter(r => r.isApproved);
      } else if (filters.status === 'pending') {
        filtered = filtered.filter(r => !r.isApproved);
      }
    }

    if (filters.dateFrom) {
      const fromDate = new Date(filters.dateFrom);
      filtered = filtered.filter(r => r.submittedDate >= fromDate);
    }

    if (filters.dateTo) {
      const toDate = new Date(filters.dateTo);
      filtered = filtered.filter(r => r.submittedDate <= toDate);
    }

    setFilteredReviews(filtered);
  };

  const handleApprove = async (reviewId: string) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, isApproved: true }),
      });

      if (response.ok) {
        setReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true } : r
        ));
        setFilteredReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true } : r
        ));
      }
    } catch (error) {
      console.error('Error approving review:', error);
    }
  };

  const handleReject = async (reviewId: string) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, isApproved: false }),
      });

      if (response.ok) {
        setReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: false, isPublic: false } : r
        ));
        setFilteredReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: false, isPublic: false } : r
        ));
      }
    } catch (error) {
      console.error('Error rejecting review:', error);
    }
  };

  const handleMakePublic = async (reviewId: string) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, isApproved: true, isPublic: true }),
      });

      if (response.ok) {
        setReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true, isPublic: true } : r
        ));
        setFilteredReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true, isPublic: true } : r
        ));
      }
    } catch (error) {
      console.error('Error making review public:', error);
    }
  };

  const handleUnpublic = async (reviewId: string) => {
    try {
      const response = await fetch('/api/reviews', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewId, isApproved: true, isPublic: false }),
      });

      if (response.ok) {
        setReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true, isPublic: false } : r
        ));
        setFilteredReviews(prev => prev.map(r => 
          r.id === reviewId ? { ...r, isApproved: true, isPublic: false } : r
        ));
      }
    } catch (error) {
      console.error('Error unpublishing review:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const propertyNames = Array.from(new Set(reviews.map(r => r.propertyName)));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Reviews Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Manage and monitor property reviews across all channels
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={refreshFromHostaway} disabled={refreshing}>
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <PropertyStats properties={properties} />

        {/* Filters */}
        <FilterPanel 
          properties={propertyNames}
          onFilterChange={handleFilterChange}
        />

        {/* Reviews List */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">
                Reviews ({filteredReviews.length})
              </h2>
              <div className="text-sm text-gray-600">
                {filteredReviews.filter(r => r.isApproved).length} approved • {' '}
                {filteredReviews.filter(r => !r.isApproved).length} pending
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredReviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No reviews found matching your filters.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredReviews.map((review) => (
                  <ReviewCard
                    key={review.id}
                    review={review}
                    showActions={true}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onMakePublic={handleMakePublic}
                    onUnpublic={handleUnpublic}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}