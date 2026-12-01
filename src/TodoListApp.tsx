import { toast, Toaster } from "sonner";
import { useEffect, useState } from "react";
import { TodoHeader } from "./components/TodoHeader";
import { TodoInput } from "./components/TodoInput";
import type { Category, Todo } from "./types";
import { TodoList } from "./components/TodoList";
import { TodoFilters } from "./components/TodoFilters";
import { Trash2 } from "lucide-react";
import { ProgressIndicator } from "./components/ProgressIndicator";

const KEY_STORAGE_TODOS = "taskmaster-react";

export const TodoListApp = () => {
  const [todos, setTodos] = useState<Todo[]>((): Todo[] => {
    // Al pasar una función a useState, React solo lee y parsea el localStorage una única vez al montar el componente, evitando bloqueos innecesarios en cada re-renderizado.
    try {
      const savedTodos = localStorage.getItem(KEY_STORAGE_TODOS);
      if (!savedTodos) return [];
      const parsedTodos = JSON.parse(savedTodos);
      return Array.isArray(parsedTodos) ? parsedTodos : [];
    } catch (error) {
      console.error(
        "Error al tratar de leer las tareas almacenadas en localStorage",
        error,
      );
      return [];
    }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "Todas">(
    "Todas",
  );
  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "completed"
  >("all");

  // Se ejecutará cada vez que se agregues, elimine, edite o marque/desmarque una tarea
  useEffect(() => {
    try {
      localStorage.setItem(KEY_STORAGE_TODOS, JSON.stringify(todos));
    } catch (error) {
      console.error(
        "Error al tratar de almacenar las tareas en localStorage",
        error,
      );
    }
  }, [todos]);

  // Función para registrar una nueva tarea
  const handleAddTodo = (todo: Todo): void => {
    setTodos((prevTodos) => [...prevTodos, todo]);
  };

  // Función para eliminar una tarea por su id
  const handleRemoveTodo = (id: Todo["id"]): void => {
    setTodos((prevTodos) =>
      prevTodos.filter((currentTodo) => currentTodo.id !== id),
    );
  };

  // Función para actualizar el titulo de una tarea por su id
  const handleUpdateTodoTitle = (id: Todo["id"], title: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((currentTodo) => {
        if (currentTodo.id === id) {
          return {
            ...currentTodo,
            title,
          };
        }
        return currentTodo;
      }),
    );
  };

  // Función para alternar el estado de una tarea por su id (Completado / No completado)
  const handleToggleTodoStatus = (id: Todo["id"]) => {
    setTodos((prevTodos) =>
      prevTodos.map((currentTodo) => {
        if (currentTodo.id === id) {
          return {
            ...currentTodo,
            completed: !currentTodo.completed,
          };
        }
        return currentTodo;
      }),
    );
  };

  // Función para eliminar todas las tareas marcadas como completadas
  const handleRemoveCompletedTodos = () => {
    toast.warning("¿Deseas continuar?", {
      description:
        "Todas las tareas marcadas como completadas serán eliminadas",
      duration: Infinity,
      icon: <Trash2 size={16} className="text-red-500" />,
      action: {
        label: "Continuar",
        onClick: () => {
          setTodos((prevTodos) =>
            prevTodos.filter((currentTodo) => !currentTodo.completed),
          );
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

  // Estado derivado para obtener las tareas que se correspondan con los fltros seleccionados
  const filteredTodos = todos.filter((currentTodo) => {
    // Filtro por campo de búsqueda (título)
    const matchesSearch = currentTodo.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    // Filtro por categoría
    const matchesCategory =
      filterCategory === "Todas" || currentTodo.category === filterCategory;

    // Filtro por estado (completado | pendiente)
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "completed"
        ? currentTodo.completed
        : !currentTodo.completed);

    // Devolvemos la tarea si se cumplen los siguientes criterios
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Total de tareas registradas
  const totalTodos = todos.length;
  // Total de tareas marcadas como pendientes por hacer
  const pendingTodos = todos.filter(
    (currentTodo) => !currentTodo.completed,
  ).length;
  // Total de tareas marcadas como completadas
  const completedTodos = todos.filter(
    (currentTodo) => currentTodo.completed,
  ).length;
  // Vetificar si por lo menos existe una tarea marcada como completada
  const hasCompletedTodos = todos.some((currentTodo) => currentTodo.completed);
  // Calcular el porcentaje de las tareas completadas
  const completionPercentage =
    todos.length === 0 ? 0 : Math.round((completedTodos / totalTodos) * 100);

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
                      onClick={handleRemoveCompletedTodos}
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
