import logoUniversitario from '../assets/100years.png';
import edificioUni from '../assets/casaCentral.png';
import personaHero from '../assets/personas.png';
import flechaNegra from '../assets/flecha.png';
import iconoCorreo from '../assets/correo.png'; 

function Home() {

  const tutores = [
    { id: 1, iniciales: "CM", nombre: "Carlos M.", rating: "5.0", materia: "Calculo" },
    { id: 2, iniciales: "LR", nombre: "Lucía R.", rating: "4.9", materia: "Programación" },
    { id: 3, iniciales: "AG", nombre: "Ana G.", rating: "4.9", materia: "Fisica" },
    { id: 4, iniciales: "JV", nombre: "José V.", rating: "4.8", materia: "Química" },
    { id: 5, iniciales: "MP", nombre: "María P.", rating: "4.8", materia: "Estadistica" },
  ];

  const materias = [
    "Calculo", "Programación", "Fisica", "Química", "Estadística", "Inglés", "Termodinámica",
    "Álgebra", "Historia", "Geometría", "Biología", "Algoritmos", "Economía", "Contabilidad"
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">

      {/* NAVBAR */}
      <nav className="flex items-center h-24 w-full border-b border-gray-100">
        <div className="w-[25%] h-full flex items-center justify-center bg-white">
          <h1 className="text-3xl font-bold text-[#355872] tracking-tighter">
            UNI<span className="text-[#7AAACE]">NEXO</span>
          </h1>
        </div>

        <div className="w-[75%] bg-[#355872] h-full flex items-center justify-start px-16 gap-20">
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

          <div className="flex gap-12 items-center text-lg font-medium text-white">
            <a href="#" className="hover:opacity-80 transition-opacity">Servicios</a>
            <a href="#" className="hover:opacity-80 transition-opacity">Marketplace</a>
            <button className="bg-[#9CD5FF] text-[#355872] px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-white transition-all shadow-sm text-base">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Iniciar sesión
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="h-[550px] w-full flex bg-white relative overflow-hidden">
        <div className="w-[45%] h-full flex flex-col justify-center pl-32 pr-10 bg-white relative z-20">
          <h2 className="text-7xl font-bold text-black mb-6 tracking-tight relative z-40 whitespace-nowrap">
            ¡Bienvenido!
          </h2>
          <p className="text-xl text-gray-500 mb-10 leading-tight max-w-[450px]">
            Aprende con un tutor o encuentra el ítem académico que buscas a un par de clicks.
          </p>

          <div className="flex gap-8 mb-8">
            <div className="flex flex-col items-center">
              <button className="bg-[#355872] text-white w-[220px] py-3 rounded-2xl text-xl font-bold hover:bg-[#2c475d] transition-colors shadow-md">
                Busco un tutor
              </button>
              <a href="#" className="flex items-center justify-center gap-2 mt-5 text-[20px] font-medium text-black hover:underline">
                Quiero trabajar <img src={flechaNegra} alt="flecha" className="w-5 h-5" />
              </a>
            </div>

            <div className="flex flex-col items-center">
              <button className="bg-[#355872] text-white w-[220px] py-3 rounded-2xl text-xl font-bold hover:bg-[#2c475d] transition-colors shadow-md">
                Busco un producto
              </button>
              <a href="#" className="flex items-center justify-center gap-2 mt-5 text-[20px] font-medium text-black hover:underline">
                Quiero vender <img src={flechaNegra} alt="flecha" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="w-[55%] h-full relative overflow-hidden">
          <img src={edificioUni} className="absolute top-0 left-0 right-0 -bottom-[25px] h-[calc(100%+25px)] w-full object-cover object-bottom z-0" alt="Universidad" />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent z-10"></div>
        </div>

        <div className="absolute left-[0%] bottom-0 h-full w-[75%] z-30 pointer-events-none">
          <img src={personaHero} className="w-full h-full object-cover object-center opacity-[0.07]" alt="Estudiantes" />
        </div>
      </header>

      {/* STATS BAR */}
      <div className="bg-[#e9f5ff] py-8 flex justify-between text-[15px] px-24 border-b border-gray-200 mt-0 shadow-[inset_0_15px_15px_-2.5px_rgba(0,0,0,0.25)]">
        <p className="text-gray-600">Cientos de <span className="font-bold text-[#355872]">freelancers</span><br /><span className="font-bold text-center block">activos</span></p>
        <p className="text-gray-600">Aprende la <span className="font-bold text-[#355872]">materia</span><br /><span className="font-bold block">que mas te cuesta</span></p>
        <p className="text-gray-600">Respaldado por <span className="font-bold text-[#355872]">tu</span><br /><span className="font-bold block">universidad</span></p>
        <p className="text-gray-600">Encuentra el item academico que<br />buscas en <span className="font-bold text-[#355872]">un mercado estudiantil</span></p>
      </div>

      {/* SECCIÓN TUTORES */}
      <section className="py-16 px-24 bg-[#fcfdfa]">
        <h3 className="text-3xl font-bold mb-1 text-black">¿Necesitas un tutor?</h3>
        <p className="text-gray-400 text-lg mb-10">Tutores mas populares</p>
        <div className="flex items-center gap-4">
          <div className="flex gap-6 flex-1 overflow-x-hidden py-3">
            {tutores.map(t => (
              <div key={t.id} className="min-w-[200px] flex-1 bg-[#7AAACE] rounded-[20px] p-8 flex flex-col items-center text-white shadow-md transition-transform hover:-translate-y-2 hover:shadow-xl">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#7AAACE] text-2xl font-bold mb-5 shadow-inner">{t.iniciales}</div>
                <p className="text-base font-semibold mb-2">{t.nombre}</p>
                <div className="text-yellow-400 text-lg mb-1">★★★★★</div>
                <p className="font-bold text-3xl mb-1">{t.rating}</p>
                <p className="text-sm opacity-90">{t.materia}</p>
              </div>
            ))}
          </div>
          <button className="text-2xl text-gray-400 hover:text-[#355872] transition-colors px-2">❯</button>
        </div>
      </section>

      {/* SECCIÓN MATERIAS */}
      <section className="pb-20 px-24 bg-[#fcfdfa]">
        <h3 className="text-xl font-bold text-gray-600 mb-8">Materias mas populares</h3>
        <div className="flex flex-wrap gap-3">
          {materias.map(m => (
            <button key={m} className="px-8 py-2 rounded-full border border-gray-400 text-gray-700 hover:bg-[#355872] hover:text-white transition-all text-sm font-medium bg-white shadow-sm">{m}</button>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#355872] text-white py-10 px-24 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src={logoUniversitario} 
            className="h-24 w-auto object-contain brightness-0 invert opacity-90" 
            alt="Logo Universitario" 
          />
        </div>

        <div className="flex flex-col gap-2">
          {/* AJUSTE: 'text-base' para agrandar ligeramente "Contacto:" */}
          <p className="text-base text-gray-300 font-medium opacity-80">Contacto:</p>
          <div className="flex items-center gap-3">
            <img src={iconoCorreo} alt="Email" className="h-4 w-auto" />
            {/* AJUSTE: 'text-lg' para reducir el tamaño del correo */}
            <p className="text-lg tracking-tight">contacto@uninexo.cl</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default Home;