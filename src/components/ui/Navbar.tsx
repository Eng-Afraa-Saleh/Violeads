"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import CosmicToggle from './CosmicToggle ';
import LanguageSwitcher from './LanguageSwitcher ';
import { Menu, X, ChevronDown, User, Rocket, Sparkles, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';

interface NavbarProps {
  dict: {
    navigation: {
      title: string;
      subtitle: string;
      home: string;
      about: string;
      services: string;
      team: string;
      contact: string;
      account: string;
      login: string;
      signup: string;
      welcome: string;
      english: string;
      arabic: string;
    };
  };
  lang: string;
}

const Navbar = ({ dict, lang }: NavbarProps) => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState(lang === 'ar' ? 'AR' : 'EN');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isLightMode, setIsLightMode] = React.useState(false);
  const [activeLink, setActiveLink] = useState('home');

  // حالة المستخدم
  const [user, setUser] = useState<{ name: string } | null>(null);

  // حالات التحميل والحركة
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isLogoAnimationFinished, setIsLogoAnimationFinished] = useState(false);

  // التحقق من حالة تسجيل الدخول
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // دالة تسجيل الخروج
  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.error("Logout failed", err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setIsUserDropdownOpen(false);
      router.push(`/${lang}/login`);
    }
  };

  // التحقق من الوضع الحالي
  React.useEffect(() => {
    const checkTheme = () => {
      setIsLightMode(document.documentElement.classList.contains('light'));
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    return () => observer.disconnect();
  }, []);

  // سيناريو التحميل (Milka Effect)
  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 1500);

    const animationTimer = setTimeout(() => {
      setIsLogoAnimationFinished(true);
    }, 2500);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(animationTimer);
    };
  }, []);

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  const navLinks = [
    { name: dict.navigation.home, href: '#home', icon: Rocket },
    { name: dict.navigation.services, href: '#services', icon: Sparkles },
    { name: dict.navigation.about, href: '#about', icon: User },
    { name: 'Pricing', href: '#pricing', icon: Sparkles }
  ];

  const mobileNavLinks = [
    { name: dict.navigation.home, href: '#home', icon: Rocket },
    { name: dict.navigation.services, href: '#services', icon: Sparkles },
    { name: dict.navigation.about, href: '#about', icon: User },
    { name: 'Pricing', href: '#pricing', icon: Sparkles }
  ];

  const isRTL = lang === 'ar';

  // أنيميشنات القوائم
  const menuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut" as const
      }
    },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.4,
        ease: [0.04, 0.62, 0.23, 0.98]
      }
    }
  };

  const userDropdownVariants = {
    hidden: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 500,
        damping: 25
      }
    }
  };

  const linkHoverVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring" as const,
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <>
      {/* ================================================================
        LAYER 1: خلفية التحميل
        ================================================================
      */}
      <div className={`
        fixed inset-0 z-[55] 
        flex items-center justify-center
        transition-opacity duration-700 ease-in-out
        ${isPageLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        ${isLightMode
          ? 'bg-gradient-to-b from-slate-50/95 via-purple-50/90 to-blue-50/95 backdrop-blur-sm'
          : 'bg-gradient-to-b from-[#0a0e2e]/95 via-[#1a0b3b]/90 to-[#0a0e2e]/95 backdrop-blur-sm'
        }
      `}>
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full animate-twinkle ${isLightMode ? 'bg-purple-400/40' : 'bg-white'
                }`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: Math.random() * 0.7 + 0.3
              }}
            />
          ))}
        </div>
      </div>

      {/* ================================================================
        LAYER 2: الشعار الطائر (Flying Logo)
        ================================================================
      */}
      <div
        className={`
          fixed z-[60] flex flex-col items-center justify-center pointer-events-none
          transition-all duration-[1000ms] cubic-bezier(0.77, 0, 0.175, 1)
          ${isLogoAnimationFinished ? 'opacity-0 hidden' : 'opacity-100'}
          
          ${!isPageLoaded
            ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-100'
            : `
              top-0 
              ${isRTL ? 'right-0 translate-x-[-1rem] lg:translate-x-[-4rem]' : 'left-0 translate-x-[1rem] lg:translate-x-[4rem]'} 
              translate-y-[0.5rem] 
              scale-[0.4] 
              ${isRTL ? 'origin-top-right' : 'origin-top-left'}
              `
          }
        `}
      >
        <div className="relative w-32 h-32 mb-6">
          <div className={`absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-purple-500/30 to-blue-500/20 rounded-full blur-xl transition-opacity duration-500 ${isPageLoaded ? 'opacity-0' : 'opacity-70'}`}></div>

          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/20">
            <Image
              src="/logo.png"
              alt="Logo"
              width={128}
              height={128}
              className="w-full h-full object-contain p-4"
              priority
            />
          </div>

          <div className={`absolute -inset-4 rounded-full border-t-2 border-b-2 transition-opacity duration-300
              ${isPageLoaded ? 'opacity-0' : 'opacity-100'}
              ${isLightMode ? 'border-purple-300/30' : 'border-cyan-500/20'} 
              animate-spin-slow`}>
          </div>
        </div>

        <div className={`text-center transition-opacity duration-300 absolute top-[110%] w-max ${isPageLoaded ? 'opacity-0' : 'opacity-100'}`}>
          <h1 className={`text-3xl font-bold mb-2 ${isLightMode
            ? 'bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 text-transparent bg-clip-text'
            : 'bg-gradient-to-r from-cyan-300 via-white to-blue-200 text-transparent bg-clip-text'
            }`}>
            {dict.navigation.title}
          </h1>
          <div className="mt-2 flex justify-center space-x-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${isLightMode ? 'bg-purple-400' : 'bg-cyan-400'} animate-pulse`} style={{ animationDelay: `${i * 0.2}s` }}></div>
            ))}
          </div>
        </div>
      </div>

      {/* ================================================================
        LAYER 3: الناف بار الرئيسي
        ================================================================
      */}
      <nav
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`
          fixed top-0 left-0 w-full z-50 
          backdrop-blur-xl border-b
          transition-all duration-700
          ${isPageLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
          ${isLightMode
            ? 'bg-white/80 border-purple-200/40 shadow-lg shadow-purple-900/5'
            : 'bg-[#0a0e2e]/80 border-cyan-500/20 shadow-lg shadow-blue-900/20'
          }
        `}
      >
        <div className="container mx-auto px-4 sm:px-6 py-2 flex justify-between items-center relative">

          {/* الشعار والنص */}
          <div className="flex items-center gap-2 group">
            <div className="relative">
              <div className={`
                relative flex items-center justify-center w-14 h-14 overflow-hidden 
                transition-all duration-500
                ${isLogoAnimationFinished ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}
              `}>
                <div className={`absolute inset-0 rounded-full blur-md
                  ${isLightMode
                    ? 'bg-gradient-to-br from-purple-400/20 via-blue-400/20 to-cyan-400/20'
                    : 'bg-gradient-to-br from-cyan-400/20 via-purple-500/20 to-blue-500/20'
                  }`}>
                </div>
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain relative z-10"
                />
              </div>
            </div>

            <div className={`flex flex-col transition-opacity duration-700 ${isLogoAnimationFinished ? 'opacity-100' : 'opacity-0'}`}>
              <span className={`
                text-xl font-bold bg-clip-text text-transparent tracking-wide
                ${isLightMode
                  ? 'bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-500'
                  : 'bg-gradient-to-r from-cyan-300 via-white to-blue-200'
                }
              `}>
                {dict.navigation.title}
              </span>
              <span className={`
                text-[10px] font-light tracking-[0.3em] uppercase
                ${isLightMode ? 'text-purple-500/60' : 'text-purple-300/70'}
              `}>
                {dict.navigation.subtitle}
              </span>
            </div>
          </div>

          {/* الروابط للشاشات الكبيرة - تصميم جديد أنيق */}
          <div className="hidden lg:flex items-center">
            <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-1' : 'space-x-1'} p-1 rounded-2xl
              ${isLightMode
                ? 'bg-purple-50/50 backdrop-blur-sm border border-purple-100/50'
                : 'bg-white/5 backdrop-blur-sm border border-white/10'
              }`}>
              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive = activeLink === item.name;

                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    variants={linkHoverVariants}
                    initial="initial"
                    whileHover="hover"
                    onClick={() => setActiveLink(item.name)}
                    className={`
                      relative px-4 py-2.5 text-sm font-medium rounded-xl
                      transition-all duration-300
                      flex items-center gap-2
                      ${isActive
                        ? isLightMode
                          ? 'text-purple-700 bg-white shadow-md shadow-purple-200/50'
                          : 'text-white bg-gradient-to-r from-cyan-500/20 to-blue-500/20 shadow-lg shadow-blue-500/20'
                        : isLightMode
                          ? 'text-gray-600 hover:text-purple-600'
                          : 'text-gray-300 hover:text-white'
                      }
                    `}
                  >
                    <Icon size={16} className={`
                      transition-all duration-300
                      ${isActive
                        ? isLightMode ? 'text-purple-600' : 'text-cyan-400'
                        : isLightMode ? 'text-gray-500' : 'text-gray-400'
                      }
                    `} />
                    <span>{item.name}</span>

                    {/* مؤشر النشاط */}
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className={`
                          absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full
                          ${isLightMode ? 'bg-purple-500' : 'bg-cyan-400'}
                        `}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* الأزرار والإعدادات - مع منطق المستخدم الجديد */}
          <div className="hidden lg:flex items-center gap-3">
            <CosmicToggle />
            <LanguageSwitcher
              currentLang={lang as 'en' | 'ar'}
              dict={{
                english: dict.navigation.english,
                arabic: dict.navigation.arabic
              }}
            />

            {/* منطق المستخدم - إذا مسجل دخول أو زائر */}
            <div className="relative">
              {user ? (
                // المستخدم مسجل دخول
                <div className="flex items-center">
                  <motion.button
                    onClick={toggleUserDropdown}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`
                      relative px-4 py-2.5 text-sm font-medium rounded-xl 
                      transition-all duration-300 group/user
                      flex items-center gap-2
                      ${isLightMode
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30'
                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                      }
                    `}
                  >
                    <div className="relative">
                      <User size={18} />
                      <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full 
                        ${isLightMode ? 'bg-cyan-300' : 'bg-cyan-300'} 
                        animate-pulse`} />
                    </div>
                    <span className="max-w-[100px] truncate">{user.name}</span>
                    <ChevronDown size={16} className={`
                      transition-transform duration-300
                      ${isUserDropdownOpen ? 'rotate-180' : ''}
                    `} />
                  </motion.button>

                  {/* قائمة المستخدم المنسدلة - مع زر تسجيل الخروج */}
                  <AnimatePresence>
                    {isUserDropdownOpen && (
                      <motion.div
                        variants={userDropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className={`
                          absolute ${isRTL ? 'left-0' : 'right-0'} top-full mt-2 w-64
                          rounded-2xl overflow-hidden shadow-2xl
                          ${isLightMode
                            ? 'bg-white border border-purple-100 shadow-purple-200/50'
                            : 'bg-[#0a0e2e] border border-cyan-500/30 shadow-blue-900/30'
                          }
                          backdrop-blur-xl
                        `}
                      >
                        {/* رأس القائمة - بيانات المستخدم */}
                        <div className={`
                          p-4 border-b
                          ${isLightMode ? 'border-purple-100/50' : 'border-white/10'}
                        `}>
                          <div className="flex items-center gap-3">
                            <div className={`
                              w-10 h-10 rounded-full flex items-center justify-center
                              ${isLightMode
                                ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                                : 'bg-gradient-to-br from-cyan-500 to-blue-600'
                              }
                            `}>
                              <User size={20} className="text-white" />
                            </div>
                            <div>
                              <p className={`font-medium ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
                                {dict.navigation.welcome}
                              </p>
                              <p className={`text-xs truncate max-w-[150px] ${isLightMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                {user.name}
                              </p>
                            </div>
                          </div>
                        </div>

                         <div className="p-2">
                          <Link href={`/${lang}/profiles`} onClick={() => setIsUserDropdownOpen(false)}>
                            <motion.div
                              whileHover={{ x: isRTL ? -5 : 5 }}
                              className={`
      flex items-center gap-3 w-full px-4 py-3 rounded-xl cursor-pointer
      transition-all duration-300
      ${isLightMode
                                  ? 'hover:bg-purple-50 text-gray-700 hover:text-purple-600'
                                  : 'hover:bg-white/5 text-gray-300 hover:text-white'
                                }
    `}
                            >
                              <User size={18} className={isLightMode ? 'text-purple-500' : 'text-cyan-400'} />
                              <span className="text-sm font-medium">Profile</span>
                            </motion.div>
                          </Link>
                          <motion.button
                            onClick={handleLogout}
                            whileHover={{ x: isRTL ? -5 : 5 }}
                            className={`
                              flex items-center gap-3 w-full px-4 py-3 rounded-xl
                              transition-all duration-300
                              ${isLightMode
                                ? 'hover:bg-red-50 text-red-600 hover:text-red-700'
                                : 'hover:bg-red-500/10 text-red-400 hover:text-red-300'
                              }
                            `}
                          >
                            <LogOut size={18} />
                            <span className="text-sm font-medium">Logout</span>
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                // زائر - عرض أزرار تسجيل الدخول وإنشاء الحساب
                <div className="flex items-center gap-2">
                  <Link href={`/${lang}/login`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`
                        px-4 py-2.5 text-sm font-medium rounded-xl
                        transition-all duration-300
                        flex items-center gap-2
                        ${isLightMode
                          ? 'text-purple-700 bg-white/80 hover:bg-white border border-purple-200/50'
                          : 'text-cyan-400 bg-white/5 hover:bg-white/10 border border-cyan-500/30'
                        }
                      `}
                    >
                      <User size={18} />
                      <span>{dict.navigation.login}</span>
                    </motion.button>
                  </Link>

                  <Link href={`/${lang}/signup`}>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`
                        px-4 py-2.5 text-sm font-medium rounded-xl
                        transition-all duration-300
                        flex items-center gap-2
                        ${isLightMode
                          ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                        }
                      `}
                    >
                      <Rocket size={18} />
                      <span>{dict.navigation.signup}</span>
                    </motion.button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* زر القائمة للموبايل - تصميم عصري */}
          <div className="lg:hidden relative">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.9 }}
              className={`
                relative w-11 h-11 flex items-center justify-center rounded-xl
                backdrop-blur-sm transition-all duration-300
                ${isLightMode
                  ? 'bg-purple-50 border border-purple-200/50 text-purple-600'
                  : 'bg-white/5 border border-cyan-500/30 text-cyan-400'
                }
              `}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* قائمة الموبايل المنسدلة - مع منطق المستخدم */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className={`
                lg:hidden absolute w-full left-0 top-full
                overflow-hidden shadow-2xl backdrop-blur-xl
                ${isLightMode
                  ? 'bg-white/95 border-t border-purple-100/50'
                  : 'bg-[#0a0e2e]/95 border-t border-cyan-500/20'
                }
              `}
            >
              <div className="container mx-auto px-4 py-6">
                {/* روابط الموبايل */}
                <div className="space-y-2">
                  {mobileNavLinks.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeLink === item.name;

                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => {
                          setActiveLink(item.name);
                          setIsOpen(false);
                        }}
                        className={`
                          flex items-center ${isRTL ? 'justify-end' : 'justify-between'} w-full
                          px-5 py-4 rounded-2xl
                          transition-all duration-300 group/mobile
                          ${isActive
                            ? isLightMode
                              ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700'
                              : 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white'
                            : isLightMode
                              ? 'text-gray-700 hover:bg-purple-50/50'
                              : 'text-gray-300 hover:bg-white/5'
                          }
                        `}
                      >
                        <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className={`
                            p-2 rounded-lg transition-all duration-300
                            ${isActive
                              ? isLightMode
                                ? 'bg-purple-200/50 text-purple-600'
                                : 'bg-cyan-500/20 text-cyan-400'
                              : isLightMode
                                ? 'bg-purple-100/30 text-gray-500 group-hover/mobile:bg-purple-200/50'
                                : 'bg-white/5 text-gray-400 group-hover/mobile:bg-white/10'
                            }
                          `}>
                            <Icon size={18} />
                          </div>
                          <span className="font-medium">{item.name}</span>
                        </div>

                        {isActive && (
                          <div className={`
                            w-1.5 h-1.5 rounded-full
                            ${isLightMode ? 'bg-purple-500' : 'bg-cyan-400'}
                          `} />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                {/* خط فاصل أنيق */}
                <div className={`
                  my-6 h-px w-full
                  ${isLightMode
                    ? 'bg-gradient-to-r from-transparent via-purple-300/50 to-transparent'
                    : 'bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent'
                  }
                `} />

                {/* أزرار الموبايل السفلية - مع منطق المستخدم */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isLightMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      Theme
                    </span>
                    <CosmicToggle />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={`text-sm ${isLightMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      Language
                    </span>
                    <LanguageSwitcher
                      currentLang={lang as 'en' | 'ar'}
                      dict={{
                        english: dict.navigation.english,
                        arabic: dict.navigation.arabic
                      }}
                    />
                  </div>

                  {/* منطق المستخدم في الموبايل */}
                  {user ? (
                    // مستخدم مسجل دخول - عرض اسمه وزر تسجيل الخروج
                    <div className="mt-4 space-y-3">
                      <div className={`
                        px-5 py-4 rounded-2xl
                        ${isLightMode
                          ? 'bg-gradient-to-r from-purple-50 to-blue-50'
                          : 'bg-gradient-to-r from-cyan-500/10 to-blue-500/10'
                        }
                      `}>
                        <div className="flex items-center gap-3">
                          <div className={`
                            w-12 h-12 rounded-full flex items-center justify-center
                            ${isLightMode
                              ? 'bg-gradient-to-br from-purple-500 to-blue-500'
                              : 'bg-gradient-to-br from-cyan-500 to-blue-600'
                            }
                          `}>
                            <User size={24} className="text-white" />
                          </div>
                          <div>
                            <p className={`font-medium ${isLightMode ? 'text-gray-900' : 'text-white'}`}>
                              {dict.navigation.welcome}
                            </p>
                            <p className={`text-sm truncate max-w-[180px] ${isLightMode ? 'text-gray-600' : 'text-gray-400'}`}>
                              {user.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      <motion.button
                        onClick={() => {
                          handleLogout();
                          setIsOpen(false);
                        }}
                        whileTap={{ scale: 0.95 }}
                        className={`
                          flex items-center justify-center gap-3 w-full
                          px-6 py-4 rounded-2xl font-medium
                          ${isLightMode
                            ? 'bg-red-50 text-red-600 border border-red-200/50'
                            : 'bg-red-500/10 text-red-400 border border-red-500/30'
                          }
                        `}
                      >
                        <LogOut size={18} />
                        <span>Logout</span>
                      </motion.button>
                    </div>
                  ) : (
                    // زائر - عرض أزرار تسجيل الدخول وإنشاء الحساب
                    <div className="space-y-3 mt-4">
                      <Link href={`/${lang}/login`} onClick={() => setIsOpen(false)}>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className={`
                            flex items-center justify-center gap-3 w-full
                            px-6 py-4 rounded-2xl font-medium
                            ${isLightMode
                              ? 'bg-purple-50 text-purple-700 border border-purple-200/50'
                              : 'bg-white/5 text-cyan-400 border border-cyan-500/30'
                            }
                          `}
                        >
                          <User size={18} />
                          <span>{dict.navigation.login}</span>
                        </motion.button>
                      </Link>

                      <Link href={`/${lang}/signup`} onClick={() => setIsOpen(false)}>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className={`
                            flex items-center justify-center gap-3 w-full
                            px-6 py-4 rounded-2xl font-medium
                            ${isLightMode
                              ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30'
                              : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                            }
                          `}
                        >
                          <Rocket size={18} />
                          <span>{dict.navigation.signup}</span>
                        </motion.button>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;