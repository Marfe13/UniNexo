import React from 'react';

export default function Marketplace() {
  // Datos simulados de los productos que salen en tu imagen
  const productos = [
    {
      id: 1,
      precio: "$15.000",
      titulo: "Calculadora Casio fx-82",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 2,
      precio: "$22.000",
      titulo: "Libro Cálculo I",
      estado: "Usado",
      imagen: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 3,
      precio: "$6.000",
      titulo: "Apuntes Física Mecánica",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 4,
      precio: "$12.000",
      titulo: "Delantal de laboratorio",
      estado: "Nuevo",
      imagen: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 5,
      precio: "$25.000",
      titulo: "Libro Física Universitaria",
      estado: "Usado",
      imagen: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 6,
      precio: "$5.000",
      titulo: "Apuntes Química Orgánica",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 7,
      precio: "$35.000",
      titulo: "Calculadora TI-84 Plus",
      estado: "Usado",
      imagen: "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 8,
      precio: "$150.000",
      titulo: "iPad 9na generación 64GB",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 9,
      precio: "$20.000",
      titulo: "Libro Economía",
      estado: "Nuevo",
      imagen: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 10,
      precio: "$8.000",
      titulo: "Pendrive 64 GB SanDisk",
      estado: "Nuevo",
      imagen: "https://images.unsplash.com/photo-1621360841013-c76831f1a3ec?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 11,
      precio: "$4.000",
      titulo: "Apuntes Estadística",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b8f?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: 12,
      precio: "$45.000",
      titulo: "Airpods 2da generación",
      estado: "Poco uso",
      imagen: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=500&auto=format&fit=crop"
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
              <a href="#" className="hover:opacity-80 transition-opacity">Servicios</a>
              {/* Línea indicadora bajo Marketplace */}
              <a href="#" className="hover:opacity-80 transition-opacity font-bold border-b-2 border-white pb-1">Marketplace</a>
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
          <h2 className="text-[42px] font-bold text-[#355872] tracking-tight">Marketplace</h2>
          
          <button className="flex items-center gap-2 px-5 py-1.5 rounded-full border-2 border-[#8ab6d6] text-[#6b9ab8] hover:bg-white transition-colors text-sm font-bold bg-transparent">
            <div className="w-5 h-5 rounded-full bg-[#8ab6d6] text-white flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
               </svg>
            </div>
            Vender producto
          </button>
        </div>
      </div>

      {/* 3. CONTENEDOR PRINCIPAL (Filtros + Grilla) */}
      <main className="max-w-[1400px] mx-auto px-8 flex items-start gap-12 pt-8 pb-20">
        
        {/* === COLUMNA IZQUIERDA: FILTROS === */}
        <div className="w-[20%] pt-14 space-y-8 sticky top-8">
          
          {/* Filtro: Estado */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Estado</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-600">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                <input type="radio" name="estado" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Nuevo
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                <input type="radio" name="estado" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Usado
              </label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800">
                <input type="radio" name="estado" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Poco uso
              </label>
            </div>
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

          {/* Filtro: Categorías */}
          <div>
            <h4 className="text-sm font-bold text-gray-800 mb-4">Categorías</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-600">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Libros</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Apuntes</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Calculadoras</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Electrónica</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Material de laboratorio</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Instrumentos musicales</label>
              <label className="flex items-center gap-2 cursor-pointer hover:text-gray-800"><input type="radio" name="categoria" className="w-3.5 h-3.5 border-gray-300 text-[#8ab6d6] focus:ring-[#8ab6d6]" /> Ropa y accesorios</label>
            </div>
          </div>

        </div>

        {/* === COLUMNA DERECHA: GRILLA DE PRODUCTOS === */}
        <div className="w-[80%]">
          
          {/* Header de la grilla (Ordenar por) */}
          <div className="flex justify-end items-center mb-6 gap-2">
            <span className="text-xs text-gray-500 font-medium">Ordenar por:</span>
            <select className="text-xs border border-gray-300 rounded-md px-2 py-1.5 text-gray-700 outline-none bg-white font-medium cursor-pointer focus:border-[#8ab6d6]">
              <option>Recién publicados</option>
              <option>Menor precio</option>
              <option>Mayor precio</option>
            </select>
          </div>

          {/* Grilla 4x3 */}
          <div className="grid grid-cols-4 gap-6">
            {productos.map((prod) => (
              <div key={prod.id} className="bg-white border border-gray-100 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition-shadow overflow-hidden flex flex-col h-[280px]">
                
                {/* Imagen del producto */}
                <div className="h-[150px] w-full bg-gray-50 relative">
                  <img src={prod.imagen} alt={prod.titulo} className="w-full h-full object-cover" />
                </div>
                
                {/* Contenido info */}
                <div className="px-4 pb-4 pt-3 flex-1 flex flex-col">
                  
                  {/* Puntitos de carrusel (simulados) */}
                  <div className="flex justify-center gap-1.5 mb-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#355872]"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                  </div>
                  
                  {/* Precio */}
                  <h4 className="text-[14px] font-black text-[#355872] leading-none mb-1.5">{prod.precio}</h4>
                  
                  {/* Título */}
                  <p className="text-[13px] font-bold text-[#355872] leading-tight mb-auto line-clamp-2">{prod.titulo}</p>
                  
                  {/* Estado (Poco uso, Nuevo, etc) */}
                  <span className="text-[10px] font-medium text-gray-400 mt-2">{prod.estado}</span>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </main>
    </div>
  );
}