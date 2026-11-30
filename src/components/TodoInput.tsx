import { CirclePlus, Layers, PlusCircle, Type } from "lucide-react";
import type { Category } from "../types";

const categories: Category[] = [
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

export const TodoInput = () => {
  return (
    <div className="p-6 border bg-white rounded-2xl border-slate-200 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <CirclePlus size={20} className="text-indigo-500" />
        Nueva Tarea
      </h3>
      <form className="space-y-4">
        <div className="relative group">
          <label
            htmlFor="title"
            className="text-sm font-semibold text-slate-500 uppercase ml-1 mb-1 block"
          >
            ¿Qué necesitas hacer?
          </label>
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
            <Type size={18} className="text-slate-400" />
            <input
              type="text"
              id="title"
              required
              placeholder="Ej. Comprar café..."
              className="bg-transparent border-none outline-none w-full text-slate-700 placeholder:text-shadow-amber-400"
            />
          </div>
        </div>
        <div className="relative">
          <label
            htmlFor="category"
            className="text-sm font-semibold text-slate-500 uppercase ml-1 mb-1 block"
          >
            Categoría
          </label>
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus-within:border-indigo-400 transition-all">
            <Layers size={18} className="text-slate-400" />
            <select
              id="category"
              className="bg-transparent border-none outline-none w-full text-slate-700 cursor-pointer appearance-none"
            >
              {categories.map((currentCategory) => (
                <option key={currentCategory} value={currentCategory}>
                  {currentCategory}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className=" w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
        >
          <PlusCircle size={20} />
          Agregar Tarea
        </button>
      </form>
    </div>
  );
};
