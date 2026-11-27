import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { GridBox } from '@/components/GridBox';
import { fetchAppApi } from '@/lib/data';

export default async function Products() {
  const products = await fetchAppApi('products');
  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-4 text-center text-4xl font-bold">Products</h1>
        <p className="mb-12 text-center text-gray-600">Explore our amazing collection of products</p>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">{products.map((product) => <Link key={product.id} href={`/products/${product.id}`}><GridBox image={product.image} title={product.title} description={product.description} price={product.price} /></Link>)}</div>
      </div>
    </main>
  </>;
}

