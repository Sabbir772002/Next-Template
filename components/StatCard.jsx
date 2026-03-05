export function StatCard({ label, value }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <p className="text-gray-600 font-medium">{label}</p>
      <p className="text-4xl font-bold text-blue-600 mt-2">{value}</p>
    </div>
  );
}
