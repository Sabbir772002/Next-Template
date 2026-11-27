import { Navbar } from '@/components/Navbar';
import { fetchAppApi } from '@/lib/data';

export default async function MyAppPage() {
  const posts = await fetchAppApi('myapp-posts');
  return <><Navbar /><main className="min-h-screen bg-gray-100 px-4 pt-28"><header className="fixed left-0 top-16 z-40 w-full border-b-2 bg-black px-6 py-4"><h1 className="text-4xl font-bold text-white">Welcome to PostBox</h1></header><ul className="grid grid-cols-1 gap-4 pb-8 md:grid-cols-2 lg:grid-cols-3">{posts.map((post) => <li key={post.id} className="rounded-lg border bg-white p-4 shadow transition hover:shadow-lg"><h2 className="text-xl font-semibold text-black">{post.title}</h2><p className="mt-2 text-sm text-gray-600">{post.content}</p><p className="mt-4 text-xs text-green-700">Published {post.publishedAt}</p></li>)}</ul></main></>;
}

