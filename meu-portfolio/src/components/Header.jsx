import React from "react";
import headerLogo from "../assets/foto-logo-esticado.jpg";

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-xl font-bold text-orange-500">Espaço Fitness</h1>
        <img
                  src={headerLogo}
                  alt="Foto Logo esticado"
                  className="w-48 h-48 md:w-64 md:h-64 object-cover shadow-lg"
                />
        <nav>
          <ul className="flex gap-6">
            <li><a href="#sobre" className="hover:text-orange-500">Sobre</a></li>
            <li><a href="#projetos" className="hover:text-orange-500">Nosso Espaço</a></li>
            <li><a href="#contato" className="hover:text-orange-500">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
