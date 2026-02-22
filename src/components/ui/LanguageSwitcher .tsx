// components/ui/LanguageSwitcher.tsx
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';

interface LanguageSwitcherProps {
  currentLang: 'en' | 'ar';
  dict: {
    english: string;
    arabic: string;
  };
}

const LanguageSwitcher = ({ currentLang, dict }: LanguageSwitcherProps) => {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // التحقق من الوضع الحالي
  useEffect(() => {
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

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  const switchLanguage = (newLang: 'en' | 'ar') => {
    if (newLang === currentLang) {
      setIsLanguageDropdownOpen(false);
      return;
    }

    const newPath = pathname.replace(`/${currentLang}`, `/${newLang}`);
    router.push(newPath);
    setIsLanguageDropdownOpen(false);
  };

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.language-switcher-container')) {
        setIsLanguageDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // أنيميشنات القائمة
  const dropdownVariants = {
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
        type: "spring",
        stiffness: 500,
        damping: 25
      }
    }
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: { scale: 0.95 }
  };

  if (!mounted) {
    return null;
  }

  const isRTL = currentLang === 'ar';

  return (
    <div className="relative language-switcher-container">
      <motion.button 
        onClick={toggleLanguageDropdown}
        variants={buttonVariants}
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        className={`
          relative px-4 py-2.5 text-sm font-medium rounded-xl
          transition-all duration-300 group/language
          flex items-center gap-2
          backdrop-blur-sm border
          ${isLightMode
            ? 'bg-purple-50/80 border-purple-200/50 text-purple-700 hover:bg-purple-100/80'
            : 'bg-white/5 border-cyan-500/30 text-cyan-300 hover:bg-white/10 hover:text-white'
          }
        `}
      >
        {/* أيقونة الكرة الأرضية */}
        <Globe size={18} className={`
          transition-all duration-300
          ${isLightMode 
            ? 'text-purple-600 group-hover/language:text-purple-700' 
            : 'text-cyan-400 group-hover/language:text-cyan-300'
          }
        `} />
        
        <span className="font-medium">{currentLang.toUpperCase()}</span>
        
        <ChevronDown size={16} className={`
          transition-all duration-300
          ${isLanguageDropdownOpen ? 'rotate-180' : ''}
          ${isLightMode 
            ? 'text-purple-600' 
            : 'text-cyan-400'
          }
        `} />

        {/* تأثير التوهج عند التحويم */}
        <div className={`
          absolute -inset-0.5 rounded-xl opacity-0 group-hover/language:opacity-100 
          transition-opacity duration-300 -z-10 blur-sm
          ${isLightMode
            ? 'bg-gradient-to-r from-purple-400/30 to-blue-400/30'
            : 'bg-gradient-to-r from-cyan-500/30 to-blue-500/30'
          }
        `}></div>
      </motion.button>

      {/* القائمة المنسدلة للغة - تصميم فاخر */}
      <AnimatePresence>
        {isLanguageDropdownOpen && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className={`
              absolute ${isRTL ? 'left-0' : 'right-0'} top-full mt-2 w-48
              rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl
              ${isLightMode
                ? 'bg-white/95 border border-purple-200/60 shadow-purple-200/50'
                : 'bg-[#0a0e2e]/95 border border-cyan-500/30 shadow-blue-900/30'
              }
              z-50
            `}
          >
            {/* رأس القائمة */}
            <div className={`
              px-4 py-3 border-b
              ${isLightMode ? 'border-purple-100/50' : 'border-white/10'}
            `}>
              <p className={`
                text-xs font-medium uppercase tracking-wider
                ${isLightMode ? 'text-purple-600/70' : 'text-cyan-400/70'}
              `}>
                {currentLang === 'en' ? 'Select Language' : 'اختر اللغة'}
              </p>
            </div>

            {/* خيارات اللغات */}
            <div className="p-2">
              {/* الإنجليزية */}
              <motion.button
                onClick={() => switchLanguage('en')}
                whileHover={{ x: isRTL ? -5 : 5 }}
                className={`
                  w-full px-4 py-3 rounded-xl
                  flex items-center gap-3
                  transition-all duration-300 group/en
                  ${currentLang === 'en'
                    ? isLightMode
                      ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700'
                      : 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white'
                    : isLightMode
                      ? 'text-gray-600 hover:bg-purple-50/50 hover:text-purple-700'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <div className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-base
                  ${currentLang === 'en'
                    ? isLightMode
                      ? 'bg-purple-200'
                      : 'bg-cyan-500/30'
                    : isLightMode
                      ? 'bg-gray-100'
                      : 'bg-white/10'
                  }
                `}>
                  🇺🇸
                </div>
                <span className="flex-1 text-left font-medium">{dict.english}</span>
                
                {currentLang === 'en' && (
                  <Check size={16} className={`
                    ${isLightMode ? 'text-purple-600' : 'text-cyan-400'}
                  `} />
                )}
              </motion.button>

              {/* العربية */}
              <motion.button
                onClick={() => switchLanguage('ar')}
                whileHover={{ x: isRTL ? -5 : 5 }}
                className={`
                  w-full px-4 py-3 rounded-xl mt-1
                  flex items-center gap-3
                  transition-all duration-300 group/ar
                  ${currentLang === 'ar'
                    ? isLightMode
                      ? 'bg-gradient-to-r from-purple-50 to-blue-50 text-purple-700'
                      : 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white'
                    : isLightMode
                      ? 'text-gray-600 hover:bg-purple-50/50 hover:text-purple-700'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <div className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-base
                  ${currentLang === 'ar'
                    ? isLightMode
                      ? 'bg-purple-200'
                      : 'bg-cyan-500/30'
                    : isLightMode
                      ? 'bg-gray-100'
                      : 'bg-white/10'
                  }
                `}>
                  🇸🇦
                </div>
                <span className="flex-1 text-left font-medium">{dict.arabic}</span>
                
                {currentLang === 'ar' && (
                  <Check size={16} className={`
                    ${isLightMode ? 'text-purple-600' : 'text-cyan-400'}
                  `} />
                )}
              </motion.button>
            </div>

            {/* تذييل القائمة - معلومات إضافية */}
            <div className={`
              px-4 py-2 border-t text-xs
              ${isLightMode 
                ? 'border-purple-100/50 text-gray-500' 
                : 'border-white/10 text-gray-400'
              }
            `}>
              <div className="flex items-center justify-between">
                <span>🌍</span>
                <span className="tracking-wider">
                  {currentLang === 'en' ? 'Change interface language' : 'تغيير لغة الواجهة'}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;