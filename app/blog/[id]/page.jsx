import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import Link from 'next/link';
import { Card } from '@/components/Card';
import { fetchAppApi } from '@/lib/data';

export default async function BlogDetail({ params }) {
  const { id } = await params;
  const post = await fetchAppApi(`posts/${id}`);
  if (!post) notFound();

  return <><Navbar /><main className="min-h-screen bg-gray-50 px-4 py-12"><div className="mx-auto max-w-3xl"><Link href="/blog" className="mb-6 inline-block font-bold text-blue-600 hover:text-blue-700">← All posts</Link><Card>
    <div className="mb-6"><div className="mb-4 text-5xl">{post.icon}</div><h1 className="mb-4 text-4xl font-bold">{post.title}</h1><div className="mb-6 flex flex-wrap gap-4 border-b pb-6 text-gray-600"><span>👤 {post.author}</span><span>📅 {post.date}</span><span>⏱️ {post.readTime}</span></div><div className="prose prose-lg max-w-none">{post.content.split('\n\n').map((paragraph, index) => <div key={index} className="mb-4">{paragraph.startsWith('##') ? <h2 className="mb-4 mt-6 text-2xl font-bold">{paragraph.replace('## ', '')}</h2> : <p className="leading-relaxed text-gray-700">{paragraph}</p>}</div>)}</div></div>
  </Card><Card title="About the Author" className="mt-8"><p className="font-bold">{post.author}</p><p className="text-gray-600">Full-stack developer and tech writer.</p></Card></div></main></>;
}


