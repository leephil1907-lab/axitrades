import express from 'express';
import { handleSendEmail, getEmailTemplates } from './routes/email';
import { getWalletConfig, setWalletConfig, createDeposit, listDeposits } from './routes/deposits';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'axitrades' });
});

// Email endpoints
app.post('/api/email/send', handleSendEmail);
app.get('/api/email/templates', getEmailTemplates);

// Deposit / wallet config endpoints
app.get('/api/config/wallet', getWalletConfig);
app.post('/api/config/wallet', setWalletConfig);
app.post('/api/deposits', createDeposit);
app.get('/api/deposits', listDeposits);

app.listen(PORT, () => {
  console.log(`AxiTrades server running on port ${PORT}`);
});

export default app;