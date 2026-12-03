import { useEffect, useRef } from 'react';

export interface TradingViewChartProps {
  symbol?: string;
  interval?: string;
  theme?: 'light' | 'dark';
  height?: number;
  allowSymbolChange?: boolean;
  showToolbar?: boolean;
  studies?: string[];
}

const DEFAULT_STUDIES = ['RSI@tv-basicstudies', 'MACD@tv-basicstudies'];

export default function TradingViewChart({
  symbol = 'FX:EURUSD',
  interval = '15',
  theme = 'light',
  height = 520,
  allowSymbolChange = true,
  showToolbar = true,
  studies = DEFAULT_STUDIES,
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef(`tv_chart_${Math.random().toString(36).slice(2, 10)}`);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const id = widgetId.current;
    container.innerHTML = `<div id="${id}" style="height:100%;width:100%;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:13px;font-weight:600;">Loading live chart…</div>`;

    const createWidget = () => {
      const TV = (window as any).TradingView;
      const target = document.getElementById(id);
      if (!TV || !target) return;
      try {
        new TV.widget({
          autosize: true,
          width: '100%',
          height: '100%',
          symbol,
          interval,
          timezone: 'Etc/UTC',
          theme,
          style: '1',
          locale: 'en',
          toolbar_bg: theme === 'dark' ? '#0f172a' : '#f1f3f6',
          enable_publishing: false,
          hide_side_toolbar: !showToolbar,
          allow_symbol_change: allowSymbolChange,
          container_id: id,
          withdateranges: true,
          details: true,
          hotlist: true,
          calendar: true,
          studies,
          overrides: {
            'paneProperties.background': theme === 'dark' ? '#0f172a' : '#ffffff',
            'paneProperties.vertGridProperties.color': theme === 'dark' ? '#1e293b' : '#f1f5f9',
            'paneProperties.horzGridProperties.color': theme === 'dark' ? '#1e293b' : '#f1f5f9',
            'scalesProperties.textColor': theme === 'dark' ? '#94a3b8' : '#475569',
          },
        });
      } catch (e) {
        if (target) target.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#94a3b8;font-size:13px;">Chart unavailable. Check your connection.</div>';
      }
    };

    if ((window as any).TradingView) {
      createWidget();
    } else {
      const script = document.createElement('script');
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      script.onload = createWidget;
      script.onerror = () => {
        const target = document.getElementById(id);
        if (target) target.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#94a3b8;font-size:13px;">Failed to load chart library.</div>';
      };
      document.head.appendChild(script);
    }

    return () => {
      if (container) container.innerHTML = '';
    };
  }, [symbol, interval, theme, height, allowSymbolChange, showToolbar, studies]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
      style={{ height }}
    />
  );
}
