import { useState } from 'react';
import { DollarSign, TrendingUp, Percent, Info, ChevronDown } from 'lucide-react';

interface FeesProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  setView: (view: string) => void;
}

const SPREAD_TABLES: Record<string, { instrument: string; standard: string; pro: string; ecn: string }[]> = {
  Forex: [
    { instrument: 'EUR/USD', standard: '1.0', pro: '0.6', ecn: '0.0' },
    { instrument: 'GBP/USD', standard: '1.2', pro: '0.8', ecn: '0.1' },
    { instrument: 'USD/JPY', standard: '1.1', pro: '0.7', ecn: '0.1' },
    { instrument: 'AUD/USD', standard: '1.1', pro: '0.7', ecn: '0.1' },
    { instrument: 'USD/CAD', standard: '1.3', pro: '0.9', ecn: '0.2' },
    { instrument: 'EUR/GBP', standard: '1.4', pro: '1.0', ecn: '0.2' },
    { instrument: 'NZD/USD', standard: '1.5', pro: '1.1', ecn: '0.3' },
    { instrument: 'USD/CHF', standard: '1.3', pro: '0.9', ecn: '0.2' },
  ],
  Indices: [
    { instrument: 'US30 (Dow)', standard: '1.5', pro: '1.2', ecn: '1.0' },
    { instrument: 'US500 (S&P)', standard: '0.4', pro: '0.3', ecn: '0.2' },
    { instrument: 'NAS100', standard: '1.0', pro: '0.8', ecn: '0.6' },
    { instrument: 'UK100 (FTSE)', standard: '1.0', pro: '0.8', ecn: '0.6' },
    { instrument: 'GER40 (DAX)', standard: '1.0', pro: '0.8', ecn: '0.6' },
    { instrument: 'JPN225 (Nikkei)', standard: '4.0', pro: '3.0', ecn: '2.5' },
    { instrument: 'AUS200 (ASX)', standard: '1.0', pro: '0.8', ecn: '0.6' },
  ],
  Commodities: [
    { instrument: 'Gold (XAU/USD)', standard: '0.25', pro: '0.18', ecn: '0.10' },
    { instrument: 'Silver (XAG/USD)', standard: '0.02', pro: '0.015', ecn: '0.01' },
    { instrument: 'WTI Crude Oil', standard: '0.03', pro: '0.025', ecn: '0.02' },
    { instrument: 'Brent Crude Oil', standard: '0.03', pro: '0.025', ecn: '0.02' },
    { instrument: 'Natural Gas', standard: '0.002', pro: '0.0015', ecn: '0.001' },
    { instrument: 'Copper', standard: '0.002', pro: '0.0015', ecn: '0.001' },
  ],
  Crypto: [
    { instrument: 'Bitcoin (BTC/USD)', standard: '30.0', pro: '20.0', ecn: '—' },
    { instrument: 'Ethereum (ETH/USD)', standard: '2.5', pro: '1.8', ecn: '—' },
    { instrument: 'Ripple (XRP/USD)', standard: '0.0003', pro: '0.0002', ecn: '—' },
    { instrument: 'Solana (SOL/USD)', standard: '0.5', pro: '0.35', ecn: '—' },
    { instrument: 'Dogecoin (DOGE/USD)', standard: '0.0005', pro: '0.0004', ecn: '—' },
  ],
};

const COMMISSIONS = [
  { account: 'Standard', spread: 'From 1.0 pip', commission: '$0 per lot', total: 'Spread only', best: 'Beginners' },
  { account: 'Pro', spread: 'From 0.6 pip', commission: '$3.50 per lot', total: 'Tighter spread + commission', best: 'Active traders' },
  { account: 'ECN', spread: 'From 0.0 pip', commission: '$7.00 per lot', total: 'Raw spread + commission', best: 'Scalpers / algos' },
];

const SWAPS = [
  { pair: 'EUR/USD', long: '-0.62', short: '+0.18', triple: 'Wednesday' },
  { pair: 'GBP/USD', long: '-0.45', short: '+0.12', triple: 'Wednesday' },
  { pair: 'USD/JPY', long: '+0.35', short: '-0.82', triple: 'Wednesday' },
  { pair: 'AUD/USD', long: '-0.38', short: '+0.08', triple: 'Wednesday' },
  { pair: 'XAU/USD', long: '-2.10', short: '+0.85', triple: 'Wednesday' },
  { pair: 'BTC/USD', long: '-15.00', short: '+5.00', triple: 'Friday' },
];

const FAQ = [
  { q: 'What is a spread?', a: 'The spread is the difference between the bid (sell) and ask (buy) price of an instrument. It is the primary cost of trading and is measured in pips. We display spreads as "from" values because they vary with market liquidity and volatility.' },
  { q: 'Are there any deposit or withdrawal fees?', a: 'AxiTrades does not charge deposit or withdrawal fees. However, your bank or payment provider may apply their own charges, and crypto withdrawals incur the relevant network fee.' },
  { q: 'What are swaps / overnight fees?', a: 'Swaps (rollover fees) are charged when you hold a position open past the daily rollover time (typically 22:00 GMT). They reflect the interest rate differential between the two currencies. Triple swap applies on Wednesday (or Friday for crypto) to account for the weekend.' },
  { q: 'Is there an inactivity fee?', a: 'No inactivity fees. Your account remains open without charge regardless of trading activity.' },
  { q: 'How is commission calculated?', a: 'Commission is charged per standard lot (100,000 units) traded, per side (open and close). For example, a $3.50/lot commission means $3.50 when you open and $3.50 when you close a 1-lot position.' },
  { q: 'Do you charge for VPS or market data?', a: 'VPS hosting and advanced market data tools may carry separate fees. Autochartist and the economic calendar are free for all account holders.' },
];

export default function FeesAndCharges({ showToast, setView }: FeesProps) {
  void showToast;
  const [activeTab, setActiveTab] = useState('Forex');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const tabs = Object.keys(SPREAD_TABLES);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
            <DollarSign className="w-3.5 h-3.5" /> Fees & Charges
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Transparent <span className="text-[#E61C3F]">Pricing</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            No hidden fees, no surprises. Every spread, commission and swap is published up front so you know exactly what you pay.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => setView('account_types')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
              Open an Account
            </button>
            <button onClick={() => setView('assets')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
              <TrendingUp className="w-4 h-4" /> View Markets
            </button>
          </div>
        </div>
      </section>

      {/* Spread tables */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Spreads</h2>
          <p className="text-sm text-slate-500 font-medium mb-6">Typical spreads in pips. Values are indicative and vary with market conditions.</p>
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeTab === t ? 'bg-[#E61C3F] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Instrument</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Standard</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Pro</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">ECN</th>
                </tr>
              </thead>
              <tbody>
                {SPREAD_TABLES[activeTab].map(row => (
                  <tr key={row.instrument} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 text-sm font-bold text-slate-900">{row.instrument}</td>
                    <td className="text-center px-5 py-3 text-sm font-mono text-slate-700">{row.standard}</td>
                    <td className="text-center px-5 py-3 text-sm font-mono text-slate-700">{row.pro}</td>
                    <td className="text-center px-5 py-3 text-sm font-mono text-slate-700">{row.ecn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">Spreads are variable and may widen during news events or low liquidity. ECN accounts are not available for crypto.</p>
        </div>
      </section>

      {/* Commission breakdown */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Commissions</h2>
          <p className="text-sm text-slate-500 font-medium mb-6">Commission is charged per standard lot (100,000 units), per side.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COMMISSIONS.map(c => (
              <div key={c.account} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3">
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{c.account}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500 font-medium">Spread</span><span className="font-mono font-bold text-slate-900">{c.spread}</span></div>
                  <div className="flex justify-between"><span className="text-slate-500 font-medium">Commission</span><span className="font-mono font-bold text-slate-900">{c.commission}</span></div>
                  <div className="flex justify-between border-t border-slate-200 pt-2"><span className="text-slate-700 font-bold">Cost model</span><span className="font-bold text-[#E61C3F]">{c.total}</span></div>
                </div>
                <p className="text-xs text-slate-400 font-medium">Best for: {c.best}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 bg-slate-50 rounded-2xl border border-slate-200 p-5">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-3 flex items-center gap-2"><Info className="w-4 h-4 text-[#E61C3F]" /> Commission notes</h3>
            <ul className="text-xs text-slate-600 font-medium space-y-1.5 list-disc list-inside">
              <li>Commission is charged on both opening and closing of a position.</li>
              <li>Forex and metals: $3.50/lot (Pro) and $7.00/lot (ECN) per side.</li>
              <li>Indices and commodities on Pro/ECN may carry reduced or zero commission — see instrument specs.</li>
              <li>No commission on Standard accounts; costs are built into the spread.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Swaps */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Swaps (Overnight Financing)</h2>
          <p className="text-sm text-slate-500 font-medium mb-6">Charged when a position is held past the daily rollover (22:00 GMT). Triple swap applies on Wednesday (Friday for crypto).</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Instrument</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Long (buy)</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Short (sell)</th>
                  <th className="text-center px-5 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Triple swap day</th>
                </tr>
              </thead>
              <tbody>
                {SWAPS.map(s => (
                  <tr key={s.pair} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 text-sm font-bold text-slate-900">{s.pair}</td>
                    <td className={`text-center px-5 py-3 text-sm font-mono ${parseFloat(s.long) >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{s.long}</td>
                    <td className={`text-center px-5 py-3 text-sm font-mono ${parseFloat(s.short) >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{s.short}</td>
                    <td className="text-center px-5 py-3 text-sm text-slate-600 font-medium">{s.triple}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">Swap rates are indicative and subject to change with underlying interest rates. Swap-free (Islamic) accounts are available on request.</p>
        </div>
      </section>

      {/* Other fees */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6">Other Fees</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Deposits', fee: 'Free', desc: 'No deposit fees on any method. Your payment provider may charge independently.' },
              { title: 'Withdrawals', fee: 'Free', desc: 'No withdrawal fees. Crypto withdrawals incur the relevant network fee only.' },
              { title: 'Inactivity', fee: 'None', desc: 'No inactivity fees. Your account stays open without charge.' },
              { title: 'Currency conversion', fee: '0.5%', desc: 'Applied when your account currency differs from the instrument currency.' },
              { title: 'VPS hosting', fee: 'From $10/mo', desc: 'Optional virtual private server for uninterrupted EA trading.' },
              { title: 'Market data', fee: 'Free', desc: 'Real-time quotes and charts included on all accounts.' },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 flex items-center justify-center text-[#E61C3F] shrink-0">
                  <Percent className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">{f.title}</h3>
                    <span className="text-sm font-mono font-bold text-emerald-600">{f.fee}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-1">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left">
                  <span className="text-sm font-bold text-slate-900">{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-slate-600 font-medium leading-relaxed">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-3">Ready to trade with transparent pricing?</h2>
          <p className="text-slate-300 text-sm font-medium mb-6">Open an account in minutes and access 200+ instruments.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => setView('account_types')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">Open an Account</button>
            <button onClick={() => setView('assets')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">View Markets</button>
          </div>
          <p className="text-[11px] text-slate-500 mt-6">Trading involves risk. You may lose more than your initial investment.</p>
        </div>
      </section>
    </div>
  );
}
