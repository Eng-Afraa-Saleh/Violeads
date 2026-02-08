// components/sections/Footer.tsx
"use client";

 import { Github, Twitter, Instagram, Mail, Star, Rocket, Globe, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface FooterProps {
  dict: {
    brandName: string;
    tagline: string;
    quickLinks: {
      title: string;
      links: string[];
    };
    contact: {
      title: string;
      email: string;
      address: string;
    };
    social: {
      title: string;
    };
    copyright: string;
  };
  lang: string;
}

const Footer = ({ dict, lang }: FooterProps) => {
    // إعدادات الأنيميشن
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

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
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
        },
        float: {
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        }
    };

    const cloudVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1,
                ease: "easeOut" as const
            }
        },
        float: {
            y: [0, 5, 0],
            transition: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut" as const
            }
        }
    };

    return (
        <motion.footer 
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            className="relative w-full bg-gradient-to-t from-[#0a0e2e] via-[#1a0b3b] to-[#1a0b3b] pt-32 pb-16 overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            
            {/* تأثير النجوم الخلفية */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* سديم خلفي */}
                <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-purple-900/10 via-transparent to-transparent"></div>
                
                {/* جسيمات نجمية متحركة */}
                {Array.from({ length: 25 }).map((_, i) => (
                    <motion.div
                        key={i}
                        variants={starVariants}
                        animate="float"
                        className="absolute rounded-full bg-white"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: `${Math.random() * 2 + 1}px`,
                            height: `${Math.random() * 2 + 1}px`,
                            opacity: Math.random() * 0.5 + 0.2,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    />
                ))}
                
                {/* نجوم كبيرة متلألئة */}
                <motion.div
                    variants={starVariants}
                    className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_15px_#22d3ee]"
                    animate={{
                        opacity: [0.3, 1, 0.3],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    variants={starVariants}
                    className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_20px_#a855f7]"
                    animate={{
                        opacity: [0.4, 1, 0.4],
                        scale: [1, 1.4, 1],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                />
            </div>

            {/* --- طبقات الغيوم السفلية مع أنيميشن --- */}
            <motion.div 
                className="absolute bottom-0 w-full h-64 pointer-events-none z-10"
                variants={cloudVariants}
                animate="float"
            >
                {/* طبقة الغيوم الأساسية */}
                <div className="relative w-full h-full">
                    {/* غيوم عميقة خلفية */}
                    <motion.div 
                        className="absolute bottom-[-30px] left-0 w-full h-48 bg-gradient-to-r from-purple-500/5 to-blue-500/5 blur-3xl"
                        animate={{
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                    
                    {/* غيوم أمامية */}
                    <motion.div 
                        className="absolute bottom-0 w-full flex justify-between"
                        animate={{
                            x: [0, -10, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Image
                            src="/toleft.png"
                            alt="Cloud left"
                            width={600}
                            height={200}
                            className="w-1/2 opacity-10"
                        />
                        <Image
                            src="/toright.png"
                            alt="Cloud right"
                            width={600}
                            height={200}
                            className="w-1/2 opacity-10"
                        />
                    </motion.div>
                </div>
            </motion.div>

            {/* --- المحتوى الرئيسي --- */}
            <div className="container mx-auto px-6 relative z-20">
                {/* خط اتصال متوهج بين الأقسام */}
                <motion.div 
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-24 bg-gradient-to-b from-purple-500 via-pink-500 to-transparent"
                    initial={{ height: 0 }}
                    whileInView={{ height: 96 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                />
                
                {/* محتوى الفوتر */}
                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16"
                    variants={containerVariants}
                >
                    {/* العلامة التجارية */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <div className="flex items-center gap-3 group">
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className="relative"
                            >
                                <Image
                                    src="/logo.png"
                                    alt="CloudBot Space Logo"
                                    width={50}
                                    height={50}
                                    className="w-16 h-12   shadow-lg"
                                />
                                 <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300" />
                            </motion.div>
                            <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                                {dict.brandName.split(' ')[0]}
                                <span className="text-purple-400">.{dict.brandName.split(' ')[1]}</span>
                            </h3>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            {dict.tagline}
                        </p>
                        <div className="flex items-center gap-2 pt-2">
                            <Globe className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                            <span className="text-xs text-gray-400">Serving galaxies since 2026</span>
                        </div>
                    </motion.div>

                    {/* روابط سريعة */}
                    <motion.div variants={itemVariants}>
                        <h4 className="text-white font-bold mb-6 pb-2 border-b border-white/10 inline-block">
                            {dict.quickLinks.title}
                        </h4>
                        <ul className="space-y-3">
                            {dict.quickLinks.links.map((link, index) => (
                                <motion.li 
                                    key={index}
                                    whileHover={{ x: lang === 'ar' ? -5 : 5 }}
                                    className="group"
                                >
                                    <a 
                                        href="#" 
                                        className="flex items-center gap-2 text-gray-300 hover:text-cyan-300 transition-colors text-sm"
                                    >
                                        <Star className="w-3 h-3 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span>{link}</span>
                                        <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                            →
                                        </span>
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* معلومات الاتصال */}
                    <motion.div variants={itemVariants}>
                        <h4 className="text-white font-bold mb-6 pb-2 border-b border-white/10 inline-block">
                            {dict.contact.title}
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-300 group">
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                    className="p-2 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20"
                                >
                                    <Mail className="w-4 h-4 text-cyan-400" />
                                </motion.div>
                                <span className="text-sm group-hover:text-cyan-300 transition-colors">
                                    {dict.contact.email}
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-300 group">
                                <div className="p-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                                    <Globe className="w-4 h-4 text-pink-400" />
                                </div>
                                <span className="text-sm group-hover:text-pink-300 transition-colors">
                                    {dict.contact.address}
                                </span>
                            </li>
                        </ul>
                    </motion.div>

                    {/* وسائل التواصل الاجتماعي */}
                    <motion.div variants={itemVariants}>
                        <h4 className="text-white font-bold mb-6 pb-2 border-b border-white/10 inline-block">
                            {dict.social.title}
                        </h4>
                        <div className="flex gap-3">
                            {[
                                { icon: Twitter, color: "hover:bg-blue-500/20 hover:text-blue-400", delay: 0 },
                                { icon: Github, color: "hover:bg-gray-800/20 hover:text-gray-300", delay: 0.1 },
                                { icon: Instagram, color: "hover:bg-pink-500/20 hover:text-pink-400", delay: 0.2 },
                            ].map((social, index) => (
                                <motion.a
                                    key={index}
                                    href="#"
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: social.delay, type: "spring" }}
                                    whileHover={{ 
                                        scale: 1.2, 
                                        y: -5,
                                        rotate: 360 
                                    }}
                                    whileTap={{ scale: 0.9 }}
                                    className={`p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 ${social.color} transition-all duration-300`}
                                >
                                    <social.icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                        <p className="text-gray-400 text-xs mt-6">
                            Join our cosmic community
                        </p>
                    </motion.div>
                </motion.div>

                {/* خط فاصل أنيميشن */}
                <motion.div 
                    className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                />

                {/* حقوق النشر مع أنيميشن */}
                <motion.div 
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                        <p className="text-gray-400 text-sm">
                            {dict.copyright}
                        </p>
                        <div className="flex items-center gap-2">
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="w-1 h-1 bg-purple-400 rounded-full"
                            />
                            <span className="text-gray-500 text-xs">
                                Made with stardust & quantum pixels
                            </span>
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 1
                                }}
                                className="w-1 h-1 bg-cyan-400 rounded-full"
                            />
                        </div>
                    </div>
                    <motion.div 
                        className="flex items-center justify-center gap-2 mt-4"
                        animate={{
                            y: [0, -3, 0],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <span className="text-gray-600 text-xs">🚀 Ready for launch</span>
                    </motion.div>
                </motion.div>
            </div>

            {/* تأثير توهج سفلي */}
            <motion.div 
                className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-purple-500/10 via-transparent to-transparent pointer-events-none"
                animate={{
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
        </motion.footer>
    );
};

export default Footer;