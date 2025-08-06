'use client';

import React, { useState, useEffect } from 'react';
import { NormalizedReview } from '@/types';
import { PublicReviewCard } from '@/components/PublicReviewCard';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { MapPin, Wifi, Car, Users, Star } from 'lucide-react';

export default function PropertyPage() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock property data - in real app, this would come from props or API
  const property = {
    name: '2B N1 A - 29 Shoreditch Heights',
    description: 'Modern apartment in the heart of Shoreditch with stunning city views and premium amenities.',
    location: 'Shoreditch, London',
    amenities: ['Free WiFi', 'Parking', 'Kitchen', 'Washer'],
    maxGuests: 4,
    rating: 4.8,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2158&q=80'
    ]
  };

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        // For demo purposes, show all public reviews regardless of property name
        // In a real application, you'd filter by the actual property ID/name
        const response = await fetch(`/api/public-reviews`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const text = await response.text();
        if (!text) {
          console.warn('Empty response from public-reviews API');
          setReviews([]);
          return;
        }
        
        const data = JSON.parse(text);
        
        if (data.success) {
          setReviews(data.data);
        }
      } catch (error) {
        console.error('Error fetching public reviews:', error);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [property.name]);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-lg font-medium">{rating}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Property Images */}
            <div className="space-y-4">
              <div className="aspect-w-16 aspect-h-12 rounded-lg overflow-hidden">
                <img
                  src={property.images[0]}
                  alt={`${property.name} - Main view`}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-w-16 aspect-h-12 rounded-lg overflow-hidden">
                  <img
                    src={property.images[1]}
                    alt={`${property.name} - Interior view`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
                <div className="aspect-w-16 aspect-h-12 rounded-lg overflow-hidden">
                  <img
                    src={property.images[2]}
                    alt={`${property.name} - Additional view`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {property.name}
                </h1>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="w-5 h-5 mr-2" />
                  {property.location}
                </div>
                <div className="mb-4">
                  {renderStars(property.rating)}
                </div>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                {property.description}
              </p>

              {/* Amenities */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center">
                    <Wifi className="w-5 h-5 mr-2 text-gray-600" />
                    <span>Free WiFi</span>
                  </div>
                  <div className="flex items-center">
                    <Car className="w-5 h-5 mr-2 text-gray-600" />
                    <span>Parking</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-gray-600" />
                    <span>Up to {property.maxGuests} guests</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{reviews.length}</div>
                    <div className="text-sm text-gray-600">Reviews</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{property.rating}</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">100%</div>
                    <div className="text-sm text-gray-600">Recommended</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Guest Reviews</h2>
                <p className="text-gray-600 mt-1">
                  See what our guests are saying about their experience
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center">
                  {renderStars(property.rating)}
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Based on {reviews.length} reviews
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                <p className="text-gray-500 mt-4">Loading reviews...</p>
              </div>
            ) : reviews.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Star className="w-12 h-12 mx-auto" />
                </div>
                <p className="text-gray-500 text-lg">No public reviews available yet.</p>
                <p className="text-gray-400 text-sm mt-2">
                  Reviews will appear here once approved by property managers.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews.map((review) => (
                  <PublicReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="mt-12 bg-blue-600 rounded-lg p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Book Your Stay?</h3>
          <p className="text-blue-100 mb-6">
            Experience the comfort and convenience of {property.name}
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Check Availability
          </button>
        </div>
      </div>
    </div>
  );
}