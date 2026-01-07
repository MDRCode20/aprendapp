import { useState } from "react";

interface Props {
  onSwitch: () => void;
}

export default function Login({ onSwitch }: Props) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="absolute inset-0 bg-white rounded-3xl
                    shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]
                    p-10 flex flex-col justify-center">

      {/* HEADER */}
      <div className="text-center mb-8 space-y-1">
        <h2 className="text-3xl font-extrabold text-blue-700">
          Bienvenido de nuevo 👋
        </h2>
        <p className="text-gray-500 text-sm">
          Continúa aprendiendo a tu ritmo
        </p>
      </div>

      <form className="space-y-6">

        {/* EMAIL */}
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl
                       border border-gray-200
                       bg-gray-50 text-gray-700
                       focus:bg-white
                       focus:border-blue-500
                       focus:ring-2 focus:ring-blue-200
                       transition-all duration-200"
          />

          <label
            className={`absolute left-4 pointer-events-none
                        transition-all duration-300 ease-out
                        ${
                          email
                            ? "-top-4 text-[11px] scale-95 text-blue-600"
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
            className="w-full px-4 py-3 pr-12 rounded-xl
                       border border-gray-200
                       bg-gray-50 text-gray-700
                       focus:bg-white
                       focus:border-purple-500
                       focus:ring-2 focus:ring-purple-200
                       transition-all duration-200"
          />

          <label
            className={`absolute left-4 pointer-events-none
                        transition-all duration-300 ease-out
                        ${
                          password
                            ? "-top-4 text-[11px] scale-95 text-purple-600"
                            : "top-3.5 text-sm text-gray-400"
                        }`}
          >
            Contraseña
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
          className="w-full py-3 rounded-xl text-white font-semibold
                     bg-gradient-to-r from-blue-600 to-purple-600
                     hover:brightness-110
                     active:scale-[0.97]
                     transition-all duration-200"
        >
          Entrar
        </button>
      </form>

      {/* FOOTER */}
      <div className="text-center text-sm text-gray-500 mt-7 space-y-2">
        <span className="block cursor-pointer hover:text-blue-600 transition">
          ¿Olvidaste tu contraseña?
        </span>

        <p>
          ¿No tienes cuenta?{" "}
          <button
            type="button"
            onClick={onSwitch}
            className="text-purple-600 font-medium hover:underline"
          >
            Registrarse
          </button>
        </p>
      </div>
    </div>
  );
}
