export function ListItem({ icon, title, description, author, date, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition cursor-pointer border-l-4 border-blue-600"
    >
      <div className="flex items-start gap-4">
        <div className="text-4xl">{icon}</div>
        <div className="flex-1">
          <h3 className="font-bold text-xl mb-2">{title}</h3>
          <p className="text-gray-600 mb-3">{description}</p>
          <div className="flex gap-4 text-sm text-gray-500">
            {author && <span>👤 {author}</span>}
            {date && <span>📅 {date}</span>}
          </div>
        </div>
        <div className="text-gray-400">→</div>
      </div>
    </div>
  );
}
