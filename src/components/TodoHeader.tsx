import { CheckCircle, LayoutList, ListTodo } from "lucide-react";
import { useTodoContext } from "../hooks/useTodoContext";

export const TodoHeader = () => {
  // Extraer las partes del contexto que este componete necesita
  const { totalTodos, pendingTodos } = useTodoContext();

  return (
    <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 className="text-4xl font-black text-slate-900 flex items-center gap-3">
          <LayoutList size={36} className="text-indigo-600" />
          TaskMaster React
        </h1>
        <p className="text-slate-500 mt-1 font-medium">
          Gestiona tus tareas con facilidad
        </p>
      </div>
      <div className="flex gap-4">
        <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
            <ListTodo size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase">Total</p>
            <p className="text-xl font-black text-slate-800 ">{totalTodos}</p>
          </div>
        </div>
        <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase">
              Pendientes
            </p>
            <p className="text-xl font-black text-slate-800">{pendingTodos}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
