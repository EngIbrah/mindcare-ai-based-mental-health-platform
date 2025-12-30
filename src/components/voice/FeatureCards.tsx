import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MicIcon, ShieldIcon, CalendarIcon } from "lucide-react";

function FeatureCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-12">
      {/* HOW TO USE CARD */}
      <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-[#4ECDC4]/30 rounded-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative p-4 sm:p-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-lg flex items-center justify-center">
              <MicIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#4ECDC4]" />
            </div>
            How to Use
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
            Simple steps to get started with voice therapy assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="relative p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Click the microphone to start speaking</span>
          </div>
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Ask about mental health or therapy options</span>
          </div>
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Receive instant voice support</span>
          </div>
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Review transcript in real-time</span>
          </div>
        </CardContent>
      </Card>

      {/* FEATURES CARD */}
      <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-[#4ECDC4]/30 rounded-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative p-4 sm:p-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-lg flex items-center justify-center">
              <ShieldIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#4ECDC4]" />
            </div>
            Features
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
            Advanced capabilities for mental health support
          </CardDescription>
        </CardHeader>
        <CardContent className="relative p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="flex items-center p-2 sm:p-3 bg-[#4ECDC4]/10 rounded-lg">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-[#4ECDC4]/30 to-[#D4A017]/10 rounded-md flex items-center justify-center mr-2 sm:mr-3">
              <MicIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#4ECDC4]" />
            </div>
            <span className="font-medium text-sm sm:text-base">Real-time Voice Recognition</span>
          </div>
          <div className="flex items-center p-2 sm:p-3 bg-[#4ECDC4]/10 rounded-lg">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-[#4ECDC4]/30 to-[#D4A017]/10 rounded-md flex items-center justify-center mr-2 sm:mr-3">
              <ShieldIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#4ECDC4]" />
            </div>
            <span className="font-medium text-sm sm:text-base">AI-Powered Therapy Responses</span>
          </div>
          <div className="flex items-center p-2 sm:p-3 bg-[#4ECDC4]/10 rounded-lg">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-[#4ECDC4]/30 to-[#D4A017]/10 rounded-md flex items-center justify-center mr-2 sm:mr-3">
              <CalendarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#4ECDC4]" />
            </div>
            <span className="font-medium text-sm sm:text-base">Session History Access</span>
          </div>
        </CardContent>
      </Card>

      {/* NEW BONUS CARD (UNIQUE ADDITION) */}
      <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-[#4ECDC4]/30 rounded-xl md:col-span-2 lg:col-span-1">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative p-4 sm:p-6">
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-lg flex items-center justify-center">
              <MicIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#4ECDC4]" />
            </div>
            Bonus Benefits
          </CardTitle>
          <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
            Extra perks with MindCare voice assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="relative p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Personalized mental health insights</span>
          </div>
          <div className="flex items-start gap-2 sm:gap-3">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full mt-1 sm:mt-1.5" />
            <span className="text-sm sm:text-base">Daily mindfulness prompts</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default FeatureCards;