import { getUserAppointmentStats } from "@/lib/actions/appointments";
import { currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardDescription, CardTitle } from "../ui/card";
import { BrainIcon, MessageSquareIcon } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { Button } from "../ui/button";

async function MentalHealthOverview() {
  const appointmentStats = await getUserAppointmentStats(); // Assuming this still works for therapy sessions
  const user = await currentUser();

  return (
    <Card className="w-full lg:w-auto">
      <CardHeader className="pb-6">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold">
          <BrainIcon className="size-5 sm:size-6 text-[#4ECDC4]" />
          Your Mental Health
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
          Monitor your well-being journey with ease
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 p-4 sm:p-6">
        {/* Stats Cards */}
        <div className="text-center p-4 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-xl sm:text-2xl font-bold text-[#4ECDC4] mb-1">
            {appointmentStats.completedAppointments}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground">Completed Sessions</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-xl sm:text-2xl font-bold text-[#4ECDC4] mb-1">
            {appointmentStats.totalAppointments}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground">Total Sessions</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-[#4ECDC4]/10 to-[#D4A017]/5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <div className="text-xl sm:text-2xl font-bold text-[#4ECDC4] mb-1">
            {format(new Date(user?.createdAt!), "MMM yyyy")}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground">Member Since</div>
        </div>

        {/* Call to Action */}
        <div className="col-span-1 sm:col-span-3 mt-6 p-4 sm:p-6 bg-gradient-to-r from-[#4ECDC4]/10 to-[#D4A017]/5 rounded-xl border border-[#4ECDC4]/20 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="size-10 sm:size-12 bg-[#4ECDC4]/20 rounded-lg flex items-center justify-center shrink-0">
              <MessageSquareIcon className="size-5 sm:size-6 text-[#4ECDC4]" />
            </div>
            <div className="space-y-2 flex-1">
              <h4 className="font-semibold text-[#4ECDC4] text-sm sm:text-base">Ready to begin?</h4>
              <p className="text-xs sm:text-sm text-muted-foreground/80 mb-3">
                Explore our AI support or book a therapy session to start your journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <Link href="/voice">
                  <Button size="sm" className="bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white">
                    Try AI Support
                  </Button>
                </Link>
                <Link href="/appointments">
                  <Button size="sm" variant="outline" className="border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40">
                    Book Session
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default MentalHealthOverview; // Renamed for mental health context