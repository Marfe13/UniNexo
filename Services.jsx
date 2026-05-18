import React from 'react';

export default function Services() {
  // Datos simulados para las tarjetas de servicios (Reemplaza con tus imágenes y datos)
  const servicios = [
    {
      id: 1,
      nombre: "Camila Rojas",
      carrera: "Ingeniería Civil Informática",
      rating: 4.8,
      titulo: "Desarrollo en Python",
      descripcion: "Programas, scripts y ayuda en tareas en python",
      precio: "$9.000",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 2,
      nombre: "Vicente Araya",
      carrera: "Ingeniería Civil",
      rating: 4.9,
      titulo: "Ayuda en Cálculo I y II",
      descripcion: "Clases y ejercicios guiados para entender y aprobar tus ramos",
      precio: "$8.000",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 3,
      nombre: "Diego Mendez",
      carrera: "Ingeniería Comercial",
      rating: 4.7,
      titulo: "Análisis de datos en Excel",
      descripcion: "Tablas dinámicas, gráficos, dashboards básicos y ordenamiento de datos.",
      precio: "$7.000",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 4,
      nombre: "Isidora León",
      carrera: "Derecho",
      rating: 4.9,
      titulo: "Revisión de redacción de textos",
      descripcion: "Apoyo en redacción, ortografía, estructura argumentativa y formato académico.",
      precio: "$7.000",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 5,
      nombre: "Matias Herrera",
      carrera: "Ingeniería Comercial",
      rating: 4.6,
      titulo: "Microeconomía",
      descripcion: "Ayuda con tareas, ejercicios y ejemplos prácticos.",
      precio: "$7.000",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 6,
      nombre: "Valentina Soto",
      carrera: "Psicología",
      rating: 4.6,
      titulo: "Apoyo en presentaciones académicas",
      descripcion: "Organización de ideas, estructura de exposición y diseño de diapositivas claras.",
      precio: "$6.500",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 7,
      nombre: "Javier Ortiz",
      carrera: "Ingeniería Civil Informática",
      rating: 4.6,
      titulo: "Algoritmos y estructuras",
      descripcion: "Apoyo en tareas y preparación de controles",
      precio: "$9.000",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 8,
      nombre: "Antonia Vega",
      carrera: "Arquitectura",
      rating: 4.5,
      titulo: "Modelado 3D básico",
      descripcion: "Modelos simples para maquetas digitales, presentación de proyectos y visualización espacial.",
      precio: "$10.000",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
      portada: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=500&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* 1. NAVBAR */}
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
              <a href="#" className="hover:opacity-80 transition-opacity font-bold border-b-2 border-white pb-1">Servicios</a>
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

      {/* 2. ENCABEZADO "BLANCO HUESO" */}
      <div className="w-full bg-[#f4f4f2] border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-8 py-10 flex items-center justify-center gap-6">
          <h2 className="text-[42px] font-bold text-[#355872] tracking-tight">Servicios Freelance</h2>
          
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

      {/* 3. CONTENEDOR PRINCIPAL (Filtros + Grilla) */}
      <main className="max-w-[1400px] mx-auto px-8 flex items-start gap-12 pt-8 pb-20">
        
        {/* === COLUMNA IZQUIERDA: FILTROS === */}
        <div className="w-[20%] pt-14 space-y-8 sticky top-8">
          
          {/* Switch: Freelancers de mi carrera */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Freelancers de mi carrera</span>
            <div className="w-11 h-6 bg-[#8ab6d6] rounded-full relative cursor-pointer shadow-inner">
              <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-sm"></div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Checkbox: Solo más de cuatro estrellas */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Solo más de cuatro estrellas</span>
            <div className="w-5 h-5 rounded bg-[#8ab6d6] flex items-center justify-center text-white cursor-pointer shadow-inner">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Filtro: Materia */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Materia</h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-gray-600">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Matemáticas</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Física</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Programación</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Química</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Economía</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-[#8ab6d6]" /> Estadística</label>
            </div>
            <button className="text-[#8ab6d6] text-xs font-semibold mt-4 flex items-center gap-1 hover:underline">
              Ver más <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </button>
          </div>

          <hr className="border-gray-100" />

          {/* Filtro: Precios */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Precios</h4>
            <div className="relative pt-2 pb-4">
              <div className="h-1 w-full bg-gray-200 rounded-full">
                <div className="h-1 bg-[#8ab6d6] w-full rounded-full"></div>
              </div>
              {/* Nodos del slider */}
              <div className="w-3 h-3 bg-white border-2 border-[#8ab6d6] rounded-full absolute top-1.5 left-0"></div>
              <div className="w-3 h-3 bg-white border-2 border-[#8ab6d6] rounded-full absolute top-1.5 right-0"></div>
              {/* Valores */}
              <div className="flex justify-between text-[10px] text-gray-400 font-semibold mt-2">
                <span>$0</span>
                <span>$100.000+</span>
              </div>
            </div>
          </div>

        </div>

        {/* === COLUMNA DERECHA: GRILLA DE SERVICIOS === */}
        <div className="w-[80%]">
          
          {/* Header de la grilla (Ordenar por) */}
          <div className="flex justify-end items-center mb-6 gap-2">
            <span className="text-xs text-gray-500 font-medium">Ordenar por:</span>
            <select className="text-xs border border-gray-300 rounded-md px-2 py-1.5 text-gray-700 outline-none bg-white font-medium cursor-pointer">
              <option>Recién publicados</option>
              <option>Mejor evaluados</option>
              <option>Menor precio</option>
            </select>
          </div>

          {/* Grilla 4x2 */}
          <div className="grid grid-cols-4 gap-6">
            {servicios.map((srv) => (
              <div key={srv.id} className="bg-white border border-gray-100 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-shadow">
                
                {/* Imagen de portada */}
                <div className="h-28 w-full bg-gray-100 relative">
                  <img src={srv.portada} alt="Portada" className="w-full h-full object-cover" />
                </div>
                
                <div className="px-4 pb-4 flex-1 flex flex-col relative">
                  {/* Avatar flotante */}
                  <div className="absolute -top-6 left-4 w-12 h-12 rounded-full border-[3px] border-white overflow-hidden bg-white shadow-sm">
                    <img src={srv.avatar} alt={srv.nombre} className="w-full h-full object-cover" />
                  </div>
                  
                  {/* Espacio para el avatar */}
                  <div className="h-8"></div>
                  
                  {/* Info Usuario */}
                  <div>
                    <h4 className="text-[13px] font-bold text-[#355872] leading-tight">{srv.nombre}</h4>
                    <p className="text-[9px] font-medium text-[#8ab6d6] mb-1">{srv.carrera}</p>
                    <div className="flex items-center gap-1">
                      <div className="flex text-yellow-400">
                        {[1,2,3,4,5].map(star => (
                          <svg key={star} xmlns="http://www.w3.org/2000/svg" className="h-2.5 w-2.5" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                      <span className="text-[9px] font-bold text-gray-500">({srv.rating})</span>
                    </div>
                  </div>

                  {/* Título y Descripción */}
                  <div className="mt-3 mb-4">
                    <h5 className="font-bold text-[13px] text-[#355872] leading-tight mb-1">{srv.titulo}</h5>
                    <p className="text-[11px] text-gray-500 leading-snug line-clamp-2">{srv.descripcion}</p>
                  </div>
                  
                  <div className="flex-1"></div>
                  
                  {/* Precio y Botón */}
                  <div className="flex justify-between items-end mt-2 pt-3 border-t border-gray-50">
                    <span className="font-black text-[13px] text-[#355872]">{srv.precio} <span className="font-medium text-[10px] text-gray-400">/ hora</span></span>
                    <button className="text-[10px] font-bold border-2 border-gray-200 rounded px-2.5 py-1 text-gray-500 hover:border-[#8ab6d6] hover:text-[#8ab6d6] transition-colors">
                      Ver detalles
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </main>
    </div>
  );
}