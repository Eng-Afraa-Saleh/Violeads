// src/components/sections/HeroSection.tsx
"use client";

import Image from 'next/image';
import StellarButton from '../ui/StellarButton';
import { useState, useEffect } from 'react';

// 1. تعريف شكل البيانات التي يحتاجها هذا القسم
interface HeroProps {
  dict: {
    title: string;
    subtitle: string;
    description: string;
    cta: string;
  };
  lang: string;
}

const HeroSection = ({ dict, lang }: HeroProps) => {
    const [isLightMode, setIsLightMode] = useState(false);
    
    // التحقق من الوضع الحالي
    useEffect(() => {
        const checkTheme = () => {
            setIsLightMode(document.documentElement.classList.contains('light'));
        };
        
        checkTheme();
        
        // مراقبة تغييرات الوضع
        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, { 
            attributes: true, 
            attributeFilter: ['class'] 
        });
        
        return () => observer.disconnect();
    }, []);
    
    return (
        <section 
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="relative    w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#1a0b3b] text-white"
            id="hero"
        >

            {/* === الوضع المظلم (الأصلي - لا يتغير) === */}
            <Image 
                src="/img1.png" // تأكدي أن الصور في مجلد public
                alt="Background" 
                fill // بديل حديث لـ layout="fill"
                className="object-cover z-0 opacity-100"
                priority // لأن هذه الصورة تظهر في أول الشاشة
            />
            
            {/* المؤثرات الخلفية */}
            <div className="absolute inset-0 z-1 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_20px_30px,#fff,rgba(0,0,0,0))] bg-[length:100px_100px] animate-stars opacity-50"></div>
                <div className="absolute inset-0 bg-[radial-gradient(2px_2px_at_50px_80px,#fff,rgba(0,0,0,0))] bg-[length:150px_150px] animate-stars-slow opacity-80"></div>
            </div>
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#1a0b3b] to-transparent z-2 opacity-50"></div>

            {/* === طبقة الوضع المضيء الإضافية (فقط عندما يكون الوضع مضيء) === */}
            {isLightMode && (
                <>
                    {/* طبقة بيضاء شفافة لتفتيح الخلفية */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white via-yellow-200 to-yellow-500 z-3 mix-blend-overlay"></div>
                    
                    {/* توهج مركزي */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-yellow-100/10 via-purple-100/5 to-blue-100/10 rounded-full blur-[120px] z-3 animate-pulse-slow"></div>
                    
                    {/* نجوم بنفسجية ناعمة */}
                    <div className="absolute inset-0 z-3 pointer-events-none">
                        <div className="absolute inset-0 bg-[radial-gradient(1px_1px_at_40px_50px,rgba(168,85,247,0.4),transparent)] bg-[length:150px_150px] animate-stars opacity-90"></div>
                    </div>
                </>
            )}

            {/* --- المحتوى الرئيسي --- */}
            <div className="container2  mx-auto px-6  grid grid-cols-1 lg:grid-cols-2 gap-12 2xl:gap-72 items-center relative z-10">
                {/* النصوص: الآن تأتي من ملف الترجمة */}
                <div className={`space-y-6 text-center lg:text-start opacity-0-start animate-fade-in-up delay-1000  2xl:py-20
                              ${isLightMode ? 'text-slate-800' : 'text-white'}`}>
                    <h1 className="text-5xl md:text-7xl  2xl:text-8xl font-extrabold tracking-tight  leading-tight">
                        {dict.title} <span className={`${isLightMode ? 'text-white' : 'text-purple-400'}`}>
                            {dict.subtitle}
                        </span>
                    </h1>
                    <p className={`text-lg md:text-xl 2xl:text-3xl max-w-lg mx-auto lg:mx-0 leading-relaxed
                                 ${isLightMode ? 'text-slate-700' : 'text-gray-300'}`}>
                        {dict.description}
                    </p>
                    <StellarButton
                        onClick={() => console.log('Button clicked!')}
                        className="text-xl 2xl:text-3xl"
                    >
                        {dict.cta}
                    </StellarButton>
                </div>

                {/* الروبوت */}
                <div className="relative flex justify-center items-center  opacity-0-start animate-fade-in-up delay-1300">
                    <img
                        src="/img3.png"
                        alt="Brain Cloud"
                        className={`w-48 md:w-64 2xl:w-3/4  absolute top-5 2xl:top-0 left-[-35px] md:left-24 lg:left-0 xl:left-10 2xl:left-[-200px] z-20 animate-float
                                  ${isLightMode ? 'drop-shadow-[0_0_30px_rgba(124,58,237,0.4)]' : ''}`}
                    />
                    <img
                        src="/img2.png"
                        alt="Robot"
                        className={`w-64 md:w-80 2xl:w-full z-10 animate-pulse-slow 
                                  ${isLightMode ? 'drop-shadow-[0_0_40px_rgba(124,58,237,0.5)]' : ''}`}
                    />
                    
                    {/* هالة إضافية للوضع المضيء */}
                    {isLightMode && (
                        <div className="absolute -inset-10 bg-gradient-to-r from-violet-200/20 to-pink-200/10 rounded-full blur-xl animate-pulse-slow z-0"></div>
                    )}
                </div>
            </div>

            {/* --- السحب الأمامية --- */}
            <div className="absolute bottom-30 md:bottom-20 lg:bottom-4 w-full flex justify-between items-end z-30 pointer-events-none">
                <div className="relative w-1/2 animate-slide-in-left">
                    <img 
                        src="/toleft.png" 
                        alt="Cloud" 
                        className={`w-full relative bottom-[-50px] z-40
                                  ${isLightMode ? 'opacity-40 brightness-125' : ' opacity-100'}`} 
                    />
                    <img 
                        src="/toleft.png" 
                        alt="Cloud" 
                        className={`w-3/4 absolute bottom-0 left-[-100px] blur-sm
                                  ${isLightMode ? 'opacity-30 brightness-125' : 'opacity-80 '}`} 
                    />
                </div>

                <div className="relative w-1/2 animate-slide-in-right">
                    <img 
                        src="/toright.png" 
                        alt="Cloud" 
                        className={`w-full relative bottom-[-50px] z-40
                                  ${isLightMode ? 'opacity-40 brightness-125' : 'opacity-100 '}`} 
                    />
                    <img 
                        src="/toright.png" 
                        alt="Cloud" 
                        className={`w-3/4 absolute bottom-0 right-[-100px]  blur-sm
                                  ${isLightMode ? 'opacity-30 brightness-125' : 'opacity-80'}`} 
                    />
                </div>
            </div>
            
            {/* === تأثيرات إضافية خفيفة للوضع المضيء === */}
            {isLightMode && (
                <>
                    {/* جسيمات بنفسجية خفيفة */}
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute rounded-full animate-float pointer-events-none"
                            style={{
                                top: `${20 + i * 15}%`,
                                left: `${Math.random() * 100}%`,
                                width: `${Math.random() * 3 + 1}px`,
                                height: `${Math.random() * 3 + 1}px`,
                                background: `radial-gradient(circle, rgba(124,58,237,${0.1 + Math.random() * 0.2}) 50%, transparent)`,
                                animationDelay: `${i * 0.5}s`,
                                animationDuration: `${Math.random() * 10 + 10}s`
                            }}
                        />
                    ))}
                </>
            )}

        </section>
    );
};

export default HeroSection;