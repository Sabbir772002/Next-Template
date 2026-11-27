'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { FormInput } from '@/components/FormInput';

const emptyProfile = { name: '', email: '', phone: '', location: '', bio: '' };

export default function Profile() {
  const [user, setUser] = useState(emptyProfile);
  const [formData, setFormData] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/profile').then((response) => response.json()).then((profile) => { setUser(profile); setFormData(profile); }).catch(() => setMessage('Could not load profile.')).finally(() => setIsLoading(false));
  }, []);

  async function handleSave(event) {
    event.preventDefault();
    const response = await fetch('/api/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
    if (!response.ok) { setMessage('Could not save profile.'); return; }
    setUser(await response.json());
    setIsEditing(false);
    setMessage('Profile saved.');
  }

  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-center text-4xl font-bold">User Profile</h1>
        {message && <p role="status" className="mb-4 text-center text-blue-700">{message}</p>}
        {isLoading ? <p className="text-center">Loading profile…</p> : !isEditing ? <Card title="Profile Information">
          <div className="space-y-4">{Object.entries(user).map(([key, value]) => <div key={key}><p className="font-medium capitalize text-gray-600">{key}</p><p className="text-lg text-gray-900">{value}</p></div>)}<button onClick={() => { setFormData(user); setIsEditing(true); }} className="mt-6 rounded-lg bg-blue-600 px-6 py-2 font-bold text-white hover:bg-blue-700">Edit Profile</button></div>
        </Card> : <Card title="Edit Profile">
          <form onSubmit={handleSave} className="space-y-4">
            <FormInput label="Full Name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} required />
            <FormInput label="Email" type="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} required />
            <FormInput label="Phone" value={formData.phone} onChange={(event) => setFormData({ ...formData, phone: event.target.value })} required />
            <FormInput label="Location" value={formData.location} onChange={(event) => setFormData({ ...formData, location: event.target.value })} required />
            <div><label className="mb-1 block text-sm font-medium text-gray-700">Bio</label><textarea value={formData.bio} onChange={(event) => setFormData({ ...formData, bio: event.target.value })} className="w-full rounded-lg border border-gray-300 px-4 py-2" rows={4} /></div>
            <div className="flex gap-4"><button type="submit" className="rounded-lg bg-blue-600 px-6 py-2 font-bold text-white">Save Changes</button><button type="button" onClick={() => setIsEditing(false)} className="rounded-lg bg-gray-400 px-6 py-2 font-bold text-white">Cancel</button></div>
          </form>
        </Card>}
      </div>
    </main>
  </>;
}
