import { useState } from 'react';
import { BookOpen, Play, FileText, GraduationCap, ChevronRight, Clock, Star, ArrowRight, Search, Filter, Video, Award } from 'lucide-react';

interface Props { setView: (v: string) => void; showToast: (msg: string, type: 'success' | 'error' | 'info') => void; }

const COURSES = [
  { title: 'Forex Trading Basics', level: 'Beginner', duration: '2h 30m', lessons: 12, rating: 4.8, category: 'Forex' },
  { title: 'Technical Analysis Masterclass', level: 'Intermediate', duration: '4h 15m', lessons: 24, rating: 4.9, category: 'Analysis' },
  { title: 'Risk Management Essentials', level: 'Beginner', duration: '1h 45m', lessons: 8, rating: 4.7, category: 'Risk' },
  { title: 'Crypto Trading Strategies', level: 'Advanced', duration: '3h 20m', lessons: 18, rating: 4.6, category: 'Crypto' },
  { title: 'Price Action Trading', level: 'Intermediate', duration: '2h 50m', lessons: 15, rating: 4.8, category: 'Analysis' },
  { title: 'Trading Psychology', level: 'All Levels', duration: '1h 30m', lessons: 10, rating: 4.9, category: 'Psychology' },
];

const ARTICLES = [
  { title: 'What is Leverage in Forex Trading?', read: '5 min read', category: 'Basics' },
  { title: 'How to Read Candlestick Charts', read: '8 min read', category: 'Analysis' },
  { title: 'Top 5 Risk Management Rules', read: '6 min read', category: 'Risk' },
  { title: 'Understanding Market Volatility', read: '7 min read', category: 'Markets' },
  { title: 'Day Trading vs Swing Trading', read: '10 min read', category: 'Strategy' },
  { title: 'Economic Indicators That Move Markets', read: '9 min read', category: 'Fundamentals' },
];

const VIDEOS = [
  { title: 'Introduction to CFD Trading', duration: '12:34', views: '45K' },
  { title: 'How to Use TradingView Charts', duration: '18:20', views: '32K' },
  { title: 'Setting Stop Loss and Take Profit', duration: '9:15', views: '28K' },
];

export default function Academy({ setView, showToast }: Props) {
  const [activeTab, setActiveTab] = useState<'courses' | 'articles' | 'videos' | 'webinars'>('courses');
  const [search, setSearch] = useState('');

  const tabs = [
    { key: 'courses' as const, label: 'Courses', icon: <GraduationCap className="w-4 h-4" /> },
    { key: 'articles' as const, label: 'Articles', icon: <FileText className="w-4 h-4" /> },
    { key: 'videos' as const, label: 'Video Tutorials', icon: <Video className="w-4 h-4" /> },
    { key: 'webinars' as const, label: 'Webinars', icon: <Play className="w-4 h-4" /> },
  ];

  const levelColor = (l: string) => l === 'Beginner' ? 'bg-emerald-100 text-emerald-700' : l === 'Intermediate' ? 'bg-amber-100 text-amber-700' : l === 'Advanced' ? 'bg-red-100 text-red-700' : 'bg-slate-200 text-slate-600';

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden axi-dark-rock text-white axi-cut-bottom pb-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-4">
              <span className="w-8 h-px bg-[#E61C3F]" /> /// ACADEMY
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4">
              Learn to trade<br />
              <span className="text-[#E61C3F]">with confidence.</span>
            </h1>
            <p className="text-base text-slate-300 font-medium mb-6 max-w-xl">
              Free courses, articles and videos to help you trade with confidence.
            </p>
          </div>
        </div>
      </section>
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4" /><span>Academy</span><ChevronRight className="w-3 h-3" /><span className="text-[#E61C3F]">Education</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">AxiTrades Academy</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Free courses, articles and videos to help you trade with confidence.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses, articles..." className="w-full pl-10 pr-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none transition-all" />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-slate-600 bg-white border-2 border-slate-200 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        <div className="flex gap-1 mb-6 bg-white rounded-xl border border-slate-200 p-1 overflow-x-auto">
          {tabs.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === t.key ? 'bg-[#E61C3F] text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.filter(c => c.title.toLowerCase().includes(search.toLowerCase())).map(c => (
              <div key={c.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${levelColor(c.level)}`}>{c.level}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.category}</span>
                </div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">{c.title}</h3>
                <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {c.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {c.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-500" /> {c.rating}</span>
                </div>
                <button onClick={() => showToast('Course started', 'success')} className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all flex items-center justify-center gap-2">
                  Start Course <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ARTICLES.filter(a => a.title.toLowerCase().includes(search.toLowerCase())).map(a => (
              <div key={a.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-all cursor-pointer">
                <div className="w-full h-28 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 mb-4 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
                <span className="text-[10px] font-bold text-[#E61C3F] uppercase tracking-wider">{a.category}</span>
                <h3 className="text-sm font-black text-slate-900 mt-1 mb-2 leading-snug">{a.title}</h3>
                <p className="text-xs text-slate-400 font-medium">{a.read}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEOS.map(v => (
              <div key={v.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition-all">
                <div className="relative w-full h-40 bg-slate-900 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white/80" />
                  <span className="absolute bottom-2 right-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded">{v.duration}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-black text-slate-900 mb-1">{v.title}</h3>
                  <p className="text-xs text-slate-400 font-medium">{v.views} views</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'webinars' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center">
            <Award className="w-12 h-12 text-[#E61C3F] mx-auto mb-4" />
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">Upcoming Webinars</h3>
            <p className="text-sm text-slate-500 font-medium mb-6">Join live sessions with our trading experts. New webinars added weekly.</p>
            <button onClick={() => showToast('Webinar registration coming soon', 'info')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">View Schedule</button>
          </div>
        )}

        {/* Featured banner */}
        <div className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight mb-1">Start your trading journey today</h3>
            <p className="text-slate-300 text-sm font-medium">Open a free demo account and practice with virtual funds.</p>
          </div>
          <button onClick={() => setView('assets')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shrink-0">Open Demo Account</button>
        </div>
      </div>
    </div>
    </div>
  );
}