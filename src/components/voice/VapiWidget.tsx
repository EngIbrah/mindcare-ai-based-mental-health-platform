"use client";

import { vapi } from "@/lib/vapi";
import { useUser } from "@clerk/nextjs";
import { useEffect, useRef, useState } from "react";
import { Card } from "../ui/card";
import Image from "next/image";
import { Button } from "../ui/button";
import { MicIcon, Brain } from "lucide-react";


function VapiWidget() {
  const [callActive, setCallActive] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [callEnded, setCallEnded] = useState(false);

  const { user, isLoaded } = useUser();
  const messageContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll for messages
  useEffect(() => {
    if (messageContainerRef.current) {
      messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Setup event listeners for VAPI
  useEffect(() => {
    const handleCallStart = () => {
      console.log("Call started");
      setConnecting(false);
      setCallActive(true);
      setCallEnded(false);
    };

    const handleCallEnd = () => {
      console.log("Call ended");
      setCallActive(false);
      setConnecting(false);
      setIsSpeaking(false);
      setCallEnded(true);
    };

    const handleSpeechStart = () => {
      console.log("AI started Speaking");
      setIsSpeaking(true);
    };

    const handleSpeechEnd = () => {
      console.log("AI stopped Speaking");
      setIsSpeaking(false);
    };

    const handleMessage = (message: any) => {
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { content: message.transcript, role: message.role };
        setMessages((prev) => [...prev, newMessage]);
      }
    };

    const handleError = (error: any) => {
      console.log("Vapi Error", error);
      setConnecting(false);
      setCallActive(false);
    };

    vapi
      .on("call-start", handleCallStart)
      .on("call-end", handleCallEnd)
      .on("speech-start", handleSpeechStart)
      .on("speech-end", handleSpeechEnd)
      .on("message", handleMessage)
      .on("error", handleError);

    return () => {
      vapi
        .off("call-start", handleCallStart)
        .off("call-end", handleCallEnd)
        .off("speech-start", handleSpeechStart)
        .off("speech-end", handleSpeechEnd)
        .off("message", handleMessage)
        .off("error", handleError);
    };
  }, []);

  const toggleCall = async () => {
    if (callActive) vapi.stop();
    else {
      try {
        setConnecting(true);
        setMessages([]);
        setCallEnded(false);

        await vapi.start(process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID);
      } catch (error) {
        console.log("Failed to start call", error);
        setConnecting(false);
      }
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center pb-20">
      {/* TITLE AND CONTROLS IN A HERO-LIKE ARRANGEMENT */}
      <div className="w-full text-center mb-8 relative">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-mono text-foreground mb-4">
          <span>Talk to Your </span>
          <span className="text-[#4ECDC4] uppercase">AI Therapy Assistant</span>
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground/80 mb-6">
          Have a voice conversation with our AI for mental health support and guidance
        </p>
        <div className="flex justify-center gap-4">
          <Button
            className={`w-40 sm:w-48 text-lg sm:text-xl rounded-2xl ${
              callActive
                ? "bg-red-500 hover:bg-red-700"
                : callEnded
                ? "bg-gray-500 hover:bg-gray-700"
                : "bg-[#4ECDC4] hover:bg-[#4ECDC4]/90"
            } text-white relative transition-all duration-300`}
            onClick={toggleCall}
            disabled={connecting || callEnded}
          >
            {connecting && (
              <span className="absolute inset-0 rounded-2xl animate-ping bg-[#4ECDC4]/50 opacity-75" />
            )}
            <span>
              {callActive
                ? "End Call"
                : connecting
                ? "Connecting..."
                : callEnded
                ? "Call Ended"
                : "Start Call"}
            </span>
          </Button>
        </div>
        <div className="absolute -top-4 sm:-top-8 right-4 sm:right-8 w-16 sm:w-20 h-16 sm:h-20 bg-[#4ECDC4]/20 rounded-full flex items-center justify-center animate-float">
          <MicIcon className="w-8 sm:w-10 h-8 sm:h-10 text-[#4ECDC4]" />
        </div>
      </div>

      {/* CREATIVE GRID ARRANGEMENT FOR CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* AI ASSISTANT CARD (LEFT/RIGHT ON LARGER SCREENS) */}
        <Card className="bg-[#4ECDC4]/10 backdrop-blur-sm border border-[#4ECDC4]/20 rounded-xl p-4 sm:p-6 relative overflow-hidden shadow-md">
          <div className="flex flex-col items-center justify-center h-64 sm:h-72 relative">
            {/* Voice Wave Animation */}
            <div
              className={`absolute inset-0 ${
                isSpeaking ? "opacity-30" : "opacity-0"
              } transition-opacity duration-300`}
            >
              <div className="absolute inset-0 flex justify-center items-center">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`mx-0.5 sm:mx-1 h-12 sm:h-16 w-0.5 sm:w-1 bg-[#4ECDC4] rounded-full ${
                      isSpeaking ? "animate-sound-wave" : ""
                    }`}
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      height: isSpeaking ? `${Math.random() * 50 + 30}%` : "10%",
                    }}
                  />
                ))}
              </div>
            </div>

           
 {/* AI Logo */}
<div className="relative w-24 sm:w-28 h-24 sm:h-28 mb-4">
  <div className="absolute inset-0 bg-[#4ECDC4]/20 opacity-50 rounded-full blur-md animate-pulse" />
  <div className="relative w-full h-full rounded-full bg-[#1A2A44]/10 flex items-center justify-center border border-[#4ECDC4]/30">
    <Brain
      className="w-16 sm:w-20 h-16 sm:h-20 text-[#4ECDC4] animate-pulse-slow"
      strokeWidth={1.5}
    />
  </div>
</div>

            <h2 className="text-lg sm:text-xl font-bold text-foreground">MindCare AI</h2>
            <p className="text-sm text-muted-foreground/80 mt-1">Therapy Assistant</p>

            {/* Speaking Indicator */}
            <div
              className={`mt-2 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded-full bg-[#4ECDC4]/10 border ${
                isSpeaking ? "border-[#4ECDC4]" : "border-[#4ECDC4]/30"
              }`}
            >
              <div
                className={`w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full ${
                  isSpeaking ? "bg-[#4ECDC4] animate-pulse" : "bg-muted-foreground/50"
                }`}
              />
              <span className="text-xs sm:text-sm text-muted-foreground/80">
                {isSpeaking
                  ? "Speaking..."
                  : callActive
                  ? "Listening..."
                  : callEnded
                  ? "Call ended"
                  : "Waiting..."}
              </span>
            </div>
          </div>
        </Card>

        {/* USER CARD (RIGHT/LEFT ON LARGER SCREENS) */}
        <Card className="bg-[#1A2A44]/10 backdrop-blur-sm border border-[#4ECDC4]/20 rounded-xl p-4 sm:p-6 relative overflow-hidden shadow-md">
          <div className="flex flex-col items-center justify-center h-64 sm:h-72 relative">
            {/* User Image */}
            <div className="relative w-24 sm:w-28 h-24 sm:h-28 mb-4">
              <Image
                src={user?.imageUrl!}
                alt="User"
                width={96}
                height={96}
                className="w-full h-full object-cover rounded-full border-2 border-[#4ECDC4]/20"
              />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-foreground">You</h2>
            <p className="text-sm text-muted-foreground/80 mt-1">
              {user ? (user.firstName + " " + (user.lastName || "")).trim() : "Guest"}
            </p>

            {/* User Ready Text */}
            <div className="mt-2 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 rounded-full bg-[#4ECDC4]/10 border border-[#4ECDC4]/30">
              <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-muted-foreground/50" />
              <span className="text-xs sm:text-sm text-muted-foreground/80">Ready</span>
            </div>
          </div>
        </Card>
      </div>

      {/* MESSAGE CONTAINER WITH UNIQUE PLACEMENT */}
      {messages.length > 0 && (
        <div
          ref={messageContainerRef}
          className="w-full bg-[#1A2A44]/10 backdrop-blur-sm border border-[#4ECDC4]/20 rounded-xl p-4 sm:p-6 mt-6 h-48 sm:h-64 overflow-y-auto transition-all duration-300 scroll-smooth shadow-md"
        >
          <div className="space-y-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message-item animate-in fade-in duration-300 ${
                  msg.role === "assistant" ? "bg-[#4ECDC4]/10" : "bg-[#D4A017]/10"
                } p-2 sm:p-3 rounded-lg`}
              >
                <div className="font-semibold text-xs sm:text-sm text-muted-foreground/80 mb-1">
                  {msg.role === "assistant" ? "MindCare AI" : "You"}:
                </div>
                <p className="text-foreground text-sm sm:text-base">{msg.content}</p>
              </div>
            ))}

            {callEnded && (
              <div className="message-item animate-in fade-in duration-300 bg-[#4ECDC4]/10 p-2 sm:p-3 rounded-lg">
                <div className="font-semibold text-xs sm:text-sm text-[#4ECDC4] mb-1">System:</div>
                <p className="text-foreground text-sm sm:text-base">
                  Call ended. Thank you for using MindCare AI!
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Ensure animations are defined in your global CSS
// @keyframes sound-wave {
//   0%, 100% { transform: scaleY(0.3); }
//   50% { transform: scaleY(1); }
// }
// .animate-sound-wave { animation: sound-wave 1.2s infinite ease-in-out; }
// @keyframes float {
//   0%, 100% { transform: translateY(0); }
//   50% { transform: translateY(-10px); }
// }
// .animate-float { animation: float 3s infinite ease-in-out; }
// @keyframes ping {
//   75%, 100% { transform: scale(2); opacity: 0; }
// }
// .animate-ping { animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite; }
// @keyframes pulse {
//   0%, 100% { opacity: 0.5; }
//   50% { opacity: 1; }
// }
// .animate-pulse { animation: pulse 1.5s infinite; }

export default VapiWidget;