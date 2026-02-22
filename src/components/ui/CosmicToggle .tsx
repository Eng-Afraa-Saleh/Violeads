// CosmicToggle.tsx
"use client";

import { useTheme } from "@/app/providers/ThemeProvider";
import { useState, useEffect } from "react";
 
const CosmicToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleToggle = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    toggleTheme();
    
    // تأثير صوتي (اختياري)
    if (typeof window !== 'undefined') {
      const audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ');
      audio.volume = 0.3;
      audio.play().catch(() => {});
    }
    
    setTimeout(() => setIsAnimating(false), 800);
  };

  // تجنب التصيير حتى يتم تحميل المكون على العميل
  if (!mounted) {
    return (
      <div className="relative w-10 h-10 rounded-full bg-gray-800 animate-pulse" />
    );
  }

  const darkMode = theme === "dark";

  return (
    <div className="relative">
      {/* زر التبديل الرئيسي */}
      <button
        onClick={handleToggle}
        className={`
          relative w-10 h-10 rounded-full 
          flex items-center justify-center 
          cursor-pointer 
          transition-all duration-700
          ${isAnimating ? 'scale-110' : 'scale-100'}
          overflow-hidden
          border-2
          ${darkMode 
            ? 'border-cyan-500/30 bg-gradient-to-br from-slate-950 via-purple-900 to-purple-950' 
            : 'border-amber-400/40 bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100'
          }
          shadow-2xl
          ${darkMode 
            ? 'shadow-[0_0_40px_rgba(34,211,238,0.3),inset_0_0_20px_rgba(34,211,238,0.1)]' 
            : 'shadow-[0_0_40px_rgba(251,191,36,0.4),inset_0_0_20px_rgba(251,191,36,0.2)]'
          }
          hover:shadow-[0_0_60px_rgba(251,191,36,0.5)]
          active:scale-95
          z-20
        `}
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        {/* الخلفية الداخلية */}
        <div className={`
          absolute inset-4 rounded-full 
          transition-all duration-700
          ${darkMode 
            ? 'bg-gradient-to-br from-gray-800 to-black' 
            : 'bg-gradient-to-br from-amber-100 to-yellow-50'
          }
          ${isAnimating ? 'rotate-180' : ''}
        `}>
          {/* تفاصيل داخلية - النجوم في الوضع الليلي */}
          {darkMode && (
            <>
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
                  style={{
                    top: `${20 + Math.sin(i) * 30}%`,
                    left: `${20 + Math.cos(i) * 30}%`,
                    animationDelay: `${i * 0.2}s`,
                    opacity: 0.7 + Math.random() * 0.3
                  }}
                />
              ))}
            </>
          )}
          
          {/* تفاصيل داخلية - أشعة الشمس في الوضع النهاري */}
          {!darkMode && (
            <div className="absolute inset-0">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-4 bg-amber-400 rounded-full"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-20px)`,
                    opacity: 0.8
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* العنصر المركزي */}
        <div className="relative z-10">
          {/* الوضع الليلي - القمر */}
          {darkMode && (
            <div className="relative w-12 h-12">
              {/* القمر */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-100 rounded-full shadow-inner" />
              
              {/* تفاصيل سطح القمر */}
              <div className="absolute top-1 left-1/4 w-3 h-3 bg-gray-400/50 rounded-full" />
              <div className="absolute bottom-1/3 right-0 w-2 h-2 bg-gray-500/60 rounded-full" />
              <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-gray-400/40 rounded-full" />
              
              {/* هالة حول القمر */}
              <div className={`
                absolute -inset-2 rounded-full 
                bg-gradient-to-r from-cyan-400/20 to-blue-500/20 
                blur-md
                transition-opacity duration-700
                ${isAnimating ? 'opacity-70' : 'opacity-30'}
              `} />
            </div>
          )}

          {/* الوضع النهاري - الشمس */}
          {!darkMode && (
            <div className="relative w-14 h-14">
              {/* الشمس المركزية */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full shadow-lg" />
              
              {/* قلب الشمس */}
              <div className="absolute inset-2 bg-gradient-to-br from-yellow-200 to-amber-400 rounded-full" />
              
              {/* تأثير الوميض */}
              <div className={`
                absolute -inset-3 rounded-full 
                bg-gradient-to-r from-amber-400/30 to-orange-500/30 
                blur-lg
                animate-pulse
              `} />
            </div>
          )}
        </div>

        {/* الحلقات المدارية */}
        <div className="absolute inset-0">
          {/* الحلقة الخارجية */}
          <div className={`
            absolute inset-0 rounded-full border 
            transition-all duration-1000
            ${darkMode 
              ? 'border-cyan-500/20' 
              : 'border-amber-400/30'
            }
            ${isAnimating ? 'scale-125 rotate-45' : ''}
          `} />
          
          {/* الحلقة الداخلية */}
          <div className={`
            absolute inset-2 rounded-full border 
            transition-all duration-800
            ${darkMode 
              ? 'border-blue-400/15' 
              : 'border-yellow-400/20'
            }
            ${isAnimating ? 'scale-110 -rotate-45' : ''}
          `} />
        </div>

        {/* الكواكب الصغيرة المتحركة */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className={`
                absolute w-3 h-3 rounded-full 
                transition-all duration-700
                ${darkMode 
                  ? 'bg-gradient-to-br from-purple-500 to-pink-800' 
                  : 'bg-gradient-to-br from-orange-400 to-red-400'
                }
              `}
              style={{
                top: '20%',
                left: '20%',
                transform: `rotate(${isAnimating ? 360 : 0}deg) translate(${15 + i * 10}px)`,
                animation: `orbit ${3 + i}s linear infinite`,
                animationPlayState: isAnimating ? 'paused' : 'running'
              }}
            />
          ))}
        </div>
      </button>

      {/* تأثيرات الطاقة الخارجية */}
      <div className={`
        absolute -inset-8 rounded-full 
        blur-xl opacity-20
        transition-all duration-1000
        z-10
        ${darkMode 
          ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500' 
          : 'bg-gradient-to-r from-amber-300 via-orange-400 to-red-400'
        }
        ${isAnimating ? 'scale-150 opacity-40' : ''}
      `} />

      {/* النجوم الطائرة (فقط في الوضع الليلي) */}
      {darkMode && (
        <>
          {[...Array(2)].map((_, i) => (
            <div
              key={`shooting-${i}`}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${10 + i * 40}%`,
                left: `${-10}%`,
                animation: `shootingStar ${2 + i}s linear infinite`,
                animationDelay: `${i * 1.5}s`
              }}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default CosmicToggle;