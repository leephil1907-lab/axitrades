import { useState } from 'react';
import { Copy, Users, Award, Shield, Zap, BarChart3 } from 'lucide-react';

interface Trader {
  name: string;
  handle: string;
  return30d: number;
  returnTotal: number;
  copiers: number;
  risk: 'Low' | 'Medium' | 'High';
  avatar: string;
  strategy: string;
}

const TRADERS: Trader[] = [
  { name: 'AlphaEdge Pro', handle: '@alphaedge', return30d: 12.4, returnTotal: 187.2, copiers: 1240, risk: 'Medium', avatar: 'AE', strategy: 'Forex & Gold' },
  { name: 'CryptoWhale', handle: '@cryptowhale', return30d: 28.7, returnTotal: 412.5, copiers: 2890, risk: 'High', avatar: 'CW', strategy: 'Crypto Perps' },
  { name: 'SteadyGrowth', handle: '@steadygrowth', return30d: 4.2, returnTotal: 64.8, copiers: 870, risk: 'Low', avatar: 'SG', strategy: 'Indices' },
  { name: 'IndexMaster', handle: '@indexmaster', return30d: 8.9, returnTotal: 124.3, copiers: 1560, risk: 'Medium', avatar: 'IM', strategy: 'US Indices' },
  { name: 'FXSniper', handle: '@fxsniper', return30d: 15.6, returnTotal: 231.0, copiers: 2100, risk: 'High', avatar: 'FX', strategy: 'Scalping' },
  { name: 'SafeHaven', handle: '@safehaven', return30d: 2.8, returnTotal: 41.2, copiers: 620, risk: 'Low', avatar: 'SH', strategy: 'Gold & Bonds' },
];

const STEPS = [
  { num: '01', title: 'Open an account', desc: 'Sign up for a live AxiTrades account and download the Copy Trading app.' },
  { num: '02', title: 'Choose a trader', desc: 'Browse top-performing traders, review their stats, risk and strategy.' },
  { num: '03', title: 'Set your allocation', desc: 'Decide how much capital to allocate and your risk limits.' },
  { num: '04', title: 'Copy automatically', desc: 'Trades are replicated in real time to your account, 24/7.' },
];

const FEATURES = [
  { icon: <Zap className="w-5 h-5" />, title: 'Real-time copying', desc: 'Trades replicate instantly to your account with no delay.' },
  { icon: <Shield className="w-5 h-5" />, title: 'Risk controls', desc: 'Set max drawdown, stop-loss and allocation limits per trader.' },
  { icon: <Award className="w-5 h-5" />, title: 'Verified traders', desc: 'All lead traders are vetted and performance is transparent.' },
  { icon: <Users className="w-5 h-5" />, title: 'Community', desc: 'Join thousands of copiers worldwide on MT4 and MT5.' },
];

interface Props {
  setView: (v: string) => void;
  openSignUp?: () => void;
  showToast?: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function CopyTrading({ setView, openSignUp, showToast }: Props) {
  const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [sortBy, setSortBy] = useState<'return30d' | 'copiers' | 'returnTotal'>('return30d');

  const filtered = TRADERS
    .filter(t => riskFilter === 'All' || t.risk === riskFilter)
    .sort((a, b) => (b as any)[sortBy] - (a as any)[sortBy]);

  const riskColor = (r: string) => r === 'Low' ? 'bg-emerald-100 text-emerald-700' : r === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700';

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-6">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// COPY TRADING
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none mb-6">
              Follow top traders.<br />
              <span className="text-[#E61C3F]">Copy their success.</span>
            </h1>
            <p className="text-lg text-slate-300 font-medium mb-8 max-w-xl">
              Link your MT4 or MT5 account and automatically copy the strategies of experienced traders in real time. No experience required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
                Start Copy Trading
              </button>
              <button onClick={() => setView('mt4')} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
                Link MT4 / MT5
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '10K+', label: 'Active copiers' },
            { value: '500+', label: 'Verified traders' },
            { value: '24/7', label: 'Auto copying' },
            { value: '0', label: 'Extra fees' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-center">
              <div className="text-3xl font-black text-[#E61C3F] font-mono">{s.value}</div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// WHY COPY TRADING</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Trade smarter, together.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
                <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center mb-3">{f.icon}</div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{f.title}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trader leaderboard */}
      <section className="py-12 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-1">/// TOP TRADERS</div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Leaderboard</h2>
            </div>
            <div className="flex gap-2">
              <div className="flex gap-1 bg-white rounded-xl border border-slate-200 p-1">
                {(['All', 'Low', 'Medium', 'High'] as const).map(r => (
                  <button key={r} onClick={() => setRiskFilter(r)} className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${riskFilter === r ? 'bg-[#E61C3F] text-white' : 'text-slate-600 hover:bg-slate-100'}`}>{r}</button>
                ))}
              </div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border-2 border-slate-200 text-slate-600 outline-none">
                <option value="return30d">30d return</option>
                <option value="copiers">Copiers</option>
                <option value="returnTotal">Total return</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(t => (
              <div key={t.handle} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-lg transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center font-black text-sm">{t.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-slate-900 truncate">{t.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{t.handle} · {t.strategy}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${riskColor(t.risk)}`}>{t.risk}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="bg-slate-50 rounded-xl p-2 text-center">
                    <p className="text-lg font-black text-emerald-600 font-mono">+{t.return30d}%</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">30d</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2 text-center">
                    <p className="text-lg font-black text-slate-900 font-mono">+{t.returnTotal}%</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Total</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-2 text-center">
                    <p className="text-lg font-black text-slate-900 font-mono">{t.copiers.toLocaleString()}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">Copiers</p>
                  </div>
                </div>
                <button
                  onClick={() => { showToast?.(`Copying ${t.name}`, 'success'); setView('mt4'); }}
                  className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" /> Copy Trader
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// HOW IT WORKS</div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Start copying in 4 steps.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map(s => (
              <div key={s.num} className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
                <div className="text-3xl font-black text-[#E61C3F]/30 font-mono mb-2">{s.num}</div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1">{s.title}</h3>
                <p className="text-xs text-slate-500 font-medium">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-slate-900 text-white text-center">
        <BarChart3 className="w-8 h-8 text-[#E61C3F] mx-auto mb-3" />
        <h3 className="text-xl font-black uppercase tracking-tight mb-2">Ready to copy the best?</h3>
        <p className="text-slate-400 text-sm font-medium mb-5">Open an account and start copying top traders today.</p>
        <button onClick={openSignUp} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
          Open Account
        </button>
      </section>
    </div>
  );
}