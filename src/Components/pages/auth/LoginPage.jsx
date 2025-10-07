import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/authContext.jsx";
import logo from "../../assets/logo.svg";

const THEME_KEY = "learnfast-theme";

function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored) {
      return stored === "dark";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem(THEME_KEY, "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem(THEME_KEY, "light");
    }
  }, [darkMode]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    login({ ...formValues, remember });
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col items-center gap-6 rounded-3xl border border-slate-200 bg-white/80 p-10 shadow-xl backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 lg:flex-row lg:gap-12">
          <div className="hidden w-full max-w-sm flex-col items-center text-center lg:flex">
            <img src={logo} alt="LearnFast Office" className="h-20 w-auto" />
            <h1 className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">
              LearnFast Office
            </h1>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              Manage students, employees, stock, and finance from a single modern dashboard.
            </p>
          </div>

          <div className="w-full max-w-md">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  Welcome back
                </p>
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Sign in</h2>
              </div>
              <button
                type="button"
                onClick={() => setDarkMode((previous) => !previous)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Toggle dark mode"
              >
                {darkMode ? (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="4" />
                    <path strokeLinecap="round" d="M12 2v2M12 20v2M20 12h2M2 12h2M18.36 5.64l1.41-1.41M4.23 19.78l1.41-1.41M5.64 5.64 4.23 4.23M19.78 19.78l-1.42-1.42" />
                  </svg>
                )}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Email</span>
                <input
                  name="email"
                  type="email"
                  value={formValues.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Password</span>
                <input
                  name="password"
                  type="password"
                  value={formValues.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800"
                />
              </label>

              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 rounded border border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800"
                  />
                  Remember me
                </label>
                <button type="button" className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-300">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-900"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
