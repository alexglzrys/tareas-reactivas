import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TodoListApp } from "./TodoListApp";
import { TodoProvider } from "./context/TodoPrivider";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* 5. Envolver el arbol de componentes (Aplicación principal) con el Provider para consumir los datos de su contexto */}
    <TodoProvider>
      <TodoListApp />
    </TodoProvider>
  </StrictMode>,
);
