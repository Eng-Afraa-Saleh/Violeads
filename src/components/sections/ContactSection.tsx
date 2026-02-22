// components/sections/ContactSection.tsx
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface ContactSectionProps {
  dict: {
    title: string;
    form: {
      fullname: string;
      email: string;
      message: string;
      send: string;
      sending: string;
    };
  };
  lang: string;
}

const ContactSection = ({ dict, lang }: ContactSectionProps) => {
    const [isSending, setIsSending] = useState(false);
    const [isLightMode, setIsLightMode] = useState(false);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, {
        once: false,
        amount: 0.3,
        margin: "-100px"
    });
    const controls = useAnimation();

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

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        } else {
            controls.start("hidden");
        }
    }, [isInView, controls]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);
        setTimeout(() => {
            setIsSending(false);
            alert(dict.form.send === "ارسال" ? "رسالتك عبرت الكون!" : "Your message has traveled through the cosmos!");
        }, 2000);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const titleVariants = {
        hidden: { 
            opacity: 0, 
            y: -30,
            scale: 0.95 
        },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 100,
                damping: 12,
                duration: 0.8
            }
        }
    };

    const robotVariants = {
        hidden: { 
            opacity: 0, 
            x: lang === 'ar' ? 100 : -100,
            rotateY: 30 
        },
        visible: { 
            opacity: 1, 
            x: 0,
            rotateY: 0,
            transition: {
                type: "spring" as const,
                stiffness: 80,
                damping: 15,
                duration: 1
            }
        }
    };

    const formVariants = {
        hidden: { 
            opacity: 0, 
            x: lang === 'ar' ? -100 : 100,
            scale: 0.9 
        },
        visible: { 
            opacity: 1, 
            x: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 80,
                damping: 15,
                duration: 1
            }
        }
    };

    const inputVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (custom: number) => ({ 
            opacity: 1, 
            y: 0,
            transition: {
                delay: custom * 0.1 + 0.5,
                duration: 0.5
            }
        })
    };

    const circleVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: { 
            scale: 1, 
            opacity: isLightMode ? 0.3 : 0.5,
            transition: {
                duration: 1.5,
                ease: "easeOut" as const
            }
        }
    };

    const contactInfoVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: {
                delay: 1,
                duration: 0.6
            }
        }
    };

    const nebulaVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: { 
            scale: 1, 
            opacity: isLightMode ? 0.15 : 0.3,
            transition: {
                duration: 2,
                ease: "easeOut" as const
            }
        }
    };

    return (
        <motion.section 
            ref={sectionRef}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className={`py-24 ${
                isLightMode 
                    ? 'bg-gradient-to-br from-[#faf5ff] via-[#f0f9ff] to-[#fff4f0] text-gray-800' 
                    : 'bg-[#1a0b3b] text-white'
            } relative overflow-hidden`}
            id="contact"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
        >
            {/* خلفية السديم المتوهج - للوضع المضيء فقط */}
            {isLightMode && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* سديم أرجواني علوي */}
                    <motion.div 
                        variants={nebulaVariants}
                        className="absolute -top-20 -left-20 w-[700px] h-[700px] bg-gradient-to-br from-purple-300/30 via-fuchsia-300/20 to-transparent rounded-full blur-[120px] animate-pulse-slow"
                        style={{ animationDuration: '10s' }}
                    ></motion.div>
                    
                    {/* سديم أزرق سفلي */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.3 }}
                        className="absolute -bottom-20 -right-20 w-[800px] h-[800px] bg-gradient-to-tl from-blue-300/30 via-sky-300/20 to-transparent rounded-full blur-[140px] animate-float"
                        style={{ animationDuration: '15s' }}
                    ></motion.div>
                    
                    {/* سديم وردي وسط */}
                    <motion.div 
                        variants={nebulaVariants}
                        transition={{ delay: 0.6 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-pink-300/25 via-rose-300/20 to-orange-300/20 rounded-full blur-[130px] animate-pulse-slow"
                        style={{ animationDuration: '12s' }}
                    ></motion.div>
                    
                    {/* شبكة نقاط دقيقة */}
                    <div 
                        className="absolute inset-0 opacity-[0.1]"
                        style={{
                            backgroundImage: `radial-gradient(circle at 1px 1px, #9CA3AF 1px, transparent 0)`,
                            backgroundSize: '30px 30px'
                        }}
                    ></div>
                    
                    {/* خطوط ضوئية ناعمة */}
                    <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-300/50 to-transparent"></div>
                    <div className="absolute bottom-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-300/50 to-transparent"></div>
                </div>
            )}

            {/* خلفية الوضع المظلم - بدون تغيير */}
            {!isLightMode && (
                <div className="absolute inset-0 z-0 opacity-30 animate-pulse-slow">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 blur-[100px] rounded-full"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/20 blur-[100px] rounded-full"></div>
                </div>
            )}

            <div className="container mx-auto px-6 relative z-10">
                <motion.h2 
                    variants={titleVariants}
                    className={`text-4xl md:text-5xl font-bold text-center mb-16 ${
                        isLightMode ? 'text-gray-800' : 'text-white'
                    }`}
                >
                    {dict.title.split(' ')[0]} <span className={`${
                        isLightMode ? 'text-purple-600' : 'text-purple-400'
                    }`}>{dict.title.split(' ').slice(1).join(' ')}</span>
                </motion.h2>

                <div className={`flex flex-col lg:flex-row items-center gap-16 ${lang === 'ar' ? 'lg:flex-row-reverse' : ''}`}>
                    
                    {/* الجانب الأيسر: الروبوت وخيوط الاتصال */}
                    <motion.div 
                        variants={robotVariants}
                        className="flex-1 relative flex justify-center items-center"
                    >
                        <motion.img 
                            src="/img10.png"
                            alt="Cosmic Connection Robot" 
                            className={`w-full max-w-sm lg:max-w-md animate-float z-30 ${
                                isLightMode 
                                    ? 'drop-shadow-[0_0_30px_rgba(147,51,234,0.3)]' 
                                    : 'drop-shadow-[0_0_40px_rgba(168,85,247,0.5)]'
                            }`}
                            animate={{
                                y: [0, -10, 0],
                                rotate: [0, 1, 0, -1, 0]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        {/* خيوط اتصال متوهجة تخرج من الروبوت */}
                        <motion.div 
                            variants={circleVariants}
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-dashed rounded-full animate-pulse-light ${
                                isLightMode 
                                    ? 'border-purple-500/40' 
                                    : 'border-purple-500/50'
                            }`}
                        ></motion.div>
                        <motion.div 
                            variants={circleVariants}
                            transition={{ delay: 0.3 }}
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 border-2 border-dotted rounded-full animate-pulse-light ${
                                isLightMode 
                                    ? 'border-blue-500/40' 
                                    : 'border-blue-500/50'
                            }`}
                            style={{ animationDelay: '500ms' }}
                        ></motion.div>
                    </motion.div>

                    {/* الجانب الأيمن: فورم الاتصال الزجاجي */}
                    <motion.div 
                        variants={formVariants}
                        className={`flex-1 p-8 rounded-3xl relative ${
                            isLightMode 
                                ? 'bg-white/70 backdrop-blur-md border border-white/70 shadow-2xl shadow-purple-200/50' 
                                : 'bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl'
                        }`}
                    >
                        
                        {/* موجة الصدمة عند الإرسال */}
                        {isSending && (
                            <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
                                <div className={`w-16 h-16 rounded-full animate-shockwave ${
                                    isLightMode ? 'bg-purple-500/30' : 'bg-purple-500'
                                }`}></div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <motion.div variants={inputVariants} custom={0}>
                                <label htmlFor="name" className={`block text-sm font-medium mb-2 ${
                                    isLightMode ? 'text-gray-700' : 'text-gray-300'
                                } ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                                    {dict.form.fullname}
                                </label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name"
                                    className={`w-full p-3 rounded-lg border outline-none ${
                                        isLightMode 
                                            ? 'bg-white/80 border-gray-300 focus:border-purple-500 focus:ring focus:ring-purple-500/20 text-gray-800 placeholder-gray-400' 
                                            : 'bg-white/10 border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 text-white placeholder-gray-500'
                                    } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                    placeholder={dict.form.fullname}
                                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                                />
                            </motion.div>
                            
                            <motion.div variants={inputVariants} custom={1}>
                                <label htmlFor="email" className={`block text-sm font-medium mb-2 ${
                                    isLightMode ? 'text-gray-700' : 'text-gray-300'
                                } ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                                    {dict.form.email}
                                </label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email"
                                    className={`w-full p-3 rounded-lg border outline-none ${
                                        isLightMode 
                                            ? 'bg-white/80 border-gray-300 focus:border-purple-500 focus:ring focus:ring-purple-500/20 text-gray-800 placeholder-gray-400' 
                                            : 'bg-white/10 border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 text-white placeholder-gray-500'
                                    } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                    placeholder={dict.form.email}
                                    dir="ltr"
                                />
                            </motion.div>
                            
                            <motion.div variants={inputVariants} custom={2}>
                                <label htmlFor="message" className={`block text-sm font-medium mb-2 ${
                                    isLightMode ? 'text-gray-700' : 'text-gray-300'
                                } ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                                    {dict.form.message}
                                </label>
                                <textarea 
                                    id="message" 
                                    name="message"
                                    rows={5}
                                    className={`w-full p-3 rounded-lg border outline-none ${
                                        isLightMode 
                                            ? 'bg-white/80 border-gray-300 focus:border-purple-500 focus:ring focus:ring-purple-500/20 text-gray-800 placeholder-gray-400' 
                                            : 'bg-white/10 border-white/20 focus:border-purple-500 focus:ring focus:ring-purple-500/30 text-white placeholder-gray-500'
                                    } ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                    placeholder={dict.form.message}
                                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                                ></textarea>
                            </motion.div>
                            
                            <motion.div variants={inputVariants} custom={3}>
                                <button 
                                    type="submit" 
                                    className={`w-full flex items-center justify-center gap-3 px-6 py-3 rounded-full text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg relative overflow-hidden ${
                                        isLightMode 
                                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-purple-500/40' 
                                            : 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-purple-500/20'
                                    }`}
                                    disabled={isSending}
                                >
                                    {isSending ? (
                                        <motion.span
                                            animate={{ opacity: [0.5, 1, 0.5] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        >
                                            {dict.form.sending}
                                        </motion.span>
                                    ) : (
                                        <>
                                            <Send size={20} className={lang === 'ar' ? 'transform rotate-180' : ''} />
                                            <span>{dict.form.send}</span>
                                        </>
                                    )}
                                </button>
                            </motion.div>
                        </form>

                        {/* معلومات الاتصال السريعة */}
                        <motion.div 
                            variants={contactInfoVariants}
                            className={`mt-10 pt-8 border-t ${
                                isLightMode ? 'border-gray-300/50 text-gray-600' : 'border-white/10 text-gray-400'
                            } space-y-4`}
                        >
                            <div className="flex items-center gap-3">
                                <Mail size={18} className={isLightMode ? 'text-purple-600' : 'text-purple-400'} />
                                <span>contact@cloudbot.space</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={18} className={isLightMode ? 'text-purple-600' : 'text-purple-400'} />
                                <span>+1 (555) 789-COSMOS</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin size={18} className={isLightMode ? 'text-purple-600' : 'text-purple-400'} />
                                <span>Orbit 7, Andromeda Galaxy</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default ContactSection;