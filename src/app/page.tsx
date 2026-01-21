"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import FilterBar from "@/components/FilterBar";
import PropertyCard from "@/components/PropertyCard";
import { mockProperties } from "@/data/mockProperties";
import { Property } from "@/types/property";

// Import Map component dynamically to avoid SSR issues with Leaflet
const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-gray-100 flex items-center justify-center">Carregando mapa...</div>
});

export default function Home() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = mockProperties.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.address.toLowerCase().includes(query.toLowerCase()) ||
      p.city.toLowerCase().includes(query.toLowerCase())
    );
    setProperties(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <FilterBar onSearch={handleSearch} onFilter={() => {}} />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-250px)]">
          {/* Property List */}
          <div className="w-full lg:w-1/2 overflow-y-auto pr-2 custom-scrollbar">
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-gray-900">
                {properties.length} Imóveis encontrados em São Paulo
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {properties.map(property => (
                <div
                  key={property.id}
                  onMouseEnter={() => setSelectedProperty(property)}
                  className="cursor-pointer"
                >
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Map */}
          <div className="hidden lg:block w-1/2 sticky top-0">
            <PropertyMap properties={properties} selectedProperty={selectedProperty} />
          </div>
        </div>
      </main>
    </div>
  );
}
