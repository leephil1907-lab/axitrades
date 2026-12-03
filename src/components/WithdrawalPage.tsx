import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Wallet, Building2, Bitcoin, CheckCircle2, XCircle,
  ChevronRight, ChevronLeft, ArrowRight, ShieldCheck,
  DollarSign, AlertCircle, Copy, Check, Loader2, History, Send, Clock
} from 'lucide-react';

type Step = 'account' | 'method' | 'amount' | 'details' | 'confirm' | 'status';

interface TradingAccount {
  id: string;
  number: string;
  type: string;
  tier: string;
  currency: string;
  balance: number;
  leverage: string;
  platform: string;
}

interface WithdrawMethod {
  id: string;
  name: string;
  type: 'bank' | 'crypto' | 'ewallet';
  icon: React.ReactNode;
  processingTime: string;
  minWithdraw: number;
  maxWithdraw: number;
  fee: string;
  available: boolean;
}

interface WithdrawalRecord {
  ref: string;
  date: string;
  account: string;
  method: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
}

interface WithdrawalPageProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  displayCurrency?: string;
  formatCurrency?: (amount: number) => string;
  convertFromUSD?: (amount: number) => number;
}

const STEPS: { key: Step; label: string }[] = [
  { key: 'account', label: 'Account' },
  { key: 'method', label: 'Method' },
  { key: 'amount', label: 'Amount' },
  { key: 'details', label: 'Destination' },
  { key: 'confirm', label: 'Confirm' },
  { key: 'status', label: 'Status' },
];

function StepIndicator({ current }: { current: Step }) {
  const idx = STEPS.findIndex(s => s.key === current);
  return (
    <div className="flex items-center justify-between mb-8">
      {STEPS.map((s, i) => (
        <React.Fragment key={s.key}>
          <div className="flex flex-col items-center gap-1.5">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
              i < idx ? 'bg-emerald-500 text-white' : i === idx ? 'bg-[#E61C3F] text-white shadow-lg shadow-red-500/30' : 'bg-slate-200 text-slate-400'
            }`}>
              {i < idx ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${i <= idx ? 'text-slate-700' : 'text-slate-400'}`}>{s.label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mx-2 rounded-full transition-all duration-300 ${i < idx ? 'bg-emerald-500' : 'bg-slate-200'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// Wallet address validators
const WALLET_VALIDATORS: Record<string, { regex: RegExp; hint: string }> = {
  btc: { regex: /^(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,62}$/, hint: 'Bitcoin address (starts with 1, 3, or bc1)' },
  eth: { regex: /^0x[a-fA-F0-9]{40}$/, hint: 'Ethereum address (0x + 40 hex chars)' },
  trc20: { regex: /^T[a-zA-Z0-9]{33}$/, hint: 'TRON address (starts with T, 34 chars)' },
  erc20: { regex: /^0x[a-fA-F0-9]{40}$/, hint: 'Ethereum address (0x + 40 hex chars)' },
};

export default function WithdrawalPage({
  showToast,
  displayCurrency = 'USD',
  formatCurrency = (a) => `$${a.toLocaleString()}`,
  convertFromUSD = (a) => a,
}: WithdrawalPageProps) {
  const [step, setStep] = useState<Step>('account');
  const [view, setView] = useState<'request' | 'history'>('request');
  const [selectedAccount, setSelectedAccount] = useState<TradingAccount | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<WithdrawMethod | null>(null);
  const [amount, setAmount] = useState<string>('500');
  const [walletAddress, setWalletAddress] = useState('');
  const [walletType, setWalletType] = useState('btc');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [ewalletEmail, setEwalletEmail] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [withdrawStatus, setWithdrawStatus] = useState<'success' | 'failed' | null>(null);
  const [txReference, setTxReference] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);
  const [history, setHistory] = useState<WithdrawalRecord[]>([
    { ref: 'WTH-AB12CD', date: '2026-11-28', account: '60332182', method: 'Bank Transfer', amount: 1000, status: 'completed' },
    { ref: 'WTH-EF34GH', date: '2026-11-20', account: '60332195', method: 'USDT (TRC20)', amount: 500, status: 'processing' },
    { ref: 'WTH-IJ56KL', date: '2026-11-12', account: '60332182', method: 'Skrill', amount: 250, status: 'completed' },
  ]);

  const accounts: TradingAccount[] = [
    { id: '1', number: '60332182', type: 'Standard', tier: 'Live', currency: 'USD', balance: 1250.50, leverage: '1:500', platform: 'MT5' },
    { id: '2', number: '60332195', type: 'Pro', tier: 'Live', currency: 'USD', balance: 5000.00, leverage: '1:200', platform: 'MT4' },
    { id: '3', number: '60332210', type: 'Standard', tier: 'Demo', currency: 'USD', balance: 10000.00, leverage: '1:500', platform: 'MT5' },
  ];

  const withdrawMethods: WithdrawMethod[] = [
    { id: 'bank', name: 'Bank Transfer', type: 'bank', icon: <Building2 className="w-6 h-6" />, processingTime: '1-3 business days', minWithdraw: 100, maxWithdraw: 1000000, fee: 'Free', available: true },
    { id: 'crypto', name: 'Cryptocurrency', type: 'crypto', icon: <Bitcoin className="w-6 h-6" />, processingTime: 'Minutes', minWithdraw: 10, maxWithdraw: 100000, fee: 'Network fee', available: true },
    { id: 'skrill', name: 'Skrill', type: 'ewallet', icon: <Wallet className="w-6 h-6" />, processingTime: 'Instant', minWithdraw: 10, maxWithdraw: 50000, fee: 'Free', available: true },
    { id: 'neteller', name: 'Neteller', type: 'ewallet', icon: <Wallet className="w-6 h-6" />, processingTime: 'Instant', minWithdraw: 10, maxWithdraw: 50000, fee: 'Free', available: true },
    { id: 'paypal', name: 'PayPal', type: 'ewallet', icon: <Wallet className="w-6 h-6" />, processingTime: 'Instant', minWithdraw: 10, maxWithdraw: 25000, fee: 'Free', available: true },
  ];

  const amountNum = parseFloat(amount) || 0;
  const maxAllowed = selectedAccount ? selectedAccount.balance : 0;
  const isValidAmount = amountNum >= (selectedMethod?.minWithdraw || 0) && amountNum <= Math.min(selectedMethod?.maxWithdraw || Infinity, maxAllowed) && amountNum > 0;

  // Wallet validation
  const walletValid = (() => {
    if (selectedMethod?.type !== 'crypto') return true;
    const v = WALLET_VALIDATORS[walletType];
    if (!v) return false;
    return v.regex.test(walletAddress.trim());
  })();

  const goNext = () => {
    const order: Step[] = ['account', 'method', 'amount', 'details', 'confirm', 'status'];
    const idx = order.indexOf(step);
    if (idx < order.length - 1) setStep(order[idx + 1]);
  };
  const goBack = () => {
    const order: Step[] = ['account', 'method', 'amount', 'details', 'confirm', 'status'];
    const idx = order.indexOf(step);
    if (idx > 0) setStep(order[idx - 1]);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const ref = `WTH-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      setTxReference(ref);
      setWithdrawStatus('success');
      setHistory(prev => [{
        ref, date: new Date().toISOString().slice(0, 10),
        account: selectedAccount!.number,
        method: selectedMethod!.name,
        amount: amountNum,
        status: 'processing',
      }, ...prev]);
      showToast('Withdrawal request submitted', 'success');
    } catch {
      setWithdrawStatus('failed');
      showToast('Withdrawal failed. Please try again.', 'error');
    } finally {
      setIsProcessing(false);
      setStep('status');
    }
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(txReference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleReset = () => {
    setStep('account');
    setSelectedAccount(null);
    setSelectedMethod(null);
    setAmount('500');
    setWalletAddress('');
    setBankName('');
    setAccountNumber('');
    setSwiftCode('');
    setEwalletEmail('');
    setWithdrawStatus(null);
    setTxReference('');
  };

  const statusBadge = (s: WithdrawalRecord['status']) => {
    const map = {
      pending: 'bg-amber-100 text-amber-700',
      processing: 'bg-blue-100 text-blue-700',
      completed: 'bg-emerald-100 text-emerald-700',
      rejected: 'bg-red-100 text-red-700',
    };
    return <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${map[s]}`}>{s}</span>;
  };

  /* Render steps */
  const renderAccountStep = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Select Trading Account</h2>
      <p className="text-sm text-slate-500 font-medium">Choose the account to withdraw from.</p>
      <div className="grid gap-3">
        {accounts.map(acc => (
          <button key={acc.id} onClick={() => { setSelectedAccount(acc); goNext(); }}
            className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
              selectedAccount?.id === acc.id ? 'border-[#E61C3F] bg-red-50/50 shadow-lg shadow-red-500/10' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
            }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center"><Wallet className="w-6 h-6 text-slate-600" /></div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">#{acc.number}</span>
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${acc.tier === 'Live' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{acc.tier}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{acc.type} · {acc.platform} · {acc.leverage} · {acc.currency}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Available</p>
                <p className="font-mono font-black text-slate-900 text-lg">{formatCurrency(convertFromUSD(acc.balance))}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderMethodStep = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Withdrawal Method</h2>
      <p className="text-sm text-slate-500 font-medium">Choose where to send your funds.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {withdrawMethods.map(m => (
          <button key={m.id} disabled={!m.available} onClick={() => { setSelectedMethod(m); goNext(); }}
            className={`p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
              !m.available ? 'opacity-50 cursor-not-allowed border-slate-200 bg-slate-50' :
              selectedMethod?.id === m.id ? 'border-[#E61C3F] bg-red-50/50 shadow-lg shadow-red-500/10' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
            }`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">{m.icon}</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">{m.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{m.processingTime}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Min: {formatCurrency(m.minWithdraw)}</span>
              <span className="text-slate-500">Fee: {m.fee}</span>
            </div>
          </button>
        ))}
      </div>
      <button onClick={goBack} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors mt-4">
        <ChevronLeft className="w-4 h-4" /> Back
      </button>
    </div>
  );

  const renderAmountStep = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Withdrawal Amount</h2>
      <p className="text-sm text-slate-500 font-medium">
        Available: {formatCurrency(convertFromUSD(selectedAccount?.balance || 0))} · Min: {formatCurrency(selectedMethod?.minWithdraw || 0)}
      </p>
      <div className="flex flex-wrap gap-2">
        {[100, 250, 500, 1000].map(q => (
          <button key={q} onClick={() => setAmount(String(q))}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${amount === String(q) ? 'bg-[#E61C3F] text-white shadow-md shadow-red-500/20' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {formatCurrency(q)}
          </button>
        ))}
        <button onClick={() => setAmount(String(Math.floor(selectedAccount?.balance || 0)))}
          className="px-4 py-2 rounded-xl text-sm font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all">
          Max
        </button>
      </div>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><DollarSign className="w-5 h-5" /></div>
        <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount"
          className="w-full pl-12 pr-4 py-4 text-2xl font-mono font-black text-slate-900 bg-white border-2 border-slate-200 rounded-2xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all" />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">{displayCurrency}</span>
      </div>
      {!isValidAmount && amountNum > 0 && (
        <div className="flex items-center gap-2 text-red-600 text-sm font-bold">
          <AlertCircle className="w-4 h-4" />
          {amountNum > maxAllowed ? `Amount exceeds available balance (${formatCurrency(convertFromUSD(maxAllowed))})` : `Amount must be between ${formatCurrency(selectedMethod?.minWithdraw || 0)} and ${formatCurrency(selectedMethod?.maxWithdraw || 0)}`}
        </div>
      )}
      <div className="flex gap-3 mt-6">
        <button onClick={goBack} className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"><ChevronLeft className="w-4 h-4" /> Back</button>
        <button onClick={goNext} disabled={!isValidAmount}
          className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-500/20">
          Continue <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  const renderDetailsStep = () => {
    if (!selectedMethod) return null;
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Destination Details</h2>
        <p className="text-sm text-slate-500 font-medium">Where should we send your funds?</p>

        {selectedMethod.type === 'crypto' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Cryptocurrency</label>
              <select value={walletType} onChange={e => setWalletType(e.target.value)}
                className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all">
                <option value="btc">Bitcoin (BTC)</option>
                <option value="eth">Ethereum (ETH)</option>
                <option value="trc20">USDT (TRC20)</option>
                <option value="erc20">USDT (ERC20)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Destination Wallet Address</label>
              <input type="text" value={walletAddress} onChange={e => setWalletAddress(e.target.value.trim())}
                placeholder={WALLET_VALIDATORS[walletType]?.hint || 'Wallet address'}
                className={`w-full px-4 py-3 text-sm font-mono font-medium bg-white border-2 rounded-xl focus:ring-2 focus:ring-red-500/20 outline-none transition-all ${walletAddress && !walletValid ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:border-[#E61C3F]'}`} />
              {walletAddress && !walletValid && (
                <p className="text-xs text-red-600 font-bold mt-1.5 flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5" /> Invalid {WALLET_VALIDATORS[walletType]?.hint}</p>
              )}
              {walletAddress && walletValid && (
                <p className="text-xs text-emerald-600 font-bold mt-1.5 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Valid address</p>
              )}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-700 font-medium">
                  Double-check the address. Crypto withdrawals are irreversible once processed. Send only to a wallet you control.
                </p>
              </div>
            </div>
          </div>
        )}

        {selectedMethod.type === 'bank' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Bank Name</label>
              <input type="text" value={bankName} onChange={e => setBankName(e.target.value)} placeholder="Your bank name"
                className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Account Number / IBAN</label>
              <input type="text" value={accountNumber} onChange={e => setAccountNumber(e.target.value)} placeholder="Account number or IBAN"
                className="w-full px-4 py-3 text-sm font-mono font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">SWIFT / BIC Code</label>
              <input type="text" value={swiftCode} onChange={e => setSwiftCode(e.target.value.toUpperCase())} placeholder="SWIFT/BIC code"
                className="w-full px-4 py-3 text-sm font-mono font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all" />
            </div>
          </div>
        )}

        {selectedMethod.type === 'ewallet' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Account Email</label>
              <input type="email" value={ewalletEmail} onChange={e => setEwalletEmail(e.target.value)} placeholder="your@email.com"
                className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all" />
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <button onClick={goBack} className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"><ChevronLeft className="w-4 h-4" /> Back</button>
          <button onClick={goNext} disabled={selectedMethod?.type === 'crypto' && !walletValid}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-500/20">
            Review Withdrawal <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  const renderConfirmStep = () => (
    <div className="space-y-4">
      <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Confirm Withdrawal</h2>
      <p className="text-sm text-slate-500 font-medium">Review the details below before submitting.</p>
      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-3">
        <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Trading Account</span><span className="font-mono font-bold text-slate-900">#{selectedAccount?.number}</span></div>
        <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Method</span><span className="font-bold text-slate-900">{selectedMethod?.name}</span></div>
        <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Processing Time</span><span className="font-bold text-slate-900">{selectedMethod?.processingTime}</span></div>
        <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Fee</span><span className="font-bold text-emerald-600">{selectedMethod?.fee}</span></div>
        {selectedMethod?.type === 'crypto' && <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Destination</span><span className="font-mono text-xs text-slate-900 break-all max-w-[60%] text-right">{walletAddress}</span></div>}
        {selectedMethod?.type === 'bank' && <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Bank</span><span className="font-bold text-slate-900">{bankName} · {accountNumber}</span></div>}
        {selectedMethod?.type === 'ewallet' && <div className="flex justify-between text-sm"><span className="text-slate-500 font-medium">Email</span><span className="font-bold text-slate-900">{ewalletEmail}</span></div>}
        <div className="border-t border-slate-200 pt-3 flex justify-between">
          <span className="text-base font-black text-slate-900">Withdrawal Amount</span>
          <span className="text-xl font-mono font-black text-[#E61C3F]">{formatCurrency(amountNum)}</span>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
          <p className="text-xs text-blue-700 font-medium">Withdrawals are reviewed for security. Funds are sent to the destination you provided. Processing times vary by method.</p>
        </div>
      </div>
      <div className="flex gap-3 mt-6">
        <button onClick={goBack} className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors"><ChevronLeft className="w-4 h-4" /> Back</button>
        <button onClick={handleSubmit} disabled={isProcessing}
          className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg shadow-red-500/20">
          {isProcessing ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</> : <>Confirm Withdrawal <ArrowRight className="w-4 h-4" /></>}
        </button>
      </div>
    </div>
  );

  const renderStatusStep = () => (
    <div className="text-center space-y-6 py-8">
      {withdrawStatus === 'success' ? (
        <>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Withdrawal Requested</h2>
            <p className="text-sm text-slate-500 font-medium mt-2">{formatCurrency(amountNum)} withdrawal from account #{selectedAccount?.number} has been submitted.</p>
          </div>
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 max-w-sm mx-auto">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">Transaction Reference</p>
            <div className="flex items-center justify-center gap-2">
              <span className="font-mono font-bold text-slate-900">{txReference}</span>
              <button onClick={handleCopyRef} className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors">
                {copiedRef ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-400" />}
              </button>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={handleReset} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">New Withdrawal</button>
            <button onClick={() => setView('history')} className="px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all">View History</button>
          </div>
        </>
      ) : (
        <>
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }} className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center">
            <XCircle className="w-10 h-10 text-red-600" />
          </motion.div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Withdrawal Failed</h2>
            <p className="text-sm text-slate-500 font-medium mt-2">Something went wrong. Please check your details and try again.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => setStep('details')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">Try Again</button>
            <button onClick={handleReset} className="px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all">Start Over</button>
          </div>
        </>
      )}
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Withdrawal History</h2>
        <button onClick={() => { setView('request'); handleReset(); }} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-md shadow-red-500/20">
          <Send className="w-4 h-4" /> New Withdrawal
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Reference</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Account</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Method</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {history.map(h => (
                <tr key={h.ref} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">{h.ref}</td>
                  <td className="px-4 py-3 text-sm text-slate-500 font-medium">{h.date}</td>
                  <td className="px-4 py-3 text-sm font-mono text-slate-700">#{h.account}</td>
                  <td className="px-4 py-3 text-sm text-slate-700 font-medium">{h.method}</td>
                  <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">{formatCurrency(h.amount)}</td>
                  <td className="px-4 py-3">{statusBadge(h.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-400 font-medium justify-center">
        <Clock className="w-4 h-4" />
        <span>Processing times: Bank 1-3 business days · Crypto minutes · E-wallets instant</span>
      </div>
    </div>
  );

  /* ── Render ── */
  if (view === 'history') {
    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6 flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
            <Wallet className="w-4 h-4" /><span>Funds</span><ChevronRight className="w-3 h-3" /><span className="text-[#E61C3F]">Withdrawal History</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight mb-2">Withdraw Funds</h1>
          <p className="text-sm text-slate-500 font-medium mb-6">Track your withdrawal requests and their status.</p>
          {renderHistory()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              <Wallet className="w-4 h-4" /><span>Funds</span><ChevronRight className="w-3 h-3" /><span className="text-[#E61C3F]">Withdraw</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">Withdraw Funds</h1>
            <p className="text-sm text-slate-500 font-medium mt-1">Withdraw funds from your trading account securely.</p>
          </div>
          <button onClick={() => setView('history')} className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all">
            <History className="w-4 h-4" /> History
          </button>
        </div>

        {step !== 'status' && <StepIndicator current={step} />}

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
              {step === 'account' && renderAccountStep()}
              {step === 'method' && renderMethodStep()}
              {step === 'amount' && renderAmountStep()}
              {step === 'details' && renderDetailsStep()}
              {step === 'confirm' && renderConfirmStep()}
              {step === 'status' && renderStatusStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 font-medium">
          <ShieldCheck className="w-4 h-4" />
          <span>256-bit SSL encrypted · Withdrawals reviewed for security · Your data is secure</span>
        </div>
      </div>
    </div>
  );
}
