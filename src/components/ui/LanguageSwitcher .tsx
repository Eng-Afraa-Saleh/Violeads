// components/ui/LanguageSwitcher.tsx
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';

interface LanguageSwitcherProps {
  currentLang: 'en' | 'ar';
  dict: {
    english: string;
    arabic: string;
  };
}

const LanguageSwitcher = ({ currentLang, dict }: LanguageSwitcherProps) => {
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  const switchLanguage = (newLang: 'en' | 'ar') => {
    if (newLang === currentLang) {
      setIsLanguageDropdownOpen(false);
      return;
    }

    // إنشاء المسار الجديد مع الحفاظ على نفس الصفحة
    const newPath = pathname.replace(`/${currentLang}`, `/${newLang}`);
    router.push(newPath);
    setIsLanguageDropdownOpen(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative">
      <button 
        onClick={toggleLanguageDropdown}
        className="relative px-4 py-2 text-sm font-medium text-gray-300 hover:text-white group/language transition-all duration-300 rounded-lg border border-cyan-500/20 hover:border-cyan-400/40"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🌐</span>
          <span>{currentLang.toUpperCase()}</span>
          <span className={`text-xs transition-transform duration-300 ${isLanguageDropdownOpen ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </div>
        
        <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover/language:opacity-100 transition-opacity duration-300 -z-10"></div>
      </button>

      {/* القائمة المنسدلة للغة */}
      {isLanguageDropdownOpen && (
        <div className="absolute top-full left-0 mt-2 w-40 bg-gradient-to-b from-sky-900/95 to-[#0a0e2e] backdrop-blur-xl border border-cyan-500/20 rounded-xl shadow-2xl shadow-blue-900/30 overflow-hidden z-50 animate-fadeIn">
          <button
            onClick={() => switchLanguage('en')}
            className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 flex items-center gap-3 transition-all duration-300"
          >
            <span>🇺🇸</span>
            <span>{dict.english}</span>
            {currentLang === 'en' && <span className="ml-auto text-cyan-400">✓</span>}
          </button>
          <button
            onClick={() => switchLanguage('ar')}
            className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 flex items-center gap-3 transition-all duration-300 border-t border-cyan-500/10"
          >
            <span>🇸🇦</span>
            <span>{dict.arabic}</span>
            {currentLang === 'ar' && <span className="ml-auto text-cyan-400">✓</span>}
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;