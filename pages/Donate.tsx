
import React, { useState, useEffect } from 'react';

const Donate: React.FC = () => {
  const [amount, setAmount] = useState<number | string>(50);
  const [isMonthly, setIsMonthly] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  const [currency, setCurrency] = useState('USD');
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [telemetryActive, setTelemetryActive] = useState(false);

  const amounts = [10, 25, 50, 100, 250, 500];
  const currencies = [
    { code: 'USD', symbol: '$', label: 'US_DOLLAR' },
    { code: 'EUR', symbol: '€', label: 'EURO_ZONE' },
    { code: 'GBP', symbol: '£', label: 'BRITISH_POUND' }
  ];

  const currentCurrency = currencies.find(c => c.code === currency) || currencies[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            setTelemetryActive(true);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheckoutOpen(true);
  };

  const allocationData = [
    { title: "Direct Outreach", pct: 70, color: "var(--accent-blue)", desc: "Field missions & village engagement." },
    { title: "Gospel Intelligence", pct: 20, color: "var(--accent-cyan)", desc: "Bibles & leadership equipping." },
    { title: "Strategic Logistics", pct: 10, color: "#6366f1", desc: "Field secure communications." },
  ];

  return (
    <div className="flex flex-col futuristic-grid min-h-screen pt-32 sm:pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Header HUD */}
        <div className="text-center mb-16 sm:mb-32 relative reveal">
          <div className="mono text-[10px] sm:text-[14px] text-sky-500/60 tracking-[0.6em] sm:tracking-[1.2em] uppercase animate-pulse w-full mb-8">//_LOGISTICS_CONVERSION_PROTOCOL_V8.2</div>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-white tracking-tighter mb-8 sm:mb-12 uppercase italic drop-shadow-[0_0_30px_rgba(14,165,233,0.5)] shimmer-text">
            Mission <span className="mosh-blue-text italic">Partnership</span>
          </h1>
          <p className="text-slate-500 mono uppercase text-[11px] sm:text-sm tracking-[0.5em] sm:tracking-[0.8em] animate-pulse">[ AWAITING_HANDSHAKE: SECTOR_INDIA ]</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start mb-24 sm:mb-48">
          
          {/* Left Side: Telemetry Tracking */}
          <div className="space-y-8 sm:space-y-12 reveal">
            <div className="glass p-10 sm:p-16 rounded-[3.5rem] sm:rounded-[5rem] border-sky-500/10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-[80px] group-hover:bg-sky-500/10 transition-all duration-1000"></div>
               
               <div className="flex justify-between items-center mb-12 sm:mb-20 relative z-10">
                 <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-[0.4em] mono italic text-glitch-hover animate-pulse">/field_allocation_vitals</h3>
                 <div className="flex space-x-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shadow-[0_0_10px_#0ea5e9]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500/30"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500/10"></span>
                 </div>
               </div>

               <div className="space-y-12 sm:space-y-20 relative z-10">
                 {allocationData.map((item, i) => (
                   <div key={i} className="relative group/item">
                     <div className="flex justify-between items-end mb-6 sm:mb-10">
                       <div className="transform transition-transform duration-700 group-hover/item:translate-x-4">
                         <span className="block text-[10px] sm:text-[12px] mono text-slate-500 uppercase mb-3 tracking-widest font-black">MODULE_UNIT_0{i+1}</span>
                         <h4 className="text-xl sm:text-3xl font-black text-white uppercase italic group-hover/item:text-sky-400 transition-colors tracking-tight">{item.title}</h4>
                       </div>
                       <div className="text-right">
                         <span className="block text-3xl sm:text-5xl font-black mono mosh-blue-text drop-shadow-[0_0_15px_rgba(14,165,233,0.3)]">{item.pct}%</span>
                       </div>
                     </div>
                     
                     <div className="flex space-x-1 sm:space-x-1.5 h-4 sm:h-6 w-full glass bg-slate-900/60 p-1 rounded-lg">
                       {Array.from({ length: 24 }).map((_, segmentIdx) => {
                         const isActive = segmentIdx / 24 < item.pct / 100;
                         const delay = (i * 0.3) + (segmentIdx * 0.05);
                         return (
                           <div 
                            key={segmentIdx} 
                            className={`h-full flex-1 rounded-sm transition-all duration-1000 ease-out`} 
                            style={{ 
                              backgroundColor: isActive && telemetryActive ? item.color : 'rgba(255,255,255,0.015)', 
                              boxShadow: isActive && telemetryActive ? `0 0 15px ${item.color}60` : 'none',
                              opacity: isActive && telemetryActive ? 1 : 0.1,
                              transitionDelay: `${delay}s`,
                              transform: isActive && telemetryActive ? 'scaleY(1)' : 'scaleY(0.4)'
                            }} 
                           />
                         );
                       })}
                     </div>
                     <p className="mt-6 sm:mt-10 text-sm sm:text-lg text-slate-500 italic mono tracking-tighter opacity-70 group-hover/item:opacity-100 transition-opacity font-light max-w-xl">{item.desc}</p>
                   </div>
                 ))}
               </div>
               
               <div className="mt-20 pt-12 border-t border-white/5 mono text-[10px] text-slate-600 uppercase tracking-widest flex justify-between items-center italic">
                 <span>//_AUTONOMOUS_UPLINK_SECURE</span>
                 <span className="animate-pulse">LATENCY: 14ms</span>
               </div>
            </div>
          </div>

          {/* Right Side: Donation Terminal */}
          <div className="glass p-10 sm:p-20 rounded-[3.5rem] sm:rounded-[6rem] border-sky-500/20 reveal relative group overflow-hidden" style={{transitionDelay: '0.3s'}}>
            <div className="absolute -top-10 -left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none"></div>
            
            <h3 className="text-3xl sm:text-5xl font-black text-white mb-10 sm:mb-16 uppercase italic tracking-tighter text-glitch-hover relative z-10">Uplink Resources</h3>
            
            <div className="grid grid-cols-2 gap-3 sm:gap-4 p-2 sm:p-3 bg-slate-950/80 rounded-[2rem] mb-10 sm:mb-16 border border-white/5 relative z-10 backdrop-blur-3xl shadow-2xl">
              <button onClick={() => setIsMonthly(false)} className={`py-4 sm:py-6 rounded-2xl font-black text-[10px] sm:text-[13px] uppercase tracking-[0.3em] transition-all duration-700 ${!isMonthly ? 'mosh-blue-bg text-slate-900 shadow-[0_0_30px_#0ea5e9] scale-[1.02]' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}>/ SINGLE_TRANS</button>
              <button onClick={() => setIsMonthly(true)} className={`py-4 sm:py-6 rounded-2xl font-black text-[10px] sm:text-[13px] uppercase tracking-[0.3em] transition-all duration-700 ${isMonthly ? 'mosh-blue-bg text-slate-900 shadow-[0_0_30px_#0ea5e9] scale-[1.02]' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}>/ RECURRING_OPS</button>
            </div>

            <div className="mb-10 sm:mb-16 relative z-10">
              <button onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)} className="w-full glass bg-slate-950/90 border-white/10 rounded-3xl px-8 py-6 sm:py-8 flex justify-between items-center transition-all hover:border-sky-500/50 group/curr">
                <div className="flex items-center space-x-5 sm:space-x-8">
                  <span className="mono text-sky-400 font-black text-2xl sm:text-4xl group-hover/curr:scale-125 transition-transform duration-500">{currentCurrency.symbol}</span>
                  <span className="mono text-white text-xs sm:text-base font-black uppercase tracking-[0.4em]">{currentCurrency.code}</span>
                </div>
                <svg className={`w-8 h-8 text-slate-700 transition-all duration-700 ${isCurrencyDropdownOpen ? 'rotate-180 text-sky-400' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {isCurrencyDropdownOpen && (
                <div className="absolute left-0 right-0 mt-4 glass bg-slate-950/95 border-sky-500/40 rounded-[2.5rem] overflow-hidden z-[60] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] animate-in slide-in-from-top-4 duration-500">
                  {currencies.map((curr) => (
                    <button key={curr.code} onClick={() => { setCurrency(curr.code); setIsCurrencyDropdownOpen(false); }} className="w-full text-left px-12 py-6 sm:py-8 hover:bg-sky-500/20 flex justify-between items-center transition-all border-b border-white/5 last:border-0 group/item">
                      <span className="mono text-white text-sm sm:text-lg font-black tracking-widest group-hover/item:translate-x-2 transition-transform">{curr.code} <span className="text-slate-600 ml-4">({curr.symbol})</span></span>
                      <span className="text-[10px] text-sky-400 opacity-0 group-hover/item:opacity-100 mono tracking-widest font-black uppercase transition-all">SELECT_VALUTA</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16 relative z-10">
              {amounts.map((amt) => (
                <button key={amt} onClick={() => { setAmount(amt); setCustomAmount(''); }} className={`py-10 sm:py-14 rounded-[2rem] sm:rounded-[3rem] font-black text-2xl sm:text-4xl border-2 transition-all duration-700 mono relative overflow-hidden group/btn ${amount === amt && !customAmount ? 'mosh-blue-bg text-slate-900 border-transparent shadow-[0_0_40px_rgba(14,165,233,0.4)] scale-[1.03]' : 'bg-slate-950/60 text-white border-white/5 hover:border-sky-500/50 hover:bg-slate-900/80'}`}>
                  <span className="relative z-10">{currentCurrency.symbol}{amt}</span>
                  {amount === amt && !customAmount && <div className="absolute inset-0 bg-white/10 animate-pulse"></div>}
                </button>
              ))}
            </div>

            <div className="mb-10 sm:mb-16 relative z-10 group/input">
              <input 
                type="number" 
                value={customAmount} 
                onChange={(e) => setCustomAmount(e.target.value)} 
                className="w-full bg-slate-950 border-4 border-white/5 rounded-[2.5rem] sm:rounded-[4rem] px-10 py-10 sm:py-16 text-white text-5xl sm:text-8xl font-black text-center focus:outline-none focus:border-sky-500 transition-all placeholder-slate-900 mono shadow-2xl group-hover/input:border-white/10" 
                placeholder="0.00" 
              />
              <div className="absolute top-4 left-1/2 -translate-x-1/2 mono text-[10px] text-slate-800 font-black uppercase tracking-[0.5em] group-focus-within/input:text-sky-500 transition-colors">/CUSTOM_PAYLOAD_AMOUNT</div>
            </div>

            <button 
                onClick={handleOpenCheckout} 
                className="cyber-button w-full py-8 sm:py-12 mosh-blue-bg text-slate-900 font-black text-sm sm:text-lg uppercase tracking-[0.6em] shadow-[0_0_100px_rgba(14,165,233,0.5)] hover:scale-[1.02] active:scale-95 transition-all relative z-10"
            >
              Execute Secure Donation
            </button>
            
            <div className="mt-12 text-center relative z-10">
                <p className="text-[10px] text-slate-700 mono uppercase tracking-widest font-black animate-pulse flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-green-500 mr-3 shadow-[0_0_10px_#22c55e]"></span>
                    256-BIT_AES_UPLINK_ENCRYPTED
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;
