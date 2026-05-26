import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, developer, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          LogFlow
        </Link>

        <nav className="flex items-center gap-3">
          {!isAuthenticated ? (
            <>
              <NavLink
                to="/login"
                className="rounded-lg px-4 py-2 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white shadow transition hover:bg-indigo-700"
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <span className="hidden text-sm text-slate-500 md:block">
                Welcome,{" "}
                <span className="font-semibold">{developer?.username}</span>
              </span>

              <NavLink
                to="/dashboard"
                className="rounded-lg px-4 py-2 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/applications"
                className="rounded-lg px-4 py-2 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Applications
              </NavLink>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-rose-500 px-4 py-2 font-medium text-white transition hover:bg-rose-600"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
