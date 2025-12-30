"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { Brain, CalendarIcon, CrownIcon, HomeIcon, MicIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Navbar() {
  const { user } = useUser();
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-2 border-b border-[#4ECDC4]/20 bg-gradient-to-br from-[#1A2A44]/10 via-background/90 to-background/80 backdrop-blur-md h-16 sm:h-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        {/* LEFT SECTION - Logo and Navigation */}
        <div className="flex items-center gap-6 sm:gap-8">
          <Link href="/dashboard" className="group">
            <span className="font-semibold text-xl tracking-wide text-primary flex items-center gap-2 bg-gradient-to-r from-primary/80 to-secondary/50 rounded-full px-3 py-1 transition-all duration-300 group-hover:shadow-md">
              MindCare
              <Brain
                className="text-white transition-all duration-300 group-hover:scale-110"
                size={24}
                strokeWidth={1.5}
              />
            </span>
          </Link>

          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/dashboard"
              className={`flex items-center gap-2 transition-colors ${
                pathname === "/dashboard"
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <HomeIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline text-sm sm:text-base">Dashboard</span>
            </Link>

            <Link
              href="/appointments"
              className={`flex items-center gap-2 transition-colors ${
                pathname === "/appointments" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <CalendarIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline text-sm sm:text-base">Sessions</span>
            </Link>

            <Link
              href="/voice"
              className={`flex items-center gap-2 transition-colors ${
                pathname === "/voice" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MicIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline text-sm sm:text-base">Voice</span>
            </Link>

            <Link
              href="/pro"
              className={`flex items-center gap-2 transition-colors ${
                pathname === "/pro" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <CrownIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="hidden sm:inline text-sm sm:text-base">Pro</span>
            </Link>
          </div>
        </div>

        {/* RIGHT SECTION - User Info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-foreground">
                {user?.firstName} {user?.lastName || ""}
              </span>
              <span className="text-xs text-muted-foreground truncate max-w-[120px] sm:max-w-[150px]">
                {user?.emailAddresses?.[0]?.emailAddress}
              </span>
            </div>
            <UserButton afterSignOutUrl="/dashboard" />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;