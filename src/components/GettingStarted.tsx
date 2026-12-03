import { useState } from 'react';
import { CheckCircle2, UserPlus, ShieldCheck, Wallet, TrendingUp, ChevronRight, ArrowRight, Smartphone, Monitor, Zap, Users } from 'lucide-react';

const STEPS = [
  { num: 1, title: 'Open an account', desc: 'Complete the online application in minutes. No paperwork, no hassle.', icon: <UserPlus className="w-6 h-6" />, cta: 'Open Account', view: 'login' },
  { num: 2, title: 'Verify your identity', desc: 'Upload your ID and proof of address for fast KYC approval.', icon: <ShieldCheck className="w-6 h-6" />, cta: 'Start KYC', view: 'kyc' },
  { num: 3, title: 'Choose a platform', desc: 'Pick MT4, MT5, WebTrader or the Axi app. Download and log in.', icon: <Monitor className="w-6 h-6" />, cta: 'View Platforms', view: 'platforms' },
  { num: 4, title: 'Fund your account', desc: 'Deposit from $50 via card, bank transfer or crypto. Instant funding.', icon: <Wallet className="w-6 h-6" />, cta: 'Deposit Funds', view: 'deposit' },
  { num: 5, title: 'Place your first trade', desc: 'Search a market, set your size and open a position. Start with a demo if you prefer.', icon: <TrendingUp className="w-6 h-6" />, cta: 'View Markets', view: 'assets' },
];

const PLATFORMS = [
  { title: 'Axi Trading App', desc: 'Powerful app + web interface. Live analysis, portfolio view, TradingView charts.', icon: <Smartphone className="w-6 h-6" />, view: 'webtrade' },
  { title: 'MetaTrader 4', desc: 'Classic, reliable. Autochartist and WebTrader access.', icon: <Monitor className="w-6 h-6" />, view: 'mt4' },
  { title: 'MetaTrader 5', desc: 'Advanced multi-asset charting, EAs and custom indicators.', icon: <Monitor className="w-6 h-6" />, view: 'mt5' },
  { title: 'Copy Trading', desc: 'Follow and copy top traders automatically.', icon: <Users className="w-6 h-6" />, view: 'copy_trading' },
];

const FAQS = [
  { q: 'How long does account approval take?', a: 'Most accounts are approved within 1 business day after you submit your KYC documents.' },
  { q: 'What is the minimum deposit?', a: 'You can start trading with as little as $50 on a Standard account.' },
  { q: 'Can I try a demo first?', a: 'Yes. Open a free demo account with virtual funds to practice risk-free.' },
  { q: 'Which markets can I trade?', a: '650+ instruments across forex, indices, shares, commodities, crypto and ETFs.' },
  { q: 'Are there any fees to open an account?', a: 'No. Opening an account is free. You only pay spreads and commissions on trades.' },
];

interface Props {
  setView: (v: string) => void;
  openSignUp?: () => void;
  showToast?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function GettingStarted({ setView, openSignUp }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-6">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// GETTING STARTED
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none mb-6">
              Get started with<br />
              <span className="text-[#E61C3F]">CFD trading.</span>
            </h1>
            <p className="text-lg text-slate-300 font-medium mb-8 max-w-xl">
              Open an account in minutes, verify your identity, choose a platform, deposit funds and place your first trade. We'll guide you through every step.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
                Open Account
              </button>
              <button onClick={() => setView('academy')} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
                Learn to trade
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// YOUR JOURNEY</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">5 steps to your first trade.</h2>
          </div>
          <div className="space-y-4">
            {STEPS.map(s => (
              <div key={s.num} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col md:flex-row items-start md:items-center gap-5">
                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center font-black text-lg font-mono">{s.num}</div>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">{s.icon}</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{s.title}</h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">{s.desc}</p>
                </div>
                <button onClick={() => setView(s.view)} className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all flex items-center gap-2">
                  {s.cta} <ArrowRight className="w-4 h-4" />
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
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// CHOOSE YOUR PLATFORM</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Trade your way.</h2>
            <p className="text-slate-500 font-medium mt-3">The Axi app, MT4, MT5 or Copy Trading. Your style, your platform.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PLATFORMS.map(p => (
              <div key={p.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center mb-4">{p.icon}</div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 font-medium mb-4">{p.desc}</p>
                <button onClick={() => setView(p.view)} className="flex items-center gap-2 text-sm font-bold text-[#E61C3F] hover:gap-3 transition-all">
                  Learn more <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// BEFORE YOU TRADE</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Quick checklist.</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
            {[
              'Open a live or demo account',
              'Complete KYC verification',
              'Download your chosen platform',
              'Fund your account (min $50)',
              'Review risk management basics',
              'Place your first trade with a stop loss',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// FAQ</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Common questions.</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="text-sm font-bold text-slate-900">{f.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-slate-500 font-medium">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-slate-900 text-white text-center">
        <Zap className="w-8 h-8 text-[#E61C3F] mx-auto mb-3" />
        <h3 className="text-xl font-black uppercase tracking-tight mb-2">Ready to start trading?</h3>
        <p className="text-slate-400 text-sm font-medium mb-5">Open an account in minutes and access 650+ instruments.</p>
        <button onClick={openSignUp} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
          Open Account
        </button>
      </section>
    </div>
  );
}