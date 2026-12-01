import { useEffect, useReducer } from "react";
import type { Category, Todo } from "../types";
import {
  initialState,
  initTodoState,
  KEY_STORAGE_TODOS,
  todoReducer,
} from "../reducers/todo-reducer";

// Hook personalizado para gestionar el listado de tareas
export const useTodo = () => {
  // * Conectar el reducer con el custom hook
  // El custom hook lo orquestará con base a las solicitudes del usuario
  const [state, dispatch] = useReducer(
    todoReducer,
    initialState,
    initTodoState,
  );

  // * Obtener el estado declarado dentro del reducer
  const { todos, searchQuery, filterCategory, filterStatus } = state;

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

  // ? MANEJADORES QUE ENVUELVEN AL DISPATCH (Action Creators)

  // Función para registrar una nueva tarea
  const handleAddTodo = (todo: Todo): void => {
    dispatch({ type: "add-todo", payload: { todo } });
  };

  // Función para eliminar una tarea por su id
  const handleRemoveTodo = (id: Todo["id"]): void => {
    dispatch({ type: "remove-todo", payload: { id } });
  };

  // Función para actualizar el titulo de una tarea por su id
  const handleUpdateTodoTitle = (id: Todo["id"], title: string): void => {
    dispatch({ type: "update-title-todo", payload: { id, title } });
  };

  // Función para alternar el estado de una tarea por su id (Completado / No completado)
  const handleToggleTodoStatus = (id: Todo["id"]): void => {
    dispatch({ type: "toggle-status-todo", payload: { id } });
  };

  // Función para eliminar todas las tareas marcadas como completadas
  const handleRemoveCompletedTodos = (): void => {
    dispatch({ type: "remove-completed-todos" });
  };

  // Función para establecer el filtro de búsqueda
  const setSearchQuery = (query: string): void => {
    dispatch({ type: "set-search-query", payload: { query } });
  };

  // Función para establecer el filtro de categorías
  const setFilterCategory = (category: Category | "Todas"): void => {
    dispatch({ type: "set-filter-category", payload: { category } });
  };

  // Función para establecer el filtro de status
  const setFilterStatus = (status: "all" | "pending" | "completed"): void => {
    dispatch({ type: "set-filter-status", payload: { status } });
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

  // ? CONTRATO PÚBLICO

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
