'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Chrome, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';

const page: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const lang = params.lang as string;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    try {
      const res = await authService.register(formData);

       if (res.status) {
        localStorage.setItem('token', res.data.access_token);
         localStorage.setItem('user', JSON.stringify(res.data.user));
        router.push(`/${lang}`);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const starVariants = {
    animate: {
      opacity: [0.2, 1, 0.2],
      scale: [0.8, 1.2, 0.8],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
    },
  };

  const robotVariants = {
    animate: {
      y: [0, -20, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#2b1055] via-[#4b2a85] to-[#7597de] flex items-center justify-center p-4 font-sans text-white">
       {[...Array(25)].map((_, i) => (
        <motion.div
          key={i}
          variants={starVariants}
          animate="animate"
          className="absolute rounded-full bg-white shadow-[0_0_10px_white]"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            animationDelay: `${Math.random() * 2}s`,
          }}
        />
      ))}

      <div className="z-10 grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 gap-8 items-center">
         <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center justify-center order-2 md:order-1"
        >
          <motion.div variants={robotVariants} animate="animate" className="relative z-10">
            <div className="relative w-full max-w-sm h-auto">
              <Image
                src="/img14.png"
                alt="Robot Character"
                width={400}
                height={400}
                className="w-full h-auto drop-shadow-[0_0_30px_rgba(168,85,247,0.6)] rounded-full mix-blend-lighten grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                priority
              />
            </div>
          </motion.div>
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-bold text-purple-200">Join the Future</h3>
            <p className="text-sm text-purple-100/60">Create your account and explore the universe.</p>
          </div>
        </motion.div>

         <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md shadow-2xl order-1 md:order-2"
        >
          <h2 className="mb-6 text-center text-3xl font-bold tracking-wider text-white/90">
            Sign <span className="text-purple-300">Up</span>
          </h2>

          {error && <p className="text-red-400 text-center text-sm mb-4">{error}</p>}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* حقل الاسم - بنفس تصميم login */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Full Name</label>
              <div className="relative group">
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="Enter your name"
                />
                <User className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            {/* حقل الإيميل - بنفس تصميم login */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Email</label>
              <div className="relative group">
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="name@example.com"
                />
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            {/* حقل كلمة السر - بنفس تصميم login */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Password</label>
              <div className="relative group">
                <input
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="••••••••"
                />
                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            {/* حقل تأكيد كلمة السر - بنفس تصميم login */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-200 ml-1">Confirm Password</label>
              <div className="relative group">
                <input
                  name="password_confirmation"
                  type="password"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 border-white/30 bg-transparent px-4 py-3 pl-10 text-white outline-none transition-all focus:border-purple-400 focus:bg-white/5"
                  placeholder="••••••••"
                />
                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-purple-300" />
              </div>
            </div>

            {/* زر OR - بنفس تصميم login */}
            <div className="relative flex items-center justify-center py-2">
              <div className="h-[1px] w-full bg-white/20"></div>
              <span className="absolute bg-transparent px-2 text-sm text-gray-300 font-semibold">
                OR
              </span>
            </div>

            {/* زر Google - بنفس تصميم login */}
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 py-3 font-medium text-white transition-all hover:bg-white/20"
            >
              <Chrome className="h-5 w-5" />
              Sign up with Google
            </motion.button>

            {/* زر إنشاء الحساب - بنفس تصميم زر login */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(168, 85, 247, 0.5)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className={`mt-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 font-bold text-white shadow-lg transition-all ${loading ? 'opacity-50 cursor-not-allowed' : 'hover:from-purple-500 hover:to-indigo-500'
                }`}
            >
              {loading ? 'Processing...' : 'Create Account'}
            </motion.button>

            {/* رابط تسجيل الدخول - بنفس تصميم login */}
            <p className="text-center text-sm text-gray-300 mt-4">
              Already have an account?{' '}
              <Link href={`/${lang}/login`} className="font-bold text-purple-300 hover:text-white hover:underline transition-all">
                Login here
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default page;