import { Handshake, Users, TrendingUp, ArrowRight } from 'lucide-react';

interface Props { setView?: (v: string) => void; openSignUp: () => void; }

export default function Partners({ openSignUp }: Props) {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-[#E61C3F] mb-2">/// PARTNERSHIP PROGRAMS</div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight mb-3">Partner with AxiTrades</h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">Join our partner programs and earn competitive commissions by referring traders.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { icon: <Handshake className="w-6 h-6" />, title: 'Introducing Broker', desc: 'Earn rebates on every trade your clients make. Flexible commission structures.' },
            { icon: <Users className="w-6 h-6" />, title: 'Affiliate Program', desc: 'Promote AxiTrades online and earn CPA or revenue share.' },
            { icon: <TrendingUp className="w-6 h-6" />, title: 'White Label', desc: 'Launch your own branded brokerage powered by AxiTrades infrastructure.' },
          ].map(p => (
            <div key={p.title} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center mb-4">{p.icon}</div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">{p.title}</h3>
              <p className="text-sm text-slate-500 font-medium mb-4">{p.desc}</p>
              <button onClick={openSignUp} className="flex items-center gap-2 text-sm font-bold text-[#E61C3F] hover:gap-3 transition-all">Learn more <ArrowRight className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
        <div className="bg-slate-900 rounded-2xl p-8 text-white text-center">
          <h3 className="text-xl font-black uppercase tracking-tight mb-2">Ready to partner?</h3>
          <p className="text-slate-300 text-sm font-medium mb-5">Contact our partnership team to get started.</p>
          <button onClick={openSignUp} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all">Become a Partner</button>
        </div>
      </div>
    </div>
  );
}