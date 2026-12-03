import { useEffect, useRef } from 'react';

export default function MarketOverview({
  theme = 'light',
  height = 420,
}: {
  theme?: 'light' | 'dark';
  height?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';
    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    container.appendChild(widgetDiv);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      colorTheme: theme,
      dateRange: '12M',
      showChart: true,
      locale: 'en',
      width: '100%',
      height,
      isTransparent: false,
      showSymbolLogo: true,
      showFloatingTooltip: false,
      plotLineColorGrowing: '#E61C3F',
      plotLineColorFalling: '#ef4444',
      gridLineColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
      scaleFontColor: theme === 'dark' ? '#94a3b8' : '#475569',
      belowLineFillColorGrowing: 'rgba(230,28,63,0.12)',
      belowLineFillColorFalling: 'rgba(239,68,68,0.12)',
      belowLineFillColorGrowingBottom: 'rgba(230,28,63,0)',
      belowLineFillColorFallingBottom: 'rgba(239,68,68,0)',
      symbolActiveColor: 'rgba(230,28,63,0.12)',
      tabs: [
        {
          title: 'Forex',
          symbols: [
            { s: 'FX:EURUSD', d: 'EUR/USD' },
            { s: 'FX:GBPUSD', d: 'GBP/USD' },
            { s: 'FX:USDJPY', d: 'USD/JPY' },
            { s: 'FX:AUDUSD', d: 'AUD/USD' },
            { s: 'FX:USDCAD', d: 'USD/CAD' },
          ],
          originalTitle: 'Forex',
        },
        {
          title: 'Indices',
          symbols: [
            { s: 'TVC:DJI', d: 'US30' },
            { s: 'TVC:SPX500', d: 'US500' },
            { s: 'TVC:NDQ', d: 'NAS100' },
            { s: 'TVC:UKX', d: 'UK100' },
            { s: 'TVC:DEU40', d: 'GER40' },
          ],
          originalTitle: 'Indices',
        },
        {
          title: 'Commodities',
          symbols: [
            { s: 'TVC:GOLD', d: 'Gold' },
            { s: 'TVC:SILVER', d: 'Silver' },
            { s: 'TVC:USOIL', d: 'WTI Oil' },
            { s: 'TVC:UKOIL', d: 'Brent Oil' },
          ],
          originalTitle: 'Commodities',
        },
        {
          title: 'Crypto',
          symbols: [
            { s: 'BITSTAMP:BTCUSD', d: 'Bitcoin' },
            { s: 'BITSTAMP:ETHUSD', d: 'Ethereum' },
            { s: 'BINANCE:XRPUSDT', d: 'XRP' },
            { s: 'BINANCE:SOLUSDT', d: 'Solana' },
          ],
          originalTitle: 'Crypto',
        },
      ],
    });
    container.appendChild(script);

    return () => {
      if (container) container.innerHTML = '';
    };
  }, [theme, height]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
      style={{ height }}
    />
  );
}
