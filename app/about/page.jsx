'use client';

import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FeatureCard } from '@/components/FeatureCard';

export default function About() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen py-12 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">About Vondo</h1>

          <Card title="Our Story" className="mb-8">
            <p className="text-gray-700 leading-relaxed">
              Vondo was founded in 2026 with the mission to make web development simpler and more accessible to everyone. We believe in building tools that help developers focus on what matters - creating amazing applications.
            </p>
          </Card>

          <Card title="Our Mission" className="mb-8">
            <p className="text-gray-700 leading-relaxed">
              To empower developers and businesses by providing modern, scalable, and easy-to-use web solutions that drive innovation and growth.
            </p>
          </Card>

          <h2 className="text-3xl font-bold mb-6">Why Choose Vondo?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard
              icon="🚀"
              title="Fast & Reliable"
              description="Built with performance in mind, Vondo ensures your app runs smoothly every time."
            />
            <FeatureCard
              icon="👥"
              title="Great Community"
              description="Join thousands of developers building the future with Vondo."
            />
            <FeatureCard
              icon="📚"
              title="Excellent Docs"
              description="Comprehensive documentation and tutorials to get you started quickly."
            />
            <FeatureCard
              icon="💬"
              title="24/7 Support"
              description="Our support team is always ready to help you succeed."
            />
          </div>
        </div>
      </div>
    </>
  );
}
