"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, FileText, History, Download, User, Bell,
  LogOut, BookMarked, Menu, X, ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/index";
import { toast } from "sonner";

const navItems = [
  { href: "/student/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/student/resultats", label: "Mes résultats", icon: FileText },
  { href: "/student/historique", label: "Historique", icon: History },
  { href: "/student/documents", label: "Mes documents", icon: Download },
  { href: "/student/notifications", label: "Notifications", icon: Bell },
  { href: "/student/profil", label: "Mon profil", icon: User },
];

// Mock student + university data
const mockStudent = { name: "ADOMOU Kossi Éric", matricule: "23INF001", filiere: "SIL1", niveau: "Licence 1" };
const mockUniv = { name: "LCS", primaryColor: "#1B4F8A" };

function StudentSidebar({ mobile, onClose }: { mobile?: boolean; onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    toast.success("Déconnexion réussie");
    router.push("/student/login");
  };

  return (
    <aside className={cn(
      "flex flex-col h-full bg-sidebar border-r border-sidebar-border",
      mobile ? "w-72" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: mockUniv.primaryColor }}>
            <BookMarked className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-sidebar-accent-foreground">{mockUniv.name}</p>
            <p className="text-[10px] text-sidebar-foreground/60">Espace Étudiant</p>
          </div>
        </div>
        {mobile && onClose && (
          <Button variant="ghost" size="icon-sm" className="text-sidebar-foreground" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Student info */}
      <div className="px-3 py-3 border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-sidebar-accent/50">
          <Avatar className="h-8 w-8 flex-shrink-0">
            <AvatarFallback className="text-xs bg-sidebar-primary/20 text-sidebar-primary">
              {mockStudent.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-sidebar-accent-foreground truncate">{mockStudent.name}</p>
            <p className="text-[10px] text-sidebar-foreground/60">{mockStudent.matricule} · {mockStudent.filiere}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto scrollbar-none">
        {navItems.map(item => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
              )}
            >
              {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full" style={{ background: mockUniv.primaryColor }} />}
              <item.icon className={cn("h-4 w-4 flex-shrink-0", isActive ? "text-sidebar-primary" : "")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-2 pb-3 pt-2 border-t border-sidebar-border space-y-1 flex-shrink-0">
        <ThemeToggle />
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:text-destructive hover:bg-destructive/10 h-9 px-3 text-sm"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
          Déconnexion
        </Button>
      </div>
    </aside>
  );
}

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <StudentSidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative">
            <StudentSidebar mobile onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile topbar */}
        <header className="md:hidden h-14 border-b border-border flex items-center px-4 gap-3">
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="h-6 w-6 rounded-lg flex items-center justify-center" style={{ background: mockUniv.primaryColor }}>
            <BookMarked className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="font-medium text-sm">Espace Étudiant</span>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
