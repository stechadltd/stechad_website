import React, { useRef, useState } from 'react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glareColor?: string;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  glareColor = 'rgba(255, 255, 255, 0.22)',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [glare, setGlare] = useState({ gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setGlare({
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const resetGlare = () => setGlare({ gx: 50, gy: 50, active: false });

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={resetGlare}
      className={`relative transition-transform duration-200 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${className}`}
    >
      {/* Dynamic Specular Sheen */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at ${glare.gx}% ${glare.gy}%, ${glareColor}, transparent 60%)`,
          opacity: glare.active ? 1 : 0,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
      />
      {children}
    </div>
  );
};
