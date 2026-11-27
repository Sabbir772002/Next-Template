import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { ListItem } from '@/components/ListItem';
import { fetchAppApi } from '@/lib/data';

export default async function Blog() {
  const posts = await fetchAppApi('posts');
  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold">Blog</h1>
        <p className="mb-12 text-gray-600">Explore articles, tips, and insights from our team</p>
        <div>{posts.map((post) => <Link key={post.id} href={`/blog/${post.id}`} className="block"><ListItem icon={post.icon} title={post.title} description={post.description} author={post.author} date={post.date} /></Link>)}</div>
      </div>
    </main>
  </>;
}

