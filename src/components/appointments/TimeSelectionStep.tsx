"use client";

import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, Check } from "lucide-react";
import { format, isSameDay, addDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface TimeSelectionStepProps {
  selectedDentistId: string | null;
  selectedDate: string;
  selectedTime: string;
  selectedType: string;
  onBack: () => void;
  onContinue: () => void;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  onTypeChange: (type: string) => void;
}

export default function TimeSelectionStep({
  selectedDentistId,
  selectedDate,
  selectedTime,
  selectedType,
  onBack,
  onContinue,
  onDateChange,
  onTimeChange,
  onTypeChange,
}: TimeSelectionStepProps) {
  const [hoveredDate, setHoveredDate] = useState<string>("");

  // Generate available dates (next 7 days starting from today)
  const availableDates = useMemo(() => {
    const today = new Date();
    const nextWeek = addDays(today, 7);
    const days = eachDayOfInterval({ start: today, end: nextWeek });
    return days.map((day) => format(day, "yyyy-MM-dd"));
  }, []);

  // Available times (example slots - should come from API based on therapist availability)
  const availableTimes = useMemo(() => [
    "09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ], []);

  // Available appointment types (should match APPOINTMENT_TYPES from utils)
  const appointmentTypes = useMemo(() => [
    { id: "initial", name: "Initial Consultation", duration: "60 min", price: "$50" },
    { id: "followup", name: "Follow-up Session", duration: "45 min", price: "$40" },
    { id: "crisis", name: "Crisis Support", duration: "30 min", price: "$30" },
  ], []);

  const selectedDateObj = selectedDate ? new Date(selectedDate) : null;
  const isTodaySelected = selectedDateObj && isSameDay(selectedDateObj, new Date());

  const handleDateClick = (date: string) => {
    onDateChange(date);
  };

  const handleTimeClick = (time: string) => {
    onTimeChange(time);
  };

  const handleTypeClick = (typeId: string) => {
    onTypeChange(typeId);
  };

  const isFormComplete = selectedDate && selectedTime && selectedType;

  return (
    <div className="space-y-8">
      {/* Therapist Info Header */}
      <Card className="bg-gradient-to-r from-[#4ECDC4]/5 to-[#D4A017]/5 border-[#4ECDC4]/10">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#4ECDC4]/20 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#4ECDC4]" />
            </div>
            <div>
              <h2 className="font-semibold text-lg">Select Date & Time</h2>
              <p className="text-sm text-muted-foreground">Choose a convenient slot for your therapy session</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Date Selection */}
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
          <Calendar className="w-5 h-5 text-[#4ECDC4]" />
          Select Date
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
          {availableDates.map((date) => {
            const dateObj = new Date(date);
            const isSelected = date === selectedDate;
            const isToday = isSameDay(dateObj, new Date());
            const isHovered = hoveredDate === date;

            return (
              <Button
                key={date}
                variant={isSelected ? "default" : "outline"}
                className={`h-auto py-3 px-2 text-sm sm:text-base rounded-lg transition-all duration-200 ${
                  isHovered ? "shadow-md" : "hover:shadow-sm"
                } ${isToday ? "border-[#4ECDC4]/30 bg-[#4ECDC4]/5" : ""}`}
                onClick={() => handleDateClick(date)}
                onMouseEnter={() => setHoveredDate(date)}
                onMouseLeave={() => setHoveredDate("")}
              >
                <div className="flex flex-col items-center gap-1">
                  <span className={`font-medium ${isSelected ? "text-white" : "text-foreground"}`}>
                    {format(new Date(date), "d")}
                  </span>
                  <span className={`text-xs ${isSelected ? "text-white/80" : "text-muted-foreground"}`}>
                    {format(new Date(date), "EEE")}
                  </span>
                  {isSelected && <Check className="w-3 h-3 mt-1 text-white" />}
                </div>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && (
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <Clock className="w-5 h-5 text-[#4ECDC4]" />
            Select Time
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
            {availableTimes.map((time) => {
              const isSelected = time === selectedTime;
              return (
                <Button
                  key={time}
                  variant={isSelected ? "default" : "outline"}
                  className={`h-auto py-2 px-3 text-sm rounded-lg transition-all duration-200 ${
                    isSelected ? "bg-[#4ECDC4] hover:bg-[#4ECDC4]/90" : "hover:bg-muted/50"
                  }`}
                  onClick={() => handleTimeClick(time)}
                >
                  {time}
                  {isSelected && <Check className="w-3 h-3 ml-2 text-white" />}
                </Button>
              );
            })}
          </div>
          {isTodaySelected && (
            <p className="text-xs text-muted-foreground/70 mt-2">
              Selected date is today. Please choose an available time slot.
            </p>
          )}
        </div>
      )}

      {/* Appointment Type Selection */}
      {selectedDate && selectedTime && (
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <span className="text-[#4ECDC4]">•</span> Session Type
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {appointmentTypes.map((type) => {
              const isSelected = type.id === selectedType;
              return (
                <Card
                  key={type.id}
                  className={`border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                    isSelected
                      ? "border-[#4ECDC4] bg-[#4ECDC4]/5 shadow-md"
                      : "border-border/50 hover:border-[#4ECDC4]/30"
                  }`}
                  onClick={() => handleTypeClick(type.id)}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm sm:text-base">{type.name}</h4>
                      <p className="text-xs text-muted-foreground">{type.duration}</p>
                      <p className="text-sm font-medium text-[#4ECDC4]">{type.price}</p>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#4ECDC4] absolute top-3 right-3" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center gap-4 pt-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex items-center gap-2 border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onContinue}
          disabled={!isFormComplete}
          className={`flex items-center gap-2 font-semibold ${
            isFormComplete
              ? "bg-[#4ECDC4] hover:bg-[#4ECDC4]/90"
              : "bg-muted cursor-not-allowed"
          }`}
        >
          {isFormComplete ? "Continue to Confirmation" : "Complete All Fields"}
          <Check className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}