// Definir los tipos de categoría permitidos en la aplicación
export type Category = "General" | "Trabajo" | "Hogar" | "Personal" | "Estudio";

// Definir la estructura de una tarea (Modelo)
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  category: Category;
  createdAt: number;
}
