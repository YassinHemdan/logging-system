import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";

function ApplicationDetailsPage() {
  const { name } = useParams();
  const { developer } = useAuth();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplication = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/applications/${name}`);
      setApplication(res.data.data.application);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplication();
  }, [name]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          {application?.name}
        </h1>
        <p className="mt-2 text-slate-500">
          Application details and integration info
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">Metadata</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>
              <span className="font-semibold text-slate-800">Name:</span>{" "}
              {application?.name}
            </p>
            <p>
              <span className="font-semibold text-slate-800">Created at:</span>{" "}
              {new Date(application?.createdAt).toLocaleString()}
            </p>
            <p>
              <span className="font-semibold text-slate-800">
                Developer ID:
              </span>{" "}
              {application?.developer}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">Post logs</h2>
          <p className="mt-3 text-sm text-slate-500">
            Use your API key and send logs to this endpoint:
          </p>

          <code className="mt-4 block overflow-auto rounded-xl bg-slate-900 px-4 py-3 text-sm text-emerald-300">
            POST http://localhost:5000/api/applications/{application?.name}/logs
          </code>

          <p className="mt-4 text-sm text-slate-500">Header:</p>
          <code className="mt-2 block overflow-auto rounded-xl bg-slate-900 px-4 py-3 text-sm text-emerald-300">
            X-API-Key: {developer?.apiKey}
          </code>

          <p className="mt-4 text-sm text-slate-500">Body example:</p>
          <pre className="mt-2 overflow-auto rounded-xl bg-slate-900 p-4 text-sm text-emerald-300">
            {`{
  "message": "Database connection failed",
  "level": "ERROR"
}`}
          </pre>
        </div>
      </div>

      <Link
        to={`/applications/${application?.name}/logs`}
        className="inline-block rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
      >
        View Logs
      </Link>
    </div>
  );
}

export default ApplicationDetailsPage;
