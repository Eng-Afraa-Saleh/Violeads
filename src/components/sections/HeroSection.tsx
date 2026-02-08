// src/components/sections/HeroSection.tsx
"use client";

import Image from 'next/image';
import StellarButton from '../ui/StellarButton';

// 1. تعريف شكل البيانات التي يحتاجها هذا القسم
// هذا يساعدك في معرفة الأخطاء لو نسيتي ترجمة شيء ما
interface HeroProps {
  dict: {
    title: string;
    subtitle: string;
    description: string;
    cta: string;
  };
  lang: string; // نحتاج اللغة لتحديد اتجاه النص إذا لزم الأمر
}

const HeroSection = ({ dict, lang }: HeroProps) => {
    
    return (
        <section 
            // قمت بإضافة dir لضمان اتجاه النص الصحيح بناء على اللغة
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#1a0b3b] text-white"
        >

            {/* الخلفية الثابتة - نستخدم Next Image للأداء العالي */}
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

            {/* --- المحتوى الرئيسي --- */}
            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* النصوص: الآن تأتي من ملف الترجمة */}
                <div className="space-y-6 text-center lg:text-start opacity-0-start animate-fade-in-up delay-1000">
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                        {dict.title} <span className="text-purple-400">{dict.subtitle}</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                        {dict.description}
                    </p>
                    <StellarButton
                        onClick={() => console.log('Button clicked!')}
                        className="text-xl"
                    >
                        {dict.cta}
                    </StellarButton>
                </div>

                {/* الروبوت */}
                <div className="relative flex justify-center items-center h-[400px] md:h-[500px] opacity-0-start animate-fade-in-up delay-1300">
                    <img
                        src="/img3.png"
                        alt="Brain Cloud"
                        className="w-48 md:w-64 absolute top-5 left-10 z-20 animate-float"
                    />
                    <img
                        src="/img2.png"
                        alt="Robot"
                        className="w-64 md:w-80 z-10 animate-pulse-slow"
                    />
                </div>
            </div>

            {/* --- السحب الأمامية --- */}
            <div className="absolute bottom-[-20px] w-full flex justify-between items-end z-30 pointer-events-none">
                <div className="relative w-1/2 animate-slide-in-left">
                    <img src="/toleft.png" alt="Cloud" className="w-full opacity-70 relative bottom-[-50px] z-20" />
                    <img src="/toleft.png" alt="Cloud" className="w-3/4 absolute bottom-0 left-[-100px] opacity-80 blur-sm" />
                </div>

                <div className="relative w-1/2 animate-slide-in-right">
                    <img src="/toright.png" alt="Cloud" className="w-full relative bottom-[-50px] z-20" />
                    <img src="/toright.png" alt="Cloud" className="w-3/4 absolute bottom-0 right-[-100px] opacity-80 blur-sm" />
                </div>
            </div>

        </section>
    );
};

export default HeroSection;