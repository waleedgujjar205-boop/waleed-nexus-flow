import { ArrowRight } from "lucide-react";

export function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="surface-card rounded-2xl p-6 md:p-8 overflow-x-auto">
      <div className="flex items-center gap-3 min-w-max">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center gap-3">
            <div className="relative">
              <div className="px-4 py-3 rounded-xl border border-primary/40 bg-primary/5 text-sm font-medium whitespace-nowrap glow-sm">
                <span className="text-primary mr-2 font-mono text-xs">0{i + 1}</span>
                {step}
              </div>
            </div>
            {i < steps.length - 1 && <ArrowRight className="w-5 h-5 text-primary/60" />}
          </div>
        ))}
      </div>
    </div>
  );
}
