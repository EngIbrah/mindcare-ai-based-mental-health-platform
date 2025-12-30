import { getUserAppointments } from "@/lib/actions/appointments";
import { format, isAfter, isSameDay, parseISO } from "date-fns";
import NoNextAppointments from "./NoNextAppointments";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CalendarIcon, ClockIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

async function NextTherapySession() {
  const appointments = await getUserAppointments();

  // Filter for upcoming CONFIRMED therapy sessions only (today or future)
  const upcomingAppointments =
    appointments?.filter((appointment) => {
      const appointmentDate = parseISO(appointment.date);
      const today = new Date();
      const isUpcoming = isSameDay(appointmentDate, today) || isAfter(appointmentDate, today);
      return isUpcoming && appointment.status === "CONFIRMED";
    }) || [];

  // Get the next appointment (earliest upcoming one)
  const nextAppointment = upcomingAppointments[0];

  if (!nextAppointment) return <NoNextAppointments />; // No appointments, return nothing

  const appointmentDate = parseISO(nextAppointment.date);
  const formattedDate = format(appointmentDate, "EEEE, MMMM d, yyyy");
  const isToday = isSameDay(appointmentDate, new Date());

  return (
    <Card className="w-full h-full lg:w-auto bg-gradient-to-br from-[#4ECDC4]/5 to-[#D4A017]/5 border border-[#4ECDC4]/10 shadow-sm hover:shadow-md transition-all duration-300">
      <CardHeader className="pb-4 sm:pb-6">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl font-bold">
          <CalendarIcon className="size-5 sm:size-6 text-[#4ECDC4]" />
          Next Therapy Session
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 p-4 sm:p-6">
        {/* Status Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
          <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-[#4ECDC4]/10 rounded-full border border-[#4ECDC4]/20 animate-pulse-slow">
            <div className="w-2 h-2 bg-[#4ECDC4] rounded-full animate-pulse"></div>
            <span className="text-xs sm:text-sm font-medium text-[#4ECDC4]">
              {isToday ? "Today" : "Upcoming"}
            </span>
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground bg-muted/50 px-2 py-1 rounded">
            {nextAppointment.status}
          </span>
        </div>

        {/* Appointment Details */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#4ECDC4]/10 rounded-lg flex items-center justify-center">
              <UserIcon className="size-4 sm:size-5 text-[#4ECDC4]" />
            </div>
            <div>
              <p className="font-medium text-sm sm:text-base">{nextAppointment.therapistName || nextAppointment.doctorName}</p>
              <p className="text-xs sm:text-sm text-muted-foreground/80">{nextAppointment.reason}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#4ECDC4]/10 rounded-lg flex items-center justify-center">
              <CalendarIcon className="size-4 sm:size-5 text-[#4ECDC4]" />
            </div>
            <div>
              <p className="font-medium text-sm sm:text-base">{formattedDate}</p>
              <p className="text-xs sm:text-sm text-muted-foreground/80">
                {isToday ? "Today" : format(appointmentDate, "EEEE")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#4ECDC4]/10 rounded-lg flex items-center justify-center">
              <ClockIcon className="size-4 sm:size-5 text-[#4ECDC4]" />
            </div>
            <div>
              <p className="font-medium text-sm sm:text-base">{nextAppointment.time}</p>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Local time</p>
            </div>
          </div>
        </div>

        {/* More Appointments Count */}
        {upcomingAppointments.length > 1 && (
          <p className="text-xs sm:text-sm text-center text-muted-foreground/80">
            +{upcomingAppointments.length - 1} more upcoming session
            {upcomingAppointments.length > 2 ? "s" : ""}
          </p>
        )}

        {/* View Details Button */}
        <Link href={`/appointments/${nextAppointment.id}`}>
          <Button
            variant="outline"
            className="w-full mt-4 border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40 hover:bg-[#4ECDC4]/5 text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300"
          >
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

export default NextTherapySession; // Renamed for mental health context