function getLevelStyles(level) {
  switch (level) {
    case "INFO":
      return "bg-blue-100 text-blue-700";
    case "WARN":
      return "bg-amber-100 text-amber-700";
    case "ERROR":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

function LogTable({ logs }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                Message
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                Level
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                Count
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                Created At
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-slate-600">
                Updated At
              </th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id} className="border-t border-slate-100">
                <td className="px-4 py-4 text-sm text-slate-700">
                  {log.message}
                </td>
                <td className="px-4 py-4 text-sm">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getLevelStyles(
                      log.level,
                    )}`}
                  >
                    {log.level}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-700">
                  {log.count}
                </td>
                <td className="px-4 py-4 text-sm text-slate-500">
                  {new Date(log.createdAt).toLocaleString()}
                </td>
                <td className="px-4 py-4 text-sm text-slate-500">
                  {new Date(log.updatedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LogTable;
