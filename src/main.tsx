import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TodoListApp } from "./TodoListApp";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TodoListApp />
  </StrictMode>,
);
