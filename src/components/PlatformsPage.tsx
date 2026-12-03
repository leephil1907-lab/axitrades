import { Monitor, Smartphone, Globe, ArrowRight } from 'lucide-react';

interface Props { setView: (v: string) => void; }

const PLATFORMS = [
  { title: 'The Axi Trading App', desc: 'Powerful app and web interface in perfect harmony. Monitor positions in real time, access live market analysis and manage trades all in one place.', features: ['Live analysis', 'Portfolio view', 'TradingView charts', 'Mobile'], cta: 'Download now', view: 'webtrade' },
  { title: 'MetaTrader 4', desc: 'Trade with confidence using the classic, reliable features. Take full advantage of Autochartist and access WebTrader directly from your browser.', features: ['Copy trading available', 'Autochartist', 'Expert Advisors'], cta: 'Download MT4', view: 'mt4' },
  { title: 'MetaTrader 5', desc: 'Go beyond the standard and elevate your strategy. Unlock advanced multi-asset charting, develop algorithmic strategies with EAs, and use custom indicators.', features: ['Copy trading available', 'Autochartist', 'Multi-asset'], cta: 'Download MT5', view: 'mt5' },
  { title: 'WebTrader', desc: 'Trade directly from your browser with no download required. Full MT4/MT5 functionality in a web interface.', features: ['No download', 'Cloud sync', 'Full charting'], cta: 'Launch WebTrader', view: 'webtrade' },
];

export default function PlatformsPage({ setView }: Props) {
  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// AXI TRADING PLATFORMS</div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">Choose your platform.</h1>
          <p className="text-slate-300 font-medium max-w-2xl">The Axi app, MT4, MT5 or Copy Trading. Your trading style deserves the right platform.</p>
        </div>
      </section>
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLATFORMS.map(p => (
            <div key={p.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center">
                  {p.view === 'webtrade' ? <Globe className="w-6 h-6" /> : p.view === 'mt4' || p.view === 'mt5' ? <Monitor className="w-6 h-6" /> : <Smartphone className="w-6 h-6" />}
                </div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">{p.title}</h2>
              </div>
              <p className="text-sm text-slate-500 font-medium mb-4">{p.desc}</p>
              <ul className="space-y-1 mb-5">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs font-bold text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E61C3F]" /> {f}
                  </li>
                ))}
              </ul>
              <button onClick={() => setView(p.view)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
                {p.cta} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
