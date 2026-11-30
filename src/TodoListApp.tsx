import { TodoHeader } from "./components/TodoHeader";
import { TodoInput } from "./components/TodoInput";

export const TodoListApp = () => {
  return (
    <>
      <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <TodoHeader />

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <section className="lg:col-span-7 order-2 lg:order-1"></section>

            <aside className="lg:col-span-5 order-1 lg:order-2 lg:sticky lg:top-8">
              <TodoInput />
            </aside>
          </section>
        </div>
      </main>
    </>
  );
};
