import { useContext } from "react";
import { TodoContext } from "../context/todo-context";

// * 4. Custom Hook (Consumidor Seguro - Llaves de paso)
// Encapsular la lectura del contexto y validar los errores de implementación
export const useTodoContext = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext debe usarse dentro de un <TodoProvider>");
  }

  return context;
};
