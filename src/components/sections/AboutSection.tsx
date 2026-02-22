"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface AboutSectionProps {
  dict: {
    title: string;
    description: string;
  };
  lang: string;
}

const AboutSection = ({ dict, lang }: AboutSectionProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { 
        once: false,
        amount: 0.3,
        margin: "-100px"
    });
    const controls = useAnimation();
    const [isLightMode, setIsLightMode] = React.useState(false);
    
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
    
    // النجوم المتحركة
    const [stars, setStars] = React.useState<Array<{id: number, x: number, y: number, size: number, speed: number}>>([]);
    const [floatingParticles, setFloatingParticles] = React.useState<Array<{id: number, x: number, y: number, size: number, color: string}>>([]);
    
    React.useEffect(() => {
        // إنشاء النجوم العشوائية
        const newStars = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 4 + 1,
            speed: Math.random() * 2 + 1
        }));
        setStars(newStars);
        
        // إنشاء جسيمات طافية للوضع المضيء
        if (isLightMode) {
            const colors = ['#7C3AED', '#0EA5E9', '#EC4899', '#F59E0B', '#10B981'];
            const particles = Array.from({ length: 12 }, (_, i) => ({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)]
            }));
            setFloatingParticles(particles);
        }
    }, [isLightMode]);
    
    // الحل: تفعيل الأنيميشن في كل مرة يظهر فيها العنصر
    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [isInView, controls]);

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

    const imageVariants = {
        hidden: { 
            opacity: 0,
            scale: 0.8,
            rotateY: -30,
            x: -100
        },
        visible: {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            x: 0,
            transition: {
                type: "spring" as const,
                stiffness: 100,
                damping: 15,
                duration: 1.2
            }
        }
    };

    const textVariants = {
        hidden: { 
            opacity: 0,
            y: 50,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 80,
                damping: 12,
                duration: 1
            }
        }
    };

    const titleVariants = {
        hidden: { 
            opacity: 0,
            y: -30,
            scale: 0.9
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 120,
                damping: 10,
                duration: 0.8
            }
        }
    };

    const gradientVariants = {
        hidden: { backgroundPosition: "0% 50%" },
        visible: {
            backgroundPosition: "100% 50%",
            transition: {
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse" as const,
            }
        }
    };

    const starVariants = {
        hidden: { opacity: 0.3, scale: 1 },
        visible: {
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
            transition: {
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse" as const,
            }
        }
    };

    const constellationVariants = {
        hidden: { opacity: 0, pathLength: 0 },
        visible: {
            opacity: 1,
            pathLength: 1,
            transition: {
                duration: 2,
                ease: "easeInOut" as const,
                repeat: Infinity,
                repeatType: "reverse" as const,
                repeatDelay: 1
            }
        }
    };

    // متغيرات للعناصر التي يجب أن تستمر في الأنيميشن
    const continuousAnimations = {
        pulse: {
            scale: [1, 1.05, 1],
            opacity: [0.3, 0.5, 0.3],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        },
        rotate: {
            rotate: 360,
            transition: {
                duration: 40,
                repeat: Infinity,
                ease: "linear" as const
            }
        },
        float: {
            y: [0, -10, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        }
    };

    return (
        <section 
            ref={ref}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className={`relative w-full py-20 md:py-32 overflow-hidden reveal z-10
                       ${isLightMode 
                         ? 'bg-gradient-to-t from-white via-white to-background text-foreground' 
                         : 'bg-gradient-to-b from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e] text-white'}`}
            id="about"
        >
            {/* === تأثيرات خلفية ديناميكية === */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* النجوم الخلفية المتحركة */}
                {stars.map(star => (
                    <motion.div
                        key={star.id}
                        className={`absolute rounded-full animate-twinkle
                                  ${isLightMode 
                                    ? 'bg-gradient-to-r from-violet-400/60 to-purple-300/40 shadow-[0_0_10px] shadow-violet-300/50' 
                                    : 'bg-white shadow-[0_0_5px] shadow-white/50'}`}
                        style={{
                            top: `${star.y}%`,
                            left: `${star.x}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            animationDelay: `${star.id * 0.2}s`,
                            animationDuration: `${star.speed + 2}s`
                        }}
                    />
                ))}
                
                {/* تأثيرات النيازك */}
                <motion.div
                    className={`absolute top-1/4 left-1/4 w-1 h-1
                              ${isLightMode 
                                ? 'bg-gradient-to-r from-violet-400 to-transparent shadow-[0_0_8px] shadow-violet-300' 
                                : 'bg-gradient-to-r from-cyan-400 to-transparent'}`}
                    animate={{
                        x: [0, 300],
                        y: [0, 150],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 5
                    }}
                />
                
                {/* جسيمات طافية للوضع المضيء */}
                {isLightMode && floatingParticles.map(particle => (
                    <motion.div
                        key={`particle-${particle.id}`}
                        className="absolute rounded-full animate-float"
                        style={{
                            top: `${particle.y}%`,
                            left: `${particle.x}%`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            background: `radial-gradient(circle, ${particle.color}40 20%, ${particle.color}20 50%, transparent 70%)`,
                            filter: `blur(${particle.size / 3}px)`,
                            animationDelay: `${particle.id * 0.3}s`,
                            animationDuration: `${Math.random() * 10 + 10}s`
                        }}
                    />
                ))}
            </div>

            {/* === طبقة الوضع المضيء الديناميكية === */}
            {isLightMode && (
                <>
                    {/* سحب ملونة متحركة */}
                    <div className="absolute top-20 left-10 w-64 h-32 bg-gradient-to-r from-violet-200/40 via-pink-200/30 to-blue-200/20 rounded-full blur-xl animate-float shadow-lg shadow-violet-200/20"></div>
                    <div className="absolute bottom-40 right-10 w-80 h-24 bg-gradient-to-l from-cyan-200/30 via-sky-200/20 to-blue-200/10 rounded-full blur-xl animate-float shadow-lg shadow-blue-200/20" 
                         style={{animationDelay: '2s'}}></div>
                    
                    {/* أشعة ضوئية متحركة */}
                    <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-300/30 to-transparent animate-pulse"></div>
                    <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/20 to-transparent animate-pulse" 
                         style={{animationDelay: '0.7s'}}></div>
                    
                    {/* دوائر متحدة المركز متحركة */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-violet-300/20 rounded-full"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-sky-300/10 rounded-full"
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.2, 0.4, 0.2]
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </>
            )}

            {/* تأثير إشعاعي مركزي */}
            <motion.div
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[120px] rounded-full pointer-events-none
                           ${isLightMode 
                             ? 'bg-gradient-radial from-violet-300/30 via-sky-200/20 to-transparent' 
                             : 'bg-gradient-radial from-purple-900/20 via-blue-900/20 to-cyan-900/20'}`}
                animate="pulse"
                variants={continuousAnimations}
            />

            {/* كوكبة SVG متحركة */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                <motion.path
                    d="M100,200 Q250,100 400,200 T700,200"
                    stroke="url(#constellation-gradient)"
                    strokeWidth={isLightMode ? "3" : "2"}
                    fill="none"
                    animate={isInView ? "visible" : "hidden"}
                    variants={constellationVariants}
                    initial="hidden"
                />
                <motion.path
                    d="M200,100 Q350,200 500,100 T800,100"
                    stroke="url(#constellation-gradient-2)"
                    strokeWidth={isLightMode ? "2" : "1"}
                    fill="none"
                    animate={isInView ? "visible" : "hidden"}
                    variants={constellationVariants}
                    initial="hidden"
                    style={{animationDelay: '1s'}}
                />
                <defs>
                    <linearGradient id="constellation-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        {isLightMode ? (
                            <>
                                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.6" />
                                <stop offset="50%" stopColor="#EC4899" stopOpacity="0.4" />
                                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.6" />
                            </>
                        ) : (
                            <>
                                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                                <stop offset="50%" stopColor="#EC4899" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
                            </>
                        )}
                    </linearGradient>
                    <linearGradient id="constellation-gradient-2" x1="100%" y1="100%" x2="0%" y2="0%">
                        {isLightMode ? (
                            <>
                                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
                                <stop offset="50%" stopColor="#10B981" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
                            </>
                        ) : (
                            <>
                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
                                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
                                <stop offset="100%" stopColor="#EC4899" stopOpacity="0.6" />
                            </>
                        )}
                    </linearGradient>
                </defs>
            </svg>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={controls}
                    className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
                >
                    {/* الجهة الأولى: صورة "كوكبة الواجهات" */}
                    <motion.div
                        variants={imageVariants}
                        className={`flex-1 relative group ${lang === 'ar' ? 'lg:order-2' : ''}`}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        {/* هالة ضوئية ديناميكية */}
                        <motion.div
                            className={`absolute inset-0 blur-3xl rounded-full
                                      ${isLightMode 
                                        ? 'bg-gradient-to-r from-violet-300/40 via-pink-300/20 to-sky-300/30' 
                                        : 'bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-cyan-500/30'}`}
                            animate={{
                                scale: [0.9, 1.1, 0.9],
                                rotate: [0, 180, 360],
                                opacity: [0.3, 0.6, 0.3]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        
                        {/* إطار متوهج */}
                        <motion.div
                            className="absolute -inset-4 rounded-3xl"
                            animate={{
                                boxShadow: isLightMode 
                                    ? [
                                        "0 0 40px rgba(124, 58, 237, 0.2)",
                                        "0 0 60px rgba(236, 72, 153, 0.2)", 
                                        "0 0 40px rgba(14, 165, 233, 0.2)"
                                      ]
                                    : [
                                        "0 0 40px rgba(139, 92, 246, 0.3)",
                                        "0 0 60px rgba(59, 130, 246, 0.3)", 
                                        "0 0 40px rgba(236, 72, 153, 0.3)"
                                      ]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                repeatType: "reverse"
                            }}
                            style={{
                                background: isLightMode 
                                    ? 'linear-gradient(45deg, rgba(124, 58, 237, 0.1), rgba(236, 72, 153, 0.1), rgba(14, 165, 233, 0.1))'
                                    : 'linear-gradient(45deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2), rgba(59, 130, 246, 0.2))'
                            }}
                        />
                        
                        {/* طبقة توهج داخلية */}
                        {isLightMode && (
                            <motion.div
                                className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/10 to-transparent"
                                animate={{
                                    opacity: [0.1, 0.3, 0.1]
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity
                                }}
                            />
                        )}
                        
                        <motion.img
                            src="/img6.png"
                            alt="Crafting Constellations"
                            className={`relative w-full max-w-2xl mx-auto rounded-2xl shadow-2xl z-20
                                      ${isLightMode ? 'shadow-[0_20px_60px_-15px_rgba(124,58,237,0.3)]' : ''}`}
                            animate="float"
                            variants={continuousAnimations}
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3 }
                            }}
                        />
                        
                        {/* جسيمات متحركة حول الصورة */}
                        {isInView && (
                            <>
                                {[...Array(4)].map((_, i) => (
                                    <motion.div
                                        key={`orbiting-${i}`}
                                        className={`absolute w-3 h-3 rounded-full
                                                  ${isLightMode 
                                                    ? i % 2 === 0 ? 'bg-violet-400' : 'bg-sky-400'
                                                    : i % 2 === 0 ? 'bg-cyan-400' : 'bg-purple-400'}`}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ 
                                            scale: 1,
                                            opacity: 0.8,
                                            rotate: 360,
                                            x: Math.cos(i * 90) * 60,
                                            y: Math.sin(i * 90) * 60
                                        }}
                                        transition={{
                                            delay: 0.5 + i * 0.1,
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                        style={{
                                            filter: isLightMode ? 'drop-shadow(0 0 6px currentColor)' : ''
                                        }}
                                    />
                                ))}
                            </>
                        )}
                    </motion.div>

                    {/* الجهة الثانية: المحتوى النصي الحيوي */}
                    <motion.div
                        variants={textVariants}
                        className={`flex-1 space-y-8 ${lang === 'ar' ? 'text-right lg:text-right' : 'text-center lg:text-left'} ${lang === 'ar' ? 'lg:order-1' : ''}`}
                    >
                        <motion.h2
                            variants={titleVariants}
                            className={`text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight
                                      ${isLightMode ? 'drop-shadow-[0_2px_10px_rgba(124,58,237,0.2)]' : ''}`}
                        >
                            {dict.title.split(' ')[0]}
                            <br />
                            <motion.span
                                className="text-transparent bg-clip-text"
                                animate={isInView ? "visible" : "hidden"}
                                variants={gradientVariants}
                                style={{
                                    backgroundImage: isLightMode 
                                        ? 'linear-gradient(90deg, #7C3AED, #EC4899, #0EA5E9,  #7C3AED)'
                                        : 'linear-gradient(90deg, #8B5CF6, #EC4899, #3B82F6, #8B5CF6)',
                                    backgroundSize: "300% 300%",
                                    backgroundClip: "text"
                                }}
                            >
                                {dict.title.split(' ').slice(1).join(' ')}
                            </motion.span>
                        </motion.h2>

                        <div className={`space-y-6 text-lg md:text-xl leading-relaxed
                                       ${isLightMode ? 'text-slate-700' : 'text-gray-300'}`}>
                            <motion.div
                                initial={{ opacity: 0, x: lang === 'ar' ? -20 : 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="relative"
                            >
                                <motion.div 
                                    className={`absolute ${lang === 'ar' ? '-right-2' : '-left-2'} top-0 bottom-0 w-1 rounded-full
                                               ${isLightMode 
                                                 ? 'bg-gradient-to-b from-violet-500 via-pink-500 to-sky-500' 
                                                 : 'bg-gradient-to-b from-purple-500 to-pink-500'}`}
                                    animate={isLightMode ? {
                                        opacity: [0.7, 1, 0.7],
                                        boxShadow: [
                                            '0 0 10px rgba(124, 58, 237, 0.5)',
                                            '0 0 20px rgba(236, 72, 153, 0.5)',
                                            '0 0 10px rgba(14, 165, 233, 0.5)'
                                        ]
                                    } : {}}
                                    transition={isLightMode ? {
                                        duration: 3,
                                        repeat: Infinity
                                    } : {}}
                                />
                                <div className={`font-light italic ${lang === 'ar' ? 'pr-6 border-r-4' : 'pl-6 border-l-4'} py-6 
                                               ${lang === 'ar' ? 'rounded-l-3xl' : 'rounded-r-3xl'} backdrop-blur-md border-transparent
                                               ${isLightMode 
                                                 ? 'bg-gradient-to-r from-white/60 to-white/30 border-violet-200/50 shadow-lg shadow-violet-100/30' 
                                                 : 'bg-gradient-to-r from-white/5 to-transparent'}`}
                                   style={{
                                       borderImage: isLightMode 
                                           ? "linear-gradient(to bottom, #7C3AED, #EC4899, #0EA5E9) 1"
                                           : "linear-gradient(to bottom, #8B5CF6, #EC4899) 1"
                                   }}>
                                    <motion.p 
                                        className={`${isLightMode ? 'text-slate-800 font-medium' : 'text-gray-300'}
                                                  ${isLightMode ? 'drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]' : ''}`}
                                        animate={isLightMode ? {
                                            textShadow: [
                                                '0 0 1px rgba(124, 58, 237, 0.1)',
                                                '0 0 2px rgba(236, 72, 153, 0.1)',
                                                '0 0 1px rgba(14, 165, 233, 0.1)'
                                            ]
                                        } : {}}
                                        transition={isLightMode ? {
                                            duration: 3,
                                            repeat: Infinity
                                        } : {}}
                                    >
                                        {dict.description}
                                    </motion.p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
            
            {/* === تأثيرات إضافية للوضع المضيء === */}
            {isLightMode && (
                <>
                    {/* جسيمات ذهبية متلألئة */}
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={`sparkle-${i}`}
                            className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-amber-300 to-yellow-200"
                            animate={{
                                opacity: [0, 1, 0],
                                scale: [0, 1, 0],
                                x: [0, Math.random() * 100 - 50],
                                y: [0, Math.random() * 100 - 50]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.5,
                                ease: "easeInOut"
                            }}
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                filter: 'drop-shadow(0 0 4px rgba(245, 158, 11, 0.5))'
                            }}
                        />
                    ))}
                    
                    {/* خطوط ضوئية رأسية */}
                    <motion.div 
                        className="absolute top-0 bottom-0 left-1/4 w-px bg-gradient-to-b from-transparent via-violet-300/20 to-transparent"
                        animate={{
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity
                        }}
                    />
                    <motion.div 
                        className="absolute top-0 bottom-0 right-1/4 w-px bg-gradient-to-b from-transparent via-sky-300/20 to-transparent"
                        animate={{
                            opacity: [0.1, 0.3, 0.1]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: 2
                        }}
                    />
                </>
            )}
        </section>
    );
};

export default AboutSection;