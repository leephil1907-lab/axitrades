import { useState } from 'react';
import { Calendar, Calculator, Newspaper, BarChart3, Zap, ChevronRight, Filter } from 'lucide-react';

interface Props { setView: (v: string) => void; showToast: (msg: string, type: 'success' | 'error' | 'info') => void; }

const ECON_EVENTS = [
  { time: '08:30', currency: 'USD', event: 'Non-Farm Payrolls', impact: 'High', forecast: '180K', previous: '175K' },
  { time: '10:00', currency: 'EUR', event: 'ECB Interest Rate Decision', impact: 'High', forecast: '4.50%', previous: '4.50%' },
  { time: '12:30', currency: 'GBP', event: 'GDP Growth Rate (QoQ)', impact: 'Medium', forecast: '0.3%', previous: '0.1%' },
  { time: '14:00', currency: 'USD', event: 'Fed Chair Speech', impact: 'High', forecast: '-', previous: '-' },
  { time: '15:30', currency: 'JPY', event: 'Tokyo CPI (YoY)', impact: 'Medium', forecast: '2.8%', previous: '2.6%' },
  { time: '18:00', currency: 'AUD', event: 'RBA Meeting Minutes', impact: 'Low', forecast: '-', previous: '-' },
];

const NEWS = [
  { title: 'Gold retreats from record highs as USD strengthens', time: '2h ago', category: 'Commodities' },
  { title: 'Bitcoin holds above $68K amid ETF inflows', time: '3h ago', category: 'Crypto' },
  { title: 'EUR/USD slips ahead of ECB decision', time: '4h ago', category: 'Forex' },
  { title: 'Nasdaq futures rise on tech earnings beat', time: '5h ago', category: 'Indices' },
  { title: 'Oil prices climb on Middle East tensions', time: '6h ago', category: 'Commodities' },
];

export default function TradingTools({ setView, showToast }: Props) {
  const [activeTab, setActiveTab] = useState<'calendar' | 'calculators' | 'news' | 'signals'>('calendar');
  const [calcType, setCalcType] = useState<'pip' | 'margin' | 'profit'>('pip');
  const [lotSize, setLotSize] = useState('1');
  const [pipValue, setPipValue] = useState('10');
  const [price, setPrice] = useState('1.0850');
  const [leverage, setLeverage] = useState('30');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const lots = parseFloat(lotSize) || 0;
    const pv = parseFloat(pipValue) || 0;
    const pr = parseFloat(price) || 0;
    const lev = parseFloat(leverage) || 1;
    let res = '';
    if (calcType === 'pip') res = `Pip value: $${(lots * pv).toFixed(2)} per pip`;
    else if (calcType === 'margin') res = `Required margin: $${((lots * 100000 * pr) / lev).toFixed(2)}`;
    else res = `Profit/Loss: $${(lots * pv * 50).toFixed(2)} (50 pips)`;
    setResult(res);
    showToast('Calculation complete', 'success');
  };

  const tabs = [
    { key: 'calendar' as const, label: 'Economic Calendar', icon: <Calendar className="w-4 h-4" /> },
    { key: 'calculators' as const, label: 'Calculators', icon: <Calculator className="w-4 h-4" /> },
    { key: 'news' as const, label: 'Market News', icon: <Newspaper className="w-4 h-4" /> },
    { key: 'signals' as const, label: 'Trading Signals', icon: <Zap className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-4">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// TRADING TOOLS
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4">
              Sharpen your edge<br />
              <span className="text-[#E61C3F]">with pro tools.</span>
            </h1>
            <p className="text-base text-slate-300 font-medium mb-6 max-w-xl">
              Economic calendar, calculators, market news and signals to power your trading decisions.
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <BarChart3 className="w-4 h-4" /><span>Tools</span><ChevronRight className="w-3 h-3" /><span className="text-[#E61C3F]">Trading Tools</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Trading Tools</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Economic calendar, calculators, market news and signals to sharpen your edge.</p>
        </div>

        <div className="flex gap-1 mb-6 bg-white rounded-xl border border-slate-200 p-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === t.key ? 'bg-[#E61C3F] text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'calendar' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Economic Calendar — Today</h3>
              <button className="flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900"><Filter className="w-3.5 h-3.5" /> Filter</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Time</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Currency</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Event</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Impact</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Forecast</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Previous</th>
                  </tr>
                </thead>
                <tbody>
                  {ECON_EVENTS.map((e, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{e.time}</td>
                      <td className="px-4 py-3 text-sm font-bold text-slate-900">{e.currency}</td>
                      <td className="px-4 py-3 text-sm font-medium text-slate-700">{e.event}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${e.impact === 'High' ? 'bg-red-100 text-red-700' : e.impact === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>{e.impact}</span>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{e.forecast}</td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{e.previous}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'calculators' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Trading Calculators</h3>
              <div className="flex gap-2">
                {(['pip','margin','profit'] as const).map(c => (
                  <button key={c} onClick={() => setCalcType(c)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${calcType === c ? 'bg-[#E61C3F] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                    {c === 'pip' ? 'Pip Value' : c === 'margin' ? 'Margin' : 'Profit/Loss'}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Lot Size</label>
                  <input value={lotSize} onChange={e => setLotSize(e.target.value)} className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Pip Value ($)</label>
                  <input value={pipValue} onChange={e => setPipValue(e.target.value)} className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Price</label>
                  <input value={price} onChange={e => setPrice(e.target.value)} className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Leverage</label>
                  <input value={leverage} onChange={e => setLeverage(e.target.value)} className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none" />
                </div>
              </div>
              <button onClick={calculate} className="w-full py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">Calculate</button>
              {result && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm font-bold text-emerald-700 font-mono">{result}</p>
                </div>
              )}
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Quick Reference</h3>
              <div className="space-y-3">
                {[
                  { label: 'Standard Lot', value: '100,000 units' },
                  { label: 'Mini Lot', value: '10,000 units' },
                  { label: 'Micro Lot', value: '1,000 units' },
                  { label: 'Pip (FX)', value: '0.0001' },
                  { label: 'Pip (JPY pairs)', value: '0.01' },
                ].map(r => (
                  <div key={r.label} className="flex justify-between text-sm border-b border-slate-100 pb-2">
                    <span className="text-slate-500 font-medium">{r.label}</span>
                    <span className="font-bold text-slate-900 font-mono">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="space-y-3">
            {NEWS.map((n, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center justify-between hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 flex items-center justify-center shrink-0">
                    <Newspaper className="w-5 h-5 text-[#E61C3F]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{n.title}</p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{n.category} • {n.time}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'signals' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { symbol: 'XAUUSD', signal: 'Buy', strength: 'Strong', price: '2345.80' },
              { symbol: 'EURUSD', signal: 'Sell', strength: 'Moderate', price: '1.0845' },
              { symbol: 'BTCUSD', signal: 'Buy', strength: 'Strong', price: '68420' },
              { symbol: 'GBPUSD', signal: 'Hold', strength: 'Weak', price: '1.2710' },
              { symbol: 'US30', signal: 'Buy', strength: 'Moderate', price: '39850' },
              { symbol: 'USDJPY', signal: 'Sell', strength: 'Strong', price: '155.20' },
            ].map(s => (
              <div key={s.symbol} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-black text-slate-900 font-mono">{s.symbol}</span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${s.signal === 'Buy' ? 'bg-emerald-100 text-emerald-700' : s.signal === 'Sell' ? 'bg-red-100 text-red-700' : 'bg-slate-200 text-slate-600'}`}>{s.signal}</span>
                </div>
                <p className="text-2xl font-black text-slate-900 font-mono mb-1">{s.price}</p>
                <p className="text-xs text-slate-500 font-medium">Strength: {s.strength}</p>
                <button onClick={() => setView('assets')} className="mt-3 w-full py-2 rounded-xl text-xs font-bold text-[#E61C3F] border border-red-200 hover:bg-red-50 transition-colors">Trade Now</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );
}