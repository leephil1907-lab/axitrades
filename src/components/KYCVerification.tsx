import { useState } from 'react';
import { Check, ChevronRight, ChevronLeft, Shield, FileText, Camera, User, Mail, Phone, MapPin, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';

interface KYCProps {
  showToast: (msg: string, type: 'success' | 'error' | 'info') => void;
  setView: (view: string) => void;
}

const STEPS = [
  { id: 1, title: 'Personal details', icon: <User className="w-4 h-4" /> },
  { id: 2, title: 'Trading experience', icon: <FileText className="w-4 h-4" /> },
  { id: 3, title: 'Identity document', icon: <Shield className="w-4 h-4" /> },
  { id: 4, title: 'Proof of address', icon: <MapPin className="w-4 h-4" /> },
  { id: 5, title: 'Review & submit', icon: <Check className="w-4 h-4" /> },
];

export default function KYCVerification({ showToast, setView }: KYCProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'pending' | 'verified' | 'rejected'>('pending');

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', country: '', dob: '',
    experience: '', income: '', sourceOfFunds: '',
    idType: 'passport', idFront: null as File | null, idBack: null as File | null,
    addressDoc: null as File | null, selfie: null as File | null,
    agreed: false,
  });

  const update = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const handleFile = (k: string, f: File | null) => {
    if (f && f.size > 5 * 1024 * 1024) { showToast('File must be under 5 MB', 'error'); return; }
    update(k, f);
  };

  const next = () => setStep(s => Math.min(s + 1, STEPS.length));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  const submit = () => {
    if (!form.agreed) { showToast('Please accept the terms to continue', 'error'); return; }
    setSubmitted(true);
    showToast('Application submitted for verification', 'success');
    setTimeout(() => setStatus('verified'), 2500);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
              <Shield className="w-3.5 h-3.5" /> KYC Verification
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
              Application <span className="text-[#E61C3F]">Submitted</span>
            </h1>
          </div>
        </section>
        <section className="py-12 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
              {status === 'pending' ? (
                <>
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto">
                    <Clock className="w-8 h-8 text-amber-600 animate-pulse" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Under review</h2>
                  <p className="text-sm text-slate-500 font-medium">
                    We're verifying your documents. Electronic verification usually completes within minutes; manual review may take 1–2 business days. You'll receive your login details by email once approved.
                  </p>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Verified</h2>
                  <p className="text-sm text-slate-500 font-medium">
                    Your identity has been verified. You can now deposit, trade and withdraw without restrictions.
                  </p>
                  <button onClick={() => setView('deposit')} className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">
                    Make a Deposit
                  </button>
                </>
              )}
              <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Application summary</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-slate-500 font-medium">Name</span>
                  <span className="font-bold text-slate-900">{form.firstName} {form.lastName}</span>
                  <span className="text-slate-500 font-medium">Email</span>
                  <span className="font-bold text-slate-900">{form.email}</span>
                  <span className="text-slate-500 font-medium">Country</span>
                  <span className="font-bold text-slate-900">{form.country || '—'}</span>
                  <span className="text-slate-500 font-medium">ID type</span>
                  <span className="font-bold text-slate-900 capitalize">{form.idType.replace('_', ' ')}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                Until verification is complete, deposits and trading are limited to $5,000 and withdrawals are disabled. Please upload your ID within 28 days.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-3.5 h-3.5" /> KYC Verification
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Verify Your <span className="text-[#E61C3F]">Identity</span>
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            Identity verification is a legal requirement. Complete the steps below to unlock full account access — deposits, trading and withdrawals.
          </p>
        </div>
      </section>

      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center shrink-0">
                <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${step === s.id ? 'bg-[#E61C3F] text-white shadow-md' : step > s.id ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {step > s.id ? <Check className="w-3.5 h-3.5" /> : s.icon}
                  <span className="hidden sm:inline">{s.title}</span>
                </div>
                {i < STEPS.length - 1 && <ChevronRight className="w-4 h-4 text-slate-300 mx-1 shrink-0" />}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Personal details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="First name" value={form.firstName} onChange={v => update('firstName', v)} />
                  <Field label="Last name" value={form.lastName} onChange={v => update('lastName', v)} />
                  <Field label="Email" type="email" icon={<Mail className="w-4 h-4" />} value={form.email} onChange={v => update('email', v)} />
                  <Field label="Phone" type="tel" icon={<Phone className="w-4 h-4" />} value={form.phone} onChange={v => update('phone', v)} />
                  <Field label="Country of residence" value={form.country} onChange={v => update('country', v)} />
                  <Field label="Date of birth" type="date" value={form.dob} onChange={v => update('dob', v)} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Trading experience</h2>
                <SelectField label="Trading experience" value={form.experience} onChange={v => update('experience', v)} options={['Beginner (0-1 years)', 'Intermediate (1-3 years)', 'Advanced (3-5 years)', 'Professional (5+ years)']} />
                <SelectField label="Annual income" value={form.income} onChange={v => update('income', v)} options={['Under $25,000', '$25,000 - $50,000', '$50,000 - $100,000', 'Over $100,000']} />
                <SelectField label="Source of funds" value={form.sourceOfFunds} onChange={v => update('sourceOfFunds', v)} options={['Salary / employment', 'Savings', 'Business income', 'Investment returns', 'Other']} />
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800 font-medium">
                    Providing accurate information helps us assign the right leverage and risk settings to your account. Trading involves risk and you may lose more than your initial investment.
                  </p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Identity document</h2>
                <p className="text-xs text-slate-500 font-medium">We accept a passport, national ID card or driver's licence. Please upload a colour photo showing all four corners, in focus, with no glare.</p>
                <SelectField label="Document type" value={form.idType} onChange={v => update('idType', v)} options={[{ v: 'passport', l: 'Passport' }, { v: 'national_id', l: 'National ID card' }, { v: 'drivers_license', l: 'Driver’s licence' }]} valueKey="v" labelKey="l" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FileUpload label="Front of document" file={form.idFront} onChange={f => handleFile('idFront', f)} icon={<Camera className="w-5 h-5" />} hint="JPG/PNG/PDF · max 5 MB" />
                  {form.idType !== 'passport' && (
                    <FileUpload label="Back of document" file={form.idBack} onChange={f => handleFile('idBack', f)} icon={<Camera className="w-5 h-5" />} hint="JPG/PNG/PDF · max 5 MB" />
                  )}
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Document requirements</p>
                  <ul className="text-xs text-slate-500 font-medium space-y-1 list-disc list-inside">
                    <li>Colour image, all four corners visible</li>
                    <li>Clear and legible, not blurry or black-and-white</li>
                    <li>Not expired; full name, nationality, date of birth and photo visible</li>
                    <li>Both sides for national ID and driver's licence</li>
                  </ul>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Proof of address</h2>
                <p className="text-xs text-slate-500 font-medium">A recent document showing your full name and current residential address. Issued within the last 3 months.</p>
                <FileUpload label="Proof of residence" file={form.addressDoc} onChange={f => handleFile('addressDoc', f)} icon={<FileText className="w-5 h-5" />} hint="Utility bill, bank statement or government letter · max 5 MB" />
                <FileUpload label="Selfie (optional liveness check)" file={form.selfie} onChange={f => handleFile('selfie', f)} icon={<Camera className="w-5 h-5" />} hint="Clear photo of your face · max 5 MB" />
                <div className="bg-slate-50 rounded-xl p-4 space-y-1.5">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Accepted documents</p>
                  <ul className="text-xs text-slate-500 font-medium space-y-1 list-disc list-inside">
                    <li>Utility bill (gas, electricity, water, internet)</li>
                    <li>Bank or credit card statement</li>
                    <li>Government-issued letter or tax document</li>
                    <li>Must be dated within the last 3 months</li>
                  </ul>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-5">
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Review & submit</h2>
                <div className="bg-slate-50 rounded-xl p-5 space-y-3 text-sm">
                  <ReviewRow label="Name" value={`${form.firstName} ${form.lastName}`.trim() || '—'} />
                  <ReviewRow label="Email" value={form.email || '—'} />
                  <ReviewRow label="Phone" value={form.phone || '—'} />
                  <ReviewRow label="Country" value={form.country || '—'} />
                  <ReviewRow label="Date of birth" value={form.dob || '—'} />
                  <ReviewRow label="Experience" value={form.experience || '—'} />
                  <ReviewRow label="ID type" value={form.idType.replace('_', ' ')} />
                  <ReviewRow label="ID front" value={form.idFront ? form.idFront.name : 'Not uploaded'} />
                  {form.idType !== 'passport' && <ReviewRow label="ID back" value={form.idBack ? form.idBack.name : 'Not uploaded'} />}
                  <ReviewRow label="Proof of address" value={form.addressDoc ? form.addressDoc.name : 'Not uploaded'} />
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.agreed} onChange={e => update('agreed', e.target.checked)} className="mt-1 w-4 h-4 accent-[#E61C3F]" />
                  <span className="text-xs text-slate-600 font-medium">
                    I confirm the information provided is accurate and complete. I consent to AxiTrades processing my personal data and documents for identity verification in accordance with the Privacy Policy.
                  </span>
                </label>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-800 font-medium">
                    Your documents are encrypted in transit and at rest. We never share them with third parties without your consent.
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
              <button
                onClick={prev}
                disabled={step === 1}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              {step < STEPS.length ? (
                <button onClick={next} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={submit} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#E61C3F] hover:bg-red-700 transition-all shadow-lg shadow-red-500/20">
                  <Check className="w-4 h-4" /> Submit for verification
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', icon }: { label: string; value: string; onChange: (v: string) => void; type?: string; icon?: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all`}
        />
      </div>
    </div>
  );
}

function SelectField({ label, value, onChange, options, valueKey, labelKey }: { label: string; value: string; onChange: (v: string) => void; options: any[]; valueKey?: string; labelKey?: string }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-4 py-3 text-sm font-medium bg-white border-2 border-slate-200 rounded-xl focus:border-[#E61C3F] focus:ring-2 focus:ring-red-500/20 outline-none transition-all">
        <option value="">Select…</option>
        {options.map((o, i) => {
          const v = valueKey ? o[valueKey] : (typeof o === 'string' ? o : o);
          const l = labelKey ? o[labelKey] : (typeof o === 'string' ? o : o);
          return <option key={i} value={v}>{l}</option>;
        })}
      </select>
    </div>
  );
}

function FileUpload({ label, file, onChange, icon, hint }: { label: string; file: File | null; onChange: (f: File | null) => void; icon: React.ReactNode; hint: string }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
      <label className={`flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-dashed cursor-pointer transition-all ${file ? 'border-emerald-400 bg-emerald-50/50' : 'border-slate-200 bg-slate-50 hover:border-[#E61C3F]/40 hover:bg-red-50/30'}`}>
        <input type="file" accept="image/*,.pdf" className="hidden" onChange={e => onChange(e.target.files?.[0] || null)} />
        {file ? <Check className="w-6 h-6 text-emerald-600" /> : icon}
        <span className="text-sm font-bold text-slate-700">{file ? file.name : 'Click to upload'}</span>
        <span className="text-[10px] text-slate-400 font-medium">{hint}</span>
      </label>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-slate-200 last:border-0">
      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-bold text-slate-900 text-right max-w-[60%] truncate">{value}</span>
    </div>
  );
}
