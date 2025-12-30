import { SignInButton, SignUpButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { Brain } from "lucide-react";
import { FaBrain } from "react-icons/fa"; // Example icon, install react-icons if using

function Header() {
  return (
    <nav className="fixed top-0 right-0 left-0 z-50 px-6 py-2 border-b border-border/50 bg-background/80 backdrop-blur-md h-16">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          {/* <Image src="/mindCare-logo.png" alt="MindEase Logo" width={32} height={32} className="w-11" /> */}
          <span className="font-semibold text-xl tracking-wide text-primary flex items-center gap-2 bg-gradient-to-r from-primary/80 to-secondary/50 rounded-full px-3 py-1 transition-all duration-300 group-hover:shadow-md">
            MindCare
            <Brain
              className="text-white transition-all duration-300 group-hover:scale-110"
              size={24}
              strokeWidth={1.5}
            />
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-helps" className="text-muted-foreground hover:text-foreground">
            How it Helps
          </a>
          <a href="#plans" className="text-muted-foreground hover:text-foreground">
            Plans
          </a>
          <a href="#about" className="text-muted-foreground hover:text-foreground">
            About Us
          </a>
        </div>

        <div className="flex items-center gap-3">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm" className="hover:scale-105 transition-transform">
              Login
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="sm" className="bg-primary text-primary-foreground hover:scale-105 transition-transform">
              Sign Up
            </Button>
          </SignUpButton>
        </div>
      </div>
    </nav>
  );
}

export default Header;