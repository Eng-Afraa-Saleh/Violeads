import React, { useState, useRef } from 'react';

interface StellarButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const StellarButton: React.FC<StellarButtonProps> = ({ 
  children, 
  onClick, 
  className = '', 
  type = 'button' 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, angle: number, distance: number}>>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const particleId = useRef(0);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsClicked(true);
    
    // إحداثيات النقر
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // إنشاء جسيمات النجوم
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: particleId.current++,
      x: centerX,
      y: centerY,
      angle: (i * 30) * Math.PI / 180, // 30 درجة بين كل نجمة
      distance: 60 + Math.random() * 40
    }));
    
    setParticles(newParticles);
    
    // تفعيل تأثير النقر المخصص
    if (onClick) {
      onClick();
    }
    
    // إعادة تعيين حالة النقر بعد 300ms
    setTimeout(() => setIsClicked(false), 300);
    
    // إزالة الجسيمات بعد 800ms
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.some(np => np.id === p.id)));
    }, 800);
  };

  return (
    <div className="relative inline-block">
      {/* زر النجوم */}
      <button
        ref={buttonRef}
        type={type}
        className={`
          relative px-10 py-4 
          text-white font-bold text-lg tracking-wider
          rounded-full
          transition-all duration-500
          overflow-hidden
          group
          ${className}
          ${isClicked ? 'scale-95' : 'scale-100'}
        `}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {/* خلفية أساسية متدرجة */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 rounded-full" />
        
        {/* طبقة تأثير النجوم الخلفية */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                top: `${10 + Math.random() * 80}%`,
                left: `${10 + Math.random() * 80}%`,
                opacity: 0.5 + Math.random() * 0.5,
                animation: `twinkle ${2 + Math.random() * 3}s infinite alternate`
              }}
            />
          ))}
        </div>
        
        {/* تأثير Hover - دوامة النجوم */}
        <div className={`
          absolute inset-0 rounded-full
          transition-all duration-1000
          ${isHovered ? 'opacity-100' : 'opacity-0'}
        `}>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 rounded-full" />
          
          {/* النجوم الدوارة */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-300 rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `translate(-50%, -50%) rotate(${isHovered ? i * 45 + Date.now() / 50 : i * 45}deg) translateY(-60px)`,
                transition: 'transform 0.5s linear',
                opacity: isHovered ? 0.8 : 0,
                boxShadow: '0 0 10px #ff0, 0 0 20px #ff0'
              }}
            />
          ))}
        </div>
        
        {/* تأثير المركز النابض */}
        <div className={`
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-0 h-0 rounded-full
          transition-all duration-700
          ${isHovered ? 'w-32 h-32 opacity-20' : 'w-0 h-0 opacity-0'}
          bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400
          blur-md
        `} />
        
        {/* تأثير الحدود المتوهجة */}
        <div className={`
          absolute -inset-1 rounded-full
          bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400
          opacity-0 blur-lg
          transition-all duration-700
          ${isHovered ? 'opacity-40' : 'opacity-0'}
        `} />
        
        {/* طبقة الحدود الداخلية */}
        <div className={`
          absolute -inset-0.5 rounded-full
          bg-gradient-to-r from-cyan-300 via-pink-300 to-purple-300
          opacity-0
          transition-all duration-500
          ${isHovered ? 'opacity-30' : 'opacity-0'}
        `} />
        
        {/* طبقة الحدود الخارجية */}
        <div className={`
          absolute -inset-2 rounded-full
          border-2 border-transparent
          transition-all duration-700
          ${isHovered 
            ? 'border-gradient-to-r from-cyan-300 via-pink-300 to-purple-300 opacity-40' 
            : 'opacity-0'
          }
        `} />
        
        {/* النص مع تأثير Hover */}
        <span className="relative z-10 flex items-center justify-center gap-3">
          <span className={`
            transition-all duration-500
            ${isHovered ? 'scale-110' : 'scale-100'}
          `}>
            {children}
          </span>
          <span className={`
            text-2xl transition-all duration-500
            ${isHovered ? 'rotate-180 scale-125' : 'rotate-0 scale-100'}
          `}>
           </span>
        </span>
        
        {/* تأثير النقر - موجة تنتشر */}
        {isClicked && (
          <div className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
        )}
      </button>
      
      {/* جسيمات النجوم المنطلقة عند النقر */}
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute w-3 h-3 pointer-events-none z-50"
          style={{
            left: particle.x,
            top: particle.y,
            transform: `translate(-50%, -50%)`,
            animation: `launchStar 0.8s ease-out forwards`
          }}
        >
          {/* نجمة منطلقة */}
          <div className="relative w-full h-full">
            {/* الجسم الرئيسي للنجمة */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full" />
            
            {/* توهج النجمة */}
            <div className="absolute -inset-1 bg-gradient-to-br from-yellow-300/40 to-amber-400/40 rounded-full blur-sm" />
            
            {/* ذيل النجمة */}
            <div className="absolute top-1/2 left-1/2 w-10 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent"
              style={{
                transform: `translate(-50%, -50%) rotate(${particle.angle * 180 / Math.PI}deg)`,
                opacity: 0.7
              }}
            />
            
            {/* أشعة النجمة */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute top-1/2 left-1/2 w-1 h-4 bg-gradient-to-b from-transparent via-yellow-300 to-transparent"
                style={{
                  transform: `translate(-50%, -50%) rotate(${i * 90 + particle.angle * 180 / Math.PI}deg)`,
                  opacity: 0.8
                }}
              />
            ))}
          </div>
        </div>
      ))}
      
      {/* نجوم خلفية تظهر عند Hover */}
      <div className={`
        absolute -inset-12 pointer-events-none
        transition-all duration-1000
        ${isHovered ? 'opacity-30' : 'opacity-0'}
      `}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float2 ${3 + Math.random() * 4}s infinite ease-in-out`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.6 + Math.random() * 0.4
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StellarButton;