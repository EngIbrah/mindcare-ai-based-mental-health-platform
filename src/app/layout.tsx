import { Poppins } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import UserSync from "@/components/UserSync";
import TanStackProvider from "@/components/providers/TanStackProvider";
import { Toaster } from "sonner";
import { dark } from "@clerk/themes";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"], // Supports Swahili
  weight: ["400", "500", "600", "700"], // Covers regular, medium, semi-bold, bold
});

export const metadata: Metadata = {
  title: "MindCare - AI Mental Health Support for Tanzania",
  description:
    "Get instant mental health support in Swahili and English with our AI assistant. Book therapists 24/7.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <TanStackProvider>
      <ClerkProvider
        appearance={{
        baseTheme: dark, //  ensures good contrast defaults for dark UI
         variables: {
         colorPrimary: "#4ECDC4",          // Teal
         colorBackground: "#121113",       // Your dark background
         colorText: "#E0E7FF",             // Light text
         colorTextSecondary: "#A3A3A3",    // Muted text
         colorInputBackground: "#1E1E1E",  // Dark input
         borderRadius: "0.75rem",          // Rounded corners
        fontSize: "1rem",                 // Consistent text size
        },
        }}
      >
        <html lang="en">
          <body className={`${poppins.variable} antialiased dark`}>
            {/* <UserSync /> */}
            <Toaster />
            {children}
          </body>
        </html>
      </ClerkProvider>
    </TanStackProvider>
  );
}