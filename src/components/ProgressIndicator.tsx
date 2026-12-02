import { CheckCircle2, Target } from "lucide-react";
import { useTodoContext } from "../hooks/useTodoContext";

export const ProgressIndicator = () => {
  // Extraer las partes del contexto que este componete necesita
  const { completionPercentage } = useTodoContext();

  // Calcular el color de la barra de progreso con base en el porcentaje de tareas completadas
  const progressBarColorClass =
    completionPercentage === 100
      ? "bg-green-500"
      : completionPercentage > 50
        ? "bg-purple-600"
        : "bg-purple-400";

  // Determinar el texto descriptivo según el porcentaje de tareas completadas
  const progressStatusText =
    completionPercentage === 0
      ? "Empecemos, aun no has completado tareas."
      : completionPercentage < 50
        ? "Buen comienzo, sigue así."
        : completionPercentage === 100
          ? "Felicidades, completaste todas tus tareas."
          : "Ya casi lo tienes, estas en la recata final.";

  return (
    <section className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            {completionPercentage < 100 ? (
              <Target className="w-5 h-5 text-purple-600" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            )}
            <h3 className="text-lg font-bold text-gray-900">
              Progreso del día
            </h3>
          </div>
          <p className="text-sm text-gray-600">{progressStatusText}</p>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-3xl font-bold text-gray-950">
            {completionPercentage}%
          </span>
          <span className="text-sm text-gray-500">Completado</span>
        </div>
      </div>
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${progressBarColorClass}`}
          style={{ width: `${completionPercentage}%` }}
        ></div>
      </div>
    </section>
  );
};
