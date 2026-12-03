import { useState } from 'react';
import { Star, ArrowRight, Search, Zap, Shield, Globe, BarChart3 } from 'lucide-react';

interface Market {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  category: 'forex' | 'indices' | 'commodities' | 'crypto' | 'stocks' | 'etfs';
  spread: string;
  leverage: string;
  icon: string;
}

const MARKETS: Market[] = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', price: 1.08542, changePercent: 0.21, category: 'forex', spread: '0.0 pips', leverage: '1:30', icon: '🇪🇺' },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', price: 1.27341, changePercent: -0.12, category: 'forex', spread: '0.6 pips', leverage: '1:30', icon: '🇬🇧' },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', price: 155.842, changePercent: 0.22, category: 'forex', spread: '0.7 pips', leverage: '1:30', icon: '🇯🇵' },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', price: 0.65234, changePercent: 0.14, category: 'forex', spread: '0.6 pips', leverage: '1:30', icon: '🇦🇺' },
  { symbol: 'US500', name: 'S&P 500', price: 5234.18, changePercent: 0.36, category: 'indices', spread: '0.4 pts', leverage: '1:20', icon: '🇺🇸' },
  { symbol: 'US30', name: 'Dow Jones 30', price: 39842.50, changePercent: 0.31, category: 'indices', spread: '1.5 pts', leverage: '1:20', icon: '🇺🇸' },
  { symbol: 'NAS100', name: 'NASDAQ 100', price: 18542.30, changePercent: -0.23, category: 'indices', spread: '1.0 pts', leverage: '1:20', icon: '🇺🇸' },
  { symbol: 'GER40', name: 'DAX 40', price: 18234.70, changePercent: 0.49, category: 'indices', spread: '1.2 pts', leverage: '1:20', icon: '🇩🇪' },
  { symbol: 'XAU/USD', name: 'Gold', price: 2342.50, changePercent: 0.35, category: 'commodities', spread: '16 cts', leverage: '1:20', icon: '🥇' },
  { symbol: 'WTI', name: 'Crude Oil WTI', price: 78.92, changePercent: 1.58, category: 'commodities', spread: '3 cts', leverage: '1:10', icon: '🛢️' },
  { symbol: 'BRENT', name: 'Brent Crude Oil', price: 82.45, changePercent: 1.29, category: 'commodities', spread: '3 cts', leverage: '1:10', icon: '🛢️' },
  { symbol: 'BTC/USD', name: 'Bitcoin', price: 67842.50, changePercent: 1.86, category: 'crypto', spread: '$12', leverage: '1:2', icon: '₿' },
  { symbol: 'ETH/USD', name: 'Ethereum', price: 3542.18, changePercent: 2.59, category: 'crypto', spread: '$1.25', leverage: '1:2', icon: 'Ξ' },
  { symbol: 'SOL/USD', name: 'Solana', price: 162.45, changePercent: 5.34, category: 'crypto', spread: '$0.50', leverage: '1:2', icon: '◎' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 189.42, changePercent: 1.25, category: 'stocks', spread: '2 cts', leverage: '1:5', icon: '🍎' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.18, changePercent: -2.29, category: 'stocks', spread: '3 cts', leverage: '1:5', icon: '⚡' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.34, changePercent: 1.44, category: 'stocks', spread: '5 cts', leverage: '1:5', icon: '🟢' },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 524.18, changePercent: 0.34, category: 'etfs', spread: '2 cts', leverage: '1:5', icon: '📊' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 445.23, changePercent: 0.41, category: 'etfs', spread: '2 cts', leverage: '1:5', icon: '📊' },
];

const CATEGORIES = [
  { key: 'all', label: 'All Markets', count: MARKETS.length },
  { key: 'forex', label: 'Forex', count: MARKETS.filter(m => m.category === 'forex').length },
  { key: 'indices', label: 'Indices', count: MARKETS.filter(m => m.category === 'indices').length },
  { key: 'commodities', label: 'Commodities', count: MARKETS.filter(m => m.category === 'commodities').length },
  { key: 'crypto', label: 'Crypto', count: MARKETS.filter(m => m.category === 'crypto').length },
  { key: 'stocks', label: 'Shares', count: MARKETS.filter(m => m.category === 'stocks').length },
  { key: 'etfs', label: 'ETFs', count: MARKETS.filter(m => m.category === 'etfs').length },
];

const FEATURES = [
  { icon: <Zap className="w-5 h-5" />, title: 'Razor-sharp spreads', desc: 'Spreads as low as 0.0 pips on EUR/USD with our Pro account.' },
  { icon: <Shield className="w-5 h-5" />, title: 'Top liquidity providers', desc: '20+ tier-1 liquidity providers for deep, reliable markets.' },
  { icon: <Globe className="w-5 h-5" />, title: '650+ instruments', desc: 'Forex, indices, shares, commodities, crypto and ETFs in one account.' },
  { icon: <BarChart3 className="w-5 h-5" />, title: '24/7 crypto markets', desc: 'Trade perpetual futures on crypto around the clock.' },
];

interface Props {
  setView: (v: string) => void;
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  openSignUp?: () => void;
}

export default function MarketsPage({ setView, showToast, openSignUp }: Props) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set(['EUR/USD', 'BTC/USD', 'XAU/USD']));

  const filtered = MARKETS.filter(m => {
    const catOk = activeCategory === 'all' || m.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const searchOk = !q || m.symbol.toLowerCase().includes(q) || m.name.toLowerCase().includes(q);
    return catOk && searchOk;
  });

  const toggleFav = (s: string) => {
    setFavorites(prev => {
      const n = new Set(prev);
      if (n.has(s)) n.delete(s); else n.add(s);
      return n;
    });
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-6">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// MARKETS
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none mb-6">
              Trade CFDs, Crypto Perpetuals and Spot.<br />
              <span className="text-[#E61C3F]">All in one account.</span>
            </h1>
            <p className="text-lg text-slate-300 font-medium mb-8 max-w-xl">
              650+ instruments across forex, indices, shares, commodities, crypto and ETFs. Razor-sharp spreads from 0.0 pips on EUR/USD.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={openSignUp} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/30">
                Open Account
              </button>
              <button onClick={() => setView('assets')} className="px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20">
                View live prices
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center shrink-0">{f.icon}</div>
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{f.title}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Markets table */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 items-center mb-6">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search markets..."
                className="w-full pl-10 pr-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex gap-1 overflow-x-auto pb-2 mb-6">
            {CATEGORIES.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${activeCategory === cat.key ? 'bg-[#E61C3F] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              >
                {cat.label} <span className="text-xs opacity-70">({cat.count})</span>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider w-8"></th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Market</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Change</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Spread</th>
                    <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Leverage</th>
                    <th className="text-right px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(m => (
                    <tr key={m.symbol} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3">
                        <button onClick={() => toggleFav(m.symbol)} className="text-slate-300 hover:text-amber-400 transition-colors">
                          <Star className={`w-4 h-4 ${favorites.has(m.symbol) ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{m.icon}</span>
                          <div>
                            <p className="text-sm font-bold text-slate-900 font-mono">{m.symbol}</p>
                            <p className="text-xs text-slate-500">{m.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">
                        {m.price > 100 ? m.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : m.price.toFixed(5)}
                      </td>
                      <td className={`px-4 py-3 text-sm font-mono font-bold ${m.changePercent >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                        {m.changePercent >= 0 ? '+' : ''}{m.changePercent.toFixed(2)}%
                      </td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{m.spread}</td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{m.leverage}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => { setView('assets'); showToast(`Trade ${m.symbol} opened`, 'success'); }} className="px-4 py-1.5 rounded-lg text-xs font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-colors">
                          Trade
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="p-12 text-center text-slate-400 text-sm font-medium">No markets match your search.</div>
            )}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-400 mb-4">CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.</p>
            <button onClick={() => setView('assets')} className="inline-flex items-center gap-2 text-sm font-bold text-[#E61C3F] hover:gap-3 transition-all">
              View live price board <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}