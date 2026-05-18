import React, { useState } from 'react';

export default function ServiceDetail() {
  const [imagenActiva, setImagenActiva] = useState(0);

  const imagenes = [
    "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop"
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* 1. NAVBAR (Mantenemos la misma estructura impecable) */}
      <nav className="flex items-center h-24 w-full bg-white border-b border-gray-100">
        <div className="w-[25%] h-full flex items-center justify-center bg-white border-r border-gray-100">
          <h1 className="text-3xl font-bold text-[#355872] tracking-tighter">
            UNI<span className="text-[#7AAACE]">NEXO</span>
          </h1>
        </div>

        <div className="w-[75%] bg-[#355872] h-full flex items-center justify-between px-12">
          <div className="flex bg-white rounded-xl overflow-hidden w-[45%] h-11 shadow-inner">
            <input
              type="text"
              placeholder="Buscar servicios, materias, habilidades..."
              className="px-5 py-2 w-full text-sm text-black outline-none italic placeholder-gray-400"
            />
            <button className="bg-[#7AAACE] px-5 text-white hover:bg-[#6ba9d4] transition-colors flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          <div className="flex items-center text-white text-sm font-medium">
            <div className="flex gap-8 mr-12">
              <a href="#" className="hover:opacity-80 transition-opacity">Servicios</a>
              <a href="#" className="hover:opacity-80 transition-opacity">Marketplace</a>
            </div>
            
            <div className="flex items-center gap-8">
              <div className="relative cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12 3 7.582 7.03 4 12 4s9 3.582 9 8z" /></svg>
                <span className="absolute -top-1 -right-1 bg-[#7AAACE] text-[10px] font-bold text-[#355872] w-4 h-4 rounded-full flex items-center justify-center">1</span>
              </div>
              <div className="relative cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                <span className="absolute -top-1 -right-1 bg-[#4b779a] text-[10px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center">3</span>
              </div>
              <div className="flex items-center gap-2.5 pl-4 border-l border-white/20">
                <div className="w-8 h-8 bg-white text-[#355872] rounded-full flex items-center justify-center font-bold text-xs shadow-sm">NA</div>
                <span className="text-sm font-semibold">Usuario</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. ENCABEZADO "BLANCO HUESO" (NUEVO DISEÑO SEGÚN MOCKUP) */}
      <div className="w-full bg-[#f4f4f2] border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-8 py-10 flex items-center justify-center gap-6">
          <h2 className="text-[42px] font-bold text-[#355872] tracking-tight">Servicios Freelance</h2>
          
          {/* Botón con el estilo de la imagen */}
          <button className="flex items-center gap-2 px-5 py-1.5 rounded-full border-2 border-[#8ab6d6] text-[#6b9ab8] hover:bg-white transition-colors text-sm font-bold bg-transparent">
            <div className="w-5 h-5 rounded-full bg-[#8ab6d6] text-white flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
               </svg>
            </div>
            Publicar servicio
          </button>
        </div>
      </div>

      {/* 3. CONTENEDOR PRINCIPAL */}
      <main className="max-w-[1200px] mx-auto px-8 flex items-start gap-10 pt-16 pb-20">
        
        {/* === COLUMNA IZQUIERDA: GALERÍA Y DESCRIPCIÓN === */}
        <div className="w-[65%]">
          
          <div className="flex gap-4 h-[420px]">
            <div className="flex flex-col gap-3 w-20 overflow-y-auto no-scrollbar pb-2">
              {imagenes.map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setImagenActiva(idx)}
                  className={`w-full aspect-square rounded-xl overflow-hidden cursor-pointer transition-all border-2 ${imagenActiva === idx ? 'border-[#355872] scale-95 shadow-md' : 'border-transparent hover:opacity-80'}`}
                >
                  <img src={img} alt={`Miniatura ${idx}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="flex-1 bg-slate-100 rounded-3xl overflow-hidden shadow-sm">
              <img src={imagenes[imagenActiva]} alt="Servicio principal" className="w-full h-full object-cover transition-opacity duration-300" />
            </div>
          </div>

          <div className="mt-10 pr-4">
            <h3 className="text-2xl font-bold text-[#355872] mb-4 tracking-tight">Descripción</h3>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-6">
              ¿Necesitas ayuda con Python? Ofrezco apoyo en programación, desarrollo de scripts, 
              resolución de ejercicios y proyecto. Puedo acompañarte en tareas académicas, proyectos 
              personales o desafíos de programación.
            </p>
            
            <h4 className="text-base font-bold text-[#355872] mb-3">¿Qué incluye este servicio?</h4>
            <ul className="list-disc pl-5 text-gray-600 text-[15px] space-y-1.5 marker:text-[#8ab6d6]">
              <li>Desarrollo y depuración de código en Python</li>
              <li>Explicación de conceptos y resolución de ejercicios</li>
              <li>Desarrollo de scripts y automatizaciones</li>
              <li>Apoyo en proyectos académicos y personales</li>
            </ul>
          </div>
        </div>

        {/* === COLUMNA DERECHA: TARJETA DE COMPRA === */}
        <div className="w-[35%] sticky top-8">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            
            <h2 className="text-[28px] font-bold text-[#355872] leading-tight mb-6">Desarrollo en Python</h2>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#8ab6d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                <span>Desarrollo web</span>
              </div>
              <div className="flex items-center gap-3 text-gray-500 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#8ab6d6]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><span className="font-semibold text-[#8ab6d6]">Disponible</span> - Tiempo completo</span>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-gray-400 font-medium mb-1">Precio por hora</p>
              <div className="flex items-baseline gap-1 text-[#355872]">
                <span className="text-3xl font-black tracking-tight">$9.000</span>
                <span className="text-sm font-semibold text-gray-500">/ hora</span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <button className="w-full bg-[#82aecd] hover:bg-[#6b9ab8] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm">
                Contactar
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
              <button className="w-full bg-white border-2 border-gray-100 hover:border-gray-200 text-gray-500 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                Guardar
              </button>
            </div>

            <hr className="border-gray-100 mb-6" />

            <div>
              <p className="text-xs font-bold text-[#355872] mb-4">Ofrecido por</p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop" alt="Camila Rojas" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#355872]">Camila Rojas</h4>
                  <p className="text-[11px] text-[#8ab6d6] font-medium mb-1">Ingeniería Civil Informática</p>
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-yellow-400">
                      {[1,2,3,4,5].map(star => (
                        <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-gray-700">4.8</span>
                    <span className="text-[10px] font-semibold text-[#8ab6d6]">(61)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}