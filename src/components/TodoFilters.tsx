import { Filter, Search } from "lucide-react";
import type { Category } from "../types";

const categories: (Category | "Todas")[] = [
  "Todas",
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

interface TodoFiltersProps {
  searchQuery: string;
  filterCategory: Category | "Todas";
  onSearchChange: (query: string) => void;
  onFilterCategoryChange: (category: Category | "Todas") => void;
}

// Componente controlado puro (recibe los valores directamente desde el padre para evitar estado duplicado)
export const TodoFilters = ({
  searchQuery,
  filterCategory,
  onSearchChange,
  onFilterCategoryChange,
}: TodoFiltersProps) => {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Barra de búsqueda */}
        <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus-within:border-indigo-400 transition-all">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Buscar tarea..."
            className="bg-transparent border-none outline-none w-full text-sm text-slate-700"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Filtro por categoría */}
        <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus-within:border-indigo-400 transition-all">
          <Filter size={18} className="text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm text-slate-700 cursor-pointer"
            value={filterCategory}
            onChange={(e) =>
              onFilterCategoryChange(e.target.value as Category | "Todas")
            }
          >
            {categories.map((currentCategory) => (
              <option key={currentCategory} value={currentCategory}>
                {currentCategory}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
