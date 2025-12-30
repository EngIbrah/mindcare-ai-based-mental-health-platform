import { ChevronRightIcon } from "lucide-react";

const PROGRESS_STEPS = ["Select Therapist", "Choose Time", "Confirm"];

function ProgressSteps({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
      {PROGRESS_STEPS.map((stepName, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep >= stepNumber;

        return (
          <div key={stepNumber} className="flex items-center gap-1.5 sm:gap-2">
            {/* Step Circle */}
            <div
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all duration-300 ${
                isActive
                  ? "bg-[#4ECDC4] text-white shadow-md"
                  : "bg-muted/50 text-muted-foreground border border-muted-foreground/20"
              }`}
            >
              {stepNumber}
            </div>

            {/* Step Name */}
            <span
              className={`text-xs sm:text-sm font-medium transition-colors duration-300 ${
                isActive ? "text-foreground" : "text-muted-foreground/80"
              }`}
            >
              {stepName}
            </span>

            {/* Arrow (not shown for last step) */}
            {stepNumber < PROGRESS_STEPS.length && (
              <ChevronRightIcon
                className={`w-3 h-3 sm:w-4 sm:h-4 transition-colors duration-300 ${
                  isActive ? "text-[#4ECDC4]" : "text-muted-foreground/50"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ProgressSteps;