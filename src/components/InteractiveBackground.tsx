import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const InteractiveBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blob = blobRef.current;
    
    if (!blob) return;

    // Animación inicial de entrada
    gsap.fromTo(blob, 
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: "elastic.out(1, 0.5)" }
    );

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      
      // Mover el blob suavemente siguiendo el mouse pero con delay
      gsap.to(blob, {
        x: clientX - window.innerWidth / 2,
        y: clientY - window.innerHeight / 2,
        duration: 2, // Duración larga para efecto "flotante" retrasado
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animación continua de "respiración"
    const breatheAnim = gsap.to(blob, {
        scale: 1.2,
        rotation: 10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      breatheAnim.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden bg-gray-950 flex items-center justify-center pointer-events-none">
        {/* Gradiente de fondo estático */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black opacity-90"></div>
        
        {/* Blob brillante interactivo */}
        <div 
            ref={blobRef}
            className="w-[500px] h-[500px] rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-[100px] opacity-60 absolute"
        ></div>

        {/* Capa de ruido/grano para textura (opcional) */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
    </div>
  );
};
