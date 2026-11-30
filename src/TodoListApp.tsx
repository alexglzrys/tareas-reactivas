import { TodoHeader } from "./components/TodoHeader";

export const TodoListApp = () => {
  return (
    <>
      <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <TodoHeader />
        </div>
      </main>
    </>
  );
};
