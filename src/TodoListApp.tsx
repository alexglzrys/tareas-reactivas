import { Toaster } from "sonner";
import { useState } from "react";
import { TodoHeader } from "./components/TodoHeader";
import { TodoInput } from "./components/TodoInput";
import type { Category, Todo } from "./types";
import { TodoList } from "./components/TodoList";
import { TodoFilters } from "./components/TodoFilters";

export const TodoListApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "Todas">(
    "Todas",
  );
  const [filterStatus, setFilterStatus] = useState<
    "all" | "pending" | "completed"
  >("all");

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

  return (
    <>
      <Toaster />
      <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <TodoHeader />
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
