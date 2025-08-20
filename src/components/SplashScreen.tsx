import { useEffect, useState } from "react";
import MiftahLogo from "@/assets/miftah_logo.png";

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    // Auto-hide splash screen after 2 seconds
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center">
        <img 
          src={MiftahLogo} 
          alt="Miftah Lifestyle" 
          className="w-[300px] h-auto"
        />
        <p className="mt-6 text-lg text-muted-foreground italic">Live Life Limitlessly</p>
      </div>
    </div>
  );
}