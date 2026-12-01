import { createContext } from "react";
import { useTodo } from "../hooks/useTodo";

// * 1. Definir los tipos (El Contrato)
// Especificar los datos y funciones que viajarán por el contexto
type TodoContextType = ReturnType<typeof useTodo>;

// * 2. Crear el Contexto (Tubería)
// Generar el canal de comunicación
export const TodoContext = createContext<TodoContextType | null>(null);
