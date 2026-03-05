'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { StatCard } from '@/components/StatCard';

export default function Dashboard() {
  const [user] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    joined: 'March 2026'
  });

  const stats = [
    { label: 'Total Posts', value: '12' },
    { label: 'Followers', value: '456' },
    { label: 'Following', value: '89' }
  ];

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Dashboard</h1>

          {/* User Info Card */}
          <Card title="Profile" className="mb-8">
            <div className="space-y-3">
              <p><span className="font-medium">Name:</span> {user.name}</p>
              <p><span className="font-medium">Email:</span> {user.email}</p>
              <p><span className="font-medium">Joined:</span> {user.joined}</p>
            </div>
          </Card>

          {/* Stats Cards */}
          <h2 className="text-2xl font-bold mb-6">Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard key={index} label={stat.label} value={stat.value} />
            ))}
          </div>

          {/* Recent Activity */}
          <Card title="Recent Activity">
            <ul className="space-y-3 text-gray-700">
              <li>✓ Logged in successfully</li>
              <li>✓ Updated profile information</li>
              <li>✓ Posted new content</li>
              <li>✓ Followed new user</li>
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
