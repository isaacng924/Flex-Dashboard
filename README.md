# Flex Living Reviews Dashboard

A comprehensive review management system for property managers to monitor, approve, and display guest reviews across all channels.

## Overview

This application was built as part of the Flex Living Developer Assessment. It provides a complete solution for managing property reviews from Hostaway and other sources, with a focus on user experience and data integrity.

## Features

### Manager Dashboard
- **Review Management**: View, filter, and sort reviews from multiple sources
- **Approval Workflow**: Approve/reject reviews for public display
- **Property Analytics**: Per-property performance metrics and insights
- **Advanced Filtering**: Filter by property, rating, status, date ranges
- **Real-time Updates**: Live status updates and data synchronization

### Public Review Display
- **Property Pages**: Clean, modern review display matching Flex Living branding
- **Approved Reviews Only**: Only manager-approved reviews are shown publicly
- **Responsive Design**: Optimized for all device sizes
- **Guest Information**: Display guest names, ratings, and review dates

### API Integration
- **Hostaway API**: Complete integration with review normalization
- **Google Places API**: Exploratory implementation for additional review sources
- **RESTful Endpoints**: Well-structured API for frontend-backend communication
- **Mock Data Support**: Fallback mock data for development and testing

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **API**: Next.js API Routes
- **Data Management**: In-memory storage (demo), easily replaceable with database
- **Development**: ESLint, TypeScript strict mode

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Hostaway API credentials (provided in assessment)

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd flex-reviews-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env.local` file with the provided credentials:
   ```env
   HOSTAWAY_ACCOUNT_ID=61148
   HOSTAWAY_API_KEY=f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152
   HOSTAWAY_API_BASE_URL=https://api.hostaway.com/v1
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── reviews/       # Review management endpoints
│   │   └── properties/    # Property data endpoints
│   ├── dashboard/         # Manager dashboard page
│   ├── property/          # Public property page
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── ReviewCard.tsx    # Review display component
│   ├── FilterPanel.tsx   # Review filtering interface
│   └── PropertyStats.tsx # Analytics dashboard
├── lib/                  # Utility libraries
│   ├── hostaway.ts      # Hostaway API client
│   ├── storage.ts       # Data storage management
│   └── google-places.ts # Google Places API integration
└── types/               # TypeScript type definitions
```

## Key Design Decisions

### Architecture
- **Next.js App Router**: Modern routing with server and client components
- **API-First Design**: Clear separation between frontend and backend logic
- **Component-Based UI**: Reusable, maintainable React components
- **TypeScript Throughout**: Type safety for better development experience

### Data Management
- **Normalized Data Structure**: Consistent review format across all sources
- **In-Memory Storage**: Simple demo storage, easily replaceable with database
- **Approval Workflow**: Clear separation between raw reviews and public display
- **Real-time Updates**: Immediate UI updates after manager actions

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Intuitive Filtering**: Multiple filter options with clear visual feedback
- **Loading States**: Proper loading indicators and error handling
- **Accessibility**: Semantic HTML and keyboard navigation support

## API Endpoints

### Core Endpoints
- `GET /api/reviews/hostaway` - Fetch and normalize Hostaway reviews
- `GET /api/reviews` - Get filtered reviews with query parameters
- `PATCH /api/reviews` - Update review approval status
- `GET /api/properties` - Get property statistics
- `GET /api/public-reviews` - Get approved reviews for public display

### Query Parameters
- `property`: Filter by property name
- `rating`: Minimum rating filter
- `status`: Filter by approval status (approved/pending)
- `dateFrom`/`dateTo`: Date range filtering

## Google Places API Integration

### Feasibility Assessment
✅ **FEASIBLE** - Google Places API can be integrated for additional review sources

### Implementation Details
- **API Access**: Requires Google Maps API key with Places API enabled
- **Review Limitations**: Maximum 5 reviews per property (Google's limitation)
- **Data Structure**: Reviews include author, rating, text, and timestamp
- **Integration Pattern**: Server-side implementation to avoid CORS issues

### Limitations Identified
- Limited review count (5 maximum)
- No category-specific ratings
- Rate limiting and cost considerations
- Place ID lookup required for each property

### Cost Considerations
- Find Place requests: $17 per 1000 requests
- Place Details requests: $17 per 1000 requests
- Monthly quotas apply

See `src/lib/google-places.ts` for complete implementation and findings.

## Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run type-check # Run TypeScript compiler
```

### Mock Data
The application includes comprehensive mock data to demonstrate functionality when the Hostaway API is unavailable. This ensures the assessment can be evaluated without API dependencies.

