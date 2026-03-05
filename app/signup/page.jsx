'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FormInput } from '@/components/FormInput';
import { Button } from '@/components/Button';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Signup:', { name, email, password });
    alert('Account created! (Demo)');
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
        <Card title="Create Account" className="w-full max-w-md">
          <p className="text-center text-gray-600 mb-6">Join our community today</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              required
            />
            <FormInput
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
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
            <Button text="Create Account" fullWidth />
          </form>
          <p className="text-center text-gray-600 mt-6">
            Already have account? <a href="/login" className="text-blue-600 font-bold">Login</a>
          </p>
        </Card>
      </div>
    </>
  );
}
