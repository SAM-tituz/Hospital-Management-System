"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@ui/lib/utils";
import {
  LayoutDashboard,
  Users,
  Settings,
  LogOut,
  Stethoscope,
} from "lucide-react";
import { Button } from "@ui/components/ui/button"; // Assuming standard shadcn button exists
import { Avatar, AvatarFallback, AvatarImage } from "@ui/components/ui/avatar"; // If not installed, use a div placeholder
import { SidebarProvider, Sidebar } from "@ui/components/ui/sidebar";
import React, { useState } from "react";

const navItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My History",
    href: "/history",
    icon: Users,
  },
  {
    title: "Consultation", // Quick link for testing
    href: "/consult/new",
    icon: Stethoscope,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      {/* --- 1. Logo Section --- */}
      <div className="flex h-16 items-center border-b border-sidebar-border px-6">
        <div className="flex items-center gap-2 font-bold text-xl text-sidebar-primary">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-white">
            <Stethoscope className="h-5 w-5" />
          </div>
          <span>Swasthya</span>
        </div>
      </div>

      {/* --- 2. Navigation Links --- */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-4 w-4 transition-colors",
                  isActive
                    ? "text-sidebar-primary"
                    : "text-muted-foreground group-hover:text-sidebar-foreground"
                )}
              />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* --- 3. Doctor Profile Badge (Bottom) --- */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 rounded-lg bg-white/50 p-3 shadow-sm ring-1 ring-black/5">
          <Avatar className="h-9 w-9 border border-sidebar-border">
            <AvatarImage src="/doctor-avatar.png" />
            <AvatarFallback className="bg-sidebar-primary text-white">
              DR
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="truncate text-sm font-semibold text-sidebar-foreground">
              Dr. Sharma
            </span>
            <span className="truncate text-xs text-muted-foreground">
              General Physician
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
