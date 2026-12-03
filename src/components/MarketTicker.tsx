import { useEffect, useRef } from 'react';

export interface TickerSymbol {
  proName: string;
  title: string;
}

const DEFAULT_SYMBOLS: TickerSymbol[] = [
  { proName: 'FX:EURUSD', title: 'EUR/USD' },
  { proName: 'FX:GBPUSD', title: 'GBP/USD' },
  { proName: 'FX:USDJPY', title: 'USD/JPY' },
  { proName: 'FX:AUDUSD', title: 'AUD/USD' },
  { proName: 'TVC:GOLD', title: 'Gold' },
  { proName: 'TVC:SILVER', title: 'Silver' },
  { proName: 'TVC:USOIL', title: 'WTI Oil' },
  { proName: 'BITSTAMP:BTCUSD', title: 'BTC/USD' },
  { proName: 'BITSTAMP:ETHUSD', title: 'ETH/USD' },
  { proName: 'TVC:DJI', title: 'US30' },
  { proName: 'TVC:SPX500', title: 'US500' },
  { proName: 'TVC:NDQ', title: 'NAS100' },
];

export default function MarketTicker({
  theme = 'light',
  symbols,
}: {
  theme?: 'light' | 'dark';
  symbols?: TickerSymbol[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const list = symbols && symbols.length ? symbols : DEFAULT_SYMBOLS;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';
    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    container.appendChild(widgetDiv);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: list,
      showSymbolLogo: true,
      colorTheme: theme,
      isTransparent: false,
      displayMode: 'adaptive',
      locale: 'en',
    });
    container.appendChild(script);

    return () => {
      if (container) container.innerHTML = '';
    };
  }, [theme, list]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      style={{ height: 46 }}
    />
  );
}
