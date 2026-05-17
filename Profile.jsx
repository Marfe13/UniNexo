import React from 'react';

export default function Profile() {
  const actividades = [
    {
      fecha: "15 de mayo de 2025",
      items: [
        { tipo: "Publicada", titulo: 'Tutorias para Calculo I', categoria: "Freelance", en: "Servicios" },
        { tipo: "Publicada", titulo: 'Diseños de pagina web', categoria: "Freelance", en: "Servicios" }
      ]
    },
    {
      fecha: "10 de mayo de 2025",
      items: [
        { tipo: "Vendida", titulo: 'Calculadora Cientifica', categoria: "Marketplace", en: "Marketplace" }
      ]
    },
    {
      fecha: "8 de mayo de 2025",
      items: [
        { tipo: "Publicada", titulo: 'Calculadora Cientifica', categoria: "Marketplace", en: "Marketplace" },
        { tipo: "Publicada", titulo: 'Diseños de pagina web', categoria: "Freelance", en: "Servicios" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* NAVBAR */}
      {/* CORRECCIÓN: Se eliminó border-b, border-gray-100 y shadow-sm para quitar la línea blanca */}
      <nav className="flex items-center h-24 w-full bg-white">
        <div className="w-[25%] h-full flex items-center justify-center bg-white border-r border-gray-50">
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
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12 3 7.582 7.03 4 12 4s9 3.582 9 8z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-[#7AAACE] text-[10px] font-bold text-[#355872] w-4 h-4 rounded-full flex items-center justify-center">1</span>
              </div>

              <div className="relative cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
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

      {/* BANNER AZUL CON DISEÑO DE PUNTITOS */}
      <div className="h-56 w-full bg-[#4d779a] relative overflow-hidden shadow-inner">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent"></div>
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-8 flex justify-between bg-white relative">
        
        {/* COLUMNA IZQUIERDA: PERFIL */}
        <div className="w-[28%] pr-8 border-r border-gray-200 pb-20 flex flex-col items-start">
          
          <div className="w-40 h-40 bg-[#355872] text-white rounded-full flex items-center justify-center text-5xl font-bold border-[6px] border-white shadow-xl mb-6 self-center relative -mt-20 z-10">
            NA
          </div>

          <h2 className="text-3xl font-bold text-[#355872] mb-2 self-center">Nombre Apellido</h2>
          
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mb-6 self-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-2 11H4a2 2 0 01-2-2V7a2 2 0 012-2h16a2 2 0 012 2v10a2 2 0 01-2 2z" />
            </svg>
            <span>mail@uninexo.edu</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-6 text-center">
            Estudiante apasionado por la tecnología y la ciencia. Me gusta aprender, colaborar y crear soluciones que generen impacto.
          </p>

          <button className="w-full bg-[#82aecd] hover:bg-[#6b9ab8] text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors mb-8 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Editar perfil
          </button>

          <div className="w-full space-y-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 flex items-center justify-center text-[#355872]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L1 8L12 14L23 8M12 16.2L16 14.1V18.1L12 20.2L8 18.1V14.1L12 16.2Z" /></svg>
              </div>
              <div>
                <p className="font-bold text-[#355872] text-sm mb-0.5">Carrera</p>
                <p className="text-gray-500 text-sm">Ingeniería en Sistemas</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 flex items-center justify-center text-[#355872]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A11.952 11.952 0 0112 15a11.952 11.952 0 01-8.716-2.747M3.055 11a8.959 8.959 0 01.284-2.253" /></svg>
              </div>
              <div>
                <p className="font-bold text-[#355872] text-sm mb-0.5">País</p>
                <p className="text-gray-500 text-sm">Chile</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 flex items-center justify-center text-[#355872]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
              </div>
              <div>
                <p className="font-bold text-[#355872] text-sm mb-0.5">Fecha de nacimiento</p>
                <p className="text-gray-500 text-sm">15 de mayo de 2002</p>
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA CENTRAL: TIMELINE */}
        <div className="w-[52%] px-10 pt-10 border-r border-gray-200 pb-20">
          <h3 className="text-2xl font-bold text-[#355872] mb-10">Últimas Actividades</h3>
          
          <div className="space-y-10">
            {actividades.map((grupo, gIdx) => (
              <div key={gIdx}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-[#8ab6d6] font-bold text-sm whitespace-nowrap">{grupo.fecha}</span>
                  <div className="flex-1 border-t border-gray-200"></div>
                </div>
                
                <div className="relative border-l-2 border-gray-200 ml-4 space-y-8 pb-4">
                  {grupo.items.map((item, iIdx) => (
                    <div key={iIdx} className="relative pl-10 flex items-start">
                      <div className="absolute -left-[17px] top-0 w-8 h-8 bg-[#8ab6d6] rounded-full border-[3px] border-white flex items-center justify-center text-white shadow-sm">
                        {item.tipo === 'Publicada' ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        )}
                      </div>
                      
                      <div>
                        <p className="text-[#355872] text-[15px] mb-1">
                          <strong className="text-[#2a4356] mr-1">{item.tipo}</strong> 
                          "{item.titulo}"
                        </p>
                        <p className="text-[13px] text-gray-500">
                          En: <span className="text-[#8ab6d6] font-semibold">{item.en}</span> de {item.categoria}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* COLUMNA DERECHA: TARJETAS DE MÉTRICAS */}
        <div className="w-[20%] pl-8 pt-10 pb-20 space-y-6">
          
          <div className="bg-[#fcfdfa] border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#355872] mb-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <p className="text-[40px] leading-none font-bold text-[#355872]">4.5</p>
            <p className="text-sm font-semibold text-gray-500 mt-2">Rating</p>
          </div>

          <div className="bg-[#fcfdfa] border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#355872] mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <p className="text-[40px] leading-none font-bold text-[#355872]">2</p>
            <p className="text-sm font-semibold text-gray-500 mt-2 leading-tight">Publicaciones realizadas</p>
          </div>

        </div>
      </main>
    </div>
  );
}