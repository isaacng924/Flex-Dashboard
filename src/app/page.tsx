import Link from 'next/link';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { BarChart3, Eye, Settings } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Flex Living Reviews Dashboard
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive review management system for property managers to monitor, 
            approve, and display guest reviews across all channels.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center">
                <BarChart3 className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-xl font-semibold">Manager Dashboard</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Monitor property performance, filter reviews, and manage approval workflows 
                with comprehensive analytics and insights.
              </p>
              <Link href="/dashboard">
                <Button className="w-full">
                  Access Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center">
                <Eye className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-xl font-semibold">Public Reviews</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                View how approved reviews appear on the public property pages, 
                styled to match Flex Living&apos;s brand guidelines.
              </p>
              <Link href="/property">
                <Button variant="outline" className="w-full">
                  View Property Page
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center">
                <Settings className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-xl font-semibold">API Integration</h3>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Seamless integration with Hostaway Reviews API, including data 
                normalization and real-time synchronization.
              </p>
              <Button variant="ghost" className="w-full" disabled>
                API Documentation
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Key Features */}
        <Card className="mb-16">
          <CardHeader>
            <h2 className="text-2xl font-bold text-center">Key Features</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-3">For Property Managers</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Monitor per-property performance metrics</li>
                  <li>• Filter and sort reviews by multiple criteria</li>
                  <li>• Approve/reject reviews for public display</li>
                  <li>• Identify trends and recurring issues</li>
                  <li>• Export data for reporting</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Technical Implementation</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Hostaway API integration with fallback mock data</li>
                  <li>• Review data normalization and parsing</li>
                  <li>• Real-time approval workflow</li>
                  <li>• Responsive, modern UI design</li>
                  <li>• TypeScript for type safety</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Getting Started */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get Started</h2>
          <p className="text-gray-600 mb-8">
            Start managing your reviews more effectively with our comprehensive dashboard
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/dashboard">
              <Button size="lg">
                Open Dashboard
              </Button>
            </Link>
            <Link href="/property">
              <Button variant="outline" size="lg">
                View Sample Property
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
