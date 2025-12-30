import { APPOINTMENT_TYPES } from "@/lib/utils";
import { Button } from "../ui/button";
import { ChevronLeftIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import DoctorInfo from "./TherapistInfo";

interface BookingConfirmationStepProps {
  selectedDentistId: string;
  selectedDate: string;
  selectedTime: string;
  selectedType: string;
  isBooking: boolean;
  onBack: () => void;
  onConfirm: () => void;
  onModify: () => void;
}

function BookingConfirmationStep({
  selectedDentistId,
  selectedDate,
  selectedTime,
  selectedType,
  isBooking,
  onBack,
  onConfirm,
  onModify,
}: BookingConfirmationStepProps) {
  const appointmentType = APPOINTMENT_TYPES.find((t) => t.id === selectedType);

  return (
    <div className="space-y-8 sm:space-y-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header with back button */}
      <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2 text-sm sm:text-base">
          <ChevronLeftIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          Back
        </Button>
        <h2 className="text-2xl sm:text-3xl font-extrabold">Confirm Your Therapy Session</h2>
      </div>

      <Card className="bg-gradient-to-br from-[#4ECDC4]/5 to-[#D4A017]/5 border border-[#4ECDC4]/10 rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
        <CardHeader className="p-6 sm:p-8">
          <CardTitle className="text-xl sm:text-2xl font-semibold text-[#4ECDC4]">
            Session Summary
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Therapist Info */}
          <DoctorInfo doctorId={selectedDentistId} />

          {/* Appointment Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4 border-t border-[#4ECDC4]/10">
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Session Type</p>
              <p className="font-medium text-sm sm:text-base">{appointmentType?.name}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Duration</p>
              <p className="font-medium text-sm sm:text-base">{appointmentType?.duration}</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Date</p>
              <p className="font-medium text-sm sm:text-base">
                {new Date(selectedDate).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Time</p>
              <p className="font-medium text-sm sm:text-base">{selectedTime}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs sm:text-sm text-muted-foreground/80">Location</p>
              <p className="font-medium text-sm sm:text-base">Virtual Session</p>
            </div>
            <div>
              <p className="text-xs sm:text-sm text-muted-foreground/80">Cost</p>
              <p className="font-medium text-sm sm:text-base text-[#4ECDC4]">{appointmentType?.price}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        <Button
          variant="outline"
          onClick={onModify}
          className="flex-1 border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40 text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300"
        >
          Modify Session
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isBooking}
          className={`flex-1 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white font-semibold text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300 ${
            isBooking ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isBooking ? "Booking..." : "Confirm Session"}
        </Button>
      </div>
    </div>
  );
}

export default BookingConfirmationStep;