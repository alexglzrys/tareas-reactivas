import { useEffect, useState } from "react";
import type { Category, Todo } from "../types";

const KEY_STORAGE_TODOS = "taskmaster-react";

// Hook personalizado para gestionar el listado de tareas
export const useTodo = () => {
  // ? DECLARACIÓN DE ESTADO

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

  // ? EFECTOS SECUNDARIOS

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

  // ? MANEJADORES DE CAMBIO EN EL ESTADO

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
    setTodos((prevTodos) =>
      prevTodos.filter((currentTodo) => !currentTodo.completed),
    );
  };

  // *? ESTADO DERIVADO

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

  // ? INFORMACIÓN EXPUESTA DE FORMA PÚBLICA

  return {
    // ESTADO

    searchQuery,
    filterCategory,
    filterStatus,
    // MODIFICADORES DE ESTADO
    setSearchQuery,
    setFilterCategory,
    setFilterStatus,
    // FUNCIONES
    handleAddTodo,
    handleRemoveTodo,
    handleUpdateTodoTitle,
    handleToggleTodoStatus,
    handleRemoveCompletedTodos,

    // ESTADO DERIVADO
    filteredTodos,
    totalTodos,
    pendingTodos,
    completedTodos,
    hasCompletedTodos,
    completionPercentage,
  };
};
