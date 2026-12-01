import type { ReactNode } from "react";
import { useTodo } from "../hooks/useTodo";
import { TodoContext } from "./todo-context";

// * 3. Crear el Provider (El Cerebro - Componente Proveedor - Tinaco de Agua)
// Centraliza la lógica de negocio, mantiene el estado vivo y lo inyecta dentro del contexto

// Al envolver la aplicación o parte de ella dentro del Provider, React notificará de forma automática las actualizaciones de estado a todos los componentes que esten escuchando este contexto para que se vualvan a renderizar
export const TodoProvider = ({ children }: { children: ReactNode }) => {
  // ? Obtener acceso a la lógica de negocio (Liquido Vital)
  // El reducer actua como las Válvulas, el el custom hook (orquestador) como la bomba de agua
  const todoValues = useTodo();

  return <TodoContext value={todoValues}>{children}</TodoContext>;
};
