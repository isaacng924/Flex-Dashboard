'use client';

import React from 'react';
import { NormalizedReview } from '@/types';
import { Star, User, Calendar } from 'lucide-react';

interface PublicReviewCardProps {
  review: NormalizedReview;
}

export const PublicReviewCard: React.FC<PublicReviewCardProps> = ({ review }) => {
  const formatDate = (date: Date | string) => {
    try {
      const dateObj = date instanceof Date ? date : new Date(date);
      if (!dateObj || isNaN(dateObj.getTime())) {
        return 'Invalid date';
      }
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
      }).format(dateObj);
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Invalid date';
    }
  };

  const renderStars = (rating: number | null) => {
    if (!rating) return null;
    
    return (
      <div className="flex items-center mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < Math.floor(rating / 2) ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Rating */}
      {renderStars(review.overallRating)}
      
      {/* Review Text */}
      <blockquote className="text-gray-700 text-lg leading-relaxed mb-4">
&ldquo;{review.reviewText}&rdquo;
      </blockquote>
      
      {/* Guest Info */}
      <div className="flex items-center text-gray-600">
        <div className="bg-gray-100 rounded-full p-2 mr-3">
          <User className="w-4 h-4" />
        </div>
        <div>
          <div className="font-medium text-gray-900">{review.guestName}</div>
          <div className="flex items-center text-sm">
            <Calendar className="w-3 h-3 mr-1" />
            {formatDate(review.submittedDate)}
          </div>
        </div>
      </div>
      
      {/* Category ratings for detailed view */}
      {Object.entries(review.categoryRatings).some(([, rating]) => rating) && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            {Object.entries(review.categoryRatings).map(([category, rating]) => 
              rating ? (
                <div key={category} className="flex justify-between">
                  <span className="text-gray-600 capitalize">
                    {category.replace('_', ' ')}
                  </span>
                  <span className="font-medium">{rating}/10</span>
                </div>
              ) : null
            )}
          </div>
        </div>
      )}
    </div>
  );
};