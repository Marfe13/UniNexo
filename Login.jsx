// src/pages/Login.jsx
import { useState } from 'react';
import logoUniversitario from '../assets/logoPucv.png'; // Nota el '../' porque ahora está en otra carpeta

function Login() { // <-- Cambiamos App por Login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#355872] p-4">
      {/* Todo tu código del cuadro blanco aquí... */}
      <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-[520px] p-12 flex flex-col">
          {/* ... resto del código ... */}
          <img src={logoUniversitario} alt="PUCV" className="w-full object-contain" />
          {/* ... */}
      </div>
    </div>
  );
}

export default Login; // <-- Ahora sí coincide