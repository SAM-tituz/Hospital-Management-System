"use client";

import type { User } from "@utils/types/user";

import { SidebarProvider } from "@ui/components/ui/sidebar";
import { Toaster } from "@ui/components/ui/sonner";
import { TooltipProvider } from "@ui/components/ui/tooltip";
import type React from "react";
import { AuthProvider } from "./auth-provider";
import { ThemeModeProvider } from "./theme-mode-provider";

export function GlobalProvider({
  user,
  children,
}: {
  user?: User;
  children: React.ReactNode;
}) {
  if (!user) {
    return (
      <ThemeModeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster richColors />
      </ThemeModeProvider>
    );
  }
  
  return (
    <ThemeModeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <AuthProvider user={user}>
            <SidebarProvider>
                {children}
              </SidebarProvider>
            </AuthProvider>
      </TooltipProvider>
      <Toaster richColors />
    </ThemeModeProvider>
  );
}
