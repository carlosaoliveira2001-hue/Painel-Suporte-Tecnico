import { Search, SlidersHorizontal } from "lucide-react";

interface FilterBarProps {
  onSearch: (query: string) => void;
  onFilter: () => void;
}

export default function FilterBar({ onSearch, onFilter }: FilterBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-50 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Busque por bairro, cidade ou endereço..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Tipo de Imóvel</option>
              <option value="casa">Casa</option>
              <option value="apartamento">Apartamento</option>
              <option value="terreno">Terreno</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Preço Máximo</option>
              <option value="500000">Até R$ 500k</option>
              <option value="1000000">Até R$ 1M</option>
              <option value="2000000">Até R$ 2M</option>
              <option value="5000000">Até R$ 5M</option>
            </select>
            <button
              onClick={onFilter}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span>Filtros</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
