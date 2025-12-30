import { SignUpButton } from "@clerk/nextjs";
import { Button } from "../ui/button";
import { CalendarIcon, Headphones, StarIcon } from "lucide-react";
import Image from "next/image";

function Hero() {
  return (
    <section className="relative flex items-center overflow-y-auto pt-16 bg-gradient-to-tl from-[#121113] via-[#4ECDC4/10] to-[#D4A017/10]">
      {/* BACKGROUND GRID LINES */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#D4A017/20_0.5px,transparent_0.5px),linear-gradient(to_bottom,#4ECDC4/10_0.5px,transparent_0.5px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_60%,transparent_120%)] opacity-30 animate-pulse-slow"></div>

      {/* GRADIENT ORBS */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-gradient-to-r from-primary/15 to-primary/5 rounded-full blur-2xl" />

      <div className="relative z-10 w-full px-6 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* LEFT CONTENT */}
            <div className="space-y-10">
              {/* BADGE */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/50 rounded-full border border-primary/20 backdrop-blur-sm animate-pulse-slow">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-primary">
                  AI-Powered Mental Health Support
                </span>
              </div>

              {/* MAIN HEADING */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Your mental
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  wellness
                </span>
                <br />
                <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  supported instantly
                </span>
              </h1>

              {/* SUBTITLE */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl font-medium">
                Chat with our AI for emotional support, book a therapist 24/7, and access
                personalized wellness tips in Swahili and English.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-col sm:flex-row gap-4">
                <SignUpButton mode="modal">
                  <Button size={"lg"}>
                    <Headphones className="mr-2 size-5" />
                    Try voice support
                  </Button>
                </SignUpButton>

                <SignUpButton mode="modal">
                  <Button size={"lg"} variant={"outline"}>
                    <CalendarIcon className="mr-2 size-5" />
                    Book therapist
                  </Button>
                </SignUpButton>
              </div>

              {/* USER TESTIMONIALS */}
              <div className="pt-8">
                <div className="flex items-center gap-6">
                  {/* USER AVATARS */}
                  <div className="flex -space-x-3">
                    {[
                      
                      "/person2.png",
                      "/client5.png",
                      "/woman1.png",
                      "/person1.png",
                    ].map((src, index) => (
                      <Image
                        key={index}
                        src={src}
                        alt={`User ${index + 1}`}
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-full object-cover ring-4 ring-background"
                      />
                    ))}
                  </div>

                  {/* RATING AND STATS */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <StarIcon
                            key={star}
                            className="h-4 w-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="text-sm font-bold text-foreground">4.9/5</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Trusted by{" "}
                      <span className="font-semibold text-foreground">1,200+ users</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT - HERO IMAGE */}
            <div className="relative lg:pl-8 flex justify-center">
              {/* GRADIENT ORBS */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl rotate-45 blur-xl"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-24 bg-gradient-to-br from-primary/15 to-primary/5 rounded-full blur-2xl"></div>

              {/* HERO IMAGE (Balanced height) */}
                 <div className="relative w-full max-w-lg rounded-2xl overflow-hidden flex justify-center border-border/50 hover:border-primary/30">
                  <Image
                  src="/hero1.png"
                 alt="MindCare AI Support"
                 width={832}
                height={1248}
                 className="max-h-[500px] w-auto object-contain brightness-90 contrast-95"
                  priority
                 />
                  <div className="absolute inset-0 bg-black/20"></div>
                </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
