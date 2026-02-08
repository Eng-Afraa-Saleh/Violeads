// components/sections/ServicesSection.tsx
"use client";

 import { motion } from 'framer-motion';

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
    const services = [
        {
            title: dict.cards1.title,
            desc: dict.cards1.description,
            colorAccent: "from-cyan-400 to-blue-500"
        },
        {
            title: dict.cards2.title,
            desc: dict.cards2.description,
            colorAccent: "from-purple-400 to-pink-500"
        },
        {
            title: dict.cards3.title,
            desc: dict.cards3.description,
            colorAccent: "from-blue-400 to-indigo-500"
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
            className="py-32 relative overflow-hidden bg-[#0A192F]" 
            id="services"
        >
            {/* خلفية الغلاف الجوي العميقة */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e2e] via-[#1a0b3b] to-[#0a0e2e]"></div>
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-10 left-1/4 w-[2px] h-[100px] bg-gradient-to-b from-purple-500 to-transparent rotate-[-90deg] animate-meteor"></div>
                <div className="absolute top-80 right-1/3 w-[1px] h-[80px] bg-gradient-to-b from-blue-400 to-transparent rotate-[-90deg] animate-meteor delay-1000"></div>
                <div className="absolute top-40 right-1 w-[1px] h-[80px] bg-gradient-to-b from-purple-400 to-transparent rotate-[-90deg] animate-meteor delay-1000"></div>
                <div className="absolute top-0 left-1 w-[1px] h-[80px] bg-gradient-to-b from-blue-400 to-transparent rotate-[-90deg] animate-meteor delay-1000"></div>

                <div className="absolute top-40 right-1/3 w-[1px] h-[80px] bg-gradient-to-b from-blue-400 to-transparent rotate-[-90deg] animate-meteor delay-1000"></div>
            </div>
            {/* تموجات ضوئية خلفية ضبابية (بديل الغيوم والنجوم التقليدية) */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            <div className="container mx-auto px-6 relative z-10">

                {/* عنوان القسم بتأثير ضوئي */}
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        {dict.title}
                    </h2>
                    <p className="text-blue-300/80 mt-4 text-lg max-w-xl mx-auto">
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
                            <div className="h-full relative p-8 rounded-3xl bg-white/[0.03] backdrop-blur-2xl border border-white/[0.1] 
                                          shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-500
                                          group-hover:border-white/[0.3] group-hover:bg-white/[0.06]">

                                {/* توهج علوي ملون عند التحويم */}
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.colorAccent} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                <div className={`absolute -top-[100px] -left-[100px] w-[200px] h-[200px] bg-gradient-to-br ${service.colorAccent} blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 rounded-full`}></div>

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
                                                <div className="absolute w-3 h-3 bg-cyan-400 rounded-full top-0 left-1/2 shadow-[0_0_15px_cyan]"></div>
                                                <div className="absolute w-2 h-2 bg-blue-400 rounded-full bottom-2 left-2 shadow-[0_0_10px_blue]"></div>
                                                <div className="absolute w-2 h-2 bg-cyan-300 rounded-full bottom-4 right-4 shadow-[0_0_10px_cyan]"></div>
                                                <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 100 100">
                                                    <path d="M50,5 L10,80 L80,70 Z" fill="none" stroke="url(#cyanGradient)" strokeWidth="0.5" />
                                                    <defs>
                                                        <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
                                                            <stop offset="50%" stopColor="rgba(34, 211, 238, 0.8)" />
                                                            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
                                                        </linearGradient>
                                                    </defs>
                                                </svg>
                                            </>
                                        )}
                                        {index === 1 && ( // شكل لـ AI (نواة متوهجة)
                                            <>
                                                <div className="absolute inset-2 border-2 border-purple-500/30 rounded-full animate-ping-slow"></div>
                                                <div className="absolute inset-4 border border-pink-500/50 rounded-full"></div>
                                                <div className="w-4 h-4 bg-pink-100 rounded-full shadow-[0_0_20px_rgba(236,72,153,0.8)] z-10 relative"></div>
                                            </>
                                        )}
                                        {index === 2 && ( // شكل لـ Cloud (سديم دائري)
                                            <div className="flex items-end justify-center gap-1 h-12 w-full pb-2">
                                                {/* العمود 1 */}
                                                <div className="w-1.5 bg-blue-500/50 rounded-full animate-[bounce_1s_infinite] shadow-[0_0_10px_blue]"></div>
                                                {/* العمود 2 (أطول) */}
                                                <div className="w-1.5 h-8 bg-cyan-400/80 rounded-full animate-[bounce_1.2s_infinite] shadow-[0_0_10px_cyan]"></div>
                                                {/* العمود 3 */}
                                                <div className="w-1.5 h-10 bg-indigo-400/70 rounded-full animate-[bounce_0.8s_infinite] shadow-[0_0_10px_indigo]"></div>
                                                {/* العمود 4 */}
                                                <div className="w-1.5 h-6 bg-purple-400/60 rounded-full animate-[bounce_1.5s_infinite] shadow-[0_0_10px_purple]"></div>
                                            </div>
                                        )}
                                    </motion.div>
                                </div>

                                {/* النصوص */}
                                <h3 className={`text-2xl font-semibold text-white text-center mb-4 tracking-wide group-hover:text-blue-200 transition-colors ${lang === 'ar' ? 'font-arabic' : ''}`}>
                                    {service.title}
                                </h3>
                                <p className={`text-blue-100/70 text-center leading-relaxed font-light ${lang === 'ar' ? 'font-arabic' : ''}`}>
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