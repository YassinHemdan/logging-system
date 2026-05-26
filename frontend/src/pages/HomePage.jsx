import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="grid items-center gap-10 py-10 md:grid-cols-2 md:py-20">
      <div>
        <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
          Smart Logging Dashboard
        </span>

        <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
          Monitor your applications and logs beautifully.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-slate-600">
          LogFlow helps developers manage applications, inspect logs, filter
          issues, and keep observability clean and simple.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-indigo-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Register
              </Link>
            </>
          ) : (
            <Link
              to="/dashboard"
              className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-indigo-700"
            >
              Go to Dashboard
            </Link>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Applications</p>
            <p className="mt-2 text-3xl font-bold text-slate-800">
              Manage all apps
            </p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-4">
            <p className="text-sm text-blue-600">INFO Logs</p>
            <p className="mt-2 text-slate-700">
              Healthy operations and useful trace info
            </p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4">
            <p className="text-sm text-amber-600">WARN Logs</p>
            <p className="mt-2 text-slate-700">
              Potential issues that need attention
            </p>
          </div>
          <div className="rounded-2xl bg-rose-50 p-4">
            <p className="text-sm text-rose-600">ERROR Logs</p>
            <p className="mt-2 text-slate-700">Critical events and failures</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
