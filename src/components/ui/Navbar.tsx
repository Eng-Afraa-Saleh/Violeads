"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import logo from '/logo.png';
import CosmicToggle from './CosmicToggle ';
import LanguageSwitcher from './LanguageSwitcher ';

// 1. تعريف شكل البيانات التي يحتاجها هذا المكون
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
  lang: string; // نحتاج اللغة لتحديد اتجاه النص
}

const Navbar = ({ dict, lang }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState(lang === 'ar' ? 'AR' : 'EN');
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'AR' : 'EN');
    setIsLanguageDropdownOpen(false);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
  };

  // روابط التنقل - نستخدم النصوص المترجمة
  const navLinks = [
    { name: dict.navigation.home },
    { name: dict.navigation.services },
    { name: dict.navigation.about },
    { name: 'Pricing' } // يمكنك إضافته للترجمة لاحقًا
  ];

  // روابط الموبايل
  const mobileNavLinks = [
    { name: dict.navigation.home },
    { name: dict.navigation.services },
    { name: dict.navigation.about },
    { name: 'Pricing' } // يمكنك إضافته للترجمة لاحقًا
  ];

  return (
    <nav
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-transparent border-b border-cyan-500/20 shadow-lg shadow-blue-900/20"
    >
      {/* تأثير النجوم الخلفية */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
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

      <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center relative">

        {/* الشعار مع تأثير النجوم */}
        <div className="flex items-center space-x-2 group">
          <div className="relative">
            <div className="relative flex items-center justify-center w-16 h-16 overflow-hidden transition-all duration-500 group-hover:scale-110">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLDE3LjI3TDE4LjE4LDIxTDE2LjU0LDE0LjA3TDIyLDkuMjRMMTQuODEsOC42M0wxMiwyTDEwLjE5LDguNjNMMyw5LjI0TDguNDYsMTQuMDdMNy4wOCwyMVwxMiwxNy4yN1oiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjAuNyIvPjwvc3ZnPg==')] opacity-0"></div>
              <Image
                src="/logo.png"
                alt="Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-white to-blue-200 tracking-wide">
              {dict.navigation.title}
            </span>
            <span className="text-[10px] text-purple-300/70 font-light tracking-widest">
              {dict.navigation.subtitle}
            </span>
          </div>
        </div>

        {/* الروابط للشاشات الكبيرة */}
        <div className="hidden lg:flex items-center space-x-1">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={`#${item.name.toLowerCase()}`}
              className="relative px-4 py-2 text-sm font-medium group/link"
            >
              <span className="relative z-10 flex items-center gap-2 text-gray-300 group-hover/link:text-white transition-colors duration-300">
                {item.name}
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg scale-0 group-hover/link:scale-100 transition-transform duration-300"></div>

              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover/link:w-full group-hover/link:left-0 transition-all duration-300 rounded-full"></div>

              <div className="absolute -inset-1 opacity-0 group-hover/link:opacity-100 transition-opacity duration-500">
                <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-white rounded-full blur-[1px]"></div>
                <div className="absolute top-1/3 right-1/3 w-0.5 h-0.5 bg-cyan-300 rounded-full blur-[1px]"></div>
              </div>
            </a>
          ))}
        </div>

        {/* الأزرار والإعدادات للشاشات الكبيرة */}
        <div className="hidden lg:flex items-center space-x-4">

          {/* زر الوضع المظلم/المضيء */}
          <div className="relative">
            <div className="">
              <CosmicToggle />
            </div>
          </div>

          {/* زر تبديل اللغة مع قائمة منسدلة */}
          <LanguageSwitcher
            currentLang={lang as 'en' | 'ar'}
            dict={{
              english: dict.navigation.english,
              arabic: dict.navigation.arabic
            }}
          />

          {/* زر المستخدم مع قائمة منسدلة */}
          <div className="relative">
            <button
              onClick={toggleUserDropdown}
              className="relative px-5 py-2.5 text-sm font-medium text-cyan-300 hover:text-white border border-cyan-500/40 hover:border-cyan-400/60 rounded-full hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 group/user transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold">👤</span>
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400/20 to-blue-400/20 blur-sm opacity-0 group-hover/user:opacity-100 transition-opacity duration-300"></div>
                </div>
                <span>{dict.navigation.account}</span>
                <span className={`text-xs transition-transform duration-300 ${isUserDropdownOpen ? 'rotate-180' : ''}`}>▾</span>
              </div>
            </button>

            {/* القائمة المنسدلة للمستخدم */}
            {isUserDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-gradient-to-b from-sky-900/95 to-[#0a0e2e] backdrop-blur-xl border border-cyan-500/20 rounded-xl shadow-2xl shadow-blue-900/30 overflow-hidden z-50 animate-fadeIn">
                <div className="p-4 border-b border-cyan-500/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                      <span className="text-xl">👤</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{dict.navigation.welcome}</p>
                      <p className="text-cyan-300/70 text-sm">Guest User</p>
                    </div>
                  </div>
                </div>

                <div className="p-2">
                  <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-lg flex items-center gap-3 transition-all duration-300 group/item">
                    <span className="text-lg">🔑</span>
                    <span>{dict.navigation.login}</span>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </button>

                  <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-lg flex items-center gap-3 transition-all duration-300 group/item mt-1">
                    <span className="text-lg">📝</span>
                    <span>{dict.navigation.signup}</span>
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </button>

                  <div className="mt-2 pt-2 border-t border-cyan-500/10">
                    <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-lg flex items-center gap-3 transition-all duration-300 group/item">
                      <span className="text-lg">⚙️</span>
                      <span>Settings</span>
                    </button>

                    <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-lg flex items-center gap-3 transition-all duration-300 group/item mt-1">
                      <span className="text-lg">📚</span>
                      <span>Documentation</span>
                    </button>

                    <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-lg flex items-center gap-3 transition-all duration-300 group/item mt-1">
                      <span className="text-lg">🎯</span>
                      <span>Support</span>
                    </button>
                  </div>
                </div>

                <div className="p-3 border-t border-cyan-500/10">
                  <button className="w-full px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group/cta">
                    <span>🚀</span>
                    <span>Get Started Free</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* زر القائمة للموبايل */}
        <div className="lg:hidden relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 group/menu transition-all duration-300 hover:border-cyan-400/50"
            aria-label="Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-cyan-300 group-hover/menu:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>

            <div className="absolute inset-0 rounded-xl opacity-0 group-hover/menu:opacity-100 transition-opacity duration-500">
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-cyan-400 rounded-full blur-sm"></div>
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-blue-400 rounded-full blur-sm"></div>
            </div>
          </button>
        </div>
      </div>

      {/* قائمة الموبايل المنسدلة */}
      {isOpen && (
        <div className="lg:hidden absolute w-full left-0 top-full bg-gradient-to-b from-sky-900/95 via-[#0a0e2e] to-[#0a0e2e] border-t border-cyan-500/20 shadow-2xl shadow-blue-900/30 animate-slideDown overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 2 + 1}px`,
                  height: `${Math.random() * 2 + 1}px`,
                  opacity: Math.random() * 0.5 + 0.2
                }}
              />
            ))}
          </div>

          <div className="relative p-6 space-y-4">
            {mobileNavLinks.map((item) => (
              <a
                key={item.name}
                href={`#${item.name.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-xl group/mobilelink transition-all duration-300 active:scale-95"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">{item.name}</span>
                </div>
                <span className="text-cyan-400 opacity-0 group-hover/mobilelink:opacity-100 transition-opacity duration-300">→</span>
              </a>
            ))}

            <div className="pt-4 border-t border-cyan-500/20 space-y-6">
              {/* زر الوضع المظلم/المضيء */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 mb-2">
                  <CosmicToggle />
                </div>
                <span className="text-sm text-cyan-300/70">Theme Toggle</span>
              </div>

     
              {/* زر تبديل اللغة للجوال */}
              <button
                onClick={() => {
                  const newLang = lang === 'en' ? 'ar' : 'en';
                  const newPath = window.location.pathname.replace(`/${lang}`, `/${newLang}`);
                  window.location.href = newPath;
                }}
                className="w-full flex items-center justify-between p-4 text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 rounded-xl transition-all duration-300 group/lang"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌐</span>
                  <div>
                    <p className="font-medium">Language</p>
                    <p className="text-sm text-cyan-300/70">Current: {lang.toUpperCase()}</p>
                  </div>
                </div>
                <span className="text-cyan-400 group-hover/lang:translate-x-1 transition-transform duration-300">
                  {lang === 'en' ? 'العربية' : 'English'}
                </span>
              </button>

              {/* أزرار الحساب */}
              <div className="space-y-3">
                <button className="w-full py-4 text-center font-medium text-cyan-300 border-2 border-cyan-500/40 rounded-xl hover:border-cyan-400/60 hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 active:scale-95 transition-all duration-300 group/signin">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-xl">🔑</span>
                    <span>{dict.navigation.login}</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/5 to-blue-500/5 opacity-0 group-hover/signin:opacity-100 transition-opacity duration-300 -z-10"></div>
                  </div>
                </button>

                <button className="w-full py-4 text-center font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] active:scale-95 transition-all duration-300 group/signup">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-xl">🚀</span>
                    <span>{dict.navigation.signup}</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 opacity-0 group-hover/signup:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </button>
              </div>

              {/* روابط إضافية */}
              <div className="pt-2 space-y-2">
                <button className="w-full p-3 text-left text-gray-400 hover:text-cyan-300 rounded-lg transition-colors duration-300">
                  ⚙️ Settings
                </button>
                <button className="w-full p-3 text-left text-gray-400 hover:text-cyan-300 rounded-lg transition-colors duration-300">
                  📚 Help & Docs
                </button>
                <button className="w-full p-3 text-left text-gray-400 hover:text-cyan-300 rounded-lg transition-colors duration-300">
                  🎯 Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;