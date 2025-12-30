import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CrownIcon, LockIcon, MicIcon } from "lucide-react";
import Link from "next/link";

function ProPlanRequired() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A2A44]/5 to-background">
      <Navbar />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pt-24">
        {/* ACCESS DENIED SECTION WITH CREATIVE OVERLAY */}
        <div className="relative mb-8 sm:mb-12 overflow-hidden">
          <div className="bg-[#4ECDC4]/10 rounded-2xl p-4 sm:p-6 md:p-8 border border-[#4ECDC4]/20 shadow-md relative z-10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8">
              <div className="space-y-3 sm:space-y-4 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 bg-[#4ECDC4]/20 rounded-full border border-[#4ECDC4]/30">
                  <LockIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#4ECDC4]" />
                  <span className="text-xs sm:text-sm font-medium text-[#4ECDC4]">Pro Feature</span>
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2 text-foreground">
                    Voice Assistant Access Required
                  </h1>
                  <p className="text-sm sm:text-base text-muted-foreground/80">
                    Upgrade to MindCare Pro or Basic to unlock unlimited voice consultations with
                    our AI therapy assistant.
                  </p>
                </div>
              </div>

              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 bg-[#4ECDC4]/20 rounded-lg sm:rounded-xl flex items-center justify-center relative overflow-hidden animate-pulse-slow">
                <MicIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16 text-[#4ECDC4]" />
                <div className="absolute inset-0 bg-[#4ECDC4]/10 opacity-50 blur-md" />
              </div>
            </div>
          </div>
          <div className="absolute top-4 sm:top-6 right-4 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 bg-[#D4A017]/20 rounded-full animate-float blur-sm" />
        </div>

        {/* UPGRADE CARD WITH UNIQUE ARRANGEMENT */}
        <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-[#4ECDC4]/30 max-w-2xl mx-auto rounded-xl">
          <CardContent className="relative p-4 sm:p-6 md:p-8 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
              <LockIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[#4ECDC4]" />
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-4 text-foreground">
              Upgrade Required
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground/80 mb-4 sm:mb-6">
              The voice assistant feature is available to MindCare Pro and Basic subscribers. Get
              instant mental health support through natural voice conversations.
            </p>

            <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-3 justify-center">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full" />
                <span className="text-sm sm:text-base">24/7 voice therapy support</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 justify-center">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full" />
                <span className="text-sm sm:text-base">Professional mental health guidance</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 justify-center">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full" />
                <span className="text-sm sm:text-base">Instant stress relief advice</span>
              </div>
            </div>

            <Link href="/pro">
              <Button className="w-full sm:w-auto bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
                <CrownIcon className="mr-2 h-5 w-5" />
                Upgrade to Pro
              </Button>
            </Link>
          </CardContent>
          <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-10 h-10 sm:w-12 sm:h-12 bg-[#D4A017]/20 rounded-full animate-float blur-sm" />
        </Card>
      </div>
    </div>
  );
}

export default ProPlanRequired;