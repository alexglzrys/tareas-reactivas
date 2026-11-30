import { Check, Edit3, Save, Tag, Trash2, X } from "lucide-react";
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  return (
    <li
      className={`flex items-center justify-between p-4 mb-3 transition-all duration-200 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md group ${todo.completed ? "completed" : "editing"}`}
    >
      <div className="flex items-center gap-4 flex-1">
        <label className="cursor-pointer">
          <input type="checkbox" className="hidden" />
          <span
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${todo.completed ? "bg-emerald-500 border-emerald-500" : "border-slate-300 hover:border-emerald-400"}`}
          >
            {todo.completed && <Check size={14} strokeWidth={3} />}
          </span>
        </label>
        <div className="flex flex-col flex-1">
          <input
            type="text"
            className="w-full bg-slate-50 border border-indigo-200 rounded-lg px-2 py-1 text-lg outline-none focus:ring-2 focus:ring-indigo-100"
          />
          <span
            className={`text-lg font-medium cursor-pointer transition-all decoration-2 ${todo.completed ? "line-through text-slate-400" : "text-slate-700"}`}
          >
            {todo.title}
          </span>
          <div className="mt-1 flex items-center gap-1.5">
            <Tag size={12} className="text-indigo-400" />
            <small className="uppercase tracking-wider text-xs font-semibold text-indigo-600">
              {todo.category}
            </small>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 ml-4">
        <div>
          <button
            title="Guardar cambios"
            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"
          >
            <Save size={18} />
          </button>
          <button
            title="Cancelar edición"
            className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg"
          >
            <X size={18} />
          </button>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            title="Editar tarea"
            className="p-2 text-indigo-500 hover:bg-indigo-50 rounded-lg"
          >
            <Edit3 size={18} />
          </button>
          <button
            className="px-3 py-2 text-sm font-medium text-red-500 bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-700"
            title="Eliminar tarea"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </li>
  );
};
