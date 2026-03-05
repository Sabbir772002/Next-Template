'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { GridBox } from '@/components/GridBox';

export default function Products() {
  const router = useRouter();

  const [products] = useState([
    {
      id: 1,
      image: '🎨',
      title: 'Web Design Kit',
      description: 'Complete design system for modern web apps',
      price: 99
    },
    {
      id: 2,
      image: '⚡',
      title: 'Performance Tool',
      description: 'Optimize your application speed',
      price: 49
    },
    {
      id: 3,
      image: '🔒',
      title: 'Security Suite',
      description: 'Enterprise-level security features',
      price: 199
    },
    {
      id: 4,
      image: '📊',
      title: 'Analytics Dashboard',
      description: 'Track your metrics in real-time',
      price: 79
    },
    {
      id: 5,
      image: '🛠️',
      title: 'Developer Tools',
      description: 'Build faster with powerful tools',
      price: 129
    },
    {
      id: 6,
      image: '📚',
      title: 'Documentation Pro',
      description: 'Create beautiful documentation',
      price: 59
    }
  ]);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Products</h1>
          <p className="text-center text-gray-600 mb-12">Explore our amazing collection of products</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <GridBox
                key={product.id}
                image={product.image}
                title={product.title}
                description={product.description}
                price={product.price}
                onClick={() => router.push(`/products/${product.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
