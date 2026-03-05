'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';

export default function BlogDetail() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id;

  const [posts] = useState({
    1: {
      icon: '📝',
      title: 'Getting Started with React',
      author: 'John Doe',
      date: 'Mar 1, 2026',
      readTime: '8 min read',
      content: `React is a JavaScript library for building user interfaces with reusable components. Let's explore the fundamentals.

## What is React?
React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components".

## Key Concepts

### 1. Components
Components are the building blocks of React applications. They are reusable pieces of code that return JSX.

### 2. JSX
JSX is a syntax extension to JavaScript. It produces React elements and looks similar to HTML.

### 3. State and Props
State is data that changes over time, while props are data passed from parent to child components.

## Getting Started

\`\`\`jsx
import React from 'react';

function Hello() {
  return <h1>Hello, World!</h1>;
}

export default Hello;
\`\`\`

## Best Practices

- Keep components small and focused
- Use functional components with hooks
- Lift state up when needed
- Memoize expensive computations
- Keep your component tree shallow

React is powerful and versatile. Start experimenting today!`
    },
    2: {
      icon: '🚀',
      title: 'Next.js Best Practices',
      author: 'Jane Smith',
      date: 'Feb 28, 2026',
      readTime: '12 min read',
      content: `Next.js is a React framework that gives you building blocks to create web applications. Here are the best practices.

## File-based Routing
Next.js uses file-based routing, which means your file structure automatically creates routes.

## API Routes
Create API endpoints by adding a file in the \`pages/api\` directory.

## Image Optimization
Always use the Next.js Image component for automatic optimization and lazy loading.

## Performance Tips

1. Use dynamic imports for code splitting
2. Optimize database queries
3. Implement proper caching strategies
4. Monitor Core Web Vitals
5. Use CDN for static assets

## Security Considerations

- Validate all user input
- Use environment variables for secrets
- Implement CSRF protection
- Keep dependencies updated
- Use security headers

Next.js makes it easy to build fast, secure applications.`
    },
    3: {
      icon: '🎨',
      title: 'Beautiful UI Design Tips',
      author: 'Mike Johnson',
      date: 'Feb 25, 2026',
      readTime: '10 min read',
      content: `Creating beautiful user interfaces requires attention to detail and understanding of design principles.

## Color Theory

Use color harmoniously to create visually appealing interfaces. Complementary colors work well together.

## Typography

Good typography is crucial for readability and user experience. Choose fonts that match your brand.

## Whitespace

Whitespace (or negative space) is not wasted space. It helps organize content and improves readability.

## Consistency

Maintain consistency throughout your design. Use the same buttons, spacing, and colors.

## Responsive Design

Design for mobile first, then enhance for larger screens.

## Accessibility

Always consider users with disabilities. Use proper color contrast and semantic HTML.`
    },
    4: {
      icon: '⚡',
      title: 'Optimizing Web Performance',
      author: 'Sarah Williams',
      date: 'Feb 20, 2026',
      readTime: '9 min read',
      content: `Web performance is critical for user experience and SEO. Here's how to optimize your site.

## Core Web Vitals

- Largest Contentful Paint (LCP): How quickly the largest content loads
- First Input Delay (FID): How responsive your page is to input
- Cumulative Layout Shift (CLS): How stable your layout is

## Optimization Techniques

1. Minify CSS, JavaScript, and HTML
2. Compress images
3. Use lazy loading
4. Implement caching
5. Use a CDN
6. Remove unused code

## Testing Tools

- Google PageSpeed Insights
- WebPageTest
- Lighthouse
- GTmetrix

Monitor performance regularly and make improvements.`
    },
    5: {
      icon: '🔐',
      title: 'Security Best Practices',
      author: 'Tom Brown',
      date: 'Feb 15, 2026',
      readTime: '11 min read',
      content: `Security should be a top priority in web development. Learn essential security practices.

## Common Vulnerabilities

- SQL Injection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Insecure Direct Object References
- Security Misconfiguration

## Prevention Strategies

1. Use parameterized queries
2. Sanitize user input
3. Implement proper authentication
4. Use HTTPS always
5. Keep software updated
6. Use security headers

## Tools and Libraries

- OWASP Top 10
- Snyk for dependency scanning
- npm audit
- Burp Suite for testing

Make security a continuous process in your development workflow.`
    },
    6: {
      icon: '📱',
      title: 'Mobile-First Design Strategy',
      author: 'Emma Davis',
      date: 'Feb 10, 2026',
      readTime: '7 min read',
      content: `Mobile-first design means designing for phones first, then scaling up to larger screens.

## Why Mobile-First?

- Most users browse on mobile
- It improves performance
- It ensures accessibility
- It's easier to enhance than reduce

## Implementation

Start with mobile viewport and progressively add features for larger screens using CSS media queries.

## Responsive Grid

Use flexible grids that adapt to different screen sizes. CSS Grid and Flexbox are your friends.

## Touch Interfaces

Design for touch, not just mouse and keyboard. Make buttons large enough and spaced appropriately.

## Mobile Performance

- Keep assets small
- Minimize HTTP requests
- Use mobile-friendly fonts
- Test on real devices

Mobile-first development creates better experiences for all users.`
    }
  });

  const post = posts[postId];

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-xl text-gray-600">Post not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => router.back()}
            className="text-blue-600 font-bold mb-6 hover:text-blue-700"
          >
            ← Go Back
          </button>

          <Card>
            <div className="mb-6">
              <div className="text-5xl mb-4">{post.icon}</div>
              <h1 className="text-4xl font-bold mb-4">{post.title}</h1>

              <div className="flex flex-wrap gap-4 text-gray-600 mb-6 border-b pb-6">
                <span>👤 {post.author}</span>
                <span>📅 {post.date}</span>
                <span>⏱️ {post.readTime}</span>
              </div>

              <div className="prose prose-lg max-w-none">
                {post.content.split('\n\n').map((paragraph, idx) => (
                  <div key={idx} className="mb-4">
                    {paragraph.startsWith('##') ? (
                      <h2 className="text-2xl font-bold mt-6 mb-4">
                        {paragraph.replace('## ', '')}
                      </h2>
                    ) : paragraph.startsWith('`') ? (
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                        <code>{paragraph.replace(/`/g, '')}</code>
                      </pre>
                    ) : paragraph.startsWith('-') ? (
                      <ul className="list-disc list-inside space-y-2 mb-4">
                        {paragraph.split('\n').filter(x => x.startsWith('-')).map((item, i) => (
                          <li key={i} className="text-gray-700">
                            {item.replace('- ', '')}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-700 leading-relaxed">{paragraph}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Author Card */}
          <Card title="About the Author" className="mt-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl">
                👤
              </div>
              <div>
                <p className="font-bold">{post.author}</p>
                <p className="text-gray-600">Full-stack developer and tech writer with 10+ years of experience.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
