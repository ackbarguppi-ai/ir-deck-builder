"use client";

type StepDef = { id: string; label: string; num: number };

interface Props {
  steps: StepDef[];
  currentStep: string;
  currentNum: number;
}

export default function StepIndicator({ steps, currentStep, currentNum }: Props) {
  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => {
        const isActive = s.id === currentStep;
        const isDone = s.num < currentNum;
        return (
          <div key={s.id} className="flex items-center">
            {i > 0 && (
              <div
                className={`h-0.5 w-8 mx-1 transition-colors ${
                  isDone || isActive ? "bg-blue-500" : "bg-gray-200"
                }`}
              />
            )}
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  isActive
                    ? "bg-[#1e3a5f] text-white ring-2 ring-blue-300"
                    : isDone
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {isDone ? "✓" : s.num}
              </div>
              <span
                className={`text-sm font-medium hidden sm:block ${
                  isActive ? "text-[#1e3a5f]" : isDone ? "text-blue-500" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
