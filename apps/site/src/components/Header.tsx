"use client";

import { LogOut, Bell } from "lucide-react";
import { Button } from "@ui/components/ui/button";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {

  const pathname = usePathname();
const [currentDate, setCurrentDate] = useState(""); // <--- Start empty

  // Calculate date ONLY on the client
  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);
  // Simple logic to generate breadcrumb title
  const getPageTitle = () => {
    if (pathname === "/") return "Dashboard";
    if (pathname.includes("/consult")) return "Patient Consultation";
    if (pathname.includes("/history")) return "My Patient History";
    return "Overview";
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-6 backdrop-blur-md">
      
      {/* Left: Breadcrumbs / Title */}
      <div className="flex flex-col">
        <h1 className="text-lg font-semibold text-foreground font-sans">
          {getPageTitle()}
        </h1>
        <p className="text-xs text-muted-foreground">
          {currentDate} 
        </p>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Bell className="h-5 w-5" />
        </Button>
        
        <div className="h-6 w-px bg-border mx-1"></div> {/* Vertical Divider */}

        <Button 
          variant="ghost" 
          className="text-red-600 hover:bg-red-50 hover:text-red-700 gap-2"
          onClick={() => console.log("Logout Clicked")}
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}