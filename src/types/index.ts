import type { LucideIcon } from "lucide-react";

// Definir los tipos de categoría permitidos en la aplicación
export type Category = "General" | "Trabajo" | "Hogar" | "Personal" | "Estudio";
// Definir los tipos de filtro de categorías
export type FilterCategory = Category | "Todas";
// Definir los tipos de filtro de estatus
export type FilterStatus = "all" | "pending" | "completed";

// Definir la estructura de una tarea (Modelo)
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  category: Category;
  createdAt: number;
}

// Definir la estructura de cada opción referente al status de la tarea
export interface StatusOptions {
  id: FilterStatus;
  label: string;
  icon: LucideIcon | null;
}
