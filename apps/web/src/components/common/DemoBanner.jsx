import React, { useState, useEffect } from 'react';
import { CheckCircle2, Info, X, Zap } from 'lucide-react';

export const DemoBanner = () => {
  const [visible, setVisible] = useState(true);
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const checkApi = async () => {
      try {
        const res = await fetch('http://localhost:5000/health');
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.status === 'healthy') {
            setApiOnline(true);
          }
        }
      } catch {
        if (isMounted) setApiOnline(false);
      }
    };

    checkApi();
    const interval = setInterval(checkApi, 10000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`px-4 py-2 text-xs font-medium flex items-center justify-between shadow-xs transition-colors ${
        apiOnline
          ? 'bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-emerald-100'
          : 'bg-gradient-to-r from-purple-800 via-indigo-800 to-purple-900 text-purple-100'
      }`}
    >
      <div className="flex items-center gap-2 max-w-5xl mx-auto">
        {apiOnline ? (
          <>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <span>
              <strong className="font-extrabold text-white">LIVE API CONNECTED:</strong> Express REST API & MongoDB active on port 5000. Real-time Madurai marketplace operational.
            </span>
          </>
        ) : (
          <>
            <Info className="w-4 h-4 text-purple-300 shrink-0" />
            <span>
              <strong className="font-extrabold text-white">STANDALONE PREVIEW:</strong> Interchangeable demonstration fixtures active for Madurai.
            </span>
          </>
        )}
      </div>
      <button
        onClick={() => setVisible(false)}
        className="p-1 text-slate-300 hover:text-white transition-colors"
        title="Dismiss notice"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default DemoBanner;
