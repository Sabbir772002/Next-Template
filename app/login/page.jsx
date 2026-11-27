'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FormInput } from '@/components/FormInput';
import { Button } from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function Login() { 
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Call Next.js API route - tokens never exposed to client
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data?.detail || 'Login failed. Please check your credentials.');
      return;
    }

    // Success - cookies already set server-side
    router.push('/check');
    router.refresh();
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
        <Card title="Login" className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="your_username  "
              required
            />
            <FormInput
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button text="Login" fullWidth />
          </form>
          {error ? (
            <p className="mt-3 rounded bg-red-100 px-3 py-2 text-sm text-red-700">{error}</p>
          ) : null}
          <p className="text-center text-gray-600 mt-4">
            Don&apos;t have account? <a href="/signup" className="text-blue-600 font-bold">Sign up</a>
          </p>
        </Card>
      </div>
    </>
  );
}

