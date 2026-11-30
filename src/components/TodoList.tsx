import { ClipboardList } from "lucide-react";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  onHandleRemoveTodo: (id: Todo["id"]) => void;
  onHandleUpdateTodoTitle: (id: Todo["id"], title: string) => void;
  onHandleToggleTodoStatus: (id: Todo["id"]) => void;
}
export const TodoList = ({
  todos,
  onHandleRemoveTodo,
  onHandleUpdateTodoTitle,
  onHandleToggleTodoStatus,
}: TodoListProps) => {
  return (
    <>
      {todos.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
          <ClipboardList size={48} className="text-slate-300 mb-3" />
          <p className="text-slate-500 font-medium text-center">
            No hay tareas pendientes. <br />
            <span className="text-sm text-slate-400">
              ¡Agrega una nueva tarea para comenzar!
            </span>
          </p>
        </div>
      ) : (
        <ul className="space-y-1 overflow-y-auto pr-2">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onHandleRemoveTodo={onHandleRemoveTodo}
              onHandleUpdateTodoTitle={onHandleUpdateTodoTitle}
              onHandleToggleTodoStatus={onHandleToggleTodoStatus}
            />
          ))}
        </ul>
      )}
    </>
  );
};
