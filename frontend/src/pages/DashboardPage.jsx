import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/helpers";

function DashboardPage() {
  const { developer } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await api.get("/applications");
      setApplications(res.data.data.applications || []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold">Developer Dashboard</h1>
        <p className="mt-2 text-indigo-100">
          Welcome back, {developer?.username}
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Username</p>
          <p className="mt-2 text-xl font-semibold">{developer?.username}</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Email</p>
          <p className="mt-2 text-xl font-semibold">{developer?.email}</p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Applications</p>
          <p className="mt-2 text-xl font-semibold">{applications.length}</p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">Your API Key</p>
        <code className="mt-3 block overflow-auto rounded-xl bg-slate-900 px-4 py-3 text-sm text-emerald-300">
          {developer?.apiKey}
        </code>
        <p className="mt-3 text-sm text-slate-500">
          Use this key in the <strong>X-API-Key</strong> header when posting
          logs to an application.
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/applications"
          className="rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
        >
          Manage Applications
        </Link>
      </div>
    </div>
  );
}

export default DashboardPage;
