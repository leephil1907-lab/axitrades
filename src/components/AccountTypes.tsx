import { useState } from 'react';
import { Check, X, TrendingUp, Shield, Zap, Globe, Award, ArrowRight } from 'lucide-react';

interface AccountTypesProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  setView: (view: string) => void;
  openSignUp?: () => void;
}

interface AccountSpec {
  name: string;
  tag: string;
  tagColor: string;
  minDeposit: string;
  spread: string;
  commission: string;
  leverage: string;
  minLot: string;
  instruments: string;
  platforms: string;
  swapFree: boolean;
  recommended: boolean;
  cta: string;
}

const ACCOUNTS: AccountSpec[] = [
  {
    name: 'Standard',
    tag: 'Most Popular',
    tagColor: 'bg-[#E61C3F]',
    minDeposit: '$50',
    spread: 'From 1.0 pip',
    commission: '$0',
    leverage: 'Up to 1:500',
    minLot: '0.01',
    instruments: 'Forex, Indices, Commodities, Crypto, Stocks',
    platforms: 'MT4, MT5, WebTrader',
    swapFree: true,
    recommended: true,
    cta: 'Open Standard',
  },
  {
    name: 'Pro',
    tag: 'For Active Traders',
    tagColor: 'bg-slate-900',
    minDeposit: '$500',
    spread: 'From 0.6 pip',
    commission: '$3.50 / lot',
    leverage: 'Up to 1:500',
    minLot: '0.01',
    instruments: 'Forex, Indices, Commodities, Crypto, Stocks',
    platforms: 'MT4, MT5, WebTrader',
    swapFree: true,
    recommended: false,
    cta: 'Open Pro',
  },
  {
    name: 'ECN',
    tag: 'Lowest Spreads',
    tagColor: 'bg-emerald-600',
    minDeposit: '$1,000',
    spread: 'From 0.0 pip',
    commission: '$7.00 / lot',
    leverage: 'Up to 1:200',
    minLot: '0.10',
    instruments: 'Forex, Indices, Metals, Energy',
    platforms: 'MT4, MT5',
    swapFree: false,
    recommended: false,
    cta: 'Open ECN',
  },
];

const COMPARISON_ROWS: { label: string; key: keyof AccountSpec; format?: (v: any) => string }[] = [
  { label: 'Minimum deposit', key: 'minDeposit' },
  { label: 'Spreads from', key: 'spread' },
  { label: 'Commission', key: 'commission' },
  { label: 'Maximum leverage', key: 'leverage' },
  { label: 'Minimum lot size', key: 'minLot' },
  { label: 'Tradable instruments', key: 'instruments' },
  { label: 'Platforms', key: 'platforms' },
  { label: 'Swap-free (Islamic)', key: 'swapFree', format: (v: boolean) => (v ? 'Yes' : 'No') },
];

export default function AccountTypes({ showToast, setView, openSignUp }: AccountTypesProps) {
  const [billing, setBilling] = useState<'retail' | 'professional'>('retail');

  const handleSignUp = (accountName: string) => {
    showToast(`${accountName} account selected — redirecting to sign-up`, 'info');
    if (openSignUp) openSignUp();
    else setView('login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
            <Award className="w-3.5 h-3.5" /> Account Types
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Transparent Pricing, <span className="text-[#E61C3F]">No Surprises</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            Choose the account that fits your strategy. Every spread, commission and fee is published up front — no hidden charges, no requotes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => handleSignUp('Standard')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
              Open an Account <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => setView('assets')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
              <TrendingUp className="w-4 h-4" /> View Markets
            </button>
          </div>
        </div>
      </section>

      {/* Toggle */}
      <section className="py-8 px-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Compare Accounts</h2>
            <p className="text-xs text-slate-500 font-medium mt-1">All values shown are indicative and may vary by instrument and market conditions.</p>
          </div>
          <div className="inline-flex bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setBilling('retail')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${billing === 'retail' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
            >
              Retail
            </button>
            <button
              onClick={() => setBilling('professional')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${billing === 'professional' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
            >
              Professional
            </button>
          </div>
        </div>
      </section>

      {/* Account cards */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACCOUNTS.map(acc => (
            <div
              key={acc.name}
              className={`relative bg-white rounded-2xl border-2 shadow-sm p-6 flex flex-col ${acc.recommended ? 'border-[#E61C3F] shadow-lg shadow-red-500/10' : 'border-slate-200'}`}
            >
              {acc.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#E61C3F] text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                  Recommended
                </div>
              )}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{acc.name}</h3>
                <span className={`${acc.tagColor} text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full`}>
                  {acc.tag}
                </span>
              </div>

              <div className="space-y-3 flex-1">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Min. deposit</span>
                  <span className="font-mono font-bold text-slate-900">{billing === 'professional' && acc.name !== 'ECN' ? (acc.name === 'Standard' ? '$0' : '$250') : acc.minDeposit}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Spreads from</span>
                  <span className="font-mono font-bold text-emerald-600">{acc.spread}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Commission</span>
                  <span className="font-mono font-bold text-slate-900">{acc.commission}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Max leverage</span>
                  <span className="font-mono font-bold text-slate-900">{billing === 'professional' ? 'Up to 1:1000' : acc.leverage}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Min. lot</span>
                  <span className="font-mono font-bold text-slate-900">{acc.minLot}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Swap-free</span>
                  <span className="font-mono font-bold text-slate-900">{acc.swapFree ? 'Available' : 'Not available'}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <p className="text-xs text-slate-500 font-medium">{acc.instruments}</p>
                <p className="text-xs text-slate-400 font-medium">{acc.platforms}</p>
              </div>

              <button
                onClick={() => handleSignUp(acc.name)}
                className={`mt-6 w-full py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${acc.recommended ? 'text-white bg-[#E61C3F] hover:bg-red-700 shadow-red-500/20' : 'text-slate-700 bg-slate-100 hover:bg-slate-200'}`}
              >
                {acc.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6">Side-by-side comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/3">Feature</th>
                  {ACCOUNTS.map(acc => (
                    <th key={acc.name} className={`text-center px-5 py-4 text-sm font-black uppercase tracking-tight ${acc.recommended ? 'text-[#E61C3F]' : 'text-slate-900'}`}>
                      {acc.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map(row => (
                  <tr key={row.label} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-4 text-sm font-bold text-slate-700">{row.label}</td>
                    {ACCOUNTS.map(acc => {
                      const raw = (acc as any)[row.key];
                      const val = row.format ? row.format(raw) : String(raw);
                      const isBool = typeof raw === 'boolean';
                      return (
                        <td key={acc.name} className="text-center px-5 py-4">
                          {isBool ? (
                            raw ? <Check className="w-5 h-5 text-emerald-500 mx-auto" /> : <X className="w-5 h-5 text-slate-300 mx-auto" />
                          ) : (
                            <span className="text-sm font-mono font-bold text-slate-900">{val}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <Shield className="w-5 h-5" />, title: 'No Hidden Fees', desc: 'Every cost is published. No inactivity, deposit or withdrawal fees on any account.' },
            { icon: <Zap className="w-5 h-5" />, title: 'Fast Execution', desc: 'Average execution under 30ms with no requotes on Standard and Pro accounts.' },
            { icon: <Globe className="w-5 h-5" />, title: 'Global Access', desc: 'Trade 200+ instruments across 5 asset classes from a single account.' },
          ].map(item => (
            <div key={item.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 flex items-center justify-center text-[#E61C3F] shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">{item.title}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-3">Ready to start trading?</h2>
          <p className="text-slate-300 text-sm font-medium mb-6">Open an account in minutes. No minimum experience required.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => handleSignUp('Standard')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
              Open Standard Account
            </button>
            <button onClick={() => setView('mt5')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
              Download MT5
            </button>
          </div>
          <p className="text-[11px] text-slate-500 mt-6">Trading involves risk. You may lose more than your initial investment. Please read our risk disclosure before trading.</p>
        </div>
      </section>
    </div>
  );
}
