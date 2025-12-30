import { useGetAppointments, useUpdateAppointmentStatus } from "@/hooks/use-appointment";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Calendar } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";

function RecentSessions() {
  const { data: sessions = [] } = useGetAppointments();
  const updateAppointmentMutation = useUpdateAppointmentStatus();

  const handleToggleSessionStatus = (appointmentId: string) => {
    const session = sessions.find((apt) => apt.id === appointmentId);
    const newStatus = session?.status === "CONFIRMED" ? "COMPLETED" : "CONFIRMED";
    updateAppointmentMutation.mutate({ id: appointmentId, status: newStatus });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return (
          <Badge
            className="bg-secondary text-blue-800 border-transparent hover:bg-blue-100"
          >
            Confirmed
          </Badge>
        );
      case "COMPLETED":
        return (
          <Badge
            className="bg-green-800 text-green-100 border-transparent hover:bg-green-100"
          >
            Completed
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Card className="bg-gradient-to-br from-[#1A2A44]/10 to-background/95 border-[#4ECDC4]/20 rounded-xl shadow-sm">
      <CardHeader className="p-4 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold text-[#4ECDC4]">
          <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
          Recent Sessions
        </CardTitle>
        <CardDescription className="text-sm sm:text-base text-muted-foreground/80">
          Monitor and manage all patient therapy sessions
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 sm:p-6">
        <div className="rounded-xl border border-[#4ECDC4]/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-sm sm:text-base">Patient</TableHead>
                <TableHead className="text-sm sm:text-base">Therapist</TableHead>
                <TableHead className="text-sm sm:text-base">Date & Time</TableHead>
                <TableHead className="text-sm sm:text-base">Reason</TableHead>
                <TableHead className="text-sm sm:text-base">Status</TableHead>
                <TableHead className="text-right text-sm sm:text-base">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id} className="hover:bg-[#4ECDC4]/5 transition-colors duration-300">
                  <TableCell>
                    <div>
                      <div className="font-medium text-sm sm:text-base">{session.patientName}</div>
                      <div className="text-xs sm:text-sm text-muted-foreground/80">
                        {session.patientEmail}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-sm sm:text-base">
                    {session.doctorName}
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-sm sm:text-base">
                        {new Date(session.date).toLocaleDateString()}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground/80">{session.time}</div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm sm:text-base">{session.reason}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleSessionStatus(session.id)}
                      className="h-7 sm:h-8 px-2 sm:px-3 text-xs sm:text-sm"
                    >
                      {getStatusBadge(session.status)}
                    </Button>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="text-xs sm:text-sm text-muted-foreground/80">
                      Click status to toggle
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentSessions;