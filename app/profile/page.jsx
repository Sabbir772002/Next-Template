'use client';

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FormInput } from '@/components/FormInput';
import { Button } from '@/components/Button';

export default function Profile() {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 000-0000',
    location: 'New York, USA',
    bio: 'Full stack developer passionate about building great products'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  const handleSave = (e) => {
    e.preventDefault();
    setUser(formData);
    setIsEditing(false);
    alert('Profile updated!');
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen py-12 px-4 bg-gray-100">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">User Profile</h1>

          {!isEditing ? (
            <Card title="Profile Information">
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 font-medium">Name</p>
                  <p className="text-lg text-gray-900">{user.name}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Email</p>
                  <p className="text-lg text-gray-900">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Phone</p>
                  <p className="text-lg text-gray-900">{user.phone}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Location</p>
                  <p className="text-lg text-gray-900">{user.location}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-medium">Bio</p>
                  <p className="text-lg text-gray-900">{user.bio}</p>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition mt-6"
                >
                  Edit Profile
                </button>
              </div>
            </Card>
          ) : (
            <Card title="Edit Profile">
              <form onSubmit={handleSave} className="space-y-4">
                <FormInput
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <FormInput
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <FormInput
                  label="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
                <FormInput
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="4"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="bg-gray-400 text-white px-6 py-2 rounded-lg font-bold hover:bg-gray-500 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
