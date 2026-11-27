import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { fetchAppApi } from '@/lib/data';

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const product = await fetchAppApi(`products/${id}`);
  if (!product) notFound();

  return <><Navbar /><main className="min-h-screen bg-gray-50 px-4 py-12"><div className="mx-auto max-w-4xl"><Link href="/products" className="mb-6 inline-block font-bold text-blue-600">← All products</Link><div className="grid grid-cols-1 gap-8 md:grid-cols-2"><Card className="h-fit"><div className="flex aspect-square w-full items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 text-9xl">{product.image}</div></Card><div><h1 className="mb-4 text-4xl font-bold">{product.title}</h1><div className="mb-6 flex items-center gap-2"><span className="text-2xl font-bold text-yellow-500">★ {product.rating}</span><span className="text-gray-600">({product.reviews} reviews)</span></div><div className="mb-6"><p className="text-gray-600">Price</p><p className="text-5xl font-bold text-blue-600">${product.price}</p></div><Card className="mb-6"><p className="leading-relaxed text-gray-700">{product.description}</p></Card><Card title="Features" className="mb-6"><ul className="space-y-2">{product.features.map((feature) => <li key={feature} className="flex items-center gap-2 text-gray-700"><span className="text-blue-600">✓</span>{feature}</li>)}</ul></Card><div className="flex gap-4"><Button text="Add to Cart" /><Button text="Save for Later" variant="secondary" /></div></div></div></div></main></>;
}


