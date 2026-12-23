
import { useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";

export default function Login() {
  const navigate = useNavigate();
  const { user, setUser, loading } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [sentLoading, setSentLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050e1d] text-cyan-400">
        <p className="animate-pulse text-lg font-medium">Loading...</p>
      </div>
    );
  }

  if (user) {
    return <Navigate to="/app" replace />;
  }

  const handelSubmit = async (e) => {
    e.preventDefault();
    setSentLoading(true);
    setErrorMsg("");

    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/auth/login",
        form,
      );

      localStorage.setItem("token", response.data.token);
      setUser(response.data.user);

      setForm({
        email: "",
        password: "",
      });
    } catch (err) {
      setErrorMsg(
        err.response?.data?.errorMsg || "Something went wrong. Please try again.",
      );
    } finally {
      setSentLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050e1d] px-5 py-10 text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0b1930]/90 shadow-2xl shadow-black/40 md:grid-cols-2">

        <section className="hidden flex-col justify-between bg-linear-to-br from-blue-600/20 via-[#0b1930] to-cyan-500/10 p-12 md:flex">
          <Link to="/" className="text-3xl font-extrabold tracking-tight">
            Invent<span className="text-cyan-400">ra</span>
          </Link>

          <div>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-3xl text-cyan-400">
              ◈
            </div>

            <h1 className="text-4xl font-extrabold leading-tight">
              Welcome back.
              <span className="mt-2 block text-cyan-400">
                Your inventory awaits.
              </span>
            </h1>

            <p className="mt-6 max-w-sm leading-7 text-slate-400">
              Stay in control of your products, orders, and stock levels.
              Everything your business needs, in one place.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            Smart inventory. Smarter business.
          </p>
        </section>

        <section className="p-7 sm:p-10 lg:p-12">
          <div className="mb-9 md:hidden">
            <Link to="/" className="text-2xl font-extrabold">
              Invent<span className="text-cyan-400">ra</span>
            </Link>
          </div>

          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold tracking-wider text-cyan-400">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Enter your credentials to access your dashboard.
            </p>
          </div>

          <form onSubmit={handelSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-white/10 bg-[#081326] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-300"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/auth/forgotPswd")}
                  className="text-xs font-medium text-cyan-400 transition hover:text-cyan-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/10 bg-[#081326] px-4 py-3.5 pr-20 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 transition hover:text-cyan-400"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={sentLoading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-blue-500/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sentLoading ? "Signing in..." : "Sign In"}
              {!sentLoading && (
                <span className="text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              )}
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-slate-500">NEW TO INVENTRA?</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <Link
            to="/auth/signup"
            className="flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/3 px-5 py-3.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-white"
          >
            Create an account
          </Link>

          <Link
            to="/"
            className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-cyan-400"
          >
            <span>←</span>
            Back to Home
          </Link>
        </section>
      </div>
    </main>
  );
}
