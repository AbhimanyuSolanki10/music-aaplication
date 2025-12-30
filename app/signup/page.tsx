'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const videoText = {
    initial: { opacity: 0, y: 8, filter: 'blur(6px)' },
    animate: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
    },
  };

  const panelRight = {
    initial: { x: 80, opacity: 0, scale: 0.98 },
    animate: { 
      x: 0, 
      opacity: 1, 
      scale: 1,
    },
  };

  const formItem = {
    initial: { opacity: 0, y: 10 },
    animate: { 
      opacity: 1, 
      y: 0,
    },
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password || !confirm) return setError('Please fill in all fields');
    if (password !== confirm) return setError('Passwords do not match');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push('/');
    }, 800);
  };

  const createRipple = (ev: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const ripple = document.createElement('span');
    const size = Math.max(btn.clientWidth, btn.clientHeight) * 1.6;
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;
    ripple.className = 'ripple';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 text-white">
      <style jsx>{`
        .ripple { position: absolute; border-radius: 9999px; transform: scale(0); background: rgba(255,255,255,0.12); animation: ripple 700ms linear; pointer-events: none; }
        @keyframes ripple { to { transform: scale(1.8); opacity: 0; } }

        /* subtle inner glow for inputs on focus */
        .input-focus-glow:focus { box-shadow: 0 8px 24px rgba(139,92,246,0.12), inset 0 0 8px rgba(139,92,246,0.06); }
      `}</style>

      {/* Background video - left */}
      <div className="absolute inset-0 -z-10">
        <video
          className="absolute left-0 top-0 h-full md:w-2/3 w-full object-cover"
          src="/videos/signup.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/signup.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/10 pointer-events-none" />
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            {/* Carousel panel (mobile-top, desktop-left 60%) */}
            <motion.div variants={videoText} initial="initial" animate="animate" transition={{ duration: 0.9 }} className="md:col-span-7 flex items-center justify-center order-1 md:order-none">
              <CarouselPanel />
            </motion.div>

            {/* Signup panel (mobile full-width, desktop 40%) */}
            <motion.div variants={panelRight} initial="initial" animate="animate" transition={{ type: 'spring', stiffness: 120, damping: 18 }} className="md:col-span-5 flex items-center justify-center order-2">
              <motion.div whileHover={{ scale: 1.01 }} className="w-full max-w-md">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-10 space-y-6 relative overflow-hidden">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-white/6 via-transparent to-purple-700/6 opacity-30 pointer-events-none" />
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold tracking-tight leading-snug bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200">
                      Create your account
                    </h3>
                    <p className="text-sm text-white/70">Start sharing your music with the world.</p>

                    <form onSubmit={onSubmit} className="mt-6 space-y-6">
                      {error && <div className="text-sm text-red-300 bg-red-900/20 px-3 py-2 rounded">{error}</div>}

                      <motion.div variants={formItem} transition={{ duration: 0.45 }} className="">
                        <label className="block text-xs font-semibold uppercase tracking-widest text-white/80">Name</label>
                        <input className="input-focus-glow h-12 w-full mt-2 px-4 rounded-xl bg-white/6 border border-white/20 text-white placeholder-white/60 transition-all" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
                      </motion.div>

                      <motion.div variants={formItem} transition={{ duration: 0.45, delay: 0.1 }} className="">
                        <label className="block text-xs font-semibold uppercase tracking-widest text-white/80">Email</label>
                        <input type="email" className="input-focus-glow h-12 w-full mt-2 px-4 rounded-xl bg-white/6 border border-white/20 text-white placeholder-white/60 transition-all" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                      </motion.div>

                      <motion.div variants={formItem} transition={{ duration: 0.45, delay: 0.2 }} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-widest text-white/80">Password</label>
                          <input type="password" className="input-focus-glow h-12 w-full mt-2 px-4 rounded-xl bg-white/6 border border-white/20 text-white placeholder-white/60 transition-all" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-widest text-white/80">Confirm</label>
                          <input type="password" className="input-focus-glow h-12 w-full mt-2 px-4 rounded-xl bg-white/6 border border-white/20 text-white placeholder-white/60 transition-all" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" />
                        </div>
                      </motion.div>

                      <motion.div variants={formItem} transition={{ duration: 0.45, delay: 0.3 }} className="">
                        <button
                          ref={btnRef}
                          onClick={(e) => createRipple(e)}
                          type="submit"
                          disabled={loading}
                          className="relative overflow-hidden w-full rounded-xl h-12 flex items-center justify-center font-semibold text-sm uppercase tracking-wider text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transform transition"
                        >
                          {loading ? 'Creating...' : 'Create Account'}
                        </button>
                      </motion.div>

                      <motion.div variants={formItem} transition={{ duration: 0.45, delay: 0.4 }} className="text-center pt-1">
                        <p className="text-xs text-white/70">Already have an account? <Link href="/login" className="text-blue-300 font-semibold">Sign in</Link></p>
                      </motion.div>
                    </form>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CarouselPanel() {
  const slides = [
    { id: 1, title: 'Neon Decks', image: '/images/slide1.jpg' },
    { id: 2, title: 'Artist Silhouette', image: '/images/slide2.jpg' },
    { id: 3, title: 'Album Art Vibe', image: '/images/slide3.jpg' },
  ];

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (paused || !isMounted) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4200);
    return () => clearInterval(t);
  }, [paused, isMounted, slides.length]);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-3xl group">
      {/* Animated gradient background fallback */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Slides */}
      {slides.map((slide, i) => (
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === i ? 1 : 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 w-full h-full bg-center bg-cover"
          style={{ backgroundImage: `url(${slide.image})`, willChange: 'opacity, transform' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Multi-layer gradient overlay */}
          <motion.div 
            className="absolute inset-0"
            animate={{ 
              background: index === i 
                ? 'linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(88,28,135,0.4) 50%, rgba(0,0,0,0.6) 100%)'
                : 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(88,28,135,0.2) 50%, rgba(0,0,0,0.4) 100%)'
            }}
            transition={{ duration: 0.8 }}
          />

          {/* Radial glow effect from center */}
          <motion.div 
            className="absolute inset-0 opacity-0"
            animate={{ opacity: index === i ? 0.4 : 0 }}
            transition={{ duration: 0.8 }}
            style={{
              background: 'radial-gradient(circle at center, rgba(139,92,246,0.2) 0%, transparent 70%)'
            }}
          />

          {/* Animated Floating Elements */}
          {/* Large glow orb - top left */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isMounted ? { 
              scale: index === i ? 1 : 0.4, 
              opacity: index === i ? 0.5 : 0,
              y: index === i ? [0, -12, 0] : 0
            } : { scale: 0.4, opacity: 0 }}
            transition={{ duration: 4, delay: 0.1, repeat: index === i ? Infinity : 0, repeatType: 'loop', ease: 'easeInOut' }}
            className="absolute left-10 top-16 w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 blur-3xl pointer-events-none"
          />

          {/* Medium glow orb - bottom right */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isMounted ? { 
              scale: index === i ? 1 : 0.3, 
              opacity: index === i ? 0.4 : 0,
              y: index === i ? [0, 8, 0] : 0
            } : { scale: 0.3, opacity: 0 }}
            transition={{ duration: 5, delay: 0.3, repeat: index === i ? Infinity : 0, repeatType: 'loop', ease: 'easeInOut' }}
            className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-gradient-to-tl from-blue-400 to-cyan-400 blur-3xl pointer-events-none"
          />

          {/* Animated lines/streaks */}
          <motion.svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" viewBox="0 0 400 600">
            <motion.line 
              x1="50" y1="100" x2="150" y2="200" 
              stroke="url(#grad1)" 
              strokeWidth="2"
              animate={isMounted ? { 
                pathLength: index === i ? 1 : 0,
                opacity: index === i ? 0.8 : 0
              } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.5, delay: 0.2 }}
            />
            <motion.line 
              x1="300" y1="150" x2="200" y2="250" 
              stroke="url(#grad2)" 
              strokeWidth="2"
              animate={isMounted ? { 
                pathLength: index === i ? 1 : 0,
                opacity: index === i ? 0.6 : 0
              } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.8, delay: 0.4 }}
            />
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
              <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </motion.svg>

          {/* Floating particles */}
          {[0, 1, 2, 3, 4].map((particle) => (
            <motion.div
              key={`particle-${i}-${particle}`}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={isMounted && index === i ? {
                opacity: [0, 0.6, 0],
                x: [0, (particle % 2 === 0 ? 60 : -60)],
                y: [0, -100]
              } : { opacity: 0 }}
              transition={{ 
                duration: 2.5 + particle * 0.3, 
                delay: particle * 0.2,
                repeat: index === i ? Infinity : 0,
                repeatType: 'loop',
                ease: 'easeOut'
              }}
              className="absolute left-1/2 bottom-1/4 w-2 h-2 bg-gradient-to-br from-cyan-300 to-blue-300 rounded-full blur-sm pointer-events-none"
            />
          ))}

          {/* Center content card */}
          <motion.div 
            className="relative z-10 flex items-center justify-center h-full px-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.9 }} 
              animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : 20, scale: index === i ? 1 : 0.9 }} 
              transition={{ duration: 0.8, ease: 'easeOut' }} 
              className="backdrop-blur-md bg-white/8 border border-white/20 rounded-2xl p-8 max-w-sm shadow-2xl"
            >
              {/* Inner glow border */}
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-20 blur transition duration-500 pointer-events-none" />
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: index === i ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative z-10"
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : -10 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="inline-block"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 mb-2">
                    Slide {i + 1} of {slides.length}
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : 10 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 mb-3"
                >
                  {slide.title}
                </motion.h3>

                {/* Divider */}
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: index === i ? 1 : 0, opacity: index === i ? 1 : 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  style={{ originX: 0 }}
                  className="h-1 w-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mb-3"
                />

                {/* Description */}
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : 10 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  className="text-sm text-white/75 leading-relaxed"
                >
                  Experience stunning audio visuals and immersive music content with premium quality.
                </motion.p>

                {/* CTA Button */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: index === i ? 1 : 0, y: index === i ? 0 : 10 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 w-full py-2 px-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold hover:shadow-lg transition-all"
                >
                  Explore More
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      ))}

      {/* Enhanced Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slides.map((s, i) => (
          <motion.button
            key={s.id}
            onClick={() => setIndex(i)}
            initial={{ width: '8px' }}
            animate={{ width: index === i ? '32px' : '8px' }}
            transition={{ duration: 0.3 }}
            className={`h-1 rounded-full transition-all ${index === i ? 'bg-gradient-to-r from-purple-400 to-pink-400' : 'bg-white/30 hover:bg-white/60'}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrow Navigation */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIndex((index - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIndex((index + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </motion.button>

      {/* Pause/Play indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: paused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
      >
        <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
        <span className="text-xs text-white/80">Paused</span>
      </motion.div>
    </div>
  );
}

