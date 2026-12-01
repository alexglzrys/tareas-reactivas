import {
  CheckCircle2,
  Circle,
  Filter,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "../types";

const categories: (Category | "Todas")[] = [
  "Todas",
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

const statusOption: StatusOptions[] = [
  {
    id: "all",
    label: "Todas",
    icon: null,
  },
  {
    id: "pending",
    label: "Pendientes",
    icon: Circle, // Referencia al componente (sin comillas ni < />)
  },
  {
    id: "completed",
    label: "Completadas",
    icon: CheckCircle2,
  },
];

// Estructura de cada opción referente al status de la tarea
interface StatusOptions {
  id: "all" | "pending" | "completed";
  label: string;
  icon: LucideIcon | null;
}

interface TodoFiltersProps {
  searchQuery: string;
  filterCategory: Category | "Todas";
  filterStatus: "all" | "pending" | "completed";
  onSearchChange: (query: string) => void;
  onFilterCategoryChange: (category: Category | "Todas") => void;
  onFilterStatusChange: (status: "all" | "pending" | "completed") => void;
}

// Componente controlado puro (recibe los valores directamente desde el padre para evitar estado duplicado)
export const TodoFilters = ({
  searchQuery,
  filterCategory,
  filterStatus,
  onSearchChange,
  onFilterCategoryChange,
  onFilterStatusChange,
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

        {/* Filtro por estado de la tarea (todas | pendientes | completadas) */}
        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg w-fit">
          {statusOption.map((currentOption) => {
            // Asignamos a una constante con Mayúscula inicial para que JSX reconozca el el componente de Icono que se desa renderizar
            const Icon = currentOption.icon;
            return (
              <button
                key={currentOption.id}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm cursor-pointer font-bold transition-all ${filterStatus === currentOption.id ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                onClick={() => onFilterStatusChange(currentOption.id)}
              >
                {/* Renderizar el icono de forma condicional en tiempo de ejecución */}
                {Icon && <Icon size={14} />} <span>{currentOption.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
