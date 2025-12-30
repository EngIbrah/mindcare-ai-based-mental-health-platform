import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircleIcon, MailIcon, CalendarIcon, ClockIcon, UserIcon } from "lucide-react";
import Link from "next/link";

interface AppointmentConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  appointmentDetails: {
    doctorName: string;
    appointmentDate: string;
    appointmentTime: string;
    userEmail: string;
  };
}

export function AppointmentConfirmationModal({
  open,
  onOpenChange,
  appointmentDetails,
}: AppointmentConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] lg:max-w-[450px] bg-gradient-to-br from-[#1A2A44]/30 via-background/98 to-[#4ECDC4]/20 border-[#4ECDC4]/20 rounded-2xl shadow-lg">
        <DialogHeader className="text-center space-y-6 py-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#4ECDC4]/20">
            <CheckCircleIcon className="h-8 w-8 text-[#4ECDC4] animate-pulse-slow" />
          </div>

          <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Session Confirmed!
          </DialogTitle>

          <DialogDescription className="text-sm sm:text-base text-muted-foreground/90">
            Your therapy session has been successfully booked
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 px-4 sm:px-6">
          {/* Email Notification Section */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="w-24 h-24 bg-[#4ECDC4]/30 rounded-full flex items-center justify-center">
                <MailIcon className="w-10 h-10 text-[#4ECDC4]" />
              </div>
            </div>

            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-medium text-[#4ECDC4]">
                <MailIcon className="h-4 w-4" />
                Details sent to your inbox
              </div>
              {appointmentDetails?.userEmail && (
                <p className="text-xs sm:text-sm text-muted-foreground/90 truncate max-w-[200px]">
                  {appointmentDetails.userEmail}
                </p>
              )}
            </div>
          </div>

          {/* Appointment Summary */}
          {appointmentDetails && (
            <div className="bg-[#4ECDC4]/20 rounded-xl p-4 sm:p-6 space-y-4 border border-[#4ECDC4]/20">
              <h4 className="font-semibold text-sm sm:text-base text-center text-[#4ECDC4]">
                Session Summary
              </h4>

              <div className="space-y-3">
                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                  <UserIcon className="h-4 w-4 text-[#4ECDC4]/80" />
                  <span className="font-medium text-foreground">{appointmentDetails.doctorName}</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                  <CalendarIcon className="h-4 w-4 text-[#4ECDC4]/80" />
                  <span className="text-foreground">{appointmentDetails.appointmentDate}</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base">
                  <ClockIcon className="h-4 w-4 text-[#4ECDC4]/80" />
                  <span className="text-foreground">{appointmentDetails.appointmentTime}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3">
            <Link href="/appointments" className="w-full">
              <Button
                className="w-full bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white font-semibold py-2 sm:py-2.5 rounded-xl transition-all duration-300"
                onClick={() => onOpenChange(false)}
              >
                View My Sessions
              </Button>
            </Link>

            <Button
              variant="outline"
              className="w-full border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40 hover:bg-[#4ECDC4]/10 text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </div>

          {/* Additional Info */}
          <div className="text-center text-xs sm:text-sm text-muted-foreground/90 border-t border-[#4ECDC4]/20 pt-4">
            <p>
              Please arrive 15 minutes early for your session.
              <br />
              Need to reschedule? Contact us 24 hours in advance.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}