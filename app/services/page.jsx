import { Navbar } from '@/components/Navbar';
import { FeatureCard } from '@/components/FeatureCard';
import { Card } from '@/components/Card';
import { fetchAppApi } from '@/lib/data';

export default async function Services() {
  const services = await fetchAppApi('services');
  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-center text-4xl font-bold">Our Services</h1>
        <p className="mb-12 text-center text-lg text-gray-600">Comprehensive solutions to meet all your web development needs</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{services.map((service) => <FeatureCard key={service.title} {...service} />)}</div>
        <Card title="Ready to Get Started?" className="mt-12 bg-blue-50">
          <p className="mb-6 text-gray-700">Choose from our range of services or tell us about your unique project and we&apos;ll create a custom solution for you.</p>
          <a href="/login" className="inline-block rounded-lg bg-blue-600 px-8 py-3 font-bold text-white transition hover:bg-blue-700">Start Now</a>
        </Card>
      </div>
    </main>
  </>;
}


