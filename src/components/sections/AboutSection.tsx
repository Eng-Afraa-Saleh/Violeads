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
        once: false, // اجعله false لكي يعمل في كل مرة
        amount: 0.3,
        margin: "-100px" // إضافة margin لتفعيل الأنيميشن قبل الوصول للقسم
    });
    const controls = useAnimation();
    
    // النجوم المتحركة
    const [stars, setStars] = React.useState<Array<{id: number, x: number, y: number, size: number, speed: number}>>([]);
    
    React.useEffect(() => {
        // إنشاء النجوم العشوائية
        const newStars = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 2 + 1
        }));
        setStars(newStars);
    }, []);
    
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
            className="relative w-full py-20 md:py-32 bg-gradient-to-b from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e] overflow-hidden text-white reveal z-10"
            id="about"
        >
            {/* النجوم الخلفية المتحركة - تستمر في الأنيميشن دائماً */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {stars.map(star => (
                    <motion.div
                        key={star.id}
                        className="absolute rounded-full bg-white"
                        style={{
                            top: `${star.y}%`,
                            left: `${star.x}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                        }}
                        animate="visible"
                        variants={starVariants}
                        initial="hidden"
                    />
                ))}
                
                {/* تأثيرات النيازك - تستمر في الأنيميشن */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-1 h-1 bg-gradient-to-r from-cyan-400 to-transparent"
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
                
                {/* كوكب دوار - يستمر في الدوران */}
                <motion.div
                    className="absolute top-1/3 right-1/4 w-20 h-20 rounded-full bg-gradient-to-br from-purple-900/30 to-blue-900/30 blur-xl"
                    animate="rotate"
                    variants={continuousAnimations}
                />
            </div>

            {/* تأثير الإضاءة النابضة - يستمر دائماً */}
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-cyan-900/20 blur-[120px] rounded-full pointer-events-none"
                animate="pulse"
                variants={continuousAnimations}
            />

            {/* كوكبة SVG متحركة - تستمر في الظهور */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <motion.path
                    d="M100,200 Q250,100 400,200 T700,200"
                    stroke="url(#constellation-gradient)"
                    strokeWidth="2"
                    fill="none"
                    animate={isInView ? "visible" : "hidden"}
                    variants={constellationVariants}
                    initial="hidden"
                />
                <defs>
                    <linearGradient id="constellation-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#EC4899" stopOpacity="0.8" />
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
                        {/* هالة ضوئية خلف الصورة - تستمر في الأنيميشن */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-cyan-500/30 blur-3xl rounded-full scale-90"
                            animate={{
                                scale: [0.9, 1, 0.9],
                                rotate: [0, 180, 360]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                        />
                        
                        {/* إطار الصورة المتحرك */}
                        <motion.div
                            className="absolute -inset-4 rounded-3xl border-2 border-transparent bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20"
                            animate={{
                                borderColor: ["rgba(139, 92, 246, 0.3)", "rgba(59, 130, 246, 0.3)", "rgba(236, 72, 153, 0.3)"]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                repeatType: "reverse"
                            }}
                        />
                        
                        <motion.img
                            src="/img6.png"
                            alt="Crafting Constellations"
                            className="relative w-full max-w-2xl mx-auto rounded-2xl shadow-2xl"
                            animate="float"
                            variants={continuousAnimations}
                            whileHover={{
                                scale: 1.02,
                                transition: { duration: 0.3 }
                            }}
                        />
                        
                        {/* جسيمات تطفو حول الصورة */}
                        {isInView && (
                            <>
                                <motion.div
                                    className="absolute -top-4 -left-4 w-4 h-4 rounded-full bg-cyan-400"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 0.8 }}
                                    transition={{ delay: 0.5, duration: 0.5 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                />
                                <motion.div
                                    className="absolute -bottom-4 -right-4 w-4 h-4 rounded-full bg-purple-400"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 0.8 }}
                                    transition={{ delay: 0.7, duration: 0.5 }}
                                    exit={{ scale: 0, opacity: 0 }}
                                />
                            </>
                        )}
                    </motion.div>

                    {/* الجهة الثانية: المحتوى النصي السحري */}
                    <motion.div
                        variants={textVariants}
                        className={`flex-1 space-y-8 ${lang === 'ar' ? 'text-right lg:text-right' : 'text-center lg:text-left'} ${lang === 'ar' ? 'lg:order-1' : ''}`}
                    >
                        <motion.h2
                            variants={titleVariants}
                            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
                        >
                            {dict.title.split(' ')[0]}
                            <br />
                            <motion.span
                                className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-300 to-cyan-300"
                                animate={isInView ? "visible" : "hidden"}
                                variants={gradientVariants}
                                style={{
                                    backgroundSize: "200% 200%"
                                }}
                            >
                                {dict.title.split(' ').slice(1).join(' ')}
                            </motion.span>
                        </motion.h2>

                        <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed">
                            <motion.div
                                initial={{ opacity: 0, x: lang === 'ar' ? -20 : 20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 }}
                                className="relative"
                            >
                                <div className={`absolute ${lang === 'ar' ? '-right-2' : '-left-2'} top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full`} />
                                <p className={`font-light italic ${lang === 'ar' ? 'pr-6 border-r-4' : 'pl-6 border-l-4'} py-4 bg-gradient-to-r from-white/5 to-transparent ${lang === 'ar' ? 'rounded-l-2xl' : 'rounded-r-2xl'} backdrop-blur-sm border-transparent bg-clip-border`}
                                   style={{
                                       borderImage: "linear-gradient(to bottom, #8B5CF6, #EC4899) 1"
                                   }}>
                                    {dict.description}
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;