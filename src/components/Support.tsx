import { useState } from 'react';
import { HelpCircle, MessageCircle, Mail, Phone, ChevronRight, Search, Send } from 'lucide-react';

interface Props { setView?: (v: string) => void; showToast: (msg: string, type: 'success' | 'error' | 'info') => void; }

const FAQS = [
  { q: 'How do I open a trading account?', a: 'Click "Open Account" and complete the registration form. Verification takes minutes.' },
  { q: 'What is the minimum deposit?', a: 'Minimum deposit is $50 for Standard accounts.' },
  { q: 'How do I deposit funds?', a: 'Go to Funds → Deposit and choose your preferred payment method.' },
  { q: 'How long do withdrawals take?', a: 'Withdrawals are processed within 1-3 business days.' },
  { q: 'Is my money safe?', a: 'Funds are held in segregated accounts with top-tier banks.' },
  { q: 'What platforms are available?', a: 'MetaTrader 4, MetaTrader 5, WebTrader and the Axi Trading App.' },
];

export default function Support({ showToast }: Props) {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [msg, setMsg] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <HelpCircle className="w-4 h-4" /><span>Support</span><ChevronRight className="w-3 h-3" /><span className="text-[#E61C3F]">Help Centre</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Help Centre</h1>
          <p className="text-sm text-slate-500 font-medium mt-1">Find answers or contact our support team 24/5.</p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search help articles..." className="w-full pl-12 pr-4 py-4 text-sm font-medium bg-white border-2 border-slate-200 rounded-2xl focus:border-[#E61C3F] outline-none transition-all shadow-sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { icon: <MessageCircle className="w-6 h-6" />, title: 'Live Chat', desc: 'Chat with our team 24/5' },
            { icon: <Mail className="w-6 h-6" />, title: 'Email', desc: 'support@axitrades.com' },
            { icon: <Phone className="w-6 h-6" />, title: 'Phone', desc: '+1 (800) 123-4567' },
          ].map(c => (
            <div key={c.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-center hover:shadow-md transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center mx-auto mb-3">{c.icon}</div>
              <h3 className="font-black text-slate-900 uppercase tracking-tight text-sm mb-1">{c.title}</h3>
              <p className="text-xs text-slate-500 font-medium">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-4">Frequently Asked Questions</h3>
          <div className="space-y-2">
            {FAQS.filter(f => f.q.toLowerCase().includes(search.toLowerCase())).map((f, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left">
                  <span className="text-sm font-bold text-slate-900">{f.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-sm text-slate-500 font-medium">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-4">Send us a message</h3>
          <div className="space-y-3">
            <input placeholder="Your email" className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none" />
            <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={4} placeholder="How can we help?" className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] outline-none resize-none" />
            <button onClick={() => { showToast('Message sent', 'success'); setMsg(''); }} className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}