// components/sections/TeamSection.tsx
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

interface TeamSectionProps {
  dict: {
    title: string;
    subtitle: string;
  };
  lang: string;
}

const TeamSection = ({ dict, lang }: TeamSectionProps) => {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: false,
        amount: 0.3,
        margin: "-100px"
    });

    const [isLightMode, setIsLightMode] = useState(false);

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

    const team = [
        { name: "Astrid Star", role: "Chief Architect", color: "shadow-purple-700/50", glow: "bg-purple-700", img: "/img7.png" },
        { name: "Cosmo Code", role: "Nebula Developer", color: "shadow-blue-700/50", glow: "bg-blue-700", img: "/img8.png" },
        { name: "Luna Design", role: "Visual Navigator", color: "shadow-pink-700/50", glow: "bg-pink-700", img: "/img9.png" },
    ];

    // Variants للعناصر
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const titleVariants = {
        hidden: { 
            opacity: 0, 
            y: -50,
            scale: 0.9 
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 100,
                damping: 15,
                duration: 1
            }
        }
    };

    const subtitleVariants = {
        hidden: { 
            opacity: 0, 
            y: 30 
        },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: {
                delay: 0.3,
                duration: 0.8
            }
        }
    };

    const cardVariants = {
        hidden: { 
            opacity: 0, 
            y: 60,
            scale: 0.9,
            rotateY: 30
        },
        visible: (index: number) => ({ 
            opacity: 1, 
            y: 0,
            scale: 1,
            rotateY: 0,
            transition: {
                type: "spring" as const,
                stiffness: 80,
                damping: 12,
                duration: 0.8,
                delay: index * 0.2
            }
        }),
        hover: {
            y: -10,
            transition: {
                duration: 0.3
            }
        }
    };

    const backgroundVariants = {
        hidden: { opacity: 0 },
        visible: { 
            opacity: 1,
            transition: {
                staggerChildren: 0.5,
                delayChildren: 0.1
            }
        }
    };

    const nebulaVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: { 
            scale: 1, 
            opacity: isLightMode ? 0.15 : 0.1,
            transition: {
                duration: 2,
                ease: "easeOut" as const
            }
        }
    };

    const starVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: { 
            opacity: isLightMode ? 0.6 : 1,
            scale: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <motion.section 
            ref={sectionRef}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className={`relative py-24 ${
                isLightMode 
                    ? 'bg-gradient-to-br from-[#faf5ff] via-[#f0f9ff] to-[#fff4f0] text-gray-800' 
                    : 'bg-gradient-to-b from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e] text-white'
            } overflow-hidden`}
            id="team"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            
            {/* خلفية السديم مع أنيميشن */}
            <motion.div 
                className="absolute inset-0 overflow-hidden pointer-events-none"
                variants={backgroundVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
            >
                {/* طبقات السديم المتعددة مع أنيميشن */}
                <div className="absolute top-0 left-0 w-full h-full">
                    {/* سديم أرجواني علوي يسار - مرتب */}
                    <motion.div 
                        variants={nebulaVariants}
                        className={`absolute -top-20 -left-20 w-[700px] h-[700px] ${
                            isLightMode 
                                ? 'bg-gradient-to-br from-purple-300/25 via-fuchsia-300/20 to-transparent' 
                                : 'bg-purple-600/10'
                        } rounded-full blur-[120px] animate-pulse-slow`}
                        style={{ animationDuration: '8s' }}
                    ></motion.div>
                    
                    {/* سديم أزرق سفلي يمين - مرتب */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.3 }}
                        className={`absolute -bottom-20 -right-20 w-[800px] h-[800px] ${
                            isLightMode 
                                ? 'bg-gradient-to-tl from-blue-300/25 via-sky-300/20 to-transparent' 
                                : 'bg-blue-600/10'
                        } rounded-full blur-[140px] animate-float`}
                        style={{ animationDuration: '12s' }}
                    ></motion.div>
                    
                    {/* سديم وردي وسط يمين - مرتب */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.6 }}
                        className={`absolute top-1/3 right-1/4 w-[500px] h-[500px] ${
                            isLightMode 
                                ? 'bg-gradient-to-bl from-pink-300/25 via-rose-300/20 to-transparent' 
                                : 'bg-pink-600/10'
                        } rounded-full blur-[100px] animate-pulse-slow`} 
                        style={{ animationDelay: '1s', animationDuration: '10s' }}
                    ></motion.div>
                    
                    {/* سديم سماوي وسط يسار - مرتب */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.9 }}
                        className={`absolute bottom-1/3 left-1/4 w-[550px] h-[550px] ${
                            isLightMode 
                                ? 'bg-gradient-to-tr from-cyan-300/25 via-teal-300/20 to-transparent' 
                                : 'bg-cyan-600/10'
                        } rounded-full blur-[110px] animate-float`} 
                        style={{ animationDelay: '0.5s', animationDuration: '14s' }}
                    ></motion.div>

                    {/* سديم ذهبي/خوخي إضافي للوضع المضيء - لمسة دافئة */}
                    {isLightMode && (
                        <motion.div 
                            variants={nebulaVariants}
                            transition={{ delay: 1.2 }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-amber-200/20 via-orange-200/15 to-rose-200/20 rounded-full blur-[130px]"
                        ></motion.div>
                    )}
                </div>
                
                {/* نجوم خلفية متلألئة - منظمة ومتناسقة */}
                <div className="absolute inset-0">
                    {Array.from({ length: isLightMode ? 40 : 30 }).map((_, i) => {
                        // توزيع منتظم للنجوم
                        const row = Math.floor(i / 8);
                        const col = i % 8;
                        const baseTop = (row * 12 + 5) % 100;
                        const baseLeft = (col * 12 + 5) % 100;
                        
                        return (
                            <motion.div
                                key={i}
                                variants={starVariants}
                                custom={i}
                                transition={{ delay: i * 0.03 }}
                                className={`absolute rounded-full ${
                                    isLightMode 
                                        ? i % 3 === 0 
                                            ? 'bg-purple-400/40' 
                                            : i % 3 === 1 
                                                ? 'bg-blue-400/40' 
                                                : 'bg-pink-400/40'
                                        : 'bg-white'
                                } animate-twinkle`}
                                style={{
                                    top: `${baseTop + (Math.random() * 4 - 2)}%`,
                                    left: `${baseLeft + (Math.random() * 4 - 2)}%`,
                                    width: isLightMode 
                                        ? `${Math.random() * 3 + 1.5}px` 
                                        : `${Math.random() * 2 + 1}px`,
                                    height: isLightMode 
                                        ? `${Math.random() * 3 + 1.5}px` 
                                        : `${Math.random() * 2 + 1}px`,
                                    opacity: isLightMode ? Math.random() * 0.3 + 0.2 : Math.random() * 0.5 + 0.2,
                                    animationDelay: `${(i * 0.2) % 5}s`,
                                    animationDuration: `${Math.random() * 2 + 3}s`,
                                    boxShadow: isLightMode ? '0 0 6px currentColor' : 'none'
                                }}
                            />
                        );
                    })}
                </div>
                
                {/* دوائر كونية متحركة - مرتبة */}
                <motion.div 
                    className="absolute inset-0"
                    variants={nebulaVariants}
                    transition={{ delay: 1.5 }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px]">
                        {/* دائرة كبيرة خارجية */}
                        <div className={`absolute inset-0 border ${
                            isLightMode 
                                ? 'border-purple-300/30' 
                                : 'border-white/5'
                        } rounded-full animate-spin-slow`}
                             style={{ animationDuration: '50s' }}>
                            <div className={`absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 ${
                                isLightMode 
                                    ? 'bg-purple-400/60 shadow-[0_0_10px_rgba(192,132,252,0.5)]' 
                                    : 'bg-cyan-400/50'
                            } rounded-full`}></div>
                        </div>
                        
                        {/* دائرة متوسطة */}
                        <div className={`absolute inset-[100px] border ${
                            isLightMode 
                                ? 'border-blue-300/30' 
                                : 'border-white/3'
                        } rounded-full animate-spin-reverse`}
                             style={{ animationDuration: '35s' }}>
                            <div className={`absolute top-0 left-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 ${
                                isLightMode 
                                    ? 'bg-blue-400/60 shadow-[0_0_8px_rgba(96,165,250,0.5)]' 
                                    : 'bg-purple-400/50'
                            } rounded-full`}></div>
                        </div>
                        
                        {/* دائرة صغيرة داخلية */}
                        <div className={`absolute inset-[200px] border ${
                            isLightMode 
                                ? 'border-pink-300/30' 
                                : 'border-white/2'
                        } rounded-full animate-spin-slow`}
                             style={{ animationDuration: '25s' }}>
                            <div className={`absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 ${
                                isLightMode 
                                    ? 'bg-pink-400/60 shadow-[0_0_6px_rgba(244,114,182,0.5)]' 
                                    : 'bg-pink-400/50'
                            } rounded-full`}></div>
                        </div>
                    </div>
                </motion.div>
                
                {/* جسيمات ضوئية صغيرة متحركة - منتظمة */}
                <div className="absolute inset-0">
                    {Array.from({ length: isLightMode ? 30 : 20 }).map((_, i) => {
                        const angle = (i * 12) % 360;
                        const radius = 30 + (i % 5) * 10;
                        const x = 50 + radius * Math.cos(angle * Math.PI / 180);
                        const y = 50 + radius * Math.sin(angle * Math.PI / 180);
                        
                        return (
                            <motion.div
                                key={`particle-${i}`}
                                variants={starVariants}
                                custom={i}
                                transition={{ delay: i * 0.1 + 0.8 }}
                                className={`absolute rounded-full ${
                                    isLightMode 
                                        ? i % 4 === 0 
                                            ? 'bg-gradient-to-r from-purple-400/40 to-pink-400/40' 
                                            : i % 4 === 1
                                                ? 'bg-gradient-to-r from-blue-400/40 to-cyan-400/40'
                                                : i % 4 === 2
                                                    ? 'bg-gradient-to-r from-amber-400/40 to-orange-400/40'
                                                    : 'bg-gradient-to-r from-emerald-400/40 to-teal-400/40'
                                        : 'bg-gradient-to-r from-purple-400/30 to-cyan-400/30'
                                } animate-float`}
                                style={{
                                    top: `${y}%`,
                                    left: `${x}%`,
                                    width: `${Math.random() * 4 + 2}px`,
                                    height: `${Math.random() * 4 + 2}px`,
                                    animationDelay: `${Math.random() * 10}s`,
                                    animationDuration: `${Math.random() * 20 + 15}s`,
                                    boxShadow: isLightMode ? '0 0 8px currentColor' : 'none'
                                }}
                            />
                        );
                    })}
                </div>

                {/* طبقة توهج خفيفة علوية */}
                <motion.div 
                    className={`absolute inset-0 bg-gradient-to-b ${
                        isLightMode 
                            ? 'from-transparent via-transparent to-transparent' 
                            : 'from-transparent via-transparent to-white/5'
                    }`}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { 
                            opacity: 1,
                            transition: { delay: 2, duration: 1 }
                        }
                    }}
                ></motion.div>

            </motion.div>

            <div className="container mx-auto px-6 text-center relative z-10">
                {/* العنوان مع أنيميشن */}
                <motion.h2 
                    variants={titleVariants}
                    className={`text-4xl md:text-5xl font-bold mb-6 tracking-widest ${
                        isLightMode ? 'text-gray-800' : 'text-white'
                    } ${lang === 'ar' ? 'font-arabic' : ''}`}
                >
                    {dict.title}
                </motion.h2>
                
                {/* الوصف مع أنيميشن */}
                <motion.p 
                    variants={subtitleVariants}
                    className={`text-lg mb-24 max-w-2xl mx-auto ${
                        isLightMode ? 'text-gray-600' : 'text-blue-300/80'
                    } ${lang === 'ar' ? 'font-arabic' : ''}`}
                >
                    {dict.subtitle}
                </motion.p>
                
                {/* بطاقات الفريق مع أنيميشن */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-24">
                    {team.map((member, index) => (
                        <motion.div 
                            key={index}
                            custom={index}
                            variants={cardVariants}
                            whileHover="hover"
                            className="group relative h-[450px] flex flex-col items-center"
                        >
                            
                            {/* 1. البطاقة الخلفية الزجاجية */}
                            <div className={`absolute bottom-0 w-full h-[280px] ${
                                isLightMode 
                                    ? 'bg-white/70 backdrop-blur-md border-2 border-purple-400 shadow-xl shadow-purple-200/30' 
                                    : 'bg-white/5 backdrop-blur-xl border border-white/10'
                            } rounded-[2.5rem] transition-all duration-500 ${
                                isLightMode 
                                    ? 'group-hover:bg-white/90 group-hover:border-purple-300/70 group-hover:shadow-2xl group-hover:shadow-purple-200/50' 
                                    : 'group-hover:bg-white/10 group-hover:border-purple-500/30'
                            }`}></div>

                            {/* 2. الحاوية (المستطيل -> دائرة) */}
                            <div className="relative z-10 w-60 h-96 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                                            group-hover:w-60 group-hover:h-60 group-hover:rounded-full group-hover:-translate-y-[-50px]
                                            rounded-3xl overflow-visible">
                                
                                {/* خطان يلتفان حول البطاقة دون أن يلتقيا */}
                                <div className="absolute inset-[-2px] rounded-3xl group-hover:rounded-full overflow-hidden transition-all duration-700">
                                    {/* الخط الأول - يدور بعكس عقارب الساعة */}
                                    <div className={`absolute inset-0 border-2 border-transparent 
                                                    ${isLightMode ? 'border-r-purple-500 border-t-pink-500' : 'border-r-purple-400 border-t-pink-500'}
                                                    rounded-[inherit] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_3s_linear_infinite] 
                                                    transition-opacity duration-700`}></div>
                                    
                                    {/* الخط الثاني - يدور مع عقارب الساعة */}
                                    <div className={`absolute inset-0 border-2 border-transparent 
                                                    ${isLightMode ? 'border-l-cyan-500 border-b-cyan-500' : 'border-l-cyan-400 border-b-cyan-400'}
                                                    rounded-[inherit] opacity-0 group-hover:opacity-100 group-hover:animate-[spinReverse_2.5s_linear_infinite] 
                                                    transition-opacity duration-700 delay-100`}></div>
                                </div>

                                {/* إطار الصورة نفسه */}
                                <div className={`w-full h-full rounded-[inherit] overflow-hidden border-2 ${
                                    isLightMode 
                                        ? 'border-white/80 group-hover:border-purple-400/80 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]' 
                                        : 'border-white/20 group-hover:border-white/60 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]'
                                } transition-all duration-700`}>
                                    <img 
                                        src={member.img} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
                                    />
                                </div>
                            </div>

                            {/* 3. معلومات التواصل */}
                            <div className="absolute bottom-4 z-20 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                                <h3 className={`text-2xl font-bold tracking-tight mb-1 ${
                                    isLightMode ? 'text-gray-800' : 'text-white'
                                } ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {member.name}
                                </h3>
                                <p className={`text-sm font-medium mb-6 tracking-[0.2em] uppercase ${
                                    isLightMode ? 'text-purple-600' : 'text-purple-400'
                                } ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {member.role}
                                </p>
                                
                                <div className="flex justify-center gap-6">
                                    <Github size={20} className={`cursor-pointer transition-colors duration-300 ${
                                        isLightMode 
                                            ? 'text-gray-500 hover:text-purple-600' 
                                            : 'text-white hover:text-purple-400'
                                    }`} />
                                    <Twitter size={20} className={`cursor-pointer transition-colors duration-300 ${
                                        isLightMode 
                                            ? 'text-gray-500 hover:text-blue-600' 
                                            : 'text-white hover:text-blue-400'
                                    }`} />
                                    <Linkedin size={20} className={`cursor-pointer transition-colors duration-300 ${
                                        isLightMode 
                                            ? 'text-gray-500 hover:text-pink-600' 
                                            : 'text-white hover:text-pink-400'
                                    }`} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default TeamSection;