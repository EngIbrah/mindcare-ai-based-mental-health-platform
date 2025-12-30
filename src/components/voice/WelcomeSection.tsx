import { MicIcon } from "lucide-react";

function WelcomeSection() {
  return (
    <div className="z-10 relative flex flex-col sm:flex-row items-center justify-between bg-gradient-to-br from-[#1A2A44]/20 via-[#4ECDC4]/10 to-background rounded-2xl p-4 sm:p-6 md:p-8 border border-[#4ECDC4]/20 mb-6 sm:mb-12 overflow-hidden shadow-md">
      <div className="space-y-3 sm:space-y-4 w-full sm:w-auto">
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 bg-[#4ECDC4]/20 rounded-full border border-[#4ECDC4]/30">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-[#4ECDC4]">Voice Assistant Ready</span>
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2 text-foreground">
            AI Therapy Assistant
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground/80">
            Engage with your AI therapy assistant using natural voice commands. Receive instant
            support and professional guidance for mental wellness.
          </p>
        </div>
      </div>

      <div className="w-full sm:w-auto mt-4 sm:mt-0">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br from-[#4ECDC4]/30 to-[#D4A017]/20 rounded-lg sm:rounded-xl flex items-center justify-center overflow-hidden">
          <MicIcon className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 text-[#4ECDC4] animate-pulse-slow" />
          <div className="absolute inset-0 bg-[#4ECDC4]/10 opacity-50 blur-md animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default WelcomeSection;