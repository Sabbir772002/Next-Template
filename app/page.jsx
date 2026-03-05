'use client';

import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/Button';
import { FeatureCard } from '@/components/FeatureCard';

export default function Home() {
  const features = [
    { icon: '⚡', title: 'Fast', description: 'Lightning quick performance for better UX' },
    { icon: '🔒', title: 'Secure', description: 'Industry-standard security practices' },
    { icon: '📱', title: 'Responsive', description: 'Works perfectly on all devices' },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Vondo</h1>
          <p className="text-xl mb-8">Build amazing applications with minimal code</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/login"><Button text="Login" /></a>
            <a href="/signup"><Button text="Sign Up" variant="secondary" /></a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <FeatureCard key={idx} icon={feature.icon} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
