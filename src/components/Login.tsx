import { useState } from "react";
import { Anchor, ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useAdminStore } from "../contexts/AdminStoreContext";

export default function Login() {
  const { signIn, mode } = useAdminStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
      const response = await fetch(`${apiUrl}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username: email.trim(), password, remember }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        const destination = data.user?.is_staff ? "/admin" : "/dashboard";
        window.history.pushState({}, "", destination);
        window.dispatchEvent(new PopStateEvent("popstate"));
        return;
      }
      if (mode === "supabase") await signIn(email, password);
      else throw new Error(data.detail || "Invalid email or password.");
      window.history.pushState({}, "", "/admin");
      window.dispatchEvent(new PopStateEvent("popstate"));
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const goHome = () => {
    window.history.pushState({}, "", "/explore");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061b1d] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(45,212,191,.22),transparent_28%),radial-gradient(circle_at_82%_76%,rgba(249,115,22,.18),transparent_24%)]" />
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full border border-white/10" />
      <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full border border-cyan-300/10" />
      <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
        <motion.div
          className="absolute left-[27%] top-[15%] h-64 w-64 rounded-full border border-cyan-200/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute -left-1 top-1/2 h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_18px_rgba(253,186,116,.9)]" />
        </motion.div>
        <motion.div
          className="absolute left-[28%] top-[17%] h-60 w-60 rounded-full border border-dashed border-white/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.08fr_.92fr]">
        <section className="relative hidden min-h-screen overflow-hidden lg:flex lg:flex-col lg:justify-between px-12 py-10">
          <button type="button" onClick={goHome} className="flex w-fit items-center gap-3 text-left">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-orange-400 shadow-lg shadow-cyan-500/20">
              <Anchor className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">ZANZIBAR<span className="text-orange-400">3D</span></span>
          </button>

          <motion.div
            className="absolute right-8 top-[17%] z-0 w-72 [perspective:1000px] xl:right-12"
            initial={{ opacity: 0, y: 28, rotateY: -18, rotateX: 9 }}
            animate={{ opacity: 1, y: [0, -10, 0], rotateY: [-12, -7, -12], rotateX: [6, 9, 6] }}
            transition={{ opacity: { duration: 0.8 }, default: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
            aria-hidden="true"
          >
            <div className="relative h-48 overflow-hidden rounded-[1.75rem] border border-white/20 bg-teal-900 shadow-[0_32px_90px_rgba(0,0,0,.5)] [transform-style:preserve-3d]">
              <img
                src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85"
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04191b]/95 via-[#04191b]/10 to-cyan-100/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-200">Indian Ocean</p>
                  <p className="mt-1 font-serif text-2xl text-white">Zanzibar Island</p>
                </div>
                <span className="mb-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-white/85 backdrop-blur-md">06°09′ S</span>
              </div>
              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#062528]/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur-md">Your next escape</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-16 max-w-xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">Welcome back to paradise</p>
            <h1 className="font-serif text-6xl leading-[1.05] tracking-tight">
              Your Zanzibar<br /><em className="font-normal text-cyan-200">journey awaits.</em>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/65">
              Sign in to manage bookings, save island discoveries, and continue planning your perfect escape.
            </p>
          </motion.div>

          <div className="flex items-center gap-3 text-sm text-white/45">
            <span className="h-px w-10 bg-cyan-300/50" />
            Stone Town · Zanzibar, Tanzania
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-10 lg:border-l lg:border-white/10 lg:bg-white/[0.025]">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
            <button type="button" onClick={goHome} className="mb-10 flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-white lg:hidden">
              <ArrowLeft className="h-4 w-4" /> Back to Zanzibar3D
            </button>

            <div className="mb-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400 text-[#08282a] shadow-lg shadow-cyan-500/20 lg:hidden">
                <Anchor className="h-6 w-6" />
              </div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">Member access</p>
              <p className={`mb-4 w-fit rounded-full px-3 py-1 text-xs font-bold ${mode === "supabase" ? "bg-emerald-400/15 text-emerald-300" : "bg-amber-400/15 text-amber-300"}`}>{mode === "supabase" ? "Supabase Live" : "Local Demo Storage"}</p>
              <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Sign in</h2>
              <p className="mt-3 text-sm text-white/55">Continue to your Zanzibar travel account.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-white/80">Email address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" />
                  <input id="login-email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-4 text-white outline-none placeholder:text-white/30 transition focus:border-cyan-300/60 focus:bg-white/[0.09] focus:ring-4 focus:ring-cyan-300/10" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="login-password" className="text-sm font-semibold text-white/80">Password</label>
                  <button type="button" className="text-xs font-semibold text-cyan-300 hover:text-cyan-200">Forgot password?</button>
                </div>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" />
                  <input id="login-password" type={showPassword ? "text" : "password"} required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-12 text-white outline-none placeholder:text-white/30 transition focus:border-cyan-300/60 focus:bg-white/[0.09] focus:ring-4 focus:ring-cyan-300/10" />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-white/45 hover:bg-white/10 hover:text-white">
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 text-sm text-white/65">
                <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-4 w-4 rounded border-white/20 bg-white/10 accent-cyan-400" />
                Keep me signed in
              </label>

              {error && <div role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</div>}

              <button type="submit" disabled={loading} className="h-14 w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-400 text-sm font-extrabold text-[#08282a] shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Signing in…" : "Sign in"}
              </button>
            </form>

            <p className="mt-7 text-center text-sm text-white/55">
              New to Zanzibar3D? <button type="button" onClick={() => { window.history.pushState({}, "", "/register"); window.dispatchEvent(new PopStateEvent("popstate")); }} className="font-bold text-orange-300 hover:text-orange-200">Create account</button>
            </p>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
