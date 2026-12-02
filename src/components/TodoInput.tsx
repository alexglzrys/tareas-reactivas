import { CirclePlus, Layers, PlusCircle, Type } from "lucide-react";
import type { Category, Todo } from "../types";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useTodoContext } from "../hooks/useTodoContext";

const categories: Category[] = [
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

interface FormState {
  title: string;
  category: Category;
}

const initialFormState: FormState = {
  title: "",
  category: "General",
};

export const TodoInput = () => {
  // Extraer las partes del contexto que este componete necesita
  const { handleAddTodo } = useTodoContext();

  const [form, setForm] = useState<FormState>(initialFormState);

  // Manejador de cambio de valor en campos de formulario (inputs controlados)
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [id]: value,
    }));
  };

  // Función para procesar el envío de la nueva tarea
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.title.trim().length === 0) return;

    const newTodo: Todo = {
      ...form,
      id: self.crypto.randomUUID(),
      createdAt: Date.now(),
      completed: false,
    };

    handleAddTodo(newTodo);
    setForm(initialFormState);
  };

  return (
    <div className="p-6 border bg-white rounded-2xl border-slate-200 shadow-sm">
      <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
        <CirclePlus size={20} className="text-indigo-500" />
        Nueva Tarea
      </h3>
      <form className="space-y-4" onSubmit={handleSubmit}>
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
              value={form.title}
              onChange={handleChange}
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
              value={form.category}
              onChange={handleChange}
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
