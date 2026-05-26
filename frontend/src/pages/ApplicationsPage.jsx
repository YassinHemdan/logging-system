import { useEffect, useState } from "react";
import api from "../api/axios";
import ApplicationCard from "../components/ApplicationCard";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import { getErrorMessage } from "../utils/helpers";

function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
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

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      setSubmitting(true);
      const res = await api.post("/applications", { name });
      setMessage(res.data.message);
      setName("");
      fetchApplications();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (appName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete '${appName}' and all its logs?`,
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");
      const res = await api.delete(`/applications/${appName}`);
      setMessage(res.data.message);
      fetchApplications();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Applications</h1>
        <p className="mt-2 text-slate-500">
          Add and manage your applications here.
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-slate-800">
          Add new application
        </h2>

        <div className="mt-4 flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            placeholder="Application name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-70"
          >
            {submitting ? "Creating..." : "Add Application"}
          </button>
        </div>
      </form>

      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Create your first application to start collecting and viewing logs."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {applications.map((app) => (
            <ApplicationCard
              key={app._id}
              application={app}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ApplicationsPage;
