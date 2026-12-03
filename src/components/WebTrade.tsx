import { useState } from 'react';
import { Globe, Monitor, Shield, Zap, BarChart3, TrendingUp, Clock, Play } from 'lucide-react';
import TradingViewChart from './TradingViewChart';
import MarketTicker from './MarketTicker';
import MarketOverview from './MarketOverview';

interface WebTradeProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  setView: (view: string) => void;
}

const FEATURES = [
  { icon: <Globe className="w-5 h-5" />, title: 'No Download', desc: 'Trade directly from your browser — no installation required' },
  { icon: <Zap className="w-5 h-5" />, title: 'Fast & Responsive', desc: 'Optimized for speed with real-time price updates' },
  { icon: <BarChart3 className="w-5 h-5" />, title: 'Advanced Charts', desc: 'Interactive charts with indicators and drawing tools' },
  { icon: <Shield className="w-5 h-5" />, title: 'Secure', desc: 'SSL encrypted connection with session management' },
  { icon: <TrendingUp className="w-5 h-5" />, title: 'Multi-Device', desc: 'Works on desktop, tablet, and mobile browsers' },
  { icon: <Clock className="w-5 h-5" />, title: '24/7 Access', desc: 'Trade anytime, anywhere with internet connection' },
];

const CHART_SYMBOLS = [
  { label: 'EUR/USD', value: 'FX:EURUSD' },
  { label: 'GBP/USD', value: 'FX:GBPUSD' },
  { label: 'USD/JPY', value: 'FX:USDJPY' },
  { label: 'AUD/USD', value: 'FX:AUDUSD' },
  { label: 'Gold', value: 'TVC:GOLD' },
  { label: 'Silver', value: 'TVC:SILVER' },
  { label: 'WTI Oil', value: 'TVC:USOIL' },
  { label: 'Bitcoin', value: 'BITSTAMP:BTCUSD' },
  { label: 'Ethereum', value: 'BITSTAMP:ETHUSD' },
  { label: 'US30', value: 'TVC:DJI' },
  { label: 'US500', value: 'TVC:SPX500' },
  { label: 'NAS100', value: 'TVC:NDQ' },
];

const INTERVALS = [
  { label: '1m', value: '1' },
  { label: '5m', value: '5' },
  { label: '15m', value: '15' },
  { label: '1H', value: '60' },
  { label: '4H', value: '240' },
  { label: '1D', value: 'D' },
];

export default function WebTrade({ showToast, setView }: WebTradeProps) {
  const [selectedSymbol, setSelectedSymbol] = useState('FX:EURUSD');
  const [selectedInterval, setSelectedInterval] = useState('15');
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunch = () => {
    setIsLaunching(true);
    showToast('WebTrader session started — live chart loaded below', 'success');
    setTimeout(() => setIsLaunching(false), 1200);
    const el = document.getElementById('webtrade-chart');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeLabel = CHART_SYMBOLS.find(s => s.value === selectedSymbol)?.label || selectedSymbol;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Live ticker tape */}
      <div className="bg-slate-900 py-2 px-2">
        <MarketTicker theme="dark" />
      </div>

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
            <Globe className="w-3.5 h-3.5" /> WebTrader
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Trade in Your <span className="text-[#E61C3F]">Browser</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            No downloads, no installations. Live prices, advanced charts and instant execution — all in your browser.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={handleLaunch} disabled={isLaunching} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30 disabled:opacity-50">
              {isLaunching ? 'Starting…' : <><Play className="w-4 h-4" /> Start Trading</>}
            </button>
            <button onClick={() => setView('mt5')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
              <Monitor className="w-4 h-4" /> Download MT5
            </button>
          </div>
        </div>
      </section>

      {/* Live chart */}
      <section id="webtrade-chart" className="py-10 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Live Market Chart</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">Real-time prices powered by TradingView · {activeLabel}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedSymbol}
                onChange={e => setSelectedSymbol(e.target.value)}
                className="px-3 py-2 rounded-xl text-sm font-bold bg-slate-50 border-2 border-slate-200 focus:border-[#E61C3F] outline-none"
              >
                {CHART_SYMBOLS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <div className="flex gap-1">
                {INTERVALS.map(iv => (
                  <button
                    key={iv.value}
                    onClick={() => setSelectedInterval(iv.value)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${selectedInterval === iv.value ? 'bg-[#E61C3F] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {iv.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <TradingViewChart
            symbol={selectedSymbol}
            interval={selectedInterval}
            height={560}
            theme="light"
            allowSymbolChange
          />

          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Instrument</p>
              <p className="font-mono font-bold text-slate-900 mt-1">{activeLabel}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Timeframe</p>
              <p className="font-mono font-bold text-slate-900 mt-1">{INTERVALS.find(i => i.value === selectedInterval)?.label}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Data Feed</p>
              <p className="font-mono font-bold text-emerald-600 mt-1">Live · TradingView</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</p>
              <p className="font-mono font-bold text-emerald-600 mt-1 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Connected</p>
            </div>
          </div>
        </div>
      </section>

      {/* Market overview */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-5">Market Overview</h2>
          <MarketOverview height={440} />
        </div>
      </section>

      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight text-center mb-8">Why WebTrader?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 flex items-center justify-center text-[#E61C3F]">
                  {f.icon}
                </div>
                <h3 className="font-black text-slate-900 text-sm uppercase tracking-tight">{f.title}</h3>
                <p className="text-xs text-slate-500 font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-4">System Requirements</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Browser</p>
                <p className="font-bold text-slate-900 mt-1">Chrome, Firefox, Safari, Edge</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Connection</p>
                <p className="font-bold text-slate-900 mt-1">Stable internet required</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Devices</p>
                <p className="font-bold text-slate-900 mt-1">Desktop, tablet, mobile</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button onClick={handleLaunch} className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">
                <Globe className="w-4 h-4 inline mr-1" /> Launch WebTrader
              </button>
              <button onClick={() => setView('mt5')} className="flex-1 py-3 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all">
                Download MT5 Instead
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
