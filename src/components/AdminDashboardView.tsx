import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, DollarSign, Settings, Save, RefreshCw, CheckCircle2, AlertCircle, Users, TrendingUp, Bitcoin } from 'lucide-react';

interface AdminDashboardProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function AdminDashboardView({ showToast }: AdminDashboardProps) {
  const [btcWalletAddress, setBtcWalletAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deposits, setDeposits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/config/wallet')
      .then(r => r.json())
      .then(d => { if (d?.btcWalletAddress) setBtcWalletAddress(d.btcWalletAddress); })
      .catch(() => {});
    fetch('/api/deposits')
      .then(r => r.json())
      .then(d => { if (Array.isArray(d)) setDeposits(d); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSaveWallet = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/config/wallet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ btcWalletAddress }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');
      setSaved(true);
      showToast('Wallet address saved successfully', 'success');
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      showToast(err?.message || 'Failed to save wallet address', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/deposits');
      const data = await res.json();
      if (Array.isArray(data)) setDeposits(data);
    } catch {
      showToast('Failed to load deposits', 'error');
    } finally {
      setLoading(false);
    }
  };

  const totalDeposits = deposits.reduce((sum, d) => sum + (d.amount || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Admin</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#E61C3F]">Dashboard</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
            Admin Dashboard
          </h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Deposits</p>
                <p className="text-xl font-mono font-black text-slate-900">${totalDeposits.toLocaleString()}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Deposits Count</p>
                <p className="text-xl font-mono font-black text-slate-900">{deposits.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Avg Deposit</p>
                <p className="text-xl font-mono font-black text-slate-900">
                  ${deposits.length ? (totalDeposits / deposits.length).toFixed(0) : 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Wallet settings */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#E61C3F]/10 text-[#E61C3F] flex items-center justify-center">
              <Bitcoin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Bitcoin Wallet Configuration</h2>
              <p className="text-xs text-slate-500 font-medium">Set the BTC deposit address shown to users.</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={btcWalletAddress}
              onChange={e => setBtcWalletAddress(e.target.value)}
              placeholder="bc1q..."
              className="flex-1 px-4 py-3 text-sm font-mono font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all"
            />
            <button
              onClick={handleSaveWallet}
              disabled={saving}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 disabled:opacity-70 transition-all flex items-center gap-2 shadow-lg shadow-red-500/20"
            >
              {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {saved ? 'Saved' : 'Save Address'}
            </button>
          </div>
        </div>

        {/* Deposits table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-200">
            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Recent Deposits</h2>
            <button onClick={handleRefresh} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Reference</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Account</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Method</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400 text-sm font-medium">Loading deposits...</td>
                  </tr>
                ) : deposits.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400 text-sm font-medium">No deposits yet.</td>
                  </tr>
                ) : (
                  deposits.map((d, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">{d.reference}</td>
                      <td className="px-4 py-3 text-sm font-mono text-slate-600">{d.accountNumber}</td>
                      <td className="px-4 py-3 text-sm text-slate-600">{d.method}</td>
                      <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">${d.amount?.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${d.status === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                          {d.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-500">{new Date(d.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}