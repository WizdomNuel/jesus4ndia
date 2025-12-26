
import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [decodedText, setDecodedText] = useState("[ SECURE_PROTOCOL: REACH_THE_UNREACHED ]");
  const [scrollY, setScrollY] = useState(0);
  const originalText = "[ SECURE_PROTOCOL: REACH_THE_UNREACHED ]";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  const decodeEffect = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDecodedText(prev =>
        originalText.split("")
          .map((char, index) => {
            if (index < iteration) return originalText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= originalText.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 40);
  };

  return (
    <div className="flex flex-col futuristic-grid min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12 sm:pt-32 sm:pb-20">

        {/* PARALLAX LAYERS */}
        <div className="absolute inset-0 futuristic-grid pointer-events-none opacity-30"></div>

        <div
          className="absolute inset-0 futuristic-grid pointer-events-none opacity-15 transition-transform duration-100 ease-out"
          style={{ transform: `scale(${1 - scrollY * 0.0001}) translateY(${scrollY * 0.2}px)` }}
        ></div>

        <div
          className="absolute inset-0 mesh-gradient pointer-events-none opacity-50 transition-transform duration-150 ease-out"
          style={{
            transform: `scale(${1 + scrollY * 0.0004}) translateY(${scrollY * 0.35}px)`,
            filter: `blur(${30 + scrollY * 0.05}px)`
          }}
        ></div>

        {/* Floating Intelligence Nodes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-sky-400 rounded-full animate-pulse shadow-[0_0_30px_#0ea5e9]"></div>
          <div className="absolute top-3/4 left-1/3 w-4 h-4 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_40px_#22d3ee]" style={{ animationDelay: '1.5s' }}></div>
          <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-indigo-400 rounded-full animate-pulse shadow-[0_0_30px_#6366f1]" style={{ animationDelay: '3s' }}></div>
        </div>

        {/* Orbiting HUD Components */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20"
          style={{ transform: `translateY(${scrollY * -0.25}px) scale(${1 - scrollY * 0.0001}) rotate(${scrollY * 0.05}deg)` }}
        >
          <div className="w-[30rem] h-[30rem] sm:w-[45rem] sm:h-[45rem] lg:w-[95rem] lg:h-[95rem] border border-sky-500/15 rounded-full border-dashed animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute w-[20rem] h-[20rem] sm:w-[35rem] sm:h-[35rem] lg:w-[75rem] lg:h-[75rem] border-2 border-cyan-500/10 rounded-full border-double animate-[spin_40s_linear_infinite_reverse]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div
            className="reveal inline-flex items-center space-x-3 px-5 sm:px-10 py-2 sm:py-4 rounded-full glass border-sky-500/20 mb-6 sm:mb-14 group cursor-default transition-all duration-1000 animate-float"
            style={{ transform: `translateY(${-scrollY * 0.15}px)`, transitionDelay: '0.1s' }}
          >
            <div className="flex space-x-2">
              <span className="h-1.5 w-1.5 sm:h-3 sm:w-3 rounded-full bg-sky-400 animate-ping"></span>
              <span className="h-1.5 w-1.5 sm:h-3 sm:w-3 rounded-full bg-sky-400/50"></span>
            </div>
            <span className="text-[10px] sm:text-[12px] font-black uppercase tracking-[0.2em] sm:tracking-[0.8em] text-sky-400 mono group-hover:text-white transition-colors">NETWORK_SECURE: UPLINK_STABLE</span>
          </div>

          <div className="relative inline-block">
            {/* Decorative Dots from Image Reference */}
            <div className="absolute -top-4 -left-4 sm:-top-8 sm:-left-12 w-3 h-3 sm:w-6 sm:h-6 bg-sky-500 rounded-full blur-[1px] shadow-[0_0_20px_#0ea5e9] z-10 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-12 w-3 h-3 sm:w-6 sm:h-6 bg-indigo-500 rounded-full blur-[1px] shadow-[0_0_20px_#6366f1] z-10 animate-pulse"></div>

            <h1
              className="reveal text-4xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] font-black tracking-tighter text-white mb-8 sm:mb-20 leading-[0.75] drop-shadow-[0_0_30px_rgba(14,165,233,0.5)] transition-all duration-1000"
              style={{ transform: `translateY(${-scrollY * 0.25}px)`, transitionDelay: '0.3s' }}
            >
              <span className="block opacity-95 select-none text-glitch-hover cursor-crosshair transform hover:scale-[1.02] transition-transform duration-700">JESUS</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-500 italic block select-none shimmer-text cursor-crosshair transform hover:scale-[1.02] transition-transform duration-700">FOR INDIA</span>
            </h1>
          </div>

          <p
            onMouseEnter={decodeEffect}
            className="reveal text-sm sm:text-2xl md:text-3xl text-slate-400 font-medium mb-10 sm:mb-24 max-w-4xl mx-auto leading-relaxed mono uppercase tracking-tight cursor-default transition-all duration-1000 hover:text-white group"
            style={{ transform: `translateY(${-scrollY * 0.1}px)`, transitionDelay: '0.5s' }}
          >
            <span className="group-hover:mosh-blue-text transition-colors duration-500">{decodedText}</span> <br />
            <span className="text-[10px] sm:text-[12px] opacity-40 mt-6 sm:mt-8 block reveal-spacing uppercase tracking-wider sm:tracking-[0.5em] font-bold group-hover:opacity-100 transition-all">//_ESTABLISHING_KINGDOM_AUTHORITY_IN_HARD_SECTORS</span>
          </p>

          <div
            className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-14 px-8 sm:px-0"
            style={{ transform: `translateY(${-scrollY * 0.12}px)`, transitionDelay: '0.7s' }}
          >
            <Link
              to="/media"
              className="cyber-button w-full sm:w-auto px-10 sm:px-24 py-5 sm:py-9 mosh-blue-bg text-slate-900 font-black text-[12px] sm:text-[14px] uppercase tracking-wider sm:tracking-[0.6em] shadow-[0_0_50px_rgba(14,165,233,0.5)] transition-all hover:scale-105 active:scale-95 group"
            >
              <span className="relative z-10">Access Intelligence</span>
            </Link>
            <Link
              to="/donate"
              className="cyber-button w-full sm:w-auto px-10 sm:px-24 py-5 sm:py-9 glass text-white font-black text-[12px] sm:text-[14px] uppercase tracking-wider sm:tracking-[0.6em] border-slate-700 hover:border-sky-500 transition-all hover:bg-slate-800/90 active:scale-95"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section with Motion Reveal */}
      <section className="py-20 sm:py-64 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20">
            <div
              onMouseMove={handleMouseMove}
              className="lg:col-span-8 glass p-8 sm:p-20 md:p-32 rounded-[2.5rem] sm:rounded-[6rem] border-sky-500/10 relative overflow-hidden group reveal"
            >
              <div className="absolute top-6 left-6 sm:top-14 sm:left-14 mono text-[9px] sm:text-[12px] text-sky-500/50 tracking-[0.4em] sm:tracking-[0.8em] uppercase animate-pulse italic">//_STRATEGIC_DIRECTIVE: OMEGA</div>

              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none"
                style={{ background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(14, 165, 233, 0.4), transparent 40%)' }}></div>

              <h3 className="text-3xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 sm:mb-16 leading-[0.85] tracking-tighter mt-8 transition-all duration-1000 group-hover:mosh-blue-text text-glitch-hover cursor-crosshair">
                Seizing <br />The <span className="text-sky-400 italic">Frontier</span> <br />By <span className="mosh-blue-text">Spirit</span>.
              </h3>
              <p className="text-base sm:text-3xl md:text-4xl text-slate-400 leading-relaxed max-w-3xl group-hover:text-slate-100 transition-colors duration-1000 font-light">
                Redefining missions through advanced mobilization and relational intelligence to penetrate high-priority spiritual zones.
              </p>

              <div className="mt-10 sm:mt-24 flex flex-wrap gap-4 sm:gap-10">
                <div className="px-5 py-3 sm:px-10 sm:py-6 bg-slate-900/60 border border-slate-800 rounded-xl sm:rounded-2xl mono text-[9px] sm:text-[14px] text-sky-400 uppercase tracking-widest hover:border-sky-500 transition-all hover:bg-sky-500/20 shadow-2xl transform hover:-translate-y-1">
                  DEPLOYMENT: ACTIVE
                </div>
                <div className="px-5 py-3 sm:px-10 sm:py-6 bg-slate-900/60 border border-slate-800 rounded-xl sm:rounded-2xl mono text-[9px] sm:text-[14px] text-sky-400 uppercase tracking-widest hover:border-sky-500 transition-all hover:bg-sky-500/20 shadow-2xl transform hover:-translate-y-1">
                  SUB_CONTINENT
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-20 reveal" style={{ transitionDelay: '0.4s' }}>
              <div onMouseMove={handleMouseMove} className="glass p-8 sm:p-20 rounded-[2.5rem] sm:rounded-[5rem] border-sky-500/10 transition-all duration-1000 hover:shadow-[0_0_100px_rgba(14,165,233,0.35)] flex flex-col items-start group relative overflow-hidden">
                <div className="text-4xl sm:text-7xl mb-6 sm:mb-14 transition-all group-hover:scale-125 group-hover:rotate-12 duration-1000 filter drop-shadow-[0_0_20px_rgba(14,165,233,0.5)]">🛰️</div>
                <h4 className="text-2xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tight mono italic group-hover:mosh-blue-text transition-colors text-glitch-hover">Tactical Hubs</h4>
                <p className="text-slate-500 text-sm sm:text-xl leading-relaxed group-hover:text-slate-200 transition-colors font-light">Localized operational nodes established to cultivate mass transformation.</p>
              </div>
              <div onMouseMove={handleMouseMove} className="glass p-8 sm:p-20 rounded-[2.5rem] sm:rounded-[5rem] border-sky-500/10 transition-all duration-1000 hover:shadow-[0_0_100px_rgba(14,165,233,0.35)] flex flex-col items-start group relative overflow-hidden">
                <div className="text-4xl sm:text-7xl mb-6 sm:mb-14 transition-all group-hover:scale-125 group-hover:-rotate-12 duration-1000 filter drop-shadow-[0_0_20px_rgba(14,165,233,0.5)]">🛡️</div>
                <h4 className="text-2xl sm:text-5xl font-black text-white mb-4 uppercase tracking-tight mono italic group-hover:mosh-blue-text transition-colors text-glitch-hover">Kingdom Ops</h4>
                <p className="text-slate-500 text-sm sm:text-xl leading-relaxed group-hover:text-slate-200 transition-colors font-light">High-impact relational evangelism within protected tribal and rural sectors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Scroll Reveal */}
      <section className="py-24 sm:py-64 bg-slate-950/40 border-y border-white/10 reveal relative">
        <div className="absolute inset-0 futuristic-grid opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-24 text-center relative z-10">
          {[
            { val: "24.5K+", label: "UPLINKED", color: "text-sky-400" },
            { val: "150+", label: "RECLAIMED", color: "text-cyan-400" },
            { val: "500+", label: "TRUTH_OPS", color: "text-indigo-400" },
            { val: "100%", label: "GRACE", color: "text-white" }
          ].map((stat, i) => (
            <div key={i} className="group cursor-default reveal" style={{ transitionDelay: `${i * 0.2}s` }}>
              <div className={`text-3xl sm:text-6xl md:text-8xl font-black mb-2 sm:mb-8 tracking-tighter ${stat.color} group-hover:scale-110 transition-transform duration-1000 drop-shadow-[0_0_15px_currentColor]`}>
                {stat.val}
              </div>
              <div className="mono text-[10px] sm:text-[12px] text-slate-500 font-black uppercase tracking-[0.2em] sm:tracking-[0.8em] group-hover:text-white transition-colors">
                // {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
