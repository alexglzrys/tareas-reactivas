import { CheckCircle2, Circle } from "lucide-react";
import type { Category, FilterCategory, StatusOptions } from "../types";

export const categories: Category[] = [
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

export const categoryOptions: FilterCategory[] = [
  "Todas",
  "General",
  "Trabajo",
  "Hogar",
  "Personal",
  "Estudio",
];

export const statusOption: StatusOptions[] = [
  {
    id: "all",
    label: "Todas",
    icon: null,
  },
  {
    id: "pending",
    label: "Pendientes",
    icon: Circle, // Referencia al componente (sin comillas ni < />)
  },
  {
    id: "completed",
    label: "Completadas",
    icon: CheckCircle2,
  },
];
