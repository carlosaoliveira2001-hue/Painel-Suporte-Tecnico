"use client";

import Link from "next/link";
import { Home } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <Home className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">ImobIules</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Comprar</Link>
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Alugar</Link>
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Lançamentos</Link>
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Anunciar</Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 hover:text-blue-600 font-medium">Entrar</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Cadastrar
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
