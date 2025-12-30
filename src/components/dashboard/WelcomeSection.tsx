import Image from "next/image";
import { Brain } from "lucide-react"; // Importing Brain icon from lucide-react
import { currentUser } from "@clerk/nextjs/server";

export default async function WelcomeSection() {
  const user = await currentUser();
  const currentHour = new Date().getHours();

  return (
    <div className="relative w-full max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1A2A44]/20 via-[#2E4057]/10 to-[#4ECDC4]/5 rounded-2xl shadow-lg border border-[#4ECDC4]/10 overflow-hidden mb-12">
      {/* Subtle Background Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.08),transparent_60%)] opacity-50"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
        {/* Left Content - Greeting */}
        <div className="space-y-6 w-full md:w-auto text-center md:text-left">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-[#4ECDC4]/10 to-[#D4A017]/10 rounded-lg border border-[#4ECDC4]/20 backdrop-blur-sm animate-pulse-slow">
            <div className="w-2.5 h-2.5 bg-[#4ECDC4] rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-[#4ECDC4] tracking-wide">Welcome Back</span>
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-tight">
              Good{" "}
              {currentHour < 12
                ? "morning"
                : currentHour < 18
                ? "afternoon"
                : "evening"}
              , {user?.firstName || "Friend"}!
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground/80 leading-relaxed max-w-md mx-auto md:mx-0">
              Your personal AI companion is here to support your mental well-being with care and
              insight.
            </p>
          </div>
        </div>

        {/* Right Content - Icon & Status */}
        <div className="w-full md:w-auto flex justify-center">
          <div className="relative group">
            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-full flex items-center justify-center overflow-hidden shadow-md hover:shadow-lg transition-all duration-300">
              <Brain className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 text-[#4ECDC4] group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="absolute -bottom-3 right-0 bg-[#D4A017]/80 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium shadow-md animate-pulse-slow">
              Online
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}