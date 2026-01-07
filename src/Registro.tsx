import { useState } from "react";

interface Props {
  onSwitch: () => void;
}

export default function Registro({ onSwitch }: Props) {
    const [show, setShow] = useState(false);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div
      className="absolute inset-0 bg-white rounded-3xl
                 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]
                 p-10 flex flex-col justify-center
                 [backface-visibility:hidden]
                 [transform:rotateY(180deg)]"
    >
      {/* HEADER */}
      <div className="text-center mb-10 space-y-1">
        <h2 className="text-3xl font-extrabold text-purple-600">
          Crea tu cuenta ✨
        </h2>
        <p className="text-gray-500 text-sm">
          Empieza tu camino de aprendizaje
        </p>
      </div>

      <form className="space-y-6">

        {/* NOMBRE */}
        <div className="relative">
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className={`w-full px-4 py-3 rounded-xl
                        border bg-gray-50 text-gray-700
                        transition-all duration-200
                        focus:bg-white focus:outline-none
                        ${
                          nombre
                            ? "border-blue-400 ring-2 ring-blue-400/30"
                            : "border-gray-200"
                        }
                        focus:border-blue-500 focus:ring-2 focus:ring-blue-300`}
          />

          <label
            className={`absolute left-4 pointer-events-none
                        transition-all duration-300 ease-out
                        ${
                          nombre
                            ? "-top-5 text-xs text-blue-600"
                            : "top-3.5 text-sm text-gray-400"
                        }`}
          >
            Nombre completo
          </label>
        </div>

        {/* EMAIL */}
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`w-full px-4 py-3 rounded-xl
                        border bg-gray-50 text-gray-700
                        transition-all duration-200
                        focus:bg-white focus:outline-none
                        ${
                          email
                            ? "border-blue-400 ring-2 ring-blue-400/30"
                            : "border-gray-200"
                        }
                        focus:border-blue-500 focus:ring-2 focus:ring-blue-300`}
          />

          <label
            className={`absolute left-4 pointer-events-none
                        transition-all duration-300 ease-out
                        ${
                          email
                            ? "-top-5 text-xs text-blue-600"
                            : "top-3.5 text-sm text-gray-400"
                        }`}
          >
            Correo electrónico
          </label>
        </div>

        {/* PASSWORD */}
        <div className="relative">
          <input
          type={show ? "text" : "password"}
           value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className={`w-full px-4 py-3 rounded-xl
                        border bg-gray-50 text-gray-700
                        transition-all duration-200
                        focus:bg-white focus:outline-none
                        ${
                          password
                            ? "border-purple-400 ring-2 ring-purple-400/30"
                            : "border-gray-200"
                        }
                        focus:border-purple-500 focus:ring-2 focus:ring-purple-300`}
          />

          <label
            className={`absolute left-4 pointer-events-none
                        transition-all duration-300 ease-out
                        ${
                          password
                            ? "-top-5 text-xs text-purple-600"
                            : "top-3.5 text-sm text-gray-400"
                        }`}
          >
            Contraseña segura
          </label>
 {/* OJITO */}
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2
                       text-gray-400 hover:text-purple-600
                       active:scale-90 transition"
          >
            {show ? "🙈" : "👁️"}
          </button>

        </div>

        {/* BOTÓN */}
        <button
          className="w-full py-2 rounded-xl text-white font-semibold
                     bg-gradient-to-r from-purple-600 to-blue-600
                     hover:brightness-110
                     active:scale-[0.97]
                     transition-all duration-200"
        >
        Registrarse
        </button>
      </form>

      {/* FOOTER */}
      <div className="text-center text-sm text-gray-500 mt-5">
        <p>
          ¿Ya tienes cuenta?{" "}
          <button
            type="button"
            onClick={onSwitch}
            className="text-blue-600 font-medium hover:underline"
          >
            Iniciar sesión
          </button>
        </p>
      </div>
    </div>
  );
}
