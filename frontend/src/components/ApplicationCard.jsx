import { Link } from "react-router-dom";

function ApplicationCard({ application, onDelete }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-800">
            {application.name}
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Created: {new Date(application.createdAt).toLocaleString()}
          </p>
        </div>

        <button
          onClick={() => onDelete(application.name)}
          className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-100"
        >
          Delete
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          to={`/applications/${application.name}`}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          View Details
        </Link>

        <Link
          to={`/applications/${application.name}/logs`}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          View Logs
        </Link>
      </div>
    </div>
  );
}

export default ApplicationCard;
