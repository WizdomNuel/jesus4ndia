
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const socials = [
    { name: 'Facebook', path: '#', icon: 'FB' },
    { name: 'Instagram', path: '#', icon: 'IG' },
    { name: 'YouTube', path: '#', icon: 'YT' },
    { name: 'WhatsApp', path: '#', icon: 'WA' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-sky-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-5">
            <h2 className="text-2xl font-black text-white mb-6 uppercase italic tracking-tighter">
              JESUS<span className="mosh-blue-text">FOR</span>INDIA
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-8 mono uppercase tracking-tight">
              A Christian missions organization dedicated to reclaiming the subcontinent through the power of the Gospel.
            </p>
            <div className="flex space-x-3">
              {socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.path}
                  className="w-10 h-10 rounded-lg glass border-white/5 flex items-center justify-center text-[10px] font-black text-slate-500 hover:text-sky-400 hover:border-sky-500/50 transition-all mono group"
                  aria-label={social.name}
                >
                  <span className="group-hover:scale-110 transition-transform">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 mono italic">//_MISSION</h3>
              <ul className="space-y-4">
                <li><Link to="/" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/about_mission</Link></li>
                <li><Link to="/media" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/field_intelligence</Link></li>
                <li><Link to="/donate" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/partnership_uplink</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 mono italic">//_RESOURCES</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/annual_report_v24</a></li>
                <li><a href="#" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/privacy_cipher</a></li>
                <li><a href="#" className="text-xs text-slate-500 hover:text-sky-400 transition-colors mono lowercase tracking-tighter hover:translate-x-1 inline-block">/terms_protocol</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 mono italic">//_SECURE_COMMS</h3>
              <p className="text-[9px] text-slate-600 mono uppercase mb-4 leading-tight">Direct field connection via encrypted channel.</p>
              <a href="https://wa.me/yournumber" className="inline-flex items-center px-4 py-2 glass border-sky-500/20 rounded-lg text-[10px] font-black text-sky-400 uppercase tracking-widest hover:bg-sky-500/10 transition-all">
                <span className="mr-2">⚡</span> WhatsApp_Uplink
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-[10px] text-slate-700 mono uppercase tracking-widest">
            © {new Date().getFullYear()} JESUS_FOR_INDIA // ALL_RIGHTS_RESERVED
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-black text-slate-600 uppercase mono tracking-widest">Server_Status: Operational</span>
            </div>
            <div className="text-[9px] font-black text-slate-600 uppercase mono tracking-widest border-l border-white/10 pl-6">
              Grace_Protocol: Active
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
