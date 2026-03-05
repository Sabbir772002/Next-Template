'use client';

import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FeatureCard } from '@/components/FeatureCard';

export default function Services() {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Beautiful, responsive designs that work seamlessly across all devices.'
    },
    {
      icon: '🔐',
      title: 'Security',
      description: 'Enterprise-level security to protect your data and your users.'
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Lightning-fast load times and optimized performance metrics.'
    },
    {
      icon: '🛠️',
      title: 'Support & Maintenance',
      description: 'Ongoing support and maintenance to keep your application running smoothly.'
    },
    {
      icon: '📈',
      title: 'Scalability',
      description: 'Solutions that grow with your business and handle increasing traffic.'
    }
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-center">Our Services</h1>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Comprehensive solutions to meet all your web development needs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <FeatureCard
                key={idx}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>

          <Card title="Ready to Get Started?" className="mt-12 bg-blue-50">
            <p className="text-gray-700 mb-6">
              Choose from our range of services or tell us about your unique project and we'll create a custom solution for you.
            </p>
            <a
              href="/login"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Start Now
            </a>
          </Card>
        </div>
      </div>
    </>
  );
}
