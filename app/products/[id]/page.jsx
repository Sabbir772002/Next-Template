'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';

export default function ProductDetail() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id;

  const [products] = useState({
    1: {
      image: '🎨',
      title: 'Web Design Kit',
      price: 99,
      rating: 4.8,
      reviews: 245,
      description: 'Complete design system for modern web apps with 500+ components and templates.',
      features: [
        'Fully responsive design',
        'Dark mode support',
        'Accessibility optimized',
        'Regular updates',
        'Lifetime access',
        '24/7 support'
      ]
    },
    2: {
      image: '⚡',
      title: 'Performance Tool',
      price: 49,
      rating: 4.6,
      reviews: 128,
      description: 'Optimize your application speed with real-time performance monitoring and insights.',
      features: [
        'Real-time monitoring',
        'Performance analytics',
        'Automated optimization',
        'Custom reports',
        'Team collaboration',
        'Browser integration'
      ]
    },
    3: {
      image: '🔒',
      title: 'Security Suite',
      price: 199,
      rating: 4.9,
      reviews: 456,
      description: 'Enterprise-level security features to protect your application and data.',
      features: [
        'Advanced encryption',
        'Threat detection',
        'Compliance tools',
        'Audit logs',
        'Admin dashboard',
        'Premium support'
      ]
    },
    4: {
      image: '📊',
      title: 'Analytics Dashboard',
      price: 79,
      rating: 4.7,
      reviews: 189,
      description: 'Track your metrics in real-time with beautiful visualizations and insights.',
      features: [
        'Custom metrics',
        'Data visualization',
        'Export reports',
        'Real-time alerts',
        'API access',
        'Mobile app'
      ]
    },
    5: {
      image: '🛠️',
      title: 'Developer Tools',
      price: 129,
      rating: 4.8,
      reviews: 312,
      description: 'Build faster with powerful developer tools and utilities.',
      features: [
        'Code generation',
        'IDE integration',
        'CLI tools',
        'Git integration',
        'Test utilities',
        'Documentation'
      ]
    },
    6: {
      image: '📚',
      title: 'Documentation Pro',
      price: 59,
      rating: 4.5,
      reviews: 98,
      description: 'Create beautiful documentation with ease.',
      features: [
        'Markdown support',
        'Auto-indexing',
        'Search functionality',
        'Syntax highlighting',
        'Version control',
        'Publishing tools'
      ]
    }
  });

  const product = products[productId];

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-xl text-gray-600">Product not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="text-blue-600 font-bold mb-6 hover:text-blue-700"
          >
            ← Go Back
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <Card className="h-fit">
              <div className="w-full aspect-square bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center text-9xl">
                {product.image}
              </div>
            </Card>

            {/* Product Details */}
            <div>
              <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl font-bold text-yellow-500">★ {product.rating}</span>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="text-gray-600">Price</p>
                <p className="text-5xl font-bold text-blue-600">${product.price}</p>
              </div>

              {/* Description */}
              <Card className="mb-6">
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </Card>

              {/* Features */}
              <Card title="Features" className="mb-6">
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-600">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button text="Add to Cart" />
                <Button text="Save for Later" variant="secondary" />
              </div>
            </div>
          </div>

          {/* Related Products */}
          <Card title="You Might Also Like" className="mt-12">
            <p className="text-gray-600">Explore other products that complement this one.</p>
          </Card>
        </div>
      </div>
    </>
  );
}
