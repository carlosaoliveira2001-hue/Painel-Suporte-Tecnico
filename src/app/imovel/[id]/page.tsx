"use client";

import { useParams } from "next/navigation";
import { mockProperties } from "@/data/mockProperties";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { Bed, Bath, Square, MapPin, CheckCircle2, Phone, Mail } from "lucide-react";
import Link from "next/link";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = mockProperties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Imóvel não encontrado</h1>
          <Link href="/" className="text-blue-600 hover:underline mt-4 block">Voltar para a home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={property.images[0]}
                alt={property.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
                  <p className="flex items-center text-gray-500 mt-2">
                    <MapPin className="h-5 w-5 mr-2" />
                    {property.address}, {property.city}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-blue-600">
                    {property.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </span>
                  <p className="text-gray-500 text-sm mt-1">IPTU: R$ 450/mês</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 py-6 border-y border-gray-100">
                <div className="flex flex-col items-center">
                  <Bed className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="font-bold">{property.bedrooms} Quartos</span>
                </div>
                <div className="flex flex-col items-center">
                  <Bath className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="font-bold">{property.bathrooms} Banheiros</span>
                </div>
                <div className="flex flex-col items-center">
                  <Square className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="font-bold">{property.area} m²</span>
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Descrição</h2>
                <p className="text-gray-600 leading-relaxed">
                  {property.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Características</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-600">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Contact */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Interessado neste imóvel?</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="seu@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                  <input type="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="(00) 00000-0000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Tenho interesse neste imóvel..."></textarea>
                </div>
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  <Mail className="h-5 w-5" />
                  Enviar Contato
                </button>
              </form>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="w-full border-2 border-green-500 text-green-500 font-bold py-3 rounded-lg hover:bg-green-50 transition-colors flex items-center justify-center gap-2">
                  <Phone className="h-5 w-5" />
                  Falar pelo WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
