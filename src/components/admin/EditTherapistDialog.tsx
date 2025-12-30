import { useUpdateDoctor } from "@/hooks/use-doctors";
import { formatPhoneNumber } from "@/lib/utils";
import { Doctor, Gender } from "@prisma/client";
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

interface EditTherapistDialogProps {
  isOpen: boolean;
  onClose: () => void;
  doctor: Doctor | null;
}

function EditTherapistDialog({ doctor, isOpen, onClose }: EditTherapistDialogProps) {
  const [editingTherapist, setEditingTherapist] = useState<Doctor | null>(doctor);

  const updateDoctorMutation = useUpdateDoctor();

  const handlePhoneChange = (value: string) => {
    const formattedPhoneNumber = formatPhoneNumber(value);
    if (editingTherapist) {
      setEditingTherapist({ ...editingTherapist, phone: formattedPhoneNumber });
    }
  };

  const handleSave = () => {
    if (editingTherapist) {
      updateDoctorMutation.mutate({ ...editingTherapist }, { onSuccess: handleClose });
    }
  };

  const handleClose = () => {
    onClose();
    setEditingTherapist(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-[#1A2A44]/20 via-background/95 to-[#4ECDC4]/10 border-[#4ECDC4]/20 rounded-xl shadow-md">
        <DialogHeader className="text-center sm:text-left space-y-2 py-6">
          <DialogTitle className="text-2xl sm:text-3xl font-extrabold text-[#4ECDC4]">
            Edit Therapist
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base text-muted-foreground/80">
            Update therapist information and status.
          </DialogDescription>
        </DialogHeader>

        {editingTherapist && (
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm sm:text-base">
                  Name
                </Label>
                <Input
                  id="name"
                  value={editingTherapist.name}
                  onChange={(e) =>
                    setEditingTherapist({ ...editingTherapist, name: e.target.value })
                  }
                  className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="speciality" className="text-sm sm:text-base">
                  Speciality
                </Label>
                <Input
                  id="speciality"
                  value={editingTherapist.speciality}
                  onChange={(e) =>
                    setEditingTherapist({ ...editingTherapist, speciality: e.target.value })
                  }
                  className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm sm:text-base">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={editingTherapist.email}
                onChange={(e) =>
                  setEditingTherapist({ ...editingTherapist, email: e.target.value })
                }
                className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm sm:text-base">
                Phone
              </Label>
              <Input
                id="phone"
                inputMode="tel"
                pattern="^\+?[0-9 ]{3,}$"
                value={editingTherapist.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="+255 712 345 678"
                className="text-sm sm:text-base border-[#4ECDC4]/20 focus:border-[#4ECDC4]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-sm sm:text-base">
                  Gender
                </Label>
                <Select
                  value={editingTherapist.gender || ""}
                  onValueChange={(value) =>
                    setEditingTherapist({ ...editingTherapist, gender: value as Gender })
                  }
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
                <Label htmlFor="status" className="text-sm sm:text-base">
                  Status
                </Label>
                <Select
                  value={editingTherapist.isActive ? "active" : "inactive"}
                  onValueChange={(value) =>
                    setEditingTherapist({ ...editingTherapist, isActive: value === "active" })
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
        )}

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
            disabled={updateDoctorMutation.isPending}
          >
            {updateDoctorMutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default EditTherapistDialog;