// components/sections/ServicesSection.tsx
"use client";

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ServicesSectionProps {
    dict: {
        title: string;
        subtitle: string;
        cards1: {
            title: string;
            description: string;
        };
        cards2: {
            title: string;
            description: string;
        };
        cards3: {
            title: string;
            description: string;
        };
    };
    lang: string;
}

const ServicesSection = ({ dict, lang }: ServicesSectionProps) => {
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
    
    const services = [
        {
            title: dict.cards1.title,
            desc: dict.cards1.description,
            colorAccent: "from-cyan-600 to-blue-700" // أغمق للوضع المضيء
        },
        {
            title: dict.cards2.title,
            desc: dict.cards2.description,
            colorAccent: "from-purple-700 to-pink-700" // أغمق للوضع المضيء
        },
        {
            title: dict.cards3.title,
            desc: dict.cards3.description,
            colorAccent: "from-blue-700 to-indigo-800" // أغمق للوضع المضيء
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <section
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="py-32 relative overflow-hidden bg-[#2e2f0a]"
            id="services"
        >
            {/* خلفية الغلاف الجوي العميقة */}
            <div className={`absolute inset-0 bg-gradient-to-b ${isLightMode ? 'from-[#e0e0e0] via-white to-[#d58cff]' : 'from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e]'}`}></div>
            <div className="absolute inset-0 pointer-events-none">
                <div className={`absolute top-10 left-1/4 w-[2px] h-[100px] bg-gradient-to-b ${isLightMode ? 'from-purple-900 to-transparent' : 'from-purple-400 to-transparent'} rotate-[-90deg] animate-meteor delay-10001`}></div>
                <div className={`absolute top-80 right-1/3 w-[1px] h-[80px] bg-gradient-to-b ${isLightMode ? 'from-blue-800 to-transparent' : 'from-blue-300 to-transparent'} rotate-[-90deg] animate-meteor delay-10001`}></div>
                <div className={`absolute top-40 right-1 w-[1px] h-[80px] bg-gradient-to-b ${isLightMode ? 'from-purple-600 to-transparent' : 'from-purple-300 to-transparent'} rotate-[-90deg] animate-meteor delay-10001`}></div>
                <div className={`absolute top-0 left-1 w-[1px] h-[80px] bg-gradient-to-b ${isLightMode ? 'from-pink-700 to-transparent' : 'from-blue-300 to-transparent'} rotate-[-90deg] animate-meteor delay-10001`}></div>

                <div className="absolute top-40 right-1/3 w-[1px] h-[80px] bg-gradient-to-b from-violet-950 to-transparent rotate-[-90deg] animate-meteor delay-1000"></div>
            </div>
            {/* تموجات ضوئية خلفية ضبابية (بديل الغيوم والنجوم التقليدية) */}
            <div className={`absolute top-0 left-1/4 w-[500px] h-[500px] ${isLightMode ? 'bg-white/20' : 'bg-blue-800/20'} rounded-full blur-[120px] animate-pulse-slow`}></div>
            <div className={`absolute bottom-0 right-1/4 w-[600px] h-[600px] ${isLightMode ? 'bg-purple-400/10' : 'bg-purple-600/10'} rounded-full blur-[150px] animate-pulse-slow`} style={{ animationDelay: '2s' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* عنوان القسم بتأثير ضوئي */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <h2 className={`text-4xl md:text-6xl font-bold text-transparent bg-clip-text ${
                        isLightMode 
                            ? 'bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 drop-shadow-[0_0_5px_rgba(0,0,0,0.1)]' 
                            : 'bg-gradient-to-r from-blue-200 via-white to-blue-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                    }`}>
                        {dict.title}
                    </h2>
                    <p className={`mt-4 text-lg max-w-xl mx-auto ${
                        isLightMode ? 'text-gray-700' : 'text-blue-300/80'
                    }`}>
                        {dict.subtitle}
                    </p>
                </motion.div>

                {/* شبكة البطاقات */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-10"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="group relative h-full"
                        >
                            {/* تصميم البطاقة الزجاجي الفاخر */}
                            <div className={`h-full relative p-8 rounded-3xl ${
                                isLightMode 
                                    ? "bg-white border border-gray-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] group-hover:border-gray-400 group-hover:bg-white " 
                                    : "bg-white/[0.03] backdrop-blur-2xl border border-white/[0.1] shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
                                } overflow-hidden transition-all duration-500
                                group-hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.12)]`}>

                                {/* توهج علوي ملون عند التحويم - أغمق في الوضع المضيء */}
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.colorAccent} ${isLightMode ? 'opacity-70' : 'opacity-50'} group-hover:opacity-100 transition-opacity duration-500`}></div>
                                <div className={`absolute -top-[100px] -left-[100px] w-[200px] h-[200px] bg-gradient-to-br ${service.colorAccent} blur-[80px] ${isLightMode ? 'opacity-30' : 'opacity-20'} group-hover:opacity-50 transition-opacity duration-500 rounded-full`}></div>

                                {/* العنصر التجريدي البديل للأيقونة */}
                                <div className="relative w-20 h-20 mb-8 mx-auto">
                                    {/* حركة دوران بطيئة مستمرة للعنصر */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="w-full h-full relative flex items-center justify-center"
                                    >
                                        {/* إنشاء أشكال ضوئية باستخدام CSS */}
                                        {index === 0 && ( // شكل لـ Web Design (كوكبة مترابطة)
                                            <>
                                                <div className={`absolute w-3 h-3 ${
                                                    isLightMode 
                                                        ? "bg-cyan-800 shadow-[0_0_8px_rgba(21,94,117,0.5)]" 
                                                        : "bg-cyan-400 shadow-[0_0_15px_cyan]"
                                                } rounded-full top-0 left-1/2`}></div>
                                                <div className={`absolute w-2 h-2 ${
                                                    isLightMode 
                                                        ? "bg-blue-800 shadow-[0_0_8px_rgba(30,64,175,0.5)]" 
                                                        : "bg-blue-400 shadow-[0_0_10px_blue]"
                                                } rounded-full bottom-2 left-2`}></div>
                                                <div className={`absolute w-2 h-2 ${
                                                    isLightMode 
                                                        ? "bg-cyan-800 shadow-[0_0_8px_rgba(21,94,117,0.5)]" 
                                                        : "bg-cyan-300 shadow-[0_0_10px_cyan]"
                                                } rounded-full bottom-4 right-4`}></div>
                                                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                                                    <defs>
                                                        <linearGradient id="cyanGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
                                                            <stop offset="0%" stopColor="rgba(21, 94, 117, 0)" />
                                                            <stop offset="50%" stopColor="rgba(21, 94, 117, 0.8)" />
                                                            <stop offset="100%" stopColor="rgba(21, 94, 117, 0)" />
                                                        </linearGradient>
                                                        <linearGradient id="cyanGradientDark" x1="0%" y1="0%" x2="100%" y2="100%">
                                                            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
                                                            <stop offset="50%" stopColor="rgba(34, 211, 238, 0.8)" />
                                                            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
                                                        </linearGradient>
                                                    </defs>
                                                    <path 
                                                        d="M50,5 L10,80 L80,70 Z" 
                                                        fill="none" 
                                                        stroke={isLightMode ? "url(#cyanGradientLight)" : "url(#cyanGradientDark)"} 
                                                        strokeWidth="0.5" 
                                                        opacity={isLightMode ? "0.7" : "0.5"}
                                                    />
                                                </svg>
                                            </>
                                        )}
                                        {index === 1 && ( // شكل لـ AI (نواة متوهجة)
                                            <>
                                                <div className={`absolute inset-2 border-2 ${
                                                    isLightMode ? 'border-purple-700/40' : 'border-purple-500/30'
                                                } rounded-full animate-ping-slow`}></div>
                                                <div className={`absolute inset-4 border ${
                                                    isLightMode ? 'border-pink-700/60' : 'border-pink-500/50'
                                                } rounded-full`}></div>
                                                <div className={`w-4 h-4 ${
                                                    isLightMode ? 'bg-pink-700 shadow-[0_0_12px_rgba(190,24,93,0.6)]' : 'bg-pink-100 shadow-[0_0_20px_rgba(236,72,153,0.8)]'
                                                } rounded-full z-10 relative`}></div>
                                            </>
                                        )}
                                        {index === 2 && ( // شكل لـ Cloud (سديم دائري)
                                            <div className="flex items-end justify-center gap-1 h-12 w-full pb-2">
                                                <div className={`w-1.5 ${
                                                    isLightMode ? 'bg-blue-700/70 shadow-[0_0_6px_rgba(29,78,216,0.4)]' : 'bg-blue-500/50 shadow-[0_0_10px_blue]'
                                                } rounded-full animate-[bounce_1s_infinite]`}></div>
                                                <div className={`w-1.5 h-8 ${
                                                    isLightMode ? 'bg-cyan-700/80 shadow-[0_0_6px_rgba(14,116,144,0.4)]' : 'bg-cyan-400/80 shadow-[0_0_10px_cyan]'
                                                } rounded-full animate-[bounce_1.2s_infinite]`}></div>
                                                <div className={`w-1.5 h-10 ${
                                                    isLightMode ? 'bg-indigo-700/70 shadow-[0_0_6px_rgba(67,56,202,0.4)]' : 'bg-indigo-400/70 shadow-[0_0_10px_indigo]'
                                                } rounded-full animate-[bounce_0.8s_infinite]`}></div>
                                                <div className={`w-1.5 h-6 ${
                                                    isLightMode ? 'bg-purple-700/60 shadow-[0_0_6px_rgba(126,34,206,0.4)]' : 'bg-purple-400/60 shadow-[0_0_10px_purple]'
                                                } rounded-full animate-[bounce_1.5s_infinite]`}></div>
                                            </div>
                                        )}
                                    </motion.div>
                                </div>

                                {/* النصوص - أغمق في الوضع المضيء */}
                                <h3 className={`text-2xl font-semibold text-center mb-4 tracking-wide transition-colors ${
                                    isLightMode 
                                        ? 'text-gray-800 group-hover:text-blue-800' 
                                        : 'text-white group-hover:text-blue-200'
                                } ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {service.title}
                                </h3>
                                <p className={`text-center leading-relaxed font-light ${
                                    isLightMode 
                                        ? 'text-gray-600' 
                                        : 'text-blue-100/70'
                                } ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {service.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* إضافة ستايل خاص للحركات البطيئة */}

        </section>
    );
};

export default ServicesSection;