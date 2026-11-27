import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/Button';
import { FeatureCard } from '@/components/FeatureCard';
import Link from 'next/link';

const features = [
  { icon: '⚡', title: 'Fast', description: 'Lightning quick performance for better UX' },
  { icon: '🔒', title: 'Secure', description: 'Industry-standard security practices' },
  { icon: '📱', title: 'Responsive', description: 'Works perfectly on all devices' },
];

export default function Home() {
  return <>
    <Navbar />
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-20 text-white">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-5xl font-bold">Welcome to Vondo</h1>
        <p className="mb-8 text-xl">Build amazing applications with minimal code</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/login"><Button text="Login" /></Link>
          <Link href="/signup"><Button text="Sign Up" variant="secondary" /></Link>
        </div>
      </div>
    </section>
    <section className="bg-gray-50 px-8 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold">Features</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">{features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}</div>
      </div>
    </section>
  </>;
}
