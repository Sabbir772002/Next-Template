import { Navbar } from '@/components/Navbar';
import { Card } from '@/components/Card';
import { StatCard } from '@/components/StatCard';
import { fetchAppApi } from '@/lib/data';

export default async function Dashboard() {
  const { user, stats, activity } = await fetchAppApi('dashboard');
  return <>
    <Navbar />
    <main className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">Dashboard</h1>
        <Card title="Profile" className="mb-8"><div className="space-y-3"><p><span className="font-medium">Name:</span> {user.name}</p><p><span className="font-medium">Email:</span> {user.email}</p><p><span className="font-medium">Joined:</span> {user.joined}</p></div></Card>
        <h2 className="mb-6 text-2xl font-bold">Statistics</h2>
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>
        <Card title="Recent Activity"><ul className="space-y-3 text-gray-700">{activity.map((item) => <li key={item}>✓ {item}</li>)}</ul></Card>
      </div>
    </main>
  </>;
}

