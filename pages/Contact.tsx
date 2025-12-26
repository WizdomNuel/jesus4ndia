
import React, { useState, useEffect } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("[ TRANSMISSION_SENT ] Thank you for reaching out.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col futuristic-grid min-h-screen pt-32 sm:pt-48 pb-16 sm:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center mb-16 sm:mb-24 reveal">
          <h2 className="text-[10px] sm:text-[12px] font-black mosh-blue-text uppercase tracking-[0.4em] sm:tracking-[0.6em] mb-4 sm:mb-6 mono italic text-glitch-hover animate-pulse">// CONNECT_UPLINK_V3.0</h2>
          <h1 className="text-4xl sm:text-7xl md:text-9xl font-black text-white tracking-tighter uppercase italic drop-shadow-[0_0_20px_rgba(14,165,233,0.4)]">Initialize <span className="mosh-blue-text">Contact</span></h1>
          <p className="mt-6 sm:mt-10 text-slate-500 mono uppercase text-[9px] sm:text-[11px] tracking-[0.3em] sm:tracking-[0.4em]">[ STANDBY_FOR_HANDSHAKE ]</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          <div className="space-y-8 sm:space-y-12">
            <div className="glass p-8 sm:p-14 rounded-[2.5rem] sm:rounded-[4rem] border-sky-500/10 mb-8 sm:mb-12 reveal" style={{ transitionDelay: '0.2s' }}>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-6 sm:mb-10 uppercase italic tracking-tighter text-glitch-hover cursor-crosshair">Mission Intelligence Hub</h3>
              <p className="text-slate-400 text-sm sm:text-lg leading-relaxed mb-8 sm:mb-12 font-light">
                Whether you're inquiring about field operations, strategic partnerships, or prayer mobilization, our tactical team is ready to process your transmission. We operate with radical transparency and a Christ-centered mandate.
              </p>
              
              <div className="space-y-8 sm:space-y-10">
                {[
                  { label: "HQ_NODE_LOCATION", val: "RAIPUR, INDIA", icon: "📍" },
                  { label: "SECURE_COMMS_CHANNEL", val: "missions@jesusforindia.org", icon: "📧" },
                  { label: "ACTIVE_RESPONSE_FREQ", val: "24/7_GRACE_BAND", icon: "⚡" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-6 sm:space-x-8 group">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-2xl sm:text-3xl group-hover:scale-110 group-hover:border-sky-500 group-hover:shadow-[0_0_20px_#0ea5e9] transition-all duration-500 transform group-hover:-rotate-12">{item.icon}</div>
                    <div>
                      <div className="text-[9px] sm:text-[11px] font-black text-slate-600 uppercase tracking-[0.2em] sm:tracking-[0.3em] mono mb-1 sm:mb-2 italic">/ {item.label}</div>
                      <div className="text-white font-black mono text-base sm:text-lg group-hover:text-sky-400 transition-colors duration-500 tracking-tight">{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 sm:gap-6 reveal px-2 sm:px-0" style={{ transitionDelay: '0.4s' }}>
              {['Facebook', 'Instagram', 'YouTube', 'WhatsApp'].map((social, idx) => (
                <a key={social} href="#" className="glass px-6 sm:px-10 py-3 sm:py-5 rounded-xl sm:rounded-2xl text-[9px] sm:text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] sm:tracking-[0.3em] hover:text-sky-400 hover:border-sky-500 transition-all duration-500 mono hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] hover:scale-105 flex-grow sm:flex-grow-0 text-center">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="glass p-8 sm:p-16 rounded-[2.5rem] sm:rounded-[4.5rem] border-white/5 relative overflow-hidden group reveal" style={{ transitionDelay: '0.3s' }}>
            <div className="absolute top-8 left-8 sm:top-10 sm:left-10 mono text-[8px] sm:text-[10px] text-slate-800 tracking-[0.3em] sm:tracking-[0.5em] uppercase font-bold animate-pulse">/initialize_transmission_protocol</div>
            <div className="absolute -right-32 -bottom-32 w-80 h-80 bg-sky-500/5 rounded-full blur-[100px] group-hover:bg-sky-500/10 transition-colors duration-1000"></div>
            
            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-12 mt-8 sm:mt-12 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
                <div className="group/field">
                  <label className="block text-slate-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-5 mono transition-all group-focus-within/field:text-sky-400 group-focus-within/field:translate-x-2 italic">/ Identifier</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950/80 border-2 border-white/5 rounded-xl sm:rounded-2xl px-5 sm:px-7 py-4 sm:py-5 text-white focus:outline-none focus:border-sky-500/50 transition-all duration-500 placeholder-slate-900 mono text-sm sm:text-base focus:shadow-[0_0_40px_rgba(14,165,233,0.1)] font-bold"
                      placeholder="ENTER_NAME"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] sm:h-[3px] w-0 bg-sky-500 shadow-[0_0_10px_#0ea5e9] transition-all duration-700 group-focus-within/field:w-full"></div>
                  </div>
                </div>
                <div className="group/field">
                  <label className="block text-slate-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-5 mono transition-all group-focus-within/field:text-sky-400 group-focus-within/field:translate-x-2 italic">/ Channel</label>
                  <div className="relative">
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-950/80 border-2 border-white/5 rounded-xl sm:rounded-2xl px-5 sm:px-7 py-4 sm:py-5 text-white focus:outline-none focus:border-sky-500/50 transition-all duration-500 placeholder-slate-900 mono text-sm sm:text-base focus:shadow-[0_0_40px_rgba(14,165,233,0.1)] font-bold"
                      placeholder="UPLINK_EMAIL"
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] sm:h-[3px] w-0 bg-sky-500 shadow-[0_0_10px_#0ea5e9] transition-all duration-700 group-focus-within/field:w-full"></div>
                  </div>
                </div>
              </div>
              <div className="group/field">
                <label className="block text-slate-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-5 mono transition-all group-focus-within/field:text-sky-400 group-focus-within/field:translate-x-2 italic">/ Subject_Header</label>
                <div className="relative">
                  <input 
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-950/80 border-2 border-white/5 rounded-xl sm:rounded-2xl px-5 sm:px-7 py-4 sm:py-5 text-white focus:outline-none focus:border-sky-500/50 transition-all duration-500 placeholder-slate-900 mono text-sm sm:text-base focus:shadow-[0_0_40px_rgba(14,165,233,0.1)] font-bold"
                    placeholder="COMMS_TOPIC"
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] sm:h-[3px] w-0 bg-sky-500 shadow-[0_0_10px_#0ea5e9] transition-all duration-700 group-focus-within/field:w-full"></div>
                </div>
              </div>
              <div className="group/field">
                <label className="block text-slate-500 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-5 mono transition-all group-focus-within/field:text-sky-400 group-focus-within/field:translate-x-2 italic">/ Data_Payload</label>
                <div className="relative">
                  <textarea 
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-950/80 border-2 border-white/5 rounded-xl sm:rounded-2xl px-5 sm:px-7 py-4 sm:py-5 text-white focus:outline-none focus:border-sky-500/50 transition-all duration-500 placeholder-slate-900 mono text-sm sm:text-base resize-none focus:shadow-[0_0_40px_rgba(14,165,233,0.1)] font-bold"
                    placeholder="TRANSMISSION_CONTENT"
                  ></textarea>
                  <div className="absolute bottom-0 left-0 h-[2px] sm:h-[3px] w-0 bg-sky-500 shadow-[0_0_10px_#0ea5e9] transition-all duration-700 group-focus-within/field:w-full"></div>
                </div>
              </div>
              <button 
                type="submit" 
                className="cyber-button w-full py-6 sm:py-8 mosh-blue-bg text-slate-900 font-black text-xs sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.5em] shadow-[0_0_40px_rgba(14,165,233,0.4)] hover:brightness-110 active:scale-95 transition-all duration-500"
              >
                Execute Secure Transmission
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
