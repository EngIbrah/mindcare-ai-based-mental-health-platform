import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { MessageSquare, BookOpen } from "lucide-react"; // Replaced with relevant icons
import Link from "next/link";

export default function MainActions() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10 mb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* AI Voice Support */}
      <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#4ECDC4]/20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4ECDC4]/5 to-[#D4A017]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <CardContent className="relative p-6 sm:p-8 flex flex-col h-full">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <MessageSquare className="w-8 h-8 sm:w-10 sm:h-10 text-[#4ECDC4] group-hover:text-[#D4A017] transition-colors duration-300" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">AI Voice Support</h3>
              <p className="text-muted-foreground text-sm sm:text-base">
                Get instant mental health guidance through voice calls.
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">24/7 availability</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">Personalized advice</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">Emotional support tips</span>
            </div>
          </div>

          <Link
            href="/voice"
            className={buttonVariants({
              variant: "default",
              className:
                "w-full mt-4 sm:mt-6 bg-gradient-to-r from-[#4ECDC4] to-[#D4A017]/80 hover:from-[#4ECDC4]/90 hover:to-[#D4A017]/70 text-white font-semibold py-2 sm:py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300",
            })}
          >
            Start Voice Call
          </Link>
        </CardContent>
      </Card>

      {/* Book Appointment */}
      <Card className="relative overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#4ECDC4]/20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4ECDC4]/5 to-[#D4A017]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <CardContent className="relative p-6 sm:p-8 flex flex-col h-full">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-[#4ECDC4]/20 to-[#D4A017]/10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-[#4ECDC4] group-hover:text-[#D4A017] transition-colors duration-300" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Book Therapist</h3>
              <p className="text-muted-foreground text-sm sm:text-base">
                Schedule a session with verified mental health professionals.
              </p>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">Verified therapists</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">Flexible scheduling</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#4ECDC4] rounded-full"></div>
              <span className="text-xs sm:text-sm">Secure bookings</span>
            </div>
          </div>

          <Link href="/appointments">
            <Button
              variant="outline"
              className="w-full mt-4 sm:mt-6 border-2 border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40 hover:bg-[#4ECDC4]/5 font-semibold py-2 sm:py-3 rounded-xl transition-all duration-300"
            >
              Schedule Now
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}