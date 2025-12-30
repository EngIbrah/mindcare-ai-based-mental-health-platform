import { Card, CardContent } from "@/components/ui/card";
import { Users, CheckCircle, Calendar, Clock } from "lucide-react";

interface AdminStatsProps {
  totalTherapists: number;
  activeTherapists: number;
  totalSessions: number;
  completedSessions: number;
}

function AdminStats({
  activeTherapists,
  totalTherapists,
  completedSessions,
  totalSessions,
}: AdminStatsProps) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
        <Card className="border-2 border-[#4ECDC4]/10 hover:border-[#4ECDC4]/30 transition-all duration-300 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 rounded-xl shadow-sm hover:shadow-md">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4ECDC4]/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#4ECDC4]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{totalTherapists}</div>
                <div className="text-xs sm:text-sm text-muted-foreground/80">Total Therapists</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#4ECDC4]/10 hover:border-[#4ECDC4]/30 transition-all duration-300 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 rounded-xl shadow-sm hover:shadow-md">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4ECDC4]/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#4ECDC4]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{activeTherapists}</div>
                <div className="text-xs sm:text-sm text-muted-foreground/80">Active Therapists</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#4ECDC4]/10 hover:border-[#4ECDC4]/30 transition-all duration-300 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 rounded-xl shadow-sm hover:shadow-md">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4ECDC4]/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#4ECDC4]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{totalSessions}</div>
                <div className="text-xs sm:text-sm text-muted-foreground/80">Total Sessions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-[#4ECDC4]/10 hover:border-[#4ECDC4]/30 transition-all duration-300 bg-gradient-to-br from-[#1A2A44]/10 to-background/95 rounded-xl shadow-sm hover:shadow-md">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4ECDC4]/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-[#4ECDC4]" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-foreground">{completedSessions}</div>
                <div className="text-xs sm:text-sm text-muted-foreground/80">Completed Sessions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AdminStats;