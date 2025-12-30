'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      router.push('/');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  // Container animation
  const containerVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  // Form elements stagger animation
  const itemVariants = {
    initial: { opacity: 0, y: 15 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  const containerStaggerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  // Button hover animation
  const buttonVariants = {
    hover: {
      scale: 1.02,
      boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <style jsx>{`
        .vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(0, 0, 0, 0) 0%,
            rgba(0, 0, 0, 0.5) 100%
          );
          pointer-events: none;
          z-index: 20;
        }

        .card-glow {
          position: absolute;
          inset: -100px;
          background: radial-gradient(
            circle at center,
            rgba(139, 92, 246, 0.15) 0%,
            rgba(59, 130, 246, 0.08) 40%,
            rgba(0, 0, 0, 0) 100%
          );
          pointer-events: none;
          blur-radius: 40px;
        }

        .glass-panel {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(20px);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 1px rgba(255, 255, 255, 0.1),
            inset 0 -1px 1px rgba(0, 0, 0, 0.2);
        }

        .divider-glow {
          position: relative;
          height: 100%;
          width: 1px;
          background: linear-gradient(
            180deg,
            transparent 0%,
            rgba(139, 92, 246, 0.4) 50%,
            transparent 100%
          );
          box-shadow: 0 0 8px rgba(139, 92, 246, 0.3);
        }

        .input-field {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: all 0.3s ease;
        }

        .input-field:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(139, 92, 246, 0.5);
          box-shadow: 
            0 0 20px rgba(139, 92, 246, 0.3),
            inset 0 0 10px rgba(139, 92, 246, 0.1);
        }

        .input-field::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .gradient-button {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
          transition: all 0.3s ease;
        }

        .gradient-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
        }

        .gradient-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .floating {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>

      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/login-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Main Container */}
      <motion.div
        className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {/* Card Background Glow */}
        <div className="absolute card-glow" style={{ filter: 'blur(40px)' }} />

        {/* Login Card */}
        <motion.div
          className="glass-panel relative w-full max-w-lg rounded-3xl overflow-hidden"
          style={{
            boxShadow:
              '0 25px 50px -12px rgba(0, 0, 0, 0.25), inset 0 0 30px rgba(139, 92, 246, 0.1)',
          }}
        >
          {/* Gradient Overlay Inside Card */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-purple-500/5 pointer-events-none" />

          {/* Content Container */}
          <div className="relative px-8 sm:px-10 py-10 sm:py-12">
            {/* Header */}
            <motion.div
              className="text-center mb-8 sm:mb-10"
              variants={itemVariants}
              initial="initial"
              animate="animate"
            >
              <motion.h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight">
                Welcome Back
              </motion.h1>
              <p className="text-sm sm:text-base text-white/70 font-light tracking-wide">
                Sign in to your music sanctuary
              </p>
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-6"
              variants={containerStaggerVariants}
              initial="initial"
              animate="animate"
            >
              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/20 border border-red-400/40 text-red-200 px-4 py-3 rounded-xl text-sm font-medium"
                >
                  {error}
                </motion.div>
              )}

              {/* Email Field */}
              <motion.div variants={itemVariants} className="space-y-2.5">
                <label className="block text-xs sm:text-sm font-semibold text-white/80 uppercase tracking-widest">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field w-full px-4 sm:px-5 py-3 sm:py-3.5 text-white text-sm sm:text-base rounded-xl transition-all duration-300"
                />
              </motion.div>

              {/* Password Field */}
              <motion.div variants={itemVariants} className="space-y-2.5">
                <label className="block text-xs sm:text-sm font-semibold text-white/80 uppercase tracking-widest">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="input-field w-full px-4 sm:px-5 py-3 sm:py-3.5 text-white text-sm sm:text-base rounded-xl transition-all duration-300"
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                custom={buttonVariants}
                onHoverStart={() => {}}
                className="gradient-button w-full py-3 sm:py-3.5 px-6 text-white font-bold text-sm sm:text-base uppercase tracking-wider rounded-xl transition-all duration-300 mt-8"
              >
                {loading ? (
                  <motion.span
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    Signing In...
                  </motion.span>
                ) : (
                  'Sign In'
                )}
              </motion.button>

              {/* Sign Up Link */}
              <motion.div variants={itemVariants} className="text-center pt-3">
                <p className="text-xs sm:text-sm text-white/70 font-light">
                  Don't have an account?{' '}
                  <Link
                    href="/signup"
                    className="text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200"
                  >
                    Sign up
                  </Link>
                </p>
              </motion.div>
            </motion.form>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
