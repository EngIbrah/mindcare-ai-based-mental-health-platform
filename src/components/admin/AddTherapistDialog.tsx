import { useCreateDoctor } from "@/hooks/use-doctors";
import { Gender } from "@prisma/client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";
import { formatPhoneNumber } from "@/lib/utils";

interface AddTherapistDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

function AddTherapistDialog({ isOpen, onClose }: AddTherapistDialogProps) {
  const [newTherapist, setNewTherapist] = useState({
    name: "",
    email: "",
    phone: "",
    speciality: "",
    gender: "MALE" as Gender,
    isActive: true,
  });

  const createDoctorMutation = useCreateDoctor();

  const handlePhoneChange = (value: string) => {
    const formattedPhoneNumber = formatPhoneNumber(value);
    setNewTherapist({ ...newTherapist, phone: formattedPhoneNumber });
  };

  const handleSave = () => {
    createDoctorMutation.mutate({ ...newTherapist }, { onSuccess: handleClose });
  };

  const handleClose = () => {
    onClose();
    setNewTherapist({
      name: "",
      email: "",
      phone: "",
      speciality: "",
      gender: "MALE",
      isActive: true,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-[#1A2A44]/20 via-background/95 to-[#4ECDC4]/10 border-[#4ECDC4]/20 rounded-xl shadow-md">
        <DialogHeader className="text-center sm:text-left space-y-2 py-6">
          <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-[#4ECDC4]">
            Add New Therapist
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base text-muted-foreground/80">
            Add a new therapist to support your practice.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="new-name" className="text-sm sm:text-base">
                Name *
              </Label>
              <Input
                id="new-name"
                value={newTherapist.name}
                onChange={(e) => setNewTherapist({ ...newTherapist, name: e.target.value })}
                placeholder="Dr. Jane Doe"
                className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-speciality" className="text-sm sm:text-base">
                Speciality *
              </Label>
              <Input
                id="new-speciality"
                value={newTherapist.speciality}
                onChange={(e) => setNewTherapist({ ...newTherapist, speciality: e.target.value })}
                placeholder="Cognitive Behavioral Therapy"
                className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-email" className="text-sm sm:text-base">
              Email *
            </Label>
            <Input
              id="new-email"
              type="email"
              value={newTherapist.email}
              onChange={(e) => setNewTherapist({ ...newTherapist, email: e.target.value })}
              placeholder="therapist@example.com"
              className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-phone" className="text-sm sm:text-base">
              Phone
            </Label>
            <Input
              id="new-phone"
              inputMode="tel"
              pattern="^\+?[0-9 ]{3,}$"
              value={newTherapist.phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="+255 712 345 678"
              className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="new-gender" className="text-sm sm:text-base">
                Gender
              </Label>
              <Select
                value={newTherapist.gender || ""}
                onValueChange={(value) => setNewTherapist({ ...newTherapist, gender: value as Gender })}
              >
                <SelectTrigger className="border-[#4ECDC4]/20 focus:border-[#4ECDC4] text-sm sm:text-base">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-status" className="text-sm sm:text-base">
                Status
              </Label>
              <Select
                value={newTherapist.isActive ? "active" : "inactive"}
                onValueChange={(value) =>
                  setNewTherapist({ ...newTherapist, isActive: value === "active" })
                }
              >
                <SelectTrigger className="border-[#4ECDC4]/20 focus:border-[#4ECDC4] text-sm sm:text-base">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-3 sm:gap-4 py-4">
          <Button
            variant="outline"
            onClick={handleClose}
            className="w-full sm:w-auto border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40 text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300"
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            className="w-full sm:w-auto bg-[#4ECDC4] hover:bg-[#4ECDC4]/90 text-white font-semibold text-sm sm:text-base py-2 sm:py-2.5 rounded-xl transition-all duration-300"
            disabled={
              !newTherapist.name ||
              !newTherapist.email ||
              !newTherapist.speciality ||
              createDoctorMutation.isPending
            }
          >
            {createDoctorMutation.isPending ? "Adding..." : "Add Therapist"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AddTherapistDialog;