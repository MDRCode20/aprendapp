import { useEffect, useState } from "react";
import Login from "./Login";
import Registro from "./Registro";

export default function Auth() {
  const [isRegistro, setIsRegistro] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-6 
                  bg-gradient-to-br from-blue-50 via-white to-purple-50
                  transition-opacity duration-700
                  ${mounted ? "opacity-100" : "opacity-0"}`}
    >
      <div
        className="max-w-6xl p-15 w-full grid grid-cols-1 md:grid-cols-2
                   gap-12 items-center overflow-hidden"
      >

        {/* PANEL DIDÁCTICO */}
        <div
          className={`hidden md:block space-y-6
                      transition-all duration-1000 ease-out
                      ${
                        mounted
                          ? "opacity-100 translate-x-0 blur-0"
                          : "opacity-0 -translate-x-16 blur-sm"
                      }`}
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium
                       bg-blue-100 text-blue-700 animate-pulse"
          >
            🎓 Plataforma educativa
          </span>

          <h1 className="text-4xl xl:text-5xl font-extrabold leading-tight">
            Aprende mejor con{" "}
            <span className="text-blue-700">estructura</span>,{" "}
            <span className="text-purple-600">claridad</span> y{" "}
            <span className="text-blue-700">motivación</span>
          </h1>

          <p className="text-gray-600 text-lg max-w-md">
            AprendeApp te guía paso a paso para que avances con confianza
            y veas progreso real en cada sesión.
          </p>

          <ul className="space-y-3 text-gray-500">
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✔</span>
              Contenido académico organizado
            </li>
            <li className="flex items-center gap-2">
              <span className="text-purple-600">✔</span>
              Aprendizaje a tu ritmo
            </li>
            <li className="flex items-center gap-2">
              <span className="text-blue-600">✔</span>
              Seguimiento de progreso
            </li>
          </ul>
        </div>

        {/* CONTENEDOR 3D */}
        <div className="[perspective:1200px] w-full h-[460px] flex items-center justify-center">
          <div
            className={`relative w-full h-full
                        transition-all duration-1000 ease-out
                        ${
                          mounted
                            ? "opacity-100 translate-y-0 scale-100"
                            : "opacity-0 translate-y-16 scale-90"
                        }
                        animate-[bounceIn_1s_ease-out]
                        [transform-style:preserve-3d]
                        ${isRegistro ? "[transform:rotateY(180deg)]" : ""}`}
          >
            <Login onSwitch={() => setIsRegistro(true)} />
            <Registro onSwitch={() => setIsRegistro(false)} />
          </div>
        </div>

      </div>
    </div>
  );
}
