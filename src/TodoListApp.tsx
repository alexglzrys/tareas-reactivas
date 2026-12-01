import { toast, Toaster } from "sonner";
import { TodoHeader } from "./components/TodoHeader";
import { TodoInput } from "./components/TodoInput";
import { TodoList } from "./components/TodoList";
import { TodoFilters } from "./components/TodoFilters";
import { Trash2 } from "lucide-react";
import { ProgressIndicator } from "./components/ProgressIndicator";
import { useTodo } from "./hooks/useTodo";

export const TodoListApp = () => {
  // Obtener una instancia del hook personalizado useTodo
  const {
    searchQuery,
    filterCategory,
    filterStatus,
    setSearchQuery,
    setFilterCategory,
    setFilterStatus,
    handleAddTodo,
    handleRemoveTodo,
    handleUpdateTodoTitle,
    handleToggleTodoStatus,
    handleRemoveCompletedTodos,
    filteredTodos,
    totalTodos,
    pendingTodos,
    completedTodos,
    hasCompletedTodos,
    completionPercentage,
  } = useTodo();

  // * La lógica de esta tarea involucra UI/confirmation, por tanto debe ser gestionada dentro del componente (presentación)
  // Función para eliminar todas las tareas marcadas como completadas
  const removeCompletedTodos = () => {
    toast.warning("¿Deseas continuar?", {
      description:
        "Todas las tareas marcadas como completadas serán eliminadas",
      duration: Infinity,
      icon: <Trash2 size={16} className="text-red-500" />,
      action: {
        label: "Continuar",
        onClick: () => {
          handleRemoveCompletedTodos();
          toast.success("Proceso finalizado correctamente", {
            description:
              "Se han borrado todas las tareas marcadas como completadas",
            duration: 2000,
          });
        },
      },
      cancel: {
        label: "Cancelar",
        onClick: () => toast.dismiss(),
      },
    });
  };

  return (
    <>
      <Toaster />
      <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <TodoHeader totalTodos={totalTodos} pendingTodos={pendingTodos} />
          <section>
            <TodoFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterCategory={filterCategory}
              onFilterCategoryChange={setFilterCategory}
              filterStatus={filterStatus}
              onFilterStatusChange={setFilterStatus}
            />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-7 order-2 lg:order-1">
              <section>
                <ProgressIndicator
                  completionPercentage={completionPercentage}
                />
              </section>
              <div className="flex items-center justify-between mb-4 px-2">
                <h2 className="text-xl font-bold text-slate-800">Mis Tareas</h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-400 bg-slate-200/50 px-3 py-1 rounded-full">
                    {totalTodos} tareas hoy
                  </span>
                  {hasCompletedTodos && (
                    <button
                      className="group flex items-center gap-2 px-3 py-1.5 text-sm font-bold text-slate-400 hover:text-red-600 bg-transparent hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer"
                      onClick={removeCompletedTodos}
                    >
                      <Trash2
                        size={14}
                        className="group-hover:animate-bounce"
                      />
                      Limpiar {completedTodos} tareas completadas
                    </button>
                  )}
                </div>
              </div>
              <TodoList
                todos={filteredTodos}
                onHandleRemoveTodo={handleRemoveTodo}
                onHandleUpdateTodoTitle={handleUpdateTodoTitle}
                onHandleToggleTodoStatus={handleToggleTodoStatus}
              />
            </section>

            <aside className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-8">
              <TodoInput onHandleAddTodo={handleAddTodo} />
              <div className="mt-6 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <p className="text-sm text-indigo-700 leading-relaxed">
                  <strong>Tip: </strong>Puedes marcar tareas como completadas
                  haciendo click directamente en el círculo de estado
                </p>
              </div>
            </aside>
          </section>
        </div>
      </main>
    </>
  );
};
