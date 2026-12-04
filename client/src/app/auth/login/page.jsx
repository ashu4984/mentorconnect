"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/api/auth";
import { selectLoading, selectError, setError, setLoading, setUser } from "@/store/userSlice";
import toast from "react-hot-toast";
import Link from "next/link";
import Image from "next/image";
import { Loader } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [activeRole, setActiveRole] = useState("Mentee");
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const dispatch = useDispatch();
  const router = useRouter();
  const { user, isAuthenticated, error, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (isAuthenticated && user) {
      console.log("Login Success - Redirecting...", { role: user.role });
      const { role, isApproved } = user;

      if (role === "admin") {
        window.location.href = "/admin/dashboard";
      } else if (role === "mentor") {
        if (isApproved === false) {
          window.location.href = "/mentor/pending";
        } else {
          window.location.href = "/mentor/dashboard";
        }
      } else {
        window.location.href = "/dashboard";
      }
    }
  }, [isAuthenticated, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
      const response = await loginUser({
        ...credentials,
        role: activeRole.toLowerCase(),
      });

      if (response.success) {
        dispatch(setUser({ user: response.user, token: response.token }));
        toast.success(`Welcome back!`);
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Login failed";
      dispatch(setError(errorMsg));
      toast.error(errorMsg);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <style dangerouslySetInnerHTML={{
        __html: `
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
            display: inline-block;
            vertical-align: middle;
        }
        .signature-gradient {
            background: linear-gradient(135deg, #006c53 0%, #8ff6d0 100%);
        }
        .glass-nav {
            background: rgba(246, 250, 246, 0.8);
            backdrop-filter: blur(24px);
        }
      `}} />

      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 glass-nav shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto font-headline font-semibold tracking-tight">
          <div className="text-2xl font-bold text-primary dark:text-primary-fixed cursor-pointer" onClick={() => router.push("/")}>MentorConnect</div>
          <div className="hidden md:flex gap-8 items-center">
            <Link className="text-on-tertiary-fixed-variant hover:text-secondary transition-colors duration-300" href="/">How it Works</Link>
            <Link className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-bold scale-102 hover:opacity-90 transition-all shadow-md" href="/auth/register">Join Now</Link>
          </div>
        </div>
      </header>

      <main className="min-h-screen flex pt-20">
        {/* Left Side: Soft Pastel Sanctuary Visual */}
        <section className="hidden lg:flex w-1/2 relative overflow-hidden bg-surface-container-low p-16 flex-col justify-between">
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/40 backdrop-blur-md rounded-full text-primary font-semibold text-sm border border-white/20">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              Your Digital Sanctuary
            </div>
            <h1 className="text-6xl font-headline font-extrabold text-on-surface tracking-tight leading-[1.1]">
              Empower your <br />
              <span className="text-primary italic font-medium">potential</span> <br />
              with wisdom.
            </h1>
            <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
              Join a community where knowledge transcends boundaries. Connect with industry leaders in a space designed for intentional growth.
            </p>
          </div>
          {/* Asymmetric Bento-style Image Composition */}
          <div className="relative w-full h-[450px]">
            <div className="absolute top-10 left-0 w-64 h-80 rounded-xl overflow-hidden shadow-2xl rotate-[-4deg] z-20">
              <Image fill className="object-cover" alt="Modern serene office interior with soft mint plants and warm sunlight filtering through large windows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDW4xuHmprFG4gmELGo6MASTRskrIQIaqXtuotNeCnaXYZV2NUhymUI3D3vLivzBBq3BYOpxZG3kDSTVDhluhK2O63MYMQkPi8GUDTDvhQ_M7SszwWCbrFqHDhS1LqAbpT69eMEHIgQHg4MuxEuPANscjXYrNSpc1Ipyq8ZRxWjcRvArO02CrBiXq2wqp39vCqTCGg_o0s8FHBGJghVDY_7mCiRBdk7kxXnfnyjw5C3uxeq02gi92WXupj2rNez0mOFo-wvPIk6aj4D" />
            </div>
            <div className="absolute bottom-0 right-10 w-72 h-72 rounded-xl overflow-hidden shadow-2xl rotate-[6deg] z-10 border-[12px] border-white">
              <Image fill className="object-cover" alt="Diverse group of young professionals collaborating in a minimalist pastel workspace with laptop" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjS4436_uvMkczc7tFaK-UJj7x7r1Cisgz_JEBDu4FdZN3h3OOPU_eM_vvaoZ9xgo36i0fDNyHsnfqekiMEvZAwO4pwBy8uBHxVKOO6f2BK1kAB1VDDlNlbSj2ntfB7SvXdrM6luTM1PHCA8tsMQsLon_BWQQfmUZHLrcnh-Hkmk7EdzRUVNvxPyA1yuytI3XjXIgjEdP7IQEsh_7t5hl1c1BzUJyoTfK6y1656qeDUT9QAd-8ZDZ3GKogRO7I5piLw5ms73VpPtbq" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 signature-gradient opacity-20 blur-3xl rounded-full"></div>
          </div>
          <div className="relative z-10 text-on-surface-variant text-sm font-medium">
            © 2024 MentorConnect. A Sanctuary for Intellectual Growth.
          </div>
        </section>

        {/* Right Side: Login Form */}
        <section className="w-full lg:w-1/2 bg-surface flex items-center justify-center p-8 md:p-16">
          <div className="w-full max-w-md space-y-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-headline font-bold text-on-surface">Welcome Back</h2>
              <p className="text-on-surface-variant">Access your dashboard to continue your journey.</p>
            </div>

            {/* Role Toggle (Mentee/Mentor/Admin) */}
            <div className="flex p-1 bg-surface-container-high rounded-lg w-fit">
              {['Mentee', 'Mentor', 'Admin'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setActiveRole(role)}
                  className={`px-6 py-2 rounded-md text-sm transition-all ${activeRole === role
                    ? 'font-bold bg-white text-primary shadow-sm'
                    : 'font-medium text-on-surface-variant hover:text-primary'
                    }`}
                >
                  {role}
                </button>
              ))}
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-on-surface ml-1" htmlFor="email">Email Address</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">mail</span>
                    <input
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-high border-none rounded-lg focus:ring-4 focus:ring-secondary-container/40 focus:bg-white transition-all outline-none text-on-surface placeholder:text-outline-variant/60"
                      id="email"
                      placeholder="alex@sanctuary.com"
                      type="email"
                      value={credentials.email}
                      onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-sm font-semibold text-on-surface" htmlFor="password">Password</label>
                    <Link className="text-xs font-semibold text-secondary hover:underline" href="/coming-soon">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant">lock</span>
                    <input
                      className="w-full pl-12 pr-12 py-4 bg-surface-container-high border-none rounded-lg focus:ring-4 focus:ring-secondary-container/40 focus:bg-white transition-all outline-none text-on-surface placeholder:text-outline-variant/60"
                      id="password"
                      placeholder="••••••••"
                      type={showPassword ? "text" : "password"}
                      value={credentials.password}
                      onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                      required
                    />
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant hover:text-primary transition-colors"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined">{showPassword ? "visibility_off" : "visibility"}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 ml-1">
                <input className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20" id="remember" type="checkbox" />
                <label className="text-sm font-medium text-on-surface-variant cursor-pointer" htmlFor="remember">Keep me signed in</label>
              </div>

              <button
                className="w-full py-4 rounded-full signature-gradient text-on-primary font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                type="submit"
                disabled={loading}
              >
                {loading ? <Loader className="animate-spin w-6 h-6" /> : (
                  <>Sign In <span className="material-symbols-outlined">arrow_forward</span></>
                )}
              </button>
            </form>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-outline-variant/20"></div>
              <span className="flex-shrink mx-4 text-outline-variant text-xs font-bold uppercase tracking-widest"></span>
              <div className="flex-grow border-t border-outline-variant/20"></div>
            </div>



            <div className="text-center pt-4">
              <p className="text-on-surface-variant font-medium">
                New to MentorConnect?
                <Link className="text-secondary font-bold hover:underline ml-1" href="/auth/register">Create account</Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Simple */}
      <footer className="w-full py-12 bg-surface dark:bg-on-background/5 border-t border-outline-variant/10">
        <div className="flex flex-col items-center justify-center gap-6 px-4 font-headline text-sm">
          <div className="flex gap-8">
            <Link className="text-outline-variant hover:text-primary transition-colors" href="/privacy">Privacy Policy</Link>
            <Link className="text-outline-variant hover:text-primary transition-colors" href="/terms">Terms of Service</Link>
            <Link className="text-outline-variant hover:text-primary transition-colors" href="/help">Help Center</Link>
          </div>
          <p className="text-outline-variant/60 font-medium">© 2024 MentorConnect. A Digital Sanctuary for Growth.</p>
        </div>
      </footer>
    </div>
  );
}
