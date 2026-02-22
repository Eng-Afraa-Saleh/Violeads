'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Chrome } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
 import { useParams, useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
 const page: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const lang = params.lang as string;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');
localStorage.removeItem('token');
  localStorage.removeItem('user');
    try {
      const response = await authService.login({ email, password });

      if (response.status) {
         localStorage.setItem('token', response.data.access_token);
        
         localStorage.setItem('user', JSON.stringify(response.data.user));

         const userRole = response.data.user.role;
        
        if (userRole === 1) {
           router.push(`/${lang}`);
        } else if (userRole === 2) {
           router.push(`/${lang}`);
        } else {
           router.push(`/${lang}`);
        }
      }
    } catch (error: any) {
       setErrorMsg(error.response?.data?.message || 'حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setIsLoading(false);
    }
  };
  const starVariants = {
    animate: {
      opacity: [0.2, 1, 0.2],
      scale: [0.8, 1.2, 0.8],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  const robotVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#2b1055] via-[#4b2a85] to-[#7597de] flex items-center justify-center p-4 font-sans text-white">
      {/* النجوم */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          variants={starVariants}
          animate="animate"
          className="absolute rounded-full bg-white shadow-[0_0_10px_white]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      ))}

      <div className="z-10 grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* القسم الأيسر */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center relative"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-8 right-0 md:right-0 w-40 h-40"
          >
            <div className="relative w-full h-full">
              <Image
                src="/logo.png"
                alt="Logo"
                width={160}
                height={160}
                className="w-full h-auto"
              />
            </div>
          </motion.div>

          <motion.div variants={robotVariants} animate="animate" className="relative z-10">
            <div className="relative w-full max-w-sm h-auto">
              <Image
                src="/img12.png"
                alt="Robot Character"
                width={400}
                height={400}
                className="w-full h-auto drop-shadow-[0_0_30px_rgba(168,85,247,0.5)] mix-blend-lighten"
                priority
              />
            </div>
          </motion.div>
        </motion.div>

        {/* القسم الأيمن - الفورم */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md shadow-2xl"
        >
          <h2 className="mb-8 text-center text-3xl font-bold tracking-wider text-white/90">
            Log<span className="text-purple-300">In</span>
          </h2>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Email</label> {/* تعديل الاسم إلى إيميل */}
              <div className="relative group">
                <input
                  type="email"  
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="admin@example.com"
                />
                <User className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Password</label>
              <div className="relative group">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="••••••••"
                />
                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            <div className="relative flex items-center justify-center py-2">
              <div className="h-[1px] w-full bg-white/20"></div>
              <span className="absolute bg-transparent px-2 text-sm text-gray-300 font-semibold">
                Or Continue with
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 py-3 font-medium text-white transition-all hover:bg-white/20"
            >
              <Chrome className="h-5 w-5" />
              Google
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className={`mt-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 font-bold text-white shadow-lg transition-all ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:from-purple-500 hover:to-indigo-500'}`}
            >
              {isLoading ? 'Loading...' : 'Login'}
            </motion.button>

             <Link href={`/${lang}/signup`} className="block text-center text-sm text-purple-300 hover:text-white transition-all">
              Don't have an account? Sign up here
            </Link>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default page;