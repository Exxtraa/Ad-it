import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles, Play, Pause, Download, Zap, Link2, Search, FileText, Mic,
  Film, Mail, UserCheck, RefreshCw, Languages, Check, Send
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

export default function App() {
  // --- React State Hooks ---
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [productUrl, setProductUrl] = useState('https://shopzenith.com/portable-espresso');
  const [genStatus, setGenStatus] = useState('idle'); // idle | loading | complete
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [resultVideoData, setResultVideoData] = useState({ url: '', caption: '' });
  const [showModal, setShowModal] = useState(false);

  // --- Refs for GSAP & 3D Tilt ---
  const timelineProgressRef = useRef(null);
  const timelineContainerRef = useRef(null);
  const mapContainerRef = useRef(null);
  const mapSectionRef = useRef(null);
  const resultVideoRef = useRef(null);

  // Mock vertical videos to rotate in generation widget
  const mockVideos = [
    {
      url: 'https://assets.mixkit.co/videos/preview/mixkit-holding-a-smartphone-showing-a-graph-40058-large.mp4',
      caption: '🔥 Get 2x faster insights using our Zenith app. Setup in minutes! 📈 #productivity'
    },
    {
      url: 'https://assets.mixkit.co/videos/preview/mixkit-girl-taking-selfie-in-mirror-40292-large.mp4',
      caption: '✨ Honestly, this skincare routine saved my face. 10/10 check the link below!'
    }
  ];

  // --- Smooth Scroll & GSAP ScrollTriggers ---
  useEffect(() => {
    // 1. Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Synchronize GSAP with Lenis
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);

    // 3. GSAP scroll line timeline progress animation
    if (timelineProgressRef.current && timelineContainerRef.current) {
      gsap.to(timelineProgressRef.current, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: timelineContainerRef.current,
          start: 'top 30%',
          end: 'bottom 70%',
          scrub: true,
        }
      });
    }

    // 4. Glow timeline connector step dots on viewport entry
    const steps = document.querySelectorAll('.timeline-step-element');
    steps.forEach((step) => {
      ScrollTrigger.create({
        trigger: step,
        start: 'top 50%',
        onEnter: () => step.classList.add('timeline-dot-scrolled'),
        onLeaveBack: () => step.classList.remove('timeline-dot-scrolled')
      });
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // --- 3D World Map Mouse Tilt ---
  const handleMapMouseMove = (e) => {
    if (!mapSectionRef.current || !mapContainerRef.current) return;
    const rect = mapSectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - (rect.width / 2);
    const y = e.clientY - rect.top - (rect.height / 2);

    // Maximum 12 degrees perspective tilt angle
    const xAngle = (x / (rect.width / 2)) * 12;
    const yAngle = -(y / (rect.height / 2)) * 12;

    mapContainerRef.current.style.transform = `rotateY(${xAngle}deg) rotateX(${yAngle}deg)`;
  };

  const handleMapMouseLeave = () => {
    if (!mapContainerRef.current) return;
    mapContainerRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  // --- Simulated Scraper Pipeline ---
  const handleGenerateAd = () => {
    if (!productUrl.trim()) {
      alert('Please enter a valid product page URL.');
      return;
    }
    setGenStatus('loading');
    setProgress(0);
    setActiveStep(0);

    const stepMarkers = [0, 25, 50, 75, 100];
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += 2.0;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);

      // Map progress values to step indexes
      if (currentProgress >= 25 && currentProgress < 50) setActiveStep(1);
      else if (currentProgress >= 50 && currentProgress < 75) setActiveStep(2);
      else if (currentProgress >= 75 && currentProgress < 100) setActiveStep(3);
      else if (currentProgress >= 100) setActiveStep(4);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setGenStatus('complete');
          const randomAd = mockVideos[Math.floor(Math.random() * mockVideos.length)];
          setResultVideoData(randomAd);
          setVideoPlaying(true);
        }, 600);
      }
    }, 45);
  };

  // Reset ad generator simulator
  const handleResetGenerator = () => {
    setGenStatus('idle');
    setProgress(0);
    setActiveStep(0);
  };

  const toggleVideoPlayback = () => {
    if (!resultVideoRef.current) return;
    if (videoPlaying) {
      resultVideoRef.current.pause();
    } else {
      resultVideoRef.current.play();
    }
    setVideoPlaying(!videoPlaying);
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-body overflow-x-hidden antialiased">

      {/* Floating Glass Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] w-[90%] max-w-[800px]">
        <div className="flex items-center justify-between bg-bg-card/65 backdrop-blur-lg border border-white/10 rounded-full px-6 py-2 shadow-2xl">
          <div className="hidden sm:flex items-center gap-6">
            <a href="#hero" className="font-heading text-sm font-medium text-text-muted hover:text-white transition-all px-3 py-1 rounded-full hover:bg-white/5">Home</a>
            <a href="#why-choose" className="font-heading text-sm font-medium text-text-muted hover:text-white transition-all px-3 py-1 rounded-full hover:bg-white/5">Features</a>
          </div>

          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-9 h-9 bg-black rounded-lg flex items-center justify-center border border-white/10 overflow-hidden shadow-[0_4px_10px_rgba(0,255,179,0.15)] transition-all group-hover:border-neon-green group-hover:shadow-neon-glow">
              <svg className="w-[85%] h-[85%] transition-all group-hover:rotate-[45deg] group-hover:scale-105" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="silver-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="20%" stopColor="#d8d8d8" />
                    <stop offset="50%" stopColor="#f5f5f5" />
                    <stop offset="75%" stopColor="#7c7c7c" />
                    <stop offset="100%" stopColor="#2a2a2a" />
                  </linearGradient>
                  <filter id="metallic-bevel" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.6" />
                  </filter>
                </defs>
                <g filter="url(#metallic-bevel)">
                  <path d="M44 12C44 9.8 45.8 8 48 8H52C54.2 8 56 9.8 56 12V40H44V12Z" fill="url(#silver-grad)" />
                  <path d="M44 60H56V88C56 90.2 54.2 92 52 92H48C45.8 92 44 90.2 44 88V60Z" fill="url(#silver-grad)" />
                  <path d="M12 44H40V56H12C9.8 56 8 54.2 8 52V48C8 45.8 9.8 44 12 44Z" fill="url(#silver-grad)" />
                  <path d="M60 44H88C90.2 44 92 45.8 92 48V52C92 54.2 90.2 56 88 56H60V44Z" fill="url(#silver-grad)" />
                  <path d="M22.8 17.2C21.3 15.6 21.3 13.1 22.8 11.6L25.6 8.8C27.1 7.3 29.6 7.3 31.2 8.8L50 27.6L41.5 36.1L22.8 17.2Z" fill="url(#silver-grad)" />
                  <path d="M68.8 63.9L87.2 82.3C88.7 83.8 88.7 86.3 87.2 87.9L84.4 90.7C82.9 92.2 80.4 92.2 78.8 90.7L60 71.9L68.8 63.9Z" fill="url(#silver-grad)" />
                  <path d="M78.8 8.8C80.4 7.3 82.9 7.3 84.4 8.8L87.2 11.6C88.7 13.1 88.7 15.6 87.2 17.2L68.8 35.6L60.3 27.1L78.8 8.8Z" fill="url(#silver-grad)" />
                  <path d="M31.2 90.7L12.8 72.3C11.3 70.8 11.3 68.3 12.8 66.7L15.6 63.9C17.1 62.4 19.6 62.4 21.2 63.9L40 82.7L31.2 90.7Z" fill="url(#silver-grad)" />
                </g>
                <circle cx="50" cy="50" r="14" fill="#0c0c0e" stroke="url(#silver-grad)" strokeWidth="4.5" />
                <circle cx="50" cy="50" r="5" fill="#00ffb3" />
              </svg>
            </div>
            <span className="font-heading font-extrabold text-2xl tracking-tighter">Ad<span className="text-neon-green">it</span></span>
          </div>

          <div className="hidden sm:flex items-center gap-6">
            <a href="#how-it-works" className="font-heading text-sm font-medium text-text-muted hover:text-white transition-all px-3 py-1 rounded-full hover:bg-white/5">How It Works</a>
            <a href="#why-choose" className="font-heading text-sm font-medium text-text-muted hover:text-white transition-all px-3 py-1 rounded-full hover:bg-white/5">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section & Orbs */}
      <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-16 overflow-hidden">
 <div className="max-w-[900px] text-center z-10 mb-16">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            Create UGC Ads That Actually Convert
          </h1>

          <p className="text-[1.1rem] leading-relaxed text-text-muted max-w-[650px] mx-auto mb-10">
            Turn a simple prompt into scroll-stopping creator content in seconds. <br className="hidden sm:inline" />
            No creators. No filming. No editing.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button
              onClick={handleGenerateAd}
              className="relative inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-bg-card border border-white/10 hover:border-neon-green hover:shadow-neon-glow rounded-full font-heading font-semibold text-sm transition-all group"
            >
              <div className="absolute inset-x-4 -bottom-1 h-3 bg-neon-green/20 blur-md rounded-full group-hover:bg-neon-green/40 transition-all"></div>
              <span>Generate image</span>
              <span className="text-neon-green font-bold">→</span>
            </button>
          </div>
        </div>


        {/* ── Infinite R→L UGC Marquee ── */}
        {(() => {
          const [ugcVisible, setUgcVisible] = React.useState(false);
          const marqueeRef = React.useRef(null);

          React.useEffect(() => {
            const onScroll = () => setUgcVisible(window.scrollY > 60);
            window.addEventListener('scroll', onScroll, { passive: true });
            return () => window.removeEventListener('scroll', onScroll);
          }, []);

          const cards = [
            { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', label: 'Creator Hook', tag: '4.2M views', cat: 'Lifestyle' },
            { img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=400&auto=format&fit=crop', label: 'Viral Reel', tag: '2.8M views', cat: 'Fashion' },
            { img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400&auto=format&fit=crop', label: 'SaaS Ad', tag: '1.1M views', cat: 'Tech' },
            { img: 'https://images.unsplash.com/photo-1548849670-3309d6e50f53?q=80&w=400&auto=format&fit=crop', label: 'Neon Drop', tag: '6.3M views', cat: 'Beauty' },
            { img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=400&auto=format&fit=crop', label: 'Product Reveal', tag: '3.5M views', cat: 'Auto' },
            { img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', label: 'Style Flex', tag: '2.1M views', cat: 'Fashion' },
            { img: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=400&auto=format&fit=crop', label: 'Tech Review', tag: '5.0M views', cat: 'Tech' },
            { img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400&auto=format&fit=crop', label: 'Code Aesthetic', tag: '980K views', cat: 'SaaS' },
            { img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=400&auto=format&fit=crop', label: 'Street Promo', tag: '1.7M views', cat: 'Urban' },
            { img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=400&auto=format&fit=crop', label: 'Brand Story', tag: '3.3M views', cat: 'Lifestyle' },
          ];

          return (
            <div
              ref={marqueeRef}
              className="w-full overflow-hidden relative z-10 mb-10 select-none"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
              }}
            >
              <style>{`
                @keyframes ugc-marquee {
                  from { transform: translateX(0); }
                  to   { transform: translateX(-50%); }
                }
              `}</style>

              <div
                className="flex gap-3 py-5"
                style={{ animation: 'ugc-marquee 38s linear infinite', width: 'max-content' }}
              >
                {[...cards, ...cards].map((card, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 relative rounded-2xl overflow-hidden bg-slate-900"
                    style={{
                      width: '100px',
                      aspectRatio: '9 / 16',
                      border: '1px solid rgba(255,255,255,0.07)',
                      boxShadow: '0 10px 35px rgba(0,0,0,0.65)',
                    }}
                  >
                    <img
                      src={card.img}
                      className="w-full h-full object-cover"
                      alt={card.label}
                      style={{ filter: i % 10 === 0 ? 'grayscale(0.6) contrast(1.1)' : 'none' }}
                    />

                    {/* Bottom gradient always present */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.1) 45%, transparent 70%)' }}
                    />

                    {/* UGC AD badge – top-left, appears on scroll */}
                    <div
                      className="absolute top-2 left-2"
                      style={{
                        opacity: ugcVisible ? 1 : 0,
                        transform: ugcVisible ? 'translateY(0px)' : 'translateY(-6px)',
                        transition: `opacity 0.55s ease ${(i % 10) * 0.04}s, transform 0.55s ease ${(i % 10) * 0.04}s`,
                      }}
                    >
                      <span
                        className="text-[0.48rem] font-heading font-bold px-1.5 py-0.5 rounded-full tracking-widest uppercase"
                        style={{ background: 'rgba(0,255,179,0.18)', border: '1px solid rgba(0,255,179,0.45)', color: '#00ffb3' }}
                      >
                        UGC AD
                      </span>
                    </div>

                    {/* Category pill – top-right */}
                    <div
                      className="absolute top-2 right-2"
                      style={{
                        opacity: ugcVisible ? 1 : 0,
                        transform: ugcVisible ? 'translateY(0px)' : 'translateY(-6px)',
                        transition: `opacity 0.55s ease ${(i % 10) * 0.04 + 0.05}s, transform 0.55s ease ${(i % 10) * 0.04 + 0.05}s`,
                      }}
                    >
                      <span
                        className="text-[0.42rem] font-heading font-semibold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)' }}
                      >
                        {card.cat}
                      </span>
                    </div>

                    {/* Bottom info: label + views */}
                    <div
                      className="absolute bottom-0 left-0 right-0 px-2 pb-2"
                      style={{
                        opacity: ugcVisible ? 1 : 0,
                        transform: ugcVisible ? 'translateY(0px)' : 'translateY(8px)',
                        transition: `opacity 0.5s ease ${(i % 10) * 0.04}s, transform 0.5s ease ${(i % 10) * 0.04}s`,
                      }}
                    >
                      <p className="text-white font-heading font-bold leading-tight" style={{ fontSize: '0.52rem' }}>{card.label}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#00ffb3', display: 'inline-block' }} />
                        <p className="font-mono" style={{ fontSize: '0.42rem', color: '#00ffb3' }}>{card.tag}</p>
                      </div>
                    </div>

                    {/* Subtle neon scan line on every 4th card */}
                    {i % 4 === 0 && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'linear-gradient(90deg, transparent 48%, rgba(0,255,179,0.35) 50%, transparent 52%)' }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* ── Second R→L UGC Marquee (offset, reverse direction) ── */}
        {(() => {
          const [ugcVisible2, setUgcVisible2] = React.useState(false);

          React.useEffect(() => {
            const onScroll = () => setUgcVisible2(window.scrollY > 60);
            window.addEventListener('scroll', onScroll, { passive: true });
            return () => window.removeEventListener('scroll', onScroll);
          }, []);

          const cards2 = [
            { img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=400&auto=format&fit=crop', label: 'Brand Story', tag: '3.3M views', cat: 'Lifestyle' },
            { img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=400&auto=format&fit=crop', label: 'Street Promo', tag: '1.7M views', cat: 'Urban' },
            { img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400&auto=format&fit=crop', label: 'Code Drop', tag: '980K views', cat: 'SaaS' },
            { img: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=400&auto=format&fit=crop', label: 'Tech Unbox', tag: '5.0M views', cat: 'Tech' },
            { img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop', label: 'Style Drop', tag: '2.1M views', cat: 'Fashion' },
            { img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=400&auto=format&fit=crop', label: 'Moto Ad', tag: '3.5M views', cat: 'Auto' },
            { img: 'https://images.unsplash.com/photo-1548849670-3309d6e50f53?q=80&w=400&auto=format&fit=crop', label: 'Glow Up', tag: '6.3M views', cat: 'Beauty' },
            { img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=400&auto=format&fit=crop', label: 'Desk Setup', tag: '1.1M views', cat: 'Tech' },
            { img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=400&auto=format&fit=crop', label: 'Grunge Reel', tag: '2.8M views', cat: 'Fashion' },
            { img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop', label: 'Founder Hook', tag: '4.2M views', cat: 'Lifestyle' },
          ];

          return (
            <div
              className="w-full overflow-hidden relative z-10 mb-10 select-none"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
              }}
            >
              <style>{`
                @keyframes ugc-marquee-ltr {
                  from { transform: translateX(-50%); }
                  to   { transform: translateX(0); }
                }
              `}</style>

              <div
                className="flex gap-3 py-5"
                style={{ animation: 'ugc-marquee-ltr 42s linear infinite', width: 'max-content' }}
              >
                {[...cards2, ...cards2].map((card, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 relative rounded-2xl overflow-hidden bg-slate-900"
                    style={{
                      width: '100px',
                      aspectRatio: '9 / 16',
                      border: '1px solid rgba(255,255,255,0.07)',
                      boxShadow: '0 10px 35px rgba(0,0,0,0.65)',
                    }}
                  >
                    <img
                      src={card.img}
                      className="w-full h-full object-cover"
                      alt={card.label}
                      style={{ filter: i % 7 === 0 ? 'grayscale(0.5) contrast(1.1)' : 'none' }}
                    />

                    {/* Bottom gradient always present */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.1) 45%, transparent 70%)' }}
                    />

                    {/* UGC AD badge – top-left, appears on scroll */}
                    <div
                      className="absolute top-2 left-2"
                      style={{
                        opacity: ugcVisible2 ? 1 : 0,
                        transform: ugcVisible2 ? 'translateY(0px)' : 'translateY(-6px)',
                        transition: `opacity 0.55s ease ${(i % 10) * 0.04}s, transform 0.55s ease ${(i % 10) * 0.04}s`,
                      }}
                    >
                      <span
                        className="text-[0.48rem] font-heading font-bold px-1.5 py-0.5 rounded-full tracking-widest uppercase"
                        style={{ background: 'rgba(0,255,179,0.18)', border: '1px solid rgba(0,255,179,0.45)', color: '#00ffb3' }}
                      >
                        UGC AD
                      </span>
                    </div>

                    {/* Category pill – top-right */}
                    <div
                      className="absolute top-2 right-2"
                      style={{
                        opacity: ugcVisible2 ? 1 : 0,
                        transform: ugcVisible2 ? 'translateY(0px)' : 'translateY(-6px)',
                        transition: `opacity 0.55s ease ${(i % 10) * 0.04 + 0.05}s, transform 0.55s ease ${(i % 10) * 0.04 + 0.05}s`,
                      }}
                    >
                      <span
                        className="text-[0.42rem] font-heading font-semibold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.8)' }}
                      >
                        {card.cat}
                      </span>
                    </div>

                    {/* Bottom info: label + views */}
                    <div
                      className="absolute bottom-0 left-0 right-0 px-2 pb-2"
                      style={{
                        opacity: ugcVisible2 ? 1 : 0,
                        transform: ugcVisible2 ? 'translateY(0px)' : 'translateY(8px)',
                        transition: `opacity 0.5s ease ${(i % 10) * 0.04}s, transform 0.5s ease ${(i % 10) * 0.04}s`,
                      }}
                    >
                      <p className="text-white font-heading font-bold leading-tight" style={{ fontSize: '0.52rem' }}>{card.label}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#00ffb3', display: 'inline-block' }} />
                        <p className="font-mono" style={{ fontSize: '0.42rem', color: '#00ffb3' }}>{card.tag}</p>
                      </div>
                    </div>

                    {/* Subtle neon scan line on every 5th card */}
                    {i % 5 === 0 && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: 'linear-gradient(90deg, transparent 48%, rgba(0,255,179,0.35) 50%, transparent 52%)' }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        <div className="glow-orb glow-orb-1 top-[10%] left-[20%] w-[300px] h-[300px] bg-neon-green"></div>
        <div className="glow-orb glow-orb-2 bottom-[20%] right-[15%] w-[400px] h-[400px] bg-neon-blue opacity-15"></div>

       

        {/* Feature Cards Grid (matching screenshot) */}
        <div id="features-interactive" className="grid grid-cols-1 md:grid-cols-3 gap-8 w-[90%] max-w-[1200px] mx-auto z-10 text-center items-start">

          {/* Feature 1 */}
          <div className="flex flex-col items-center p-6">
            <h3 className="font-heading text-lg font-bold tracking-tight mb-2">Lightning-Fast<br />Image Generation</h3>
            <p className="text-text-muted leading-relaxed text-xs max-w-[280px]">
              Type what you imagine, hit enter, and watch AI bring it to life in moments.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center p-6">
            <h3 className="font-heading text-lg font-bold tracking-tight mb-2">Multiple Styles &<br />Customization</h3>
            <p className="text-text-muted leading-relaxed text-xs max-w-[280px]">
              Pick a style and fine-tune details like color, lighting, and mood.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center p-6">
            <h3 className="font-heading text-lg font-bold tracking-tight mb-2">High-Resolution<br />Downloads</h3>
            <p className="text-text-muted leading-relaxed text-xs max-w-[280px]">
              Export your creations in high-quality resolution for print, web, or social media.
            </p>
          </div>

        </div>
      </section>



      {/* How It Works (Scroll-Linked Timeline) */}
      <section id="how-it-works" className="relative py-24 px-4 overflow-hidden">
        <div className="glow-orb glow-orb-3 top-[40%] right-[5%] w-[350px] h-[350px] bg-neon-green opacity-15"></div>
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mb-4">How It Works</h2>
          <p className="text-text-muted text-[1.05rem] max-w-[600px] mx-auto leading-relaxed">
            Create engaging UGC-like ads in just three simple and quick steps.
          </p>
        </div>

        <div ref={timelineContainerRef} className="relative max-w-[1100px] mx-auto mt-16">
          {/* Scroll Connected Vertical Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/5 z-1">
            <div ref={timelineProgressRef} className="absolute top-0 left-0 w-full h-0 bg-neon-green shadow-[0_0_12px_#00ffb3] origin-top"></div>
          </div>

          {/* Step 1 */}
          <div className="timeline-step-element flex flex-col md:flex-row justify-between items-center relative z-10 mb-36">
            <div className="w-full md:w-[44%] text-left">
              <div className="inline-flex items-center gap-2.5 font-heading font-bold text-neon-green text-md mb-4">
                <span className="w-7 h-7 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center text-xs">1</span> Create Your Product
              </div>
              <h3 className="font-heading text-3xl font-extrabold leading-tight tracking-tight mb-4">Extract Product selling points in seconds</h3>
              <p className="text-text-muted text-[0.98rem] leading-relaxed">
                Paste your website URL — we automatically pull your product's description and key selling points, ready for generating captions and video scripts.
              </p>
            </div>
            <div className="w-full md:w-[46%] mt-8 md:mt-0 perspective-1000">
              <div className="bg-bg-card/80 border border-white/5 rounded-2xl shadow-2xl rotate-y-[-5deg] rotate-x-[2deg] hover:rotate-0 transition-all duration-300 w-full">
                <div className="bg-white/[0.02] border-b border-white/5 px-5 py-3 flex items-center gap-1.5">
                  <span className="circle-dot red w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="circle-dot yellow w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="circle-dot green w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-heading text-[0.7rem] text-text-dark font-semibold">ad-it.com/workspace</span>
                </div>
                <div className="p-6 text-left">
                  <div className="mb-4">
                    <label className="block text-[0.7rem] text-text-dark font-semibold uppercase tracking-wider mb-1.5">Product Name</label>
                    <div className="bg-white/[0.03] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-white">Zenith Portable Espresso Maker</div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-[0.7rem] text-text-dark font-semibold uppercase tracking-wider mb-1.5">Product Link</label>
                    <div className="bg-white/[0.03] border border-white/5 rounded-lg px-3.5 py-2.5 text-xs text-neon-green underline">https://shopzenith.com/portable-espresso</div>
                  </div>
                  <div className="flex gap-2 mb-4">
                    <span className="bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded text-[0.68rem] text-text-muted">⚡ Auto-Scraping</span>
                    <span className="bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded text-[0.68rem] text-text-muted">📦 Core Features Found</span>
                  </div>
                  <button className="bg-neon-green/50 text-black/50 font-heading font-semibold text-xs py-2.5 rounded-lg w-full cursor-not-allowed">Extract Copy</button>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black rounded-full flex items-center justify-center z-20">
              <div className="dot-inner w-3 h-3 bg-white/10 rounded-full transition-all duration-300"></div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="timeline-step-element flex flex-col md:flex-row-reverse justify-between items-center relative z-10 mb-36">
            <div className="w-full md:w-[44%] text-left">
              <div className="inline-flex items-center gap-2.5 font-heading font-bold text-neon-green text-md mb-4">
                <span className="w-7 h-7 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center text-xs">2</span> Generate Realistic AI Models
              </div>
              <h3 className="font-heading text-3xl font-extrabold leading-tight tracking-tight mb-4">Choose your custom UGC avatar</h3>
              <p className="text-text-muted text-[0.98rem] leading-relaxed">
                Pick gender, age, style, and voice (or simply randomize with one click) — our AI instantly creates lifelike actors customized for your brand.
              </p>
            </div>
            <div className="w-full md:w-[46%] mt-8 md:mt-0 perspective-1000">
              <div className="bg-bg-card/80 border border-white/5 rounded-2xl shadow-2xl rotate-y-[5deg] rotate-x-[2deg] hover:rotate-0 transition-all duration-300 w-full">
                <div className="bg-white/[0.02] border-b border-white/5 px-5 py-3 flex items-center gap-1.5">
                  <span className="circle-dot red w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="circle-dot yellow w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="circle-dot green w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-heading text-[0.7rem] text-text-dark font-semibold">Choose Creator Avatar</span>
                </div>
                <div className="p-6 text-left">
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-neon-green/5 border border-neon-green/30 rounded-xl p-3 flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full border border-white/10 mb-2 face-1 bg-cover"></div>
                      <span className="text-[0.7rem] font-semibold">Jessica (20s)</span>
                      <span className="text-[0.6rem] text-text-dark">DTC Fashion</span>
                    </div>
                    <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full border border-white/10 mb-2 face-2 bg-cover"></div>
                      <span className="text-[0.7rem] font-semibold">Marcus (30s)</span>
                      <span className="text-[0.6rem] text-text-dark">SaaS & Tech</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <div className="flex justify-between items-center text-[0.7rem] text-text-muted">
                      <span>Energy Level</span>
                      <div className="w-[65%] h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-green w-[80%]"></div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[0.7rem] text-text-muted">
                      <span>Voice Pitch</span>
                      <div className="w-[65%] h-1 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-green w-[50%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black rounded-full flex items-center justify-center z-20">
              <div className="dot-inner w-3 h-3 bg-white/10 rounded-full transition-all duration-300"></div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="timeline-step-element flex flex-col md:flex-row justify-between items-center relative z-10 mb-10">
            <div className="w-full md:w-[44%] text-left">
              <div className="inline-flex items-center gap-2.5 font-heading font-bold text-neon-green text-md mb-4">
                <span className="w-7 h-7 rounded-full bg-neon-green/10 border border-neon-green/30 flex items-center justify-center text-xs">3</span> Build Videos in the Studio
              </div>
              <h3 className="font-heading text-3xl font-extrabold leading-tight tracking-tight mb-4">Review, customize and export</h3>
              <p className="text-text-muted text-[0.98rem] leading-relaxed">
                Mix your product clips, AI models, and auto-generated captions that we automatically generate on the fly, and add music. Seamlessly create multiple video variations in a few clicks.
              </p>
            </div>
            <div className="w-full md:w-[46%] mt-8 md:mt-0 perspective-1000">
              <div className="bg-bg-card/80 border border-white/5 rounded-2xl shadow-2xl rotate-y-[-5deg] rotate-x-[2deg] hover:rotate-0 transition-all duration-300 w-full">
                <div className="bg-white/[0.02] border-b border-white/5 px-5 py-3 flex items-center gap-1.5">
                  <span className="circle-dot red w-2 h-2 rounded-full bg-red-500"></span>
                  <span className="circle-dot yellow w-2 h-2 rounded-full bg-amber-500"></span>
                  <span className="circle-dot green w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="ml-2 font-heading text-[0.7rem] text-text-dark font-semibold">Ad it Studio Video Editor</span>
                </div>
                <div className="p-0">
                  <div className="flex h-40 border-b border-white/5">
                    <div className="w-[75px] border-r border-white/5 flex flex-col p-2 gap-1.5">
                      <span className="text-[0.6rem] text-neon-green bg-neon-green/5 flex flex-col items-center py-1.5 rounded-lg cursor-pointer">
                        <FileText className="w-3.5 h-3.5 mb-0.5" /> Text
                      </span>
                      <span className="text-[0.6rem] text-text-dark flex flex-col items-center py-1.5 rounded-lg cursor-pointer hover:text-white">
                        <Mic className="w-3.5 h-3.5 mb-0.5" /> Audio
                      </span>
                    </div>
                    <div className="flex-grow flex items-center justify-center bg-[#020203] p-4">
                      <div className="w-[75px] h-[130px] rounded-lg bg-gradient-to-b from-indigo-950 to-black border border-white/10 relative flex flex-col items-center justify-between p-2 overflow-hidden">
                        <div className="flex gap-0.5 mt-6">
                          <span className="w-[3px] h-3 bg-neon-green rounded-sm audio-bar-animate"></span>
                          <span className="w-[3px] h-3 bg-neon-green rounded-sm audio-bar-animate"></span>
                          <span className="w-[3px] h-3 bg-neon-green rounded-sm audio-bar-animate"></span>
                          <span className="w-[3px] h-3 bg-neon-green rounded-sm audio-bar-animate"></span>
                        </div>
                        <span className="text-[0.45rem] text-white text-center leading-tight bg-black/50 px-1 py-0.5 rounded">"Honestly, this is a total game changer!"</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-3.5 flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <span className="text-[0.6rem] text-text-dark w-[65px]">Video Track</span>
                      <div className="flex-grow border border-neon-blue bg-neon-blue/5 px-2.5 py-1 rounded text-[0.6rem] font-mono">DTC_Hook_01.mp4</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[0.6rem] text-text-dark w-[65px]">Voice Over</span>
                      <div className="flex-grow border border-neon-green bg-neon-green/5 px-2.5 py-1 rounded text-[0.6rem] font-mono">Jessica_Speech_VO.wav</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-black rounded-full flex items-center justify-center z-20">
              <div className="dot-inner w-3 h-3 bg-white/10 rounded-full transition-all duration-300"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Map Section */}
      <section ref={mapSectionRef} id="live-map" className="relative py-24 px-4 overflow-hidden" onMouseMove={handleMapMouseMove} onMouseLeave={handleMapMouseLeave}>
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Where are the customers currently using this?</h2>
          <p className="text-text-muted text-[1.05rem] max-w-[600px] mx-auto leading-relaxed">
            Fast, cheap, and conversion-focused UGC ads are scaling brands across the globe. Hover map to tilt in 3D.
          </p>
        </div>

        <div className="perspective-1200 w-full max-w-[1000px] mx-auto overflow-visible relative">
          <div ref={mapContainerRef} className="relative w-full bg-bg-card/25 border border-white/5 rounded-[32px] overflow-visible shadow-2xl p-6 transform-style-3d transition-transform duration-100 ease-out">

            {/* SVG Dot Matrix Map */}
            <svg className="w-full h-auto block" viewBox="0 0 1008 651" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00ffb3" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
                <pattern id="dot-grid" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.2" fill="#00ffb3" opacity="0.12" />
                </pattern>
              </defs>
              <circle cx="504" cy="325" r="400" fill="url(#map-glow)" />

              <g className="map-dots" fill="#1f2c27" opacity="0.8">
                {/* North America dots */}
                <circle cx="150" cy="180" r="3" /><circle cx="170" cy="190" r="3" /><circle cx="190" cy="200" r="3" /><circle cx="160" cy="220" r="3" /><circle cx="180" cy="230" r="3" /><circle cx="200" cy="240" r="3" /><circle cx="210" cy="250" r="3" /><circle cx="220" cy="260" r="3" />
                {/* Europe dots */}
                <circle cx="480" cy="200" r="3" /><circle cx="490" cy="190" r="3" /><circle cx="500" cy="210" r="3" /><circle cx="510" cy="220" r="3" /><circle cx="520" cy="230" r="3" /><circle cx="530" cy="240" r="3" />
                {/* Asia/Russia dots */}
                <circle cx="580" cy="160" r="3" /><circle cx="600" cy="150" r="3" /><circle cx="620" cy="170" r="3" /><circle cx="640" cy="180" r="3" /><circle cx="660" cy="190" r="3" /><circle cx="680" cy="200" r="3" /><circle cx="700" cy="210" r="3" />
                {/* South America & Africa */}
                <circle cx="280" cy="420" r="3" /><circle cx="300" cy="440" r="3" /><circle cx="310" cy="460" r="3" /><circle cx="500" cy="380" r="3" /><circle cx="520" cy="390" r="3" /><circle cx="540" cy="410" r="3" />
                <rect width="1008" height="651" className="map-dot-pattern" opacity="0.3" />
              </g>
            </svg>

            {/* London Pin */}
            <div className="absolute group cursor-pointer" style={{ top: '30%', left: '48.5%' }}>
              <div className="pin-pulsar-effect w-6 h-6 bg-neon-green/30 border border-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-2 h-2 bg-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#00ffb3]"></div>
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[0.72rem] font-heading font-bold bg-black/65 px-2 py-0.5 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-all">London</span>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-2 scale-90 w-48 bg-bg-card/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-neon-green transition-all duration-300 pointer-events-none z-[100] shadow-2xl">
                <span className="block font-heading font-extrabold text-[0.9rem] mb-2">London, UK</span>
                <div className="flex justify-between text-[0.72rem] mb-1">
                  <span className="text-text-muted">Active Users</span>
                  <strong className="text-neon-green">810</strong>
                </div>
                <div className="flex justify-between text-[0.72rem] mb-2.5">
                  <span className="text-text-muted">Conversion Boost</span>
                  <strong className="text-neon-green">+34%</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[0.68rem] text-text-dark border-t border-white/5 pt-2">
                  <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_6px_#00ffb3]"></span> Active Now
                </div>
              </div>
            </div>

            {/* Netherlands Pin */}
            <div className="absolute group cursor-pointer" style={{ top: '28%', left: '51.5%' }}>
              <div className="pin-pulsar-effect w-6 h-6 bg-neon-green/30 border border-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-2 h-2 bg-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#00ffb3]"></div>
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[0.72rem] font-heading font-bold bg-black/65 px-2 py-0.5 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-all">Netherlands</span>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-2 scale-90 w-48 bg-bg-card/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-neon-green transition-all duration-300 pointer-events-none z-[100] shadow-2xl">
                <span className="block font-heading font-extrabold text-[0.9rem] mb-2">Netherlands</span>
                <div className="flex justify-between text-[0.72rem] mb-1">
                  <span className="text-text-muted">Active Users</span>
                  <strong className="text-neon-green">320</strong>
                </div>
                <div className="flex justify-between text-[0.72rem] mb-2.5">
                  <span className="text-text-muted">Avg. Render Time</span>
                  <strong className="text-neon-green">4.8s</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[0.68rem] text-text-dark border-t border-white/5 pt-2">
                  <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_6px_#00ffb3]"></span> Active Now
                </div>
              </div>
            </div>

            {/* France Pin */}
            <div className="absolute group cursor-pointer" style={{ top: '33%', left: '51%' }}>
              <div className="pin-pulsar-effect w-6 h-6 bg-neon-green/30 border border-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-2 h-2 bg-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#00ffb3]"></div>
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[0.72rem] font-heading font-bold bg-black/65 px-2 py-0.5 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-all">France</span>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-2 scale-90 w-48 bg-bg-card/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-neon-green transition-all duration-300 pointer-events-none z-[100] shadow-2xl">
                <span className="block font-heading font-extrabold text-[0.9rem] mb-2">Paris, France</span>
                <div className="flex justify-between text-[0.72rem] mb-1">
                  <span className="text-text-muted">Active Users</span>
                  <strong className="text-neon-green">540</strong>
                </div>
                <div className="flex justify-between text-[0.72rem] mb-2.5">
                  <span className="text-text-muted">Avg. Cost / Ad</span>
                  <strong className="text-neon-green">$0.15</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[0.68rem] text-text-dark border-t border-white/5 pt-2">
                  <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_6px_#00ffb3]"></span> Active Now
                </div>
              </div>
            </div>

            {/* New York Pin */}
            <div className="absolute group cursor-pointer" style={{ top: '36%', left: '24%' }}>
              <div className="pin-pulsar-effect w-6 h-6 bg-neon-green/30 border border-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-2 h-2 bg-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#00ffb3]"></div>
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[0.72rem] font-heading font-bold bg-black/65 px-2 py-0.5 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-all">New York</span>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-2 scale-90 w-48 bg-bg-card/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-neon-green transition-all duration-300 pointer-events-none z-[100] shadow-2xl">
                <span className="block font-heading font-extrabold text-[0.9rem] mb-2">New York, USA</span>
                <div className="flex justify-between text-[0.72rem] mb-1">
                  <span className="text-text-muted">Active Users</span>
                  <strong className="text-neon-green">1,250</strong>
                </div>
                <div className="flex justify-between text-[0.72rem] mb-2.5">
                  <span className="text-text-muted">DTC Agencies</span>
                  <strong className="text-neon-green">42</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[0.68rem] text-text-dark border-t border-white/5 pt-2">
                  <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_6px_#00ffb3]"></span> Active Now
                </div>
              </div>
            </div>

            {/* Russia Pin */}
            <div className="absolute group cursor-pointer" style={{ top: '25%', left: '63%' }}>
              <div className="pin-pulsar-effect w-6 h-6 bg-neon-green/30 border border-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
              <div className="w-2 h-2 bg-neon-green rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#00ffb3]"></div>
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[0.72rem] font-heading font-bold bg-black/65 px-2 py-0.5 rounded border border-white/5 opacity-0 group-hover:opacity-100 transition-all">Russia</span>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-2 scale-90 w-48 bg-bg-card/85 backdrop-blur-md border border-white/10 rounded-2xl p-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:border-neon-green transition-all duration-300 pointer-events-none z-[100] shadow-2xl">
                <span className="block font-heading font-extrabold text-[0.9rem] mb-2">Moscow, RU</span>
                <div className="flex justify-between text-[0.72rem] mb-1">
                  <span className="text-text-muted">Active Users</span>
                  <strong className="text-neon-green">410</strong>
                </div>
                <div className="flex justify-between text-[0.72rem] mb-2.5">
                  <span className="text-text-muted">Avg. Clip Length</span>
                  <strong className="text-neon-green">15s</strong>
                </div>
                <div className="flex items-center gap-1.5 text-[0.68rem] text-text-dark border-t border-white/5 pt-2">
                  <span className="w-1.5 h-1.5 bg-neon-green rounded-full shadow-[0_0_6px_#00ffb3]"></span> Active Now
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section id="pricing" className="relative py-24 px-4 overflow-hidden">
        <div className="glow-orb glow-orb-4 bottom-[10%] left-[10%] w-[350px] h-[350px] bg-neon-blue opacity-15"></div>
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Choose your Plan</h2>
          <p className="text-text-muted text-[1.05rem] max-w-[600px] mx-auto leading-relaxed">
            Discover the perfect plan tailored just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-[90%] max-w-[1100px] mx-auto">
          {/* Free Plan */}
          <div className="bg-bg-card border border-white/5 rounded-[28px] p-12 flex flex-col justify-between hover:bg-bg-card-hover hover:border-white/10 hover:-translate-y-1 transition-all shadow-2xl">
            <div className="mb-8 text-left">
              <h3 className="font-heading text-2xl font-extrabold mb-1">Free</h3>
              <span className="text-[0.8rem] text-text-dark">Billed monthly</span>
              <div className="font-heading text-[3.5rem] font-extrabold my-6 flex items-baseline tracking-tighter">
                <span className="text-2xl font-normal self-start mt-2 mr-0.5">$</span>0<span className="text-sm font-body text-text-muted font-normal ml-1">/ month</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">Ideal for individual users testing the waters.</p>
              <div className="w-full h-[1px] bg-white/5 my-8"></div>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Access to simple features</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> 1 active user</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> 1GB cloud data storage</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Basic caption styling options</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Normal render queue priority</li>
              </ul>
            </div>
            <button className="btn btn-secondary w-full text-center">Get started</button>
          </div>

          {/* Pro Plan */}
          <div className="relative bg-bg-card/85 border border-neon-green/45 rounded-[28px] p-12 flex flex-col justify-between hover:border-neon-green hover:-translate-y-1 shadow-[0_20px_45px_rgba(0,255,179,0.08)] hover:shadow-[0_20px_50px_rgba(0,255,179,0.18)] transition-all">
            <div className="absolute inset-[-1px] rounded-[28px] bg-gradient-to-br from-neon-green to-transparent z-[-1] opacity-50"></div>
            <span className="absolute top-6 right-6 bg-neon-green/10 border border-neon-green text-neon-green font-heading font-bold text-[0.7rem] px-3 py-1 rounded-full tracking-wide">MOST POPULAR</span>

            <div className="mb-8 text-left">
              <h3 className="font-heading text-2xl font-extrabold mb-1">Pro</h3>
              <span className="text-[0.8rem] text-text-dark">Billed monthly</span>
              <div className="font-heading text-[3.5rem] font-extrabold my-6 flex items-baseline tracking-tighter">
                <span className="text-2xl font-normal self-start mt-2 mr-0.5">$</span>19<span className="text-sm font-body text-text-muted font-normal ml-1">/ month</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">Ideal for scaling creators and small teams.</p>
              <div className="w-full h-[1px] bg-white/5 my-8"></div>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Access to all advanced features</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Up to 10 active users</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> 5GB cloud data per user</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Priority 24/7 client support</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Instant render & export queue</li>
              </ul>
            </div>
            <button className="btn btn-primary btn-glow w-full text-center">Get started</button>
          </div>

          {/* Premium Plan */}
          <div className="bg-bg-card border border-white/5 rounded-[28px] p-12 flex flex-col justify-between hover:bg-bg-card-hover hover:border-white/10 hover:-translate-y-1 transition-all shadow-2xl">
            <div className="mb-8 text-left">
              <h3 className="font-heading text-2xl font-extrabold mb-1">Premium</h3>
              <span className="text-[0.8rem] text-text-dark">Billed monthly</span>
              <div className="font-heading text-[3.5rem] font-extrabold my-6 flex items-baseline tracking-tighter">
                <span className="text-2xl font-normal self-start mt-2 mr-0.5">$</span>49<span className="text-sm font-body text-text-muted font-normal ml-1">/ month</span>
              </div>
              <p className="text-xs text-text-muted leading-relaxed">Best choice for enterprises, agencies, and studios.</p>
              <div className="w-full h-[1px] bg-white/5 my-8"></div>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Access to all advanced features</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Up to 20 active users</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> 10GB cloud data per user</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Priority premium support hotline</li>
                <li className="flex items-center gap-3 text-[0.9rem] text-text-muted"><Check className="w-4 h-4 text-neon-green flex-shrink-0" /> Dedicated server rendering power</li>
              </ul>
            </div>
            <button className="btn btn-secondary w-full text-center">Get started</button>
          </div>
        </div>
      </section>

      {/* Sukoya Inspired Dark Footer */}
      <footer className="relative bg-black border-t border-white/5 pt-24 pb-10 px-4 overflow-hidden">
        <div className="max-w-[1000px] mx-auto z-10 relative">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-left">
            <div>
              <h4 className="font-heading text-[0.85rem] font-extrabold tracking-widest text-white mb-6 border-b border-white/5 pb-3">MENU</h4>
              <ul className="flex flex-col gap-3">
                <li><a href="#hero" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Home</a></li>
                <li><a href="#why-choose" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Services</a></li>
                <li><a href="#hero" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Work</a></li>
                <li><a href="#how-it-works" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">About</a></li>
                <li><a href="#why-choose" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-[0.85rem] font-extrabold tracking-widest text-white mb-6 border-b border-white/5 pb-3">SOCIALS</h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    X
                  </a>
                </li>
                <li>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    Github
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-[0.85rem] font-extrabold tracking-widest text-white mb-6 border-b border-white/5 pb-3">RESOURCES</h4>
              <ul className="flex flex-col gap-3">
                <li><a href="#hero" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Workstack App</a></li>
                <li><a href="#why-choose" className="text-sm text-text-muted hover:text-white transition-all hover:translate-x-1 inline-block">Newsletter</a></li>
              </ul>
            </div>

            <div className="flex justify-start lg:justify-end items-start">
              <button
                onClick={() => setShowModal(true)}
                className="btn btn-secondary btn-outline text-xs px-6 py-2.5 rounded-full"
              >
                Send a message
              </button>
            </div>
          </div>

          {/* Giant backdrop outline brand watermark */}
          <div className="font-heading text-[14vw] font-black text-center leading-none tracking-tighter my-12 pointer-events-none select-none bg-gradient-to-b from-white/10 to-transparent bg-clip-text text-transparent opacity-45 user-select-none">
            AD IT
          </div>

          <div className="text-center text-xs text-text-dark border-t border-white/5 pt-8">
            &copy; 2026 Ad it Inc. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Message Modal Overlay (Simulated Dialog) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-[2000] p-4">
          <div className="bg-bg-card border border-white/10 rounded-[28px] p-8 md:p-12 w-full max-w-[480px] relative shadow-2xl text-left scale-100 transition-all duration-300">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 bg-transparent border-none text-2xl text-text-dark hover:text-white cursor-pointer"
            >
              &times;
            </button>
            <h3 className="font-heading text-3xl font-extrabold tracking-tight mb-6">Send a message to Ad it</h3>
            <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setShowModal(false); alert('Message sent successfully!'); }}>
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.7rem] font-semibold text-text-dark uppercase tracking-wider">Your Name</label>
                <input type="text" placeholder="John Doe" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-neon-green" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.7rem] font-semibold text-text-dark uppercase tracking-wider">Your Email</label>
                <input type="email" placeholder="john@domain.com" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-neon-green" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.7rem] font-semibold text-text-dark uppercase tracking-wider">Message</label>
                <textarea rows="4" placeholder="How can we help scale your UGC ad content?" required className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-neon-green resize-none"></textarea>
              </div>
              <button type="submit" className="bg-neon-green text-black font-heading font-bold py-3.5 rounded-xl w-full hover:scale-105 active:scale-95 transition-all">Send Message</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
