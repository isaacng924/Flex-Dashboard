'use client';

import React from 'react';
import { Property } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { Star, MessageSquare, CheckCircle, TrendingUp } from 'lucide-react';

interface PropertyStatsProps {
  properties: Property[];
}

export const PropertyStats: React.FC<PropertyStatsProps> = ({ properties }) => {
  const totalReviews = properties.reduce((sum, p) => sum + p.totalReviews, 0);
  const totalApproved = properties.reduce((sum, p) => sum + p.approvedReviews, 0);
  const avgRating = properties.length > 0 
    ? properties.reduce((sum, p) => sum + p.averageRating, 0) / properties.length 
    : 0;

  const topPerformer = properties.reduce((best, current) => 
    current.averageRating > best.averageRating ? current : best,
    properties[0] || { name: 'N/A', averageRating: 0 }
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <MessageSquare className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{totalReviews}</p>
              <p className="text-sm text-gray-600">Total Reviews</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">{totalApproved}</p>
              <p className="text-sm text-gray-600">Approved Reviews</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <Star className="h-8 w-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-2xl font-semibold text-gray-900">
                {avgRating.toFixed(1)}
              </p>
              <p className="text-sm text-gray-600">Average Rating</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-purple-600 flex-shrink-0" />
            <div className="ml-4 min-w-0 flex-1">
              <p className="text-lg font-semibold text-gray-900 truncate" title={topPerformer.name}>
                {topPerformer.name}
              </p>
              <p className="text-sm text-gray-600">
                Top Property ({topPerformer.averageRating.toFixed(1)}/10)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};