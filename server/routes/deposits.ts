import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Request, Response } from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');

interface AppConfig {
  btcWalletAddress: string;
}

const DEFAULT_CONFIG: AppConfig = {
  btcWalletAddress: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readConfig(): AppConfig {
  ensureDataDir();
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const raw = fs.readFileSync(CONFIG_FILE, 'utf-8');
      return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to read config:', e);
  }
  return { ...DEFAULT_CONFIG };
}

function writeConfig(cfg: AppConfig) {
  ensureDataDir();
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2), 'utf-8');
}

// In-memory deposit log
const deposits: any[] = [];

export function getWalletConfig(_req: Request, res: Response) {
  const cfg = readConfig();
  return res.json({ btcWalletAddress: cfg.btcWalletAddress });
}

export function setWalletConfig(req: Request, res: Response) {
  const { btcWalletAddress } = req.body || {};
  if (!btcWalletAddress || typeof btcWalletAddress !== 'string') {
    return res.status(400).json({ error: 'btcWalletAddress is required' });
  }
  const cfg = readConfig();
  cfg.btcWalletAddress = btcWalletAddress.trim();
  writeConfig(cfg);
  return res.json({ success: true, btcWalletAddress: cfg.btcWalletAddress });
}

export function createDeposit(req: Request, res: Response) {
  try {
    const { accountNumber, method, amount, details } = req.body || {};
    if (!accountNumber || !method || !amount) {
      return res.status(400).json({ error: 'accountNumber, method and amount are required' });
    }
    const ref = `DEP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const deposit = {
      id: ref,
      accountNumber,
      method,
      amount: Number(amount),
      details: details || {},
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    deposits.push(deposit);
    return res.status(201).json({ success: true, reference: ref, status: 'Pending' });
  } catch (error: any) {
    console.error('Deposit create error:', error);
    return res.status(500).json({ error: error.message || 'Failed to create deposit' });
  }
}

export function listDeposits(_req: Request, res: Response) {
  return res.json({ deposits });
}