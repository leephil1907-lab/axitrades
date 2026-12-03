import { TrendingUp, BarChart3, Bitcoin, Shield, Zap, Globe, ArrowRight, ChevronRight } from 'lucide-react';

interface HomeProps {
  setView: (view: string) => void;
  openSignUp: () => void;
}

const STATS = [
  { value: '29 ms', label: 'Execution' },
  { value: '20+', label: 'Top liquidity providers' },
  { value: '100+', label: 'Countries served' },
  { value: '50+', label: 'Industry awards since 2021' },
];

const PRODUCTS = [
  { title: 'CFDs', desc: 'FX, Indices, Shares. Razor-sharp spreads.', cta: 'Trade CFDs', view: 'assets', icon: <BarChart3 className="w-6 h-6" /> },
  { title: 'Crypto Perpetuals', desc: 'Crypto futures that never expire. Up to 125:1 leverage.', cta: 'Trade Perpetuals', view: 'assets', icon: <Bitcoin className="w-6 h-6" /> },
  { title: 'Spot Crypto', desc: 'Buy, sell and hold real cryptocurrencies. 24/7 market access.', cta: 'Buy Crypto', view: 'assets', icon: <TrendingUp className="w-6 h-6" /> },
];

const PLATFORMS = [
  { title: 'The Axi Trading App', desc: 'Powerful app and web interface in perfect harmony. Live analysis, portfolio view, TradingView charts.', features: ['Live analysis', 'Portfolio view', 'TradingView charts', 'Mobile'], cta: 'Download now', view: 'webtrade' },
  { title: 'MetaTrader 4', desc: 'Trade with confidence using classic, reliable features. Autochartist and WebTrader access.', features: ['Copy trading available', 'Autochartist'], cta: 'Download MT4', view: 'mt4' },
  { title: 'MetaTrader 5', desc: 'Advanced multi-asset charting, EAs and custom indicators.', features: ['Copy trading available', 'Autochartist'], cta: 'Download MT5', view: 'mt5' },
];

const BLOG = [
  { title: 'What is agentic trading? AI trading agents explained', author: 'Alex Macris' },
  { title: 'Axi Expands Perpetual Futures Offering into Traditional Markets', author: 'Axi Team' },
  { title: 'AI Trading: what it is, how it works, and what you need to know', author: 'Alex Macris' },
  { title: 'What is MCP in trading? Connecting AI to your trading platform', author: 'Alex Macris' },
];

export default function HomePage({ setView, openSignUp }: HomeProps) {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #E61C3F 0%, transparent 40%), radial-gradient(circle at 80% 70%, #3b82f6 0%, transparent 40%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-6">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// YOUR EDGE IN THE MARKETS
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none mb-6">
              Tight spreads.<br />
              Real prices.<br />
              <span className="text-[#E61C3F]">Unmatched execution.</span>
            </h1>
            <p className="text-lg text-slate-300 font-medium mb-8 max-w-xl">
              Trade Gold, Bitcoin and Ethereum with average spreads that compete with the best in the industry. As low as 16 cents on Gold, $12 on BTC and $1.25 on ETH.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
                Open Account
              </button>
              <button onClick={() => setView('markets')} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
                View all markets
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-white font-mono">{s.value}</div>
                <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// TRADING PRODUCTS</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">CFDs, Crypto Perpetuals and Spot Trading. All in one account.</h2>
            <p className="text-slate-500 font-medium mt-3 max-w-2xl mx-auto">CFDs and two ways to trade crypto under one roof. Trade perpetual futures or spot markets without switching accounts.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map(p => (
              <div key={p.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center mb-4">{p.icon}</div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-1">/// {p.title.toUpperCase()}</div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-4">{p.desc}</p>
                <button onClick={() => setView(p.view)} className="flex items-center gap-2 text-sm font-bold text-[#E61C3F] hover:gap-3 transition-all">
                  {p.cta} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// AXI TRADING PLATFORMS</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Choose your platform.</h2>
            <p className="text-slate-500 font-medium mt-3">The Axi app, MT4, MT5 or Copy Trading. Your trading style deserves the right platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLATFORMS.map(p => (
              <div key={p.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-4">{p.desc}</p>
                <ul className="space-y-1 mb-5">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E61C3F]" /> {f}
                    </li>
                  ))}
                </ul>
                <button onClick={() => setView(p.view)} className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Axi Select */}
      <section className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// AXI SELECT</div>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">Free funded trader program with up to $1 million in capital</h2>
            <p className="text-slate-300 font-medium mb-6">Join for free, trade on a live account from day one and progress through six stages as your Edge Score grows.</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {['$0 entry fee', '$1M max funding', '80% profit share', '40K+ active traders'].map(t => (
                <div key={t} className="flex items-center gap-2 text-sm font-bold"><Shield className="w-4 h-4 text-[#E61C3F]" /> {t}</div>
              ))}
            </div>
            <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
              Join Axi Select
            </button>
          </div>
          <div className="bg-white/5 rounded-2xl border border-white/10 p-8">
            <div className="grid grid-cols-1 gap-4">
              {[
                { title: 'Open live account', desc: 'Free to join with no registration or membership fees. Deposit from $500 to get started.' },
                { title: 'Build your Edge Score', desc: 'Your personalised Edge Score measures skill, consistency, risk management and experience.' },
                { title: 'Get funded', desc: 'Progress from Seed to Pro M across six stages and trade up to $1,000,000 of Axi capital.' },
              ].map(s => (
                <div key={s.title} className="flex gap-3">
                  <Zap className="w-5 h-5 text-[#E61C3F] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-tight">{s.title}</h4>
                    <p className="text-xs text-slate-400 font-medium">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Get started */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-3">Get started with CFD trading.</h2>
          <p className="text-slate-500 font-medium mb-6">Open an account in minutes and access 650+ instruments across forex, indices, shares, commodities and ETFs.</p>
          <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
            Open account
          </button>
          <p className="text-[11px] text-slate-400 mt-4">CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.</p>
        </div>
      </section>

      {/* Blog */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// AXI BLOG</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Insights to sharpen your edge</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG.map(b => (
              <div key={b.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-all">
                <div className="w-full h-32 rounded-xl bg-gradient-to-br from-slate-200 to-slate-300 mb-4" />
                <h3 className="text-sm font-black text-slate-900 leading-snug mb-2">{b.title}</h3>
                <p className="text-xs text-slate-400 font-medium">by {b.author}</p>
                <button className="mt-3 flex items-center gap-1 text-xs font-bold text-[#E61C3F]">
                  Read article <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 px-4 bg-slate-900 text-white text-center">
        <Globe className="w-8 h-8 text-[#E61C3F] mx-auto mb-3" />
        <h3 className="text-xl font-black uppercase tracking-tight mb-2">Trade CFDs, Crypto and Forex with a Global Online Broker</h3>
        <p className="text-slate-400 text-sm font-medium mb-5">AxiTrader LLC is part of the Axi Group of Companies, operating globally.</p>
        <button onClick={openSignUp} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
          Open Account
        </button>
        <p className="text-[10px] text-slate-500 mt-6 max-w-3xl mx-auto">
          Over-the-counter derivatives are complex instruments and come with a high risk of losing money rapidly due to leverage.
        </p>
      </section>
    </div>
  );
}
