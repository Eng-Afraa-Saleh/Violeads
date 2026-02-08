// components/sections/TeamSection.tsx
"use client";

import React, { useRef } from 'react';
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

    const team = [
        { name: "Astrid Star", role: "Chief Architect", color: "shadow-purple-500/50", glow: "bg-purple-500", img: "/img7.png" },
        { name: "Cosmo Code", role: "Nebula Developer", color: "shadow-blue-500/50", glow: "bg-blue-500", img: "/img8.png" },
        { name: "Luna Design", role: "Visual Navigator", color: "shadow-pink-500/50", glow: "bg-pink-500", img: "/img9.png" },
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
            opacity: 0.1,
            transition: {
                duration: 2,
                ease: "easeOut" as const
            }
        }
    };

    const starVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: { 
            opacity: 1, 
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
            className="relative py-24 bg-gradient-to-b from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e] text-white overflow-hidden" 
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
                    {/* السديم الأرجواني */}
                    <motion.div 
                        variants={nebulaVariants}
                        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow"
                    ></motion.div>
                    
                    {/* السديم الأزرق */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] animate-float"
                    ></motion.div>
                    
                    {/* السديم الوردي */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.6 }}
                        className="absolute top-1/3 right-1/3 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[80px] animate-pulse-slow" 
                        style={{ animationDelay: '1s' }}
                    ></motion.div>
                    
                    {/* السديم السماوي */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.9 }}
                        className="absolute bottom-1/3 left-1/3 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[90px] animate-float" 
                        style={{ animationDelay: '0.5s' }}
                    ></motion.div>
                </div>
                
                {/* نجوم خلفية متلألئة */}
                <div className="absolute inset-0">
                    {Array.from({ length: 30 }).map((_, i) => (
                        <motion.div
                            key={i}
                            variants={starVariants}
                            custom={i}
                            transition={{ delay: i * 0.05 }}
                            className="absolute rounded-full bg-white animate-twinkle"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                width: `${Math.random() * 2 + 1}px`,
                                height: `${Math.random() * 2 + 1}px`,
                                opacity: Math.random() * 0.5 + 0.2,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${Math.random() * 3 + 2}s`
                            }}
                        />
                    ))}
                </div>
                
                {/* دوائر كونية متحركة */}
                <motion.div 
                    className="absolute inset-0"
                    variants={nebulaVariants}
                    transition={{ delay: 1.2 }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
                        <div className="absolute inset-0 border border-white/5 rounded-full animate-spin-slow"
                             style={{ animationDuration: '40s' }}>
                            <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-cyan-400/50 rounded-full"></div>
                        </div>
                        
                        <div className="absolute inset-8 border border-white/3 rounded-full animate-spin-reverse"
                             style={{ animationDuration: '30s' }}>
                            <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-purple-400/50 rounded-full"></div>
                        </div>
                    </div>
                </motion.div>
                
                {/* تأثير تموج خفيف */}
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/5"
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { 
                            opacity: 1,
                            transition: { delay: 1.5, duration: 1 }
                        }
                    }}
                ></motion.div>
                
                {/* جسيمات نجمية صغيرة */}
                <div className="absolute inset-0">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <motion.div
                            key={`particle-${i}`}
                            variants={starVariants}
                            custom={i}
                            transition={{ delay: i * 0.1 + 0.5 }}
                            className="absolute rounded-full bg-gradient-to-r from-purple-400/30 to-cyan-400/30 animate-float"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                width: `${Math.random() * 3 + 1}px`,
                                height: `${Math.random() * 3 + 1}px`,
                                animationDelay: `${Math.random() * 10}s`,
                                animationDuration: `${Math.random() * 15 + 10}s`
                            }}
                        />
                    ))}
                </div>

            </motion.div>

            <div className="container mx-auto px-6 text-center relative z-10">
                {/* العنوان مع أنيميشن */}
                <motion.h2 
                    variants={titleVariants}
                    className={`text-4xl md:text-5xl font-bold mb-6 tracking-widest ${lang === 'ar' ? 'font-arabic' : ''}`}
                >
                    {dict.title}
                </motion.h2>
                
                {/* الوصف مع أنيميشن */}
                <motion.p 
                    variants={subtitleVariants}
                    className={`text-blue-300/80 text-lg mb-24 max-w-2xl mx-auto ${lang === 'ar' ? 'font-arabic' : ''}`}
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
                            <div className="absolute bottom-0 w-full h-[280px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] transition-all duration-500 group-hover:bg-white/10 group-hover:border-purple-500/30"></div>

                            {/* 2. الحاوية (المستطيل -> دائرة) */}
                            <div className="relative z-10 w-60 h-96 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                                            group-hover:w-60 group-hover:h-60 group-hover:rounded-full group-hover:-translate-y-[-50px]
                                            rounded-3xl overflow-visible">
                                
                                {/* خطان يلتفان حول البطاقة دون أن يلتقيا */}
                                <div className="absolute inset-[-2px] rounded-3xl group-hover:rounded-full overflow-hidden transition-all duration-700">
                                    {/* الخط الأول - يدور بعكس عقارب الساعة */}
                                    <div className="absolute inset-0 border-2 border-transparent border-r-purple-400 border-t-pink-500 
                                                    rounded-[inherit] opacity-0 group-hover:opacity-100 group-hover:animate-[spin_3s_linear_infinite] 
                                                    transition-opacity duration-700"></div>
                                    
                                    {/* الخط الثاني - يدور مع عقارب الساعة */}
                                    <div className="absolute inset-0 border-2 border-transparent border-l-cyan-400 border-b-cyan-400 
                                                    rounded-[inherit] opacity-0 group-hover:opacity-100 group-hover:animate-[spinReverse_2.5s_linear_infinite] 
                                                    transition-opacity duration-700 delay-100"></div>
                                </div>

                                {/* إطار الصورة نفسه */}
                                <div className="w-full h-full rounded-[inherit] overflow-hidden border-2 border-white/20 group-hover:border-white/60 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all duration-700">
                                    <img 
                                        src={member.img} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110"
                                    />
                                </div>
                            </div>

                            {/* 3. معلومات التواصل */}
                            <div className="absolute bottom-4 z-20 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-200">
                                <h3 className={`text-2xl font-bold tracking-tight mb-1 ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {member.name}
                                </h3>
                                <p className={`text-purple-400 text-sm font-medium mb-6 tracking-[0.2em] uppercase ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {member.role}
                                </p>
                                
                                <div className="flex justify-center gap-6">
                                    <Github size={20} className="hover:text-purple-400 cursor-pointer transition-colors duration-300" />
                                    <Twitter size={20} className="hover:text-blue-400 cursor-pointer transition-colors duration-300" />
                                    <Linkedin size={20} className="hover:text-pink-400 cursor-pointer transition-colors duration-300" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* إضافة أنيميشن الـ keyframes في globals.css */}
           
        </motion.section>
    );
};

export default TeamSection;