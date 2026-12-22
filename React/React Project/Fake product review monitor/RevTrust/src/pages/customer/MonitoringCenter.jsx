import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Check, Search, ShieldCheck, ShoppingBag, BarChart3 } from 'lucide-react';

const features = [
  { icon: Search, title: 'Analyze Products', description: 'Identify suspicious review patterns from preloaded Amazon and Flipkart datasets.' },
  { icon: BarChart3, title: 'Understand Feedback', description: 'Explore customer sentiment, ratings and review trends.' },
  { icon: BrainCircuit, title: 'Get Review Intelligence', description: 'Turn CSV review signals into clear, rule-based product status reports.' },
  { icon: ShieldCheck, title: 'Shop with Confidence', description: 'Make informed choices with a clearer view of product trust.' },
];

export default function MonitoringCenter() {
  return (
    <div className="welcome-page space-y-8">
      <section className="welcome-hero relative isolate overflow-hidden rounded-[30px] px-7 py-10 sm:px-10 lg:min-h-[390px] lg:px-12 lg:py-12">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="relative z-10 max-w-[650px]">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D8DDF3] bg-white/75 px-4 py-2 text-xs font-semibold tracking-wide text-[#46558B] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#7185C1]" /> YOUR REVIEW INTELLIGENCE WORKSPACE
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-[#202744] sm:text-5xl lg:text-[64px]">
            Welcome to<br /><span className="welcome-gradient-text">RevTrust</span>
          </h1>
          <p className="mt-4 text-xl font-semibold text-[#344263] sm:text-2xl">Trust Every Review.</p>
          <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-[#46558B] to-[#7185C1]" />
          <p className="mt-5 max-w-[590px] text-sm leading-7 text-[#5E6885] sm:text-base">
            Your intelligent workspace for identifying suspicious reviews, understanding customer feedback, and making smarter product decisions using preloaded marketplace datasets.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/customer/product-analyzer" className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#46558B] to-[#7185C1] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_22px_rgba(70,85,139,.24)] transition hover:-translate-y-0.5 hover:shadow-lg">
              Start Exploring <ArrowRight size={18} />
            </Link>
            <Link to="/customer/marketplace-comparison" className="inline-flex items-center gap-2 rounded-xl border border-[#D9DFED] bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#344263] transition hover:bg-white">
              Marketplace Comparison
            </Link>
          </div>
        </div>
        <div className="hero-art relative z-10 mt-10 flex items-center justify-center lg:absolute lg:right-10 lg:top-1/2 lg:mt-0 lg:h-[300px] lg:w-[330px] lg:-translate-y-1/2">
          <div className="hero-art-ring" />
          <div className="hero-shield-wrap"><ShieldCheck className="hero-shield" strokeWidth={1.35} /></div>
          <div className="hero-float hero-float-rating"><span className="text-[#7185C1]">★★★★★</span><span className="mt-1 block h-1.5 w-20 rounded-full bg-[#DCE2F1]" /><span className="mt-1 block h-1.5 w-14 rounded-full bg-[#E8ECF5]" /></div>
          <div className="hero-float hero-float-check"><Check size={19} className="text-[#46558B]" /><span className="text-xs font-semibold text-[#344263]">Review verified</span></div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3"><span className="h-7 w-1 rounded-full bg-[#46558B]" /><div><h2 className="text-xl font-bold text-[#202744]">What RevTrust Can Do</h2><p className="mt-1 text-sm text-[#78829A]">Everything you need to make sense of online reviews.</p></div></div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="welcome-feature flex min-h-[132px] items-start gap-4 rounded-2xl border border-[#E5E9F2] bg-white/90 p-5 shadow-[0_5px_18px_rgba(36,48,79,.045)] transition hover:-translate-y-1 hover:shadow-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9ECF8] text-[#46558B]"><Icon size={23} strokeWidth={2.2} /></span>
              <div><h3 className="text-sm font-bold text-[#202744]">{title}</h3><p className="mt-2 text-xs leading-5 text-[#69748F]">{description}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="platform-strip flex flex-col gap-5 rounded-2xl border border-[#E2E7F0] bg-white/90 px-6 py-5 shadow-[0_5px_18px_rgba(36,48,79,.04)] lg:flex-row lg:items-center lg:justify-between">
        <div><h2 className="text-base font-bold text-[#202744]">Supported Marketplaces</h2><p className="mt-1 text-sm text-[#78829A]">Preloaded review datasets ready for analysis.</p></div>
        <div className="flex flex-wrap items-center gap-7 sm:gap-10"><span className="text-2xl font-extrabold tracking-tight text-[#202744]">amazon<span className="text-[#E89B32]">⌣</span></span><span className="hidden h-10 w-px bg-[#DCE2EC] sm:block" /><span className="text-2xl font-extrabold italic text-[#3979D8]">Flipkart</span><span className="hidden h-10 w-px bg-[#DCE2EC] sm:block" /><div className="max-w-[160px] text-sm font-bold italic leading-5 text-[#46558B]">Trusted Analysis.<br />Smarter Choices.</div></div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#252D48] to-[#46558B] px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-4"><span className="rounded-xl bg-white/10 p-3"><ShoppingBag size={22} /></span><div><h2 className="font-bold">Ready to explore your first product?</h2><p className="mt-1 text-sm text-[#E0E5F5]">Select Amazon or Flipkart and analyze preloaded CSV review datasets.</p></div></div>
        <Link to="/customer/product-analyzer" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#344263] transition hover:bg-[#F0F2FA]">Analyze a Product <ArrowRight size={16} /></Link>
      </section>
      <p className="pb-2 text-center text-xs text-[#929BB0]">RevTrust · Smarter Reviews. Greater Trust.</p>
    </div>
  );
}
