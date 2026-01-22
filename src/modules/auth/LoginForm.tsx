import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { clsx } from 'clsx';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Animación de entrada del formulario
    const ctx = gsap.context(() => {
      gsap.fromTo(formRef.current, 
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );
      
      gsap.fromTo(titleRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)", delay: 0.5 }
      );

      gsap.fromTo(".form-input-group", 
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out", delay: 0.7 }
      );
      
      gsap.fromTo(".submit-btn",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out", delay: 1 }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simular carga con feedback visual
    gsap.to(".submit-btn", { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert('Login Exitoso! Bienvenido al Dashboard.');
            // Aquí redirigiríamos al dashboard real
            // window.location.href = '/dashboard';
        } else {
            alert(data.message || 'Error en el inicio de sesión');
            // Animación de error (shake)
            gsap.fromTo(formRef.current, 
                { x: -10 }, 
                { x: 10, duration: 0.1, repeat: 5, yoyo: true, ease: "power1.inOut", onComplete: () => gsap.set(formRef.current, { x: 0 }) }
            );
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Ocurrió un error inesperado');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div 
      ref={formRef}
      className={clsx(
        "w-full max-w-md p-8 rounded-2xl shadow-2xl",
        "bg-white/10 backdrop-blur-xl border border-white/20", // Efecto Glassmorphism
        "relative overflow-hidden"
      )}
    >
        {/* Brillo sutil en el borde superior para efecto cristal */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

      <h2 ref={titleRef} className="text-3xl font-bold text-center mb-8 text-white tracking-wide drop-shadow-md">
        GestorPro Admin
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="form-input-group">
          <label className="block text-sm font-medium text-gray-200 mb-1 ml-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 hover:bg-black/30"
            placeholder="admin@gestorpro.com"
            required
          />
        </div>
        <div className="form-input-group">
          <label className="block text-sm font-medium text-gray-200 mb-1 ml-1">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 hover:bg-black/30"
            placeholder="••••••••"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className={clsx(
            "submit-btn w-full py-3.5 px-4 font-semibold rounded-xl text-white shadow-lg",
            "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500",
            "transform transition-all duration-200 hover:scale-[1.02] hover:shadow-blue-500/25",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          )}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Iniciando...
            </span>
          ) : 'Ingresar al Dashboard'}
        </button>
      </form>
    </div>
  );
};
