import { useState } from "react";
import { Anchor, ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react";
import { motion } from "framer-motion";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the terms to create your account.");
      return;
    }

    setLoading(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "/api/v1";
      const response = await fetch(`${apiUrl}/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const fieldError = data.email?.[0] || data.password?.[0] || data.name?.[0];
        throw new Error(data.detail || fieldError || "Unable to create your account.");
      }
      navigateTo("/dashboard");
    } catch (submitError) {
      if (submitError instanceof TypeError) {
        setError("Cannot connect to the account server. Check VITE_API_URL and CORS_ALLOWED_ORIGINS in the deployment settings.");
      } else {
        setError(submitError instanceof Error ? submitError.message : "Unable to create your account.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden overflow-y-auto bg-[#061b1d] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(45,212,191,.22),transparent_28%),radial-gradient(circle_at_82%_76%,rgba(249,115,22,.18),transparent_24%)]" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[.92fr_1.08fr]">
        <section className="relative hidden min-h-screen overflow-hidden lg:flex lg:flex-col lg:justify-between px-12 py-10">
            <button type="button" onClick={() => navigateTo("/explore")} className="flex w-fit items-center gap-3 text-left">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-orange-400 shadow-lg shadow-cyan-500/20"><Anchor className="h-5 w-5" /></span>
            <span className="text-xl font-extrabold tracking-tight">ZANZIBAR<span className="text-orange-400">3D</span></span>
          </button>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-16 max-w-xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-cyan-300">Create your island account</p>
            <h1 className="font-serif text-6xl leading-[1.05]">Plan more.<br /><em className="font-normal text-cyan-200">Discover deeper.</em></h1>
            <p className="mt-6 max-w-md text-base leading-7 text-white/65">Save your Zanzibar discoveries and keep every booking and island experience in one place.</p>
          </motion.div>
          <div className="flex items-center gap-3 text-sm text-white/45"><span className="h-px w-10 bg-cyan-300/50" />Stone Town · Zanzibar, Tanzania</div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-8 sm:px-10 lg:border-l lg:border-white/10 lg:bg-white/[0.025]">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
            <button type="button" onClick={() => navigateTo("/explore")} className="mb-8 flex items-center gap-2 text-sm font-semibold text-white/65 hover:text-white lg:hidden"><ArrowLeft className="h-4 w-4" />Explore Zanzibar3D</button>
            <div className="mb-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">Join Zanzibar3D</p>
              <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Create account</h2>
              <p className="mt-3 text-sm text-white/55">Start planning your perfect escape.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="register-name" className="mb-2 block text-sm font-semibold text-white/80">Full name</label>
                <div className="relative"><User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" /><input id="register-name" type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-4 text-white outline-none placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" /></div>
              </div>
              <div>
                <label htmlFor="register-email" className="mb-2 block text-sm font-semibold text-white/80">Email address</label>
                <div className="relative"><Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" /><input id="register-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-4 text-white outline-none placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" /></div>
              </div>
              <div>
                <label htmlFor="register-password" className="mb-2 block text-sm font-semibold text-white/80">Password</label>
                <div className="relative"><LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" /><input id="register-password" type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-12 text-white outline-none placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" /><button type="button" aria-label={showPassword ? "Hide passwords" : "Show passwords"} onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-white/45 hover:bg-white/10 hover:text-white">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div>
              </div>
              <div>
                <label htmlFor="register-confirm" className="mb-2 block text-sm font-semibold text-white/80">Confirm password</label>
                <div className="relative"><LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-300/70" /><input id="register-confirm" type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repeat your password" className="h-14 w-full rounded-2xl border border-white/12 bg-white/[0.07] pl-12 pr-4 text-white outline-none placeholder:text-white/30 focus:border-cyan-300/60 focus:ring-4 focus:ring-cyan-300/10" /></div>
              </div>

              <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm leading-5 text-white/65"><input type="checkbox" checked={acceptedTerms} onChange={(e) => setAcceptedTerms(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/10 accent-cyan-400" /><span>I agree to the terms and privacy policy.</span></label>
              {error && <div role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">{error}</div>}
              <button type="submit" disabled={loading} className="h-14 w-full rounded-2xl bg-gradient-to-r from-cyan-400 to-teal-400 text-sm font-extrabold text-[#08282a] shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Creating account…" : "Create account"}</button>
            </form>

            <p className="mt-6 text-center text-sm text-white/55">Already have an account? <button type="button" onClick={() => navigateTo("/login")} className="font-bold text-cyan-300 hover:text-cyan-200">Sign in</button></p>
            <p className="mt-3 text-center text-sm text-white/55">Just looking around? <button type="button" onClick={() => navigateTo("/explore")} className="font-bold text-orange-300 hover:text-orange-200">Explore the website</button></p>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
