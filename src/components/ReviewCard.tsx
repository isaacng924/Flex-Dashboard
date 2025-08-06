'use client';

import React from 'react';
import { NormalizedReview } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Star, User, Calendar, MapPin } from 'lucide-react';

interface ReviewCardProps {
  review: NormalizedReview;
  showActions?: boolean;
  onApprove?: (reviewId: string) => void;
  onReject?: (reviewId: string) => void;
  onMakePublic?: (reviewId: string) => void;
  onUnpublic?: (reviewId: string) => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  showActions = false,
  onApprove,
  onReject,
  onMakePublic,
  onUnpublic,
}) => {
  const formatDate = (date: Date | string) => {
    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      if (!dateObj || isNaN(dateObj.getTime())) {
        return 'Invalid date';
      }
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(dateObj);
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Invalid date';
    }
  };

  const renderStars = (rating: number | null) => {
    if (!rating) return null;
    
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">({rating}/10)</span>
      </div>
    );
  };

  return (
    <Card className="mb-4">
      <CardContent>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-3">
              <div className="bg-gray-100 rounded-full p-2">
                <User className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{review.guestName}</h3>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {formatDate(review.submittedDate)}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {review.propertyName}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {review.isApproved && (
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                  Approved
                </span>
              )}
              {review.isPublic && (
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                  Public
                </span>
              )}
              {!review.isApproved && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                  Pending
                </span>
              )}
            </div>
          </div>

          {/* Overall Rating */}
          {review.overallRating && (
            <div>
              {renderStars(review.overallRating)}
            </div>
          )}

          {/* Review Text */}
          <div>
            <p className="text-gray-700 leading-relaxed">{review.reviewText}</p>
          </div>

          {/* Category Ratings */}
          {Object.entries(review.categoryRatings).some(([, rating]) => rating) && (
            <div className="border-t pt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Category Ratings</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.entries(review.categoryRatings).map(([category, rating]) => 
                  rating ? (
                    <div key={category} className="text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 capitalize">
                          {category.replace('_', ' ')}
                        </span>
                        <span className="font-medium">{rating}/10</span>
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          {showActions && (
            <div className="border-t pt-4">
              <div className="flex flex-wrap gap-2">
                {!review.isApproved ? (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onApprove?.(review.id)}
                  >
                    Approve
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onReject?.(review.id)}
                  >
                    Unapprove
                  </Button>
                )}
                
                {review.isApproved && !review.isPublic && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onMakePublic?.(review.id)}
                  >
                    Make Public
                  </Button>
                )}
                
                {review.isApproved && review.isPublic && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onUnpublic?.(review.id)}
                  >
                    Unpublic
                  </Button>
                )}
                
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};