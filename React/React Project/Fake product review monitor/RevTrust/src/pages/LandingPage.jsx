import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  BarChart3,
  Workflow,
  Lock,
  ArrowRight,
  Check,
  Sparkles,
  UserPlus,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FEATURES = [
  {
    icon: Search,
    title: 'Instant Product Analysis',
    description:
      'Search any product by name or ID across preloaded Amazon and Flipkart CSV datasets with zero manual uploads.',
  },
  {
    icon: BarChart3,
    title: 'Review Intelligence',
    description:
      'Inspect rating distributions, sentiment breakdowns, verified purchase counts, and overall product trust status.',
  },
  {
    icon: Workflow,
    title: 'Real-Time Pattern Explorer',
    description:
      'Spot promotional wording, duplicate review text, short 5-star spikes, and same-date review clusters automatically.',
  },
  {
    icon: Lock,
    title: 'Protected Administration',
    description:
      'Dedicated password-protected workspace for review monitoring, case investigations, user controls, and audit logs.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Sign In or Create an Account',
    text: 'Start from the customer workspace or sign in with restricted Administrator credentials.',
  },
  {
    step: '02',
    title: 'Analyze a Product',
    text: 'Pick Amazon or Flipkart, enter a product name or ID, and click Analyze Review.',
  },
  {
    step: '03',
    title: 'Review Intelligence & Assistant',
    text: 'Inspect product trust status, visual breakdowns, and ask CSV-grounded questions.',
  },
];

export default function LandingPage() {
  const { user } = useAuth() || {};
  const workspacePath = user?.role === 'admin' ? '/admin' : '/customer/monitoring';

  return (
    <div className="min-h-screen bg-[#F5F6FA] text-[#202744]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E1E6F1] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7185C1] to-[#46558B] text-white shadow-md">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#252D48]">
                Rev<span className="text-[#46558B]">Trust</span>
              </p>
              <p className="text-[10px] font-medium text-[#78829A]">
                Real Reviews. Real Insights.
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#4C5675] md:flex">
            <a href="#features" className="hover:text-[#252D48] transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#252D48] transition">
              How It Works
            </a>
            <a href="#marketplaces" className="hover:text-[#252D48] transition">
              Marketplaces
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {user ? (
              <Link
                to={workspacePath}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#46558B] to-[#7185C1] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition sm:text-sm"
              >
                Open Workspace <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2F1] bg-white px-4 py-2.5 text-xs font-semibold text-[#252D48] hover:bg-[#F5F6FA] transition sm:text-sm"
                >
                  <LogIn size={15} /> Sign In
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#46558B] to-[#7185C1] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition sm:text-sm"
                >
                  <UserPlus size={15} /> Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="welcome-hero relative isolate overflow-hidden rounded-[32px] px-7 py-12 sm:px-12 lg:min-h-[430px] lg:py-16">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />

          <div className="relative z-10 max-w-[650px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8DDF3] bg-white/80 px-4 py-2 text-xs font-semibold tracking-wide text-[#46558B] shadow-sm">
              <Sparkles size={14} /> AMAZON &amp; FLIPKART REVIEW INTELLIGENCE
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-[#202744] sm:text-5xl lg:text-[58px]">
              Trust Every Review.<br />
              <span className="welcome-gradient-text">Decide with Clarity.</span>
            </h1>

            <p className="mt-5 max-w-[580px] text-sm leading-7 text-[#5E6885] sm:text-base">
              RevTrust analyzes preloaded Amazon and Flipkart product review datasets to highlight sentiment trends, verified purchases, and suspicious review signals in seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {user ? (
                <Link
                  to={workspacePath}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#46558B] to-[#7185C1] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_rgba(70,85,139,.24)] transition hover:-translate-y-0.5"
                >
                  Continue to Workspace <ArrowRight size={17} />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#46558B] to-[#7185C1] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_rgba(70,85,139,.24)] transition hover:-translate-y-0.5"
                  >
                    Get Started <ArrowRight size={17} />
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D9DFED] bg-white/90 px-5 py-3.5 text-sm font-semibold text-[#344263] transition hover:bg-white"
                  >
                    Create Customer Account
                  </Link>
                  <Link
                    to="/login"
                    state={{ adminRequired: true }}
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3.5 text-xs font-semibold text-[#46558B] hover:underline"
                  >
                    <Lock size={14} /> Admin Login
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="hero-art relative z-10 mt-10 flex items-center justify-center lg:absolute lg:right-12 lg:top-1/2 lg:mt-0 lg:h-[310px] lg:w-[340px] lg:-translate-y-1/2">
            <div className="hero-art-ring" />
            <div className="hero-shield-wrap">
              <ShieldCheck className="hero-shield" strokeWidth={1.35} />
            </div>
            <div className="hero-float hero-float-rating">
              <span className="text-[#7185C1]">★★★★★</span>
              <span className="mt-1 block h-1.5 w-20 rounded-full bg-[#DCE2F1]" />
              <span className="mt-1 block h-1.5 w-14 rounded-full bg-[#E8ECF5]" />
            </div>
            <div className="hero-float hero-float-check">
              <Check size={19} className="text-[#159B73]" />
              <span className="text-xs font-semibold text-[#344263]">
                Verified CSV Insights
              </span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-[#46558B]" />
            <div>
              <h2 className="text-2xl font-bold text-[#202744]">
                Built for Clear, Honest Review Analysis
              </h2>
              <p className="mt-1 text-sm text-[#78829A]">
                Separate workspaces for customers and authorized administrators.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E5E9F2] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9ECF8] text-[#46558B]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#202744]">{title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#69748F]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-7 w-1 rounded-full bg-[#159B73]" />
            <div>
              <h2 className="text-2xl font-bold text-[#202744]">How RevTrust Works</h2>
              <p className="mt-1 text-sm text-[#78829A]">
                Three simple steps from product search to review insights.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E1E6F1] bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-lg bg-[#DDF5EE] px-3 py-1 text-xs font-extrabold text-[#159B73]">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#252D48]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#69748F]">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Supported Marketplaces */}
        <section
          id="marketplaces"
          className="flex flex-col gap-5 rounded-2xl border border-[#E2E7F0] bg-white px-7 py-6 shadow-sm lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <h2 className="text-lg font-bold text-[#202744]">
              Preloaded Marketplace Datasets
            </h2>
            <p className="mt-1 text-sm text-[#78829A]">
              Explore real review records across Amazon and Flipkart product catalogs.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-8 sm:gap-10">
            <span className="text-2xl font-extrabold tracking-tight text-[#202744]">
              amazon<span className="text-[#E89B32]">⌣</span>
            </span>
            <span className="hidden h-10 w-px bg-[#DCE2EC] sm:block" />
            <span className="text-2xl font-extrabold italic text-[#3979D8]">
              Flipkart
            </span>
          </div>
        </section>

        {/* Final CTA */}
        <section className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-gradient-to-r from-[#252D48] to-[#46558B] px-8 py-8 text-white sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold">Ready to check a product&apos;s reviews?</h2>
            <p className="mt-1 text-sm text-[#E0E5F5]">
              Sign in or register to start exploring product trust signals in real time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={user ? workspacePath : '/login'}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#252D48] transition hover:bg-[#F0F2FA]"
            >
              {user ? 'Open Workspace' : 'Sign In Now'} <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E1E6F1] bg-white py-6 text-center text-xs text-[#78829A]">
        RevTrust · Preloaded Amazon &amp; Flipkart CSV Review Analysis · Smarter Reviews. Greater Trust.
      </footer>
    </div>
  );
}
