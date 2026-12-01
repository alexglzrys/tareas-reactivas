import type { Category, Todo } from "../types";

// * Definición de Estado
export type TodoState = {
  todos: Todo[];
  searchQuery: string;
  filterCategory: Category | "Todas";
  filterStatus: "all" | "pending" | "completed";
};

// ? Definir estado inicial
export const initialState: TodoState = {
  todos: [],
  searchQuery: "",
  filterCategory: "Todas",
  filterStatus: "all",
};

// * Definición de Acciones
export type TodoActions =
  | { type: "add-todo"; payload: { todo: Todo } }
  | { type: "remove-todo"; payload: { id: Todo["id"] } }
  | { type: "update-title-todo"; payload: { id: Todo["id"]; title: string } }
  | { type: "toggle-status-todo"; payload: { id: Todo["id"] } }
  | { type: "remove-completed-todos" };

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

  // Retornar el estado actual por defecto
  return state;
};
