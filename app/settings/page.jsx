'use client';

import { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';

const defaults = { emailNotifications: true, pushNotifications: false, darkMode: false, publicProfile: true, twoFactorAuth: false };
const groups = [
  { title: 'Notifications', items: [['emailNotifications', 'Email Notifications', 'Receive updates via email'], ['pushNotifications', 'Push Notifications', 'Get browser notifications']] },
  { title: 'Privacy & Security', items: [['publicProfile', 'Public Profile', 'Allow others to view your profile'], ['twoFactorAuth', 'Two-Factor Authentication', 'Add extra security to your account']] },
  { title: 'Appearance', items: [['darkMode', 'Dark Mode', 'Use dark theme']] },
];

export default function Settings() {
  const [settings, setSettings] = useState(defaults);
  const [message, setMessage] = useState('');
  useEffect(() => { fetch('/api/settings').then((response) => response.json()).then(setSettings).catch(() => setMessage('Could not load settings.')); }, []);
  async function handleSave() {
    const response = await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) });
    setMessage(response.ok ? 'Settings saved successfully.' : 'Could not save settings.');
  }

  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-center text-4xl font-bold">Settings</h1>
        {groups.map((group) => <Card key={group.title} title={group.title} className="mb-6"><div className="space-y-4">{group.items.map(([key, label, description]) => <label key={key} className="flex cursor-pointer items-center justify-between"><span><span className="block font-medium">{label}</span><span className="text-sm text-gray-600">{description}</span></span><input type="checkbox" checked={settings[key]} onChange={() => setSettings((current) => ({ ...current, [key]: !current[key] }))} className="h-5 w-5" /></label>)}</div></Card>)}
        <Card className="bg-blue-50"><div className="flex items-center gap-4"><button onClick={handleSave} className="rounded-lg bg-blue-600 px-6 py-2 font-bold text-white hover:bg-blue-700">Save Changes</button>{message && <p role="status" className="text-sm text-gray-700">{message}</p>}</div></Card>
      </div>
    </main>
  </>;
}
