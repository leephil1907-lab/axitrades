import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import PlatformsPage from './components/PlatformsPage';
import Footer from './components/Footer';
import DepositPage from './components/DepositPage';
import ProfileSettings from './components/ProfileSettings';
import FundingHistory from './components/FundingHistory';
import MT4Session from './components/MT4Session';
import MT5Session from './components/MT5Session';
import WebTrade from './components/WebTrade';
import LoginView from './components/LoginView';
import AdminDashboardView from './components/AdminDashboardView';
import TradingAssets from './components/TradingAssets';
import AccountTypes from './components/AccountTypes';
import FeesAndCharges from './components/FeesAndCharges';
import WithdrawalPage from './components/WithdrawalPage';
import KYCVerification from './components/KYCVerification';
import TradingTools from './components/TradingTools';
import Academy from './components/Academy';
import Support from './components/Support';
import Partners from './components/Partners';
import MarketsPage from './components/MarketsPage';
import CopyTrading from './components/CopyTrading';
import GettingStarted from './components/GettingStarted';

function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [adminAccess, setAdminAccess] = useState(false);

  // Hidden admin access via URL parameter ?admin=true
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setAdminAccess(true);
      setActiveTab('admin');
    }
  }, []);

  const showToast = (msg: string, type: 'success' | 'error' | 'info') => {
    console.log(`[${type}] ${msg}`);
  };

  const isAdmin = activeTab === 'admin';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isAdmin && <Header currentView={activeTab} setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} user={null} />}
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
            {activeTab === 'home' && <HomePage setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} />}
            {activeTab === 'platforms' && <PlatformsPage setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'deposit' && <DepositPage showToast={showToast} displayCurrency="USD" />}
            {(activeTab === 'withdrawal' || activeTab === 'withdraw') && <WithdrawalPage showToast={showToast} displayCurrency="USD" />}
            {activeTab === 'profile' && <ProfileSettings showToast={showToast} setView={() => {}} />}
            {activeTab === 'mt4' && <MT4Session showToast={showToast} setView={() => {}} />}
            {activeTab === 'mt5' && <MT5Session showToast={showToast} setView={() => {}} />}
            {activeTab === 'webtrade' && <WebTrade showToast={showToast} setView={() => {}} />}
            {activeTab === 'login' && <LoginView setView={() => {}} showToast={showToast} openSignUp={() => {}} openForgotPassword={() => {}} />}
            {activeTab === 'assets' && <TradingAssets showToast={showToast} />}
            {activeTab === 'markets' && <MarketsPage setView={(v: string) => setActiveTab(v)} showToast={showToast} openSignUp={() => {}} />}
            {activeTab === 'copy_trading' && <CopyTrading setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} showToast={showToast} />}
            {activeTab === 'getting_started' && <GettingStarted setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} showToast={showToast} />}
            {(activeTab === 'account_types' || activeTab === 'accounts') && <AccountTypes showToast={showToast} setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} />}
            {activeTab === 'fees' && <FeesAndCharges showToast={showToast} setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'kyc' && <KYCVerification showToast={showToast} setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'tools' && <TradingTools showToast={showToast} setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'academy' && <Academy showToast={showToast} setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'support' && <Support showToast={showToast} setView={(v: string) => setActiveTab(v)} />}
            {activeTab === 'partners' && <Partners setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} />}
            {(activeTab === 'funds' || activeTab === 'history') && <FundingHistory showToast={showToast} />}
            {activeTab === 'admin' && adminAccess && <AdminDashboardView setView={() => {}} showToast={showToast} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isAdmin && <Footer setView={(v: string) => setActiveTab(v)} openSignUp={() => {}} showCallout={true} />}
    </div>
  );
}

export default App;