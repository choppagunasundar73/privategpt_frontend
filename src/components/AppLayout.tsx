import { useState } from "react";
import { SidebarProvider, useSidebar } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { SplashScreen } from "./SplashScreen";

interface AppLayoutProps {
  children: React.ReactNode;
}

function AppLayoutContent({ children }: AppLayoutProps) {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  
  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <div className="flex-1 flex flex-col">
        <div className={`fixed top-0 z-50 transition-all duration-200 ${isCollapsed ? "left-16" : "left-64"} right-0`}>
          <AppHeader />
        </div>
        <main className={`flex-1 overflow-hidden mt-16 transition-all duration-200 ${isCollapsed ? "ml-16" : "ml-64"}`}>
          {children}
        </main>
      </div>
    </div>
  );
}

export function AppLayout({ children }: AppLayoutProps) {
  const [showSplash, setShowSplash] = useState(true);
  
  return (
    <SidebarProvider>
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : null}
      <AppLayoutContent children={children} />
    </SidebarProvider>
  );
}