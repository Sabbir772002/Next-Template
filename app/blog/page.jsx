'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { ListItem } from '@/components/ListItem';

export default function Blog() {
  const router = useRouter();

  const [posts] = useState([
    {
      id: 1,
      icon: '📝',
      title: 'Getting Started with React',
      description: 'Learn the basics of React and build your first component in just 10 minutes.',
      author: 'John Doe',
      date: 'Mar 1, 2026'
    },
    {
      id: 2,
      icon: '🚀',
      title: 'Next.js Best Practices',
      description: 'Discover the most effective patterns and practices for building Next.js applications.',
      author: 'Jane Smith',
      date: 'Feb 28, 2026'
    },
    {
      id: 3,
      icon: '🎨',
      title: 'Beautiful UI Design Tips',
      description: 'Master the art of creating stunning user interfaces with Tailwind CSS.',
      author: 'Mike Johnson',
      date: 'Feb 25, 2026'
    },
    {
      id: 4,
      icon: '⚡',
      title: 'Optimizing Web Performance',
      description: 'Techniques to improve your website speed and enhance user experience.',
      author: 'Sarah Williams',
      date: 'Feb 20, 2026'
    },
    {
      id: 5,
      icon: '🔐',
      title: 'Security Best Practices',
      description: 'Protect your application with essential security measures and protocols.',
      author: 'Tom Brown',
      date: 'Feb 15, 2026'
    },
    {
      id: 6,
      icon: '📱',
      title: 'Mobile-First Design Strategy',
      description: 'How to design applications that work seamlessly on all devices.',
      author: 'Emma Davis',
      date: 'Feb 10, 2026'
    }
  ]);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-gray-600 mb-12">Explore articles, tips, and insights from our team</p>

          <div>
            {posts.map((post) => (
              <ListItem
                key={post.id}
                icon={post.icon}
                title={post.title}
                description={post.description}
                author={post.author}
                date={post.date}
                onClick={() => router.push(`/blog/${post.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
