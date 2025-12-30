"use client";

import AdminStats from "@/components/admin/AdminStats";
import TherapistsManagement from "@/components/admin/TherapistsManagemen"
import RecentSessions from "@/components/admin/RecentSessions";
import Navbar from "@/components/Navbar";
import { useGetAppointments } from "@/hooks/use-appointment";
import { useGetDoctors } from "@/hooks/use-doctors";
import { useUser } from "@clerk/nextjs";
import { SettingsIcon } from "lucide-react";

function AdminDashboardClient() {
  const { user } = useUser();
  const { data: therapists = [], isLoading: therapistsLoading } = useGetDoctors();
  const { data: sessions = [], isLoading: sessionsLoading } = useGetAppointments();

  // Calculate stats from real data
  const stats = {
    totalTherapists: therapists.length,
    activeTherapists: therapists.filter((doc) => doc.isActive).length,
    totalSessions: sessions.length,
    completedSessions: sessions.filter((app) => app.status === "COMPLETED").length,
  };

  if (therapistsLoading || sessionsLoading) return <LoadingUI />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A2A44]/5 to-background">
      <Navbar />

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pt-20 sm:pt-24 lg:pt-28">
        {/* ADMIN WELCOME SECTION */}
        <div className="mb-8 sm:mb-12 flex flex-col sm:flex-row items-center justify-between bg-[#4ECDC4]/10 rounded-2xl p-4 sm:p-6 border border-[#4ECDC4]/20 shadow-sm">
          <div className="space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-2 sm:px-3 py-1 bg-[#4ECDC4]/20 rounded-full border border-[#4ECDC4]/30">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#4ECDC4] rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium text-[#4ECDC4]">
                Admin Dashboard
              </span>
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2 text-foreground">
                Welcome back, {user?.firstName || "Admin"}!
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground/80">
                Manage therapists, oversee sessions, and monitor your mental health practice performance.
              </p>
            </div>
          </div>

          <div className="hidden sm:block mt-4 sm:mt-0">
            <div className="w-24 sm:w-32 h-24 sm:h-32 bg-[#4ECDC4]/20 rounded-lg sm:rounded-xl flex items-center justify-center">
              <SettingsIcon className="w-12 sm:w-16 h-12 sm:h-16 text-[#4ECDC4]" />
            </div>
          </div>
        </div>

        <AdminStats
          totalTherapists={stats.totalTherapists}
          activeTherapists={stats.activeTherapists}
          totalSessions={stats.totalSessions}
          completedSessions={stats.completedSessions}
        />

        <TherapistsManagement />

        <RecentSessions />
      </div>
    </div>
  );
}

export default AdminDashboardClient;

function LoadingUI() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A2A44]/5 to-background">
      <Navbar />
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pt-20 sm:pt-24 lg:pt-28">
        <div className="flex items-center justify-center h-64 sm:h-96">
          <div className="text-center">
            <div className="w-12 sm:w-16 h-12 sm:h-16 border-4 border-[#4ECDC4] border-t-transparent rounded-full animate-spin mx-auto mb-2 sm:mb-4" />
            <p className="text-sm sm:text-base text-muted-foreground/80">Loading dashboard...</p>
          </div>
        </div>
      </div>
    </div>
  );
}