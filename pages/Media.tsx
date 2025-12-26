
import React, { useState, useEffect, useCallback, useRef } from 'react';

interface VideoAsset {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  category: string;
}

interface ImageAsset {
  url: string;
  id: string;
  location: string;
  timestamp: string;
  category: 'FIELD' | 'OUTREACH' | 'COMMUNITY';
}

const LazyImage: React.FC<{ src: string; alt: string; className?: string; onClick?: () => void }> = ({ src, alt, className, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && imgRef.current) {
          imgRef.current.src = src;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className} ${!loaded ? 'skeleton' : ''}`}>
      <img
        ref={imgRef}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        className={`w-full h-full object-cover transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

const Media: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedVideo, setSelectedVideo] = useState<VideoAsset | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [isHoveringControls, setIsHoveringControls] = useState(false);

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
  }, [activeCategory]);

  useEffect(() => {
    let interval: number;
    if (selectedVideo && isPlaying) {
      interval = window.setInterval(() => {
        setPlayProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.15;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [selectedVideo, isPlaying]);

  const handleVideoSelect = (vid: VideoAsset) => {
    setSelectedVideo(vid);
    setPlayProgress(0);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = (x / rect.width) * 100;
    setPlayProgress(Math.min(100, Math.max(0, pct)));
  };

  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = (x / rect.width) * 100;
    setVolume(Math.min(100, Math.max(0, pct)));
    if (pct > 0) setIsMuted(false);
  };

  const galleryImages: ImageAsset[] = [
    { url: "https://images.unsplash.com/photo-1473163928189-3f409f76a0b8?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_01", location: "CENTRAL_HUB", timestamp: "OCT_2024", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1519922639192-e73293ca430e?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_02", location: "VILLAGE_ALPHA", timestamp: "SEP_2024", category: 'OUTREACH' },
    { url: "https://images.unsplash.com/photo-1526951459441-260179b48443?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_03", location: "NORTH_RIDGE", timestamp: "AUG_2024", category: 'COMMUNITY' },
    { url: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_04", location: "OUTREACH_Z_09", timestamp: "JUL_2024", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1532186651327-6ac23687d189?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_05", location: "RURAL_NODE", timestamp: "JUN_2024", category: 'COMMUNITY' },
    { url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_06", location: "CITY_CORRIDOR", timestamp: "MAY_2024", category: 'OUTREACH' },
    { url: "https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_07", location: "MARKET_MISSION", timestamp: "APR_2024", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_08", location: "MOUNTAIN_UPLINK", timestamp: "MAR_2024", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_09", location: "COASTAL_SECTOR", timestamp: "FEB_2024", category: 'COMMUNITY' },
    { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_10", location: "RIVER_DELTA", timestamp: "JAN_2024", category: 'OUTREACH' },
    { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_11", location: "FOREST_ENCLAVE", timestamp: "DEC_2023", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_12", location: "PEAK_ALTITUDE", timestamp: "NOV_2023", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_13", location: "VALLEY_STATION", timestamp: "OCT_2023", category: 'COMMUNITY' },
    { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_14", location: "MEADOW_EXPANSION", timestamp: "SEP_2023", category: 'OUTREACH' },
    { url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_15", location: "ISLAND_NODE", timestamp: "AUG_2023", category: 'FIELD' },
    { url: "https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&q=80&w=1200", id: "IMG_CAP_16", location: "RESERVE_ALPHA", timestamp: "JUL_2023", category: 'COMMUNITY' },
  ];

  const filteredImages = activeCategory === 'ALL' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const videos: VideoAsset[] = [
    { id: "vid_01", title: "Village Outreach Documentary", duration: "12:45", thumbnail: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800", category: "DOCUMENTARY" },
    { id: "vid_02", title: "The Power of One Bible", duration: "05:12", thumbnail: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=800", category: "SHORT_FILM" },
    { id: "vid_03", title: "Raipur Spiritual Awakening", duration: "08:30", thumbnail: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=800", category: "FIELD_LOG" },
    { id: "vid_04", title: "Community Water Project", duration: "06:15", thumbnail: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800", category: "RELIEF_LOG" },
    { id: "vid_05", title: "Frontier Church Planting", duration: "15:20", thumbnail: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=800", category: "FIELD_LOG" },
    { id: "vid_06", title: "Medical Mission Overview", duration: "10:05", thumbnail: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800", category: "RELIEF_LOG" },
  ];

  const handleNextImage = useCallback(() => {
    if (currentImageIndex !== null) {
      setCurrentImageIndex((prev) => (prev! + 1) % filteredImages.length);
      setIsZoomed(false);
    }
  }, [currentImageIndex, filteredImages]);

  const handlePrevImage = useCallback(() => {
    if (currentImageIndex !== null) {
      setCurrentImageIndex((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
      setIsZoomed(false);
    }
  }, [currentImageIndex, filteredImages]);

  const selectedImage = currentImageIndex !== null ? filteredImages[currentImageIndex] : null;

  return (
    <div className="flex flex-col futuristic-grid min-h-screen pt-32 sm:pt-48 pb-24">
      {/* Header */}
      <section className="mb-16 sm:mb-24 text-center reveal px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[9px] sm:text-[11px] font-black mosh-blue-text uppercase tracking-[0.4em] sm:tracking-[0.5em] mb-4 sm:mb-6 mono italic animate-pulse">// ACCESSING_FIELD_DATA_REPOSITORY</h2>
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-white tracking-tighter uppercase italic leading-[0.85] drop-shadow-[0_0_20px_rgba(14,165,233,0.4)]">
            Intelligence <br/><span className="mosh-blue-text">& Artifacts</span>
          </h1>
        </div>
      </section>

      {/* Categories Terminal */}
      <section className="max-w-7xl mx-auto px-6 mb-16 sm:mb-24 reveal">
        <div className="glass p-2 sm:p-3 rounded-2xl sm:rounded-3xl flex flex-wrap justify-center gap-2 sm:gap-3 border-white/5 bg-slate-950/40 shadow-2xl">
          {['ALL', 'FIELD', 'OUTREACH', 'COMMUNITY'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-3 sm:px-10 sm:py-4 rounded-xl sm:rounded-2xl text-[9px] sm:text-[11px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] transition-all duration-500 ${activeCategory === cat ? 'mosh-blue-bg text-slate-900 shadow-[0_0_30px_#0ea5e9] scale-105' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Video Documentary Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24 sm:mb-40 reveal">
        <div className="flex justify-between items-end mb-10 sm:mb-16 border-l-4 sm:border-l-8 border-sky-500 pl-6 sm:pl-10">
          <div>
            <h2 className="text-[10px] sm:text-sm font-black text-sky-400 uppercase tracking-[0.3em] sm:tracking-[0.4em] mono mb-2 sm:mb-3 italic">/comms_uplink_video</h2>
            <h3 className="text-2xl sm:text-5xl font-black text-white italic uppercase tracking-tighter">Mission Intelligence Logs</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
          {videos.map((vid) => (
            <div 
              key={vid.id} 
              className="glass p-6 sm:p-8 rounded-[2rem] sm:rounded-[3.5rem] border-white/5 group cursor-pointer hover:border-sky-500/40 transition-all duration-500 relative overflow-hidden"
              onClick={() => handleVideoSelect(vid)}
            >
              <div className="aspect-video overflow-hidden rounded-2xl sm:rounded-3xl mb-6 sm:mb-10 relative border border-white/10 bg-slate-900">
                <LazyImage 
                  src={vid.thumbnail} 
                  alt={vid.title} 
                  className="w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-500/50 flex items-center justify-center group-hover:scale-125 transition-transform duration-700 shadow-[0_0_30px_rgba(14,165,233,0.4)]">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current translate-x-1" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 glass px-3 py-1 sm:px-4 sm:py-2 text-[9px] sm:text-[11px] mono text-white rounded-lg font-black uppercase tracking-widest border-white/10">
                  {vid.duration}
                </div>
              </div>
              <div className="mb-4 flex items-center space-x-3">
                <span className="mosh-blue-text text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] mono">{vid.category}</span>
                <span className="h-1 w-1 bg-slate-800 rounded-full"></span>
                <span className="text-slate-600 text-[8px] sm:text-[9px] mono uppercase font-bold tracking-widest">ID: {vid.id}</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-white group-hover:mosh-blue-text transition-colors duration-500 italic tracking-tighter mb-2 sm:mb-3 text-glitch-hover cursor-crosshair">{vid.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Tactical Stills Gallery */}
      <section className="max-w-7xl mx-auto px-6 mb-24 sm:mb-40 reveal">
        <div className="mb-10 sm:mb-16 border-l-4 sm:border-l-8 border-indigo-600 pl-6 sm:pl-10">
          <h2 className="text-[10px] sm:text-sm font-black mosh-blue-text uppercase tracking-[0.3em] sm:tracking-[0.4em] mono mb-2 sm:mb-3 italic">// VISUAL_ASSETS_ARCHIVE</h2>
          <h3 className="text-2xl sm:text-5xl font-black text-white italic uppercase tracking-tighter">Tactical Artifacts</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
          {filteredImages.map((img, i) => (
            <div 
              key={`${img.id}-${i}`} 
              className="aspect-square glass rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden group relative border border-white/5 cursor-zoom-in transition-all duration-700 hover:scale-[1.03]"
              onClick={() => setCurrentImageIndex(i)}
            >
              <LazyImage 
                src={img.url} 
                alt={`Field Asset ${img.id}`} 
                className="w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none hidden sm:block">
                 <div className="absolute inset-0 bg-sky-500/10 backdrop-blur-[3px]"></div>
                 <div className="absolute top-6 left-6 mono text-[8px] text-sky-400 font-black uppercase tracking-[0.2em]">
                    LOC: {img.location} <br/>
                    ID: {img.id}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 md:p-10">
          <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-[20px]" onClick={() => { setSelectedVideo(null); setIsPlaying(false); }}></div>
          <div className="relative glass w-full max-w-7xl rounded-[2rem] sm:rounded-[4rem] border-sky-500/30 overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
            
            <div 
              className="aspect-video bg-black flex flex-col relative group/player overflow-hidden"
              onMouseEnter={() => setIsHoveringControls(true)}
              onMouseLeave={() => setIsHoveringControls(false)}
            >
               <img 
                 src={selectedVideo.thumbnail} 
                 className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isPlaying || playProgress > 0 ? 'opacity-30' : 'opacity-0'}`} 
               />

               {/* Top HUD */}
               <div className={`absolute top-0 left-0 w-full p-4 sm:p-10 flex justify-between items-start z-30 transition-all ${isHoveringControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="glass px-4 py-2 sm:px-8 sm:py-4 rounded-xl sm:rounded-2xl border-sky-500/20 flex items-center space-x-3 sm:space-x-5 backdrop-blur-2xl">
                    <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full ${isPlaying ? 'bg-red-600 animate-pulse shadow-[0_0_15px_#dc2626]' : 'bg-slate-700 shadow-none'}`}></div>
                    <div className="flex flex-col">
                      <span className="mono text-[8px] sm:text-[11px] text-white font-black uppercase tracking-widest">{isPlaying ? 'LIVE_UPLINK' : 'UPLINK_STANDBY'}</span>
                      <span className="mono text-[6px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-widest">{selectedVideo.id}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setSelectedVideo(null); setIsPlaying(false); }}
                    className="p-3 sm:p-5 rounded-full glass border-white/10 text-white hover:text-sky-400 bg-slate-900/40"
                  >
                    <svg className="w-5 h-5 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
               </div>

               {!isPlaying && (
                 <div className="absolute inset-0 flex items-center justify-center z-20">
                   <button 
                    onClick={() => setIsPlaying(true)}
                    className="w-16 h-16 sm:w-32 sm:h-32 rounded-full glass border-sky-500/50 flex items-center justify-center hover:scale-110 hover:border-sky-500 transition-all bg-slate-900/60 backdrop-blur-2xl"
                   >
                     <svg className="w-8 h-8 sm:w-14 sm:h-14 text-sky-400 fill-current translate-x-1 sm:translate-x-2" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                     </svg>
                   </button>
                 </div>
               )}

               {/* Bottom Controls */}
               <div className={`absolute bottom-0 left-0 w-full p-6 sm:p-12 z-30 transition-all bg-gradient-to-t from-black via-black/80 to-transparent ${isHoveringControls || !isPlaying ? 'opacity-100' : 'opacity-0'}`}>
                  <div className="group/seek mb-6 sm:mb-10 relative cursor-pointer" onClick={handleSeek}>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full shadow-[0_0_10px_#0ea5e9]" style={{ width: `${playProgress}%` }}></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4 sm:space-x-12">
                      <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-sky-400 transition-all">
                        {isPlaying ? (
                          <svg className="w-8 h-8 sm:w-12 sm:h-12 fill-current" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                        ) : (
                          <svg className="w-8 h-8 sm:w-12 sm:h-12 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                        )}
                      </button>
                      <div className="hidden sm:block mono text-[12px] text-white font-black tracking-widest bg-slate-900/80 px-4 py-2 rounded-xl border border-white/10">
                        {Math.floor((playProgress / 100) * 12).toString().padStart(2, '0')}:{Math.floor(((playProgress / 100) * 12 * 60) % 60).toString().padStart(2, '0')} / {selectedVideo.duration}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 sm:space-x-10">
                       <span className="mono text-[8px] sm:text-[12px] text-sky-400 font-black uppercase">4K_SECURE</span>
                       <svg className="w-5 h-5 sm:w-6 sm:h-6 text-slate-500 hover:text-white transition-colors cursor-pointer" fill="currentColor" viewBox="0 0 24 24"><path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/></svg>
                    </div>
                  </div>
               </div>
            </div>

            {/* Modal Info Footer */}
            <div className="p-8 sm:p-14 bg-slate-950/95 border-t border-white/5 backdrop-blur-3xl overflow-y-auto">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-10">
                <div className="max-w-3xl">
                  <div className="text-[9px] sm:text-[11px] font-black text-sky-400 uppercase mono tracking-[0.4em] mb-2 sm:mb-4">// {selectedVideo.category}</div>
                  <h2 className="text-2xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-4 sm:mb-6 leading-none">{selectedVideo.title}</h2>
                  <p className="text-slate-500 text-sm sm:text-lg font-light leading-relaxed">Encrypted tactical documentation of field operations in high-priority unreached sectors.</p>
                </div>
                <div className="glass px-8 py-4 sm:px-12 sm:py-8 rounded-2xl sm:rounded-[2rem] border-sky-500/20 bg-slate-900/40 w-full md:w-auto text-center">
                  <span className="text-white font-black mono text-xs sm:text-base uppercase tracking-widest shimmer-text">MISSION_RECON_V5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-8">
          <div className="absolute inset-0 bg-slate-950/98 backdrop-blur-[20px]" onClick={() => setCurrentImageIndex(null)}></div>
          <div className="relative glass w-full max-w-6xl rounded-[2rem] sm:rounded-[4rem] border-sky-500/30 overflow-hidden shadow-2xl flex flex-col h-[90vh]">
            <div className="relative flex-grow bg-black flex items-center justify-center overflow-hidden">
               <img 
                src={selectedImage.url} 
                className={`w-full h-full object-contain transition-transform duration-700 ${isZoomed ? 'scale-150' : 'scale-100'}`}
                alt="Selected Artifact"
                onClick={() => setIsZoomed(!isZoomed)}
               />
               
               <button onClick={() => setCurrentImageIndex(null)} className="absolute top-6 right-6 z-20 p-3 sm:p-5 rounded-full glass border-white/10 text-white bg-slate-900/60">
                 <svg className="w-5 h-5 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
            </div>

            <div className="p-6 sm:p-14 bg-slate-950/95 border-t border-white/5">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <div className="text-[9px] sm:text-[11px] font-black text-sky-400 uppercase mono tracking-[0.4em] mb-2">// {selectedImage.category}</div>
                  <h2 className="text-xl sm:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">{selectedImage.id}</h2>
                </div>
                <div className="flex space-x-8 sm:space-x-20">
                  <div className="text-left sm:text-right">
                    <div className="text-[8px] sm:text-[11px] text-slate-500 uppercase mono mb-1 sm:mb-2">REGION</div>
                    <div className="text-white font-black mono uppercase text-xs sm:text-lg">{selectedImage.location}</div>
                  </div>
                  <div className="text-left sm:text-right border-l border-white/10 pl-8 sm:pl-20">
                    <div className="text-[8px] sm:text-[11px] text-slate-500 uppercase mono mb-1 sm:mb-2">TIMESTAMP</div>
                    <div className="text-white font-black mono text-xs sm:text-lg">{selectedImage.timestamp}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Media;
