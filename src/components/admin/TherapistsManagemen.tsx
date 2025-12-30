import { useGetDoctors } from "@/hooks/use-doctors";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { EditIcon, MailIcon, PhoneIcon, PlusIcon, UserIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import AddTherapistDialog from "./AddTherapistDialog";
import EditTherapistDialog from "./EditTherapistDialog";
import { Doctor } from "@prisma/client";

function TherapistsManagement() {
  const { data: therapists = [] } = useGetDoctors();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedTherapist, setSelectedTherapist] = useState<Doctor | null>(null);

  const handleEditTherapist = (therapist: Doctor) => {
    setSelectedTherapist(therapist);
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedTherapist(null);
  };

  return (
    <>
      <Card className="mb-6 sm:mb-12 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 border-[#4ECDC4]/20 rounded-xl shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold text-[#4ECDC4]">
              <UserIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              Therapists Management
            </CardTitle>
            <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
              Manage and oversee all therapists in your practice
            </CardDescription>
          </div>

          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="mt-4 sm:mt-0 bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white font-semibold text-sm sm:text-base py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl transition-all duration-300"
          >
            <PlusIcon className="mr-1.5 w-4 h-4 sm:w-5 sm:h-5" />
            Add Therapist
          </Button>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          <div className="space-y-3 sm:space-y-4">
            {therapists.map((therapist) => (
              <div
                key={therapist.id}
                className="flex flex-col sm:flex-row items-center sm:items-start justify-between p-3 sm:p-4 bg-[#4ECDC4]/5 rounded-xl border border-[#4ECDC4]/10 hover:bg-[#4ECDC4]/10 transition-all duration-300"
              >
                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto mb-2 sm:mb-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4ECDC4]/20 rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#4ECDC4]" />
                  </div>
                  <div className="w-full sm:w-auto">
                    <div className="font-semibold text-sm sm:text-base">{therapist.name}</div>
                    <div className="text-xs sm:text-sm text-muted-foreground/80">
                      {therapist.speciality}
                      <span className="ml-2 px-1.5 py-0.5 bg-muted/50 rounded text-xs sm:text-sm">
                        {therapist.gender === "MALE" ? "Male" : "Female"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-muted-foreground/80">
                      <div className="flex items-center gap-1">
                        <MailIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                        {therapist.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <PhoneIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                        {therapist.phone}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto mt-2 sm:mt-0">
                  <div className="text-center">
                    <div className="font-semibold text-sm sm:text-base text-[#4ECDC4]">
                      {therapist.appointmentCount}
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground/80">Sessions</div>
                  </div>

                  {therapist.isActive ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 text-xs sm:text-sm">
                      Active
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-xs sm:text-sm">
                      Inactive
                    </Badge>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 px-2 sm:px-3 text-xs sm:text-sm border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40"
                    onClick={() => handleEditTherapist(therapist)}
                  >
                    <EditIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddTherapistDialog
        isOpen={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
      />

      <EditTherapistDialog
        key={selectedTherapist?.id}
        isOpen={isEditDialogOpen}
        onClose={handleCloseEditDialog}
        doctor={selectedTherapist}
      />
    </>
  );
}

export default TherapistsManagement;