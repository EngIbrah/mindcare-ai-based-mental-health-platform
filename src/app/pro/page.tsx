import Navbar from "@/components/Navbar";
import { PricingTable } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { CrownIcon } from "lucide-react";
import { redirect } from "next/navigation";

async function ProPage() {
  const user = await currentUser();

  if (!user) redirect("/");

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pt-24">
        {/* UPGRADE HERO SECTION WITH CREATIVE OVERLAY */}
        <div className="mb-8 sm:mb-12 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between bg-[#4ECDC4]/10 rounded-2xl p-4 sm:p-6 md:p-8 border border-[#4ECDC4]/20 shadow-md">
            <div className="space-y-3 sm:space-y-4 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 bg-[#4ECDC4]/20 rounded-full border border-[#4ECDC4]/30">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full animate-pulse" />
                <span className="text-xs sm:text-sm font-medium text-[#4ECDC4]">Upgrade to Pro</span>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1 sm:mb-2 text-foreground">
                  Unlock Premium AI Therapy Support
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground/80">
                  Get unlimited AI consultations, advanced features, and priority support to enhance
                  your mental wellness journey.
                </p>
              </div>
            </div>
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 mt-4 sm:mt-0 bg-[#4ECDC4]/20 rounded-lg sm:rounded-xl flex items-center justify-center relative overflow-hidden animate-pulse-slow">
              <CrownIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-16 md:h-16 text-[#4ECDC4]" />
              <div className="absolute inset-0 bg-[#4ECDC4]/10 opacity-50 blur-md" />
            </div>
          </div>
          <div className="absolute -top-4 sm:-top-6 -left-4 sm:-left-6 w-12 h-12 sm:w-16 sm:h-16 bg-[#D4A017]/20 rounded-full animate-float blur-sm" />
        </div>

        {/* PRICING SECTION WITH ENHANCED LAYOUT */}
        <div className="space-y-6 sm:space-y-8">
          <div className="text-center space-y-3 sm:space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Choose Your Plan</h2>
            <p className="text-sm sm:text-base text-muted-foreground/80 max-w-2xl mx-auto">
              Select the perfect plan for your mental health needs. All plans include secure access
              and bank-level encryption.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="md:col-span-2">
              <PricingTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProPage;