import type { Category, FilterCategory, FilterStatus, Todo } from "../types";

export const KEY_STORAGE_TODOS = "taskmaster-react";

// ? Obtener información desde localStorage
const getLocalStorage = (): Todo[] => {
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
};

// * Definición de Estado
export type TodoState = {
  todos: Todo[];
  searchQuery: string;
  filterCategory: FilterCategory;
  filterStatus: FilterStatus;
};

// * Definir estado inicial
export const initialState: TodoState = {
  todos: [],
  searchQuery: "",
  filterCategory: "Todas",
  filterStatus: "all",
};

// Determinar el estado inicial de las tareas de forma perezosa (una única vez al montar el componente, evitando bloqueos innecesarios en cada re-renderizado.)
export const initTodoState = (initialState: TodoState): TodoState => ({
  ...initialState,
  todos: getLocalStorage(),
});

// * Definición de Acciones
export type TodoActions =
  | { type: "add-todo"; payload: { todo: Todo } }
  | { type: "remove-todo"; payload: { id: Todo["id"] } }
  | { type: "update-title-todo"; payload: { id: Todo["id"]; title: string } }
  | { type: "toggle-status-todo"; payload: { id: Todo["id"] } }
  | { type: "remove-completed-todos" }
  // Acciones para filros
  | { type: "set-search-query"; payload: { query: string } }
  | { type: "set-filter-category"; payload: { category: Category | "Todas" } }
  | {
      type: "set-filter-status";
      payload: { status: "all" | "pending" | "completed" };
    };

// * Definición del Reducer
export const todoReducer = (
  state: TodoState,
  action: TodoActions,
): TodoState => {
  // Acción para agregar una nueva tarea
  if (action.type === "add-todo") {
    return {
      ...state,
      todos: [...state.todos, action.payload.todo],
    };
  }

  // Acción para remover una tarea
  if (action.type === "remove-todo") {
    return {
      ...state,
      todos: state.todos.filter(
        (currentTodo) => currentTodo.id !== action.payload.id,
      ),
    };
  }

  // Acción para actualizar el título de una tarea
  if (action.type === "update-title-todo") {
    return {
      ...state,
      todos: state.todos.map((currentTodo) => {
        if (currentTodo.id === action.payload.id) {
          return {
            ...currentTodo,
            title: action.payload.title,
          };
        }
        return currentTodo;
      }),
    };
  }

  // Acción para alternar el estado completado de una tarea
  if (action.type === "toggle-status-todo") {
    return {
      ...state,
      todos: state.todos.map((currentTodo) => {
        if (currentTodo.id === action.payload.id) {
          return {
            ...currentTodo,
            completed: !currentTodo.completed,
          };
        }
        return currentTodo;
      }),
    };
  }

  // Acción para remover todas las tareas marcadas como completadas
  if (action.type === "remove-completed-todos") {
    return {
      ...state,
      todos: state.todos.filter((currentTodo) => !currentTodo.completed),
    };
  }

  // Acción para establecer el filtro de búsqueda
  if (action.type === "set-search-query") {
    return {
      ...state,
      searchQuery: action.payload.query,
    };
  }

  // Acción para establecer el filtro por categoría
  if (action.type === "set-filter-category") {
    return {
      ...state,
      filterCategory: action.payload.category,
    };
  }

  // Acción para establecer el filtro por estado
  if (action.type === "set-filter-status") {
    return {
      ...state,
      filterStatus: action.payload.status,
    };
  }

  // Retornar el estado actual por defecto
  return state;
};
