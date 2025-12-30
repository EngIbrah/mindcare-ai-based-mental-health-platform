import { useAvailableDoctors } from "@/hooks/use-doctors";
import { UserIcon } from "lucide-react";

function TherapistInfo({ doctorId }: { doctorId: string }) {
  const { data: therapists = [] } = useAvailableDoctors();
  const therapist = therapists.find((t) => t.id === doctorId);

  if (!therapist) return null;

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#4ECDC4]/20 rounded-full flex items-center justify-center">
        <UserIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#4ECDC4]" />
      </div>
      <div>
        <h3 className="font-medium text-sm sm:text-base">{therapist.name}</h3>
        <p className="text-xs sm:text-sm text-muted-foreground/80">
          {therapist.speciality || "Mental Health Therapy"}
        </p>
      </div>
    </div>
  );
}

export default TherapistInfo;