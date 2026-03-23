"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, GraduationCap, BookOpen, Users, CalendarDays,
  Upload, FileText, Globe, BarChart3, FileType, Bell, ShieldCheck,
  Key, CreditCard, HelpCircle, Settings, Archive, ChevronLeft,
  ChevronRight, Building2, BookMarked,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/index";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuthStore } from "@/store/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/index";
import { getInitials } from "@/lib/utils";

const navGroups = [
  {
    label: "Vue d'ensemble",
    items: [
      { href: "/admin/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    ],
  },
  {
    label: "Configuration",
    items: [
      { href: "/admin/annees", label: "Années académiques", icon: CalendarDays },
      { href: "/admin/filieres", label: "Filières", icon: GraduationCap },
      { href: "/admin/matieres", label: "Matières & UE", icon: BookOpen },
    ],
  },
  {
    label: "Gestion",
    items: [
      { href: "/admin/etudiants", label: "Étudiants", icon: Users },
      { href: "/admin/sessions", label: "Sessions d'examen", icon: CalendarDays },
      { href: "/admin/import", label: "Import des résultats", icon: Upload },
    ],
  },
  {
    label: "Publication",
    items: [
      { href: "/admin/pv", label: "PV de délibération", icon: FileText },
      { href: "/admin/portail", label: "Portail public", icon: Globe },
      { href: "/admin/notifications", label: "Notifications", icon: Bell },
    ],
  },
  {
    label: "Rapports",
    items: [
      { href: "/admin/rapports", label: "Rapports & exports", icon: BarChart3 },
      { href: "/admin/templates", label: "Templates docs", icon: FileType },
      { href: "/admin/archives", label: "Archives", icon: Archive },
    ],
  },
  {
    label: "Administration",
    items: [
      { href: "/admin/admins", label: "Équipe admin", icon: ShieldCheck },
      { href: "/admin/api-keys", label: "API & Webhooks", icon: Key },
      { href: "/admin/abonnement", label: "Abonnement", icon: CreditCard },
      { href: "/admin/support", label: "Support", icon: HelpCircle },
      { href: "/admin/parametres", label: "Paramètres", icon: Settings },
    ],
  },
];

interface AdminSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function AdminSidebar({ collapsed, onToggle }: AdminSidebarProps) {
  const pathname = usePathname();
  const { university, admin } = useAuthStore();

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo + collapse toggle */}
      <div className="flex items-center justify-between px-4 h-14 border-b border-sidebar-border flex-shrink-0">
        {!collapsed && (
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <BookMarked className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            <span className="font-display font-bold text-sidebar-primary text-base">
              Academia<span className="text-sidebar-accent-foreground font-normal">Pro</span>
            </span>
          </Link>
        )}
        {collapsed && (
          <div className="h-7 w-7 rounded-lg bg-sidebar-primary flex items-center justify-center mx-auto">
            <BookMarked className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ml-auto"
          onClick={onToggle}
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* University info */}
      {!collapsed && university && (
        <div className="px-3 py-3 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-sidebar-accent/50">
            <div className="h-8 w-8 rounded-lg bg-sidebar-primary/20 flex items-center justify-center flex-shrink-0">
              <Building2 className="h-4 w-4 text-sidebar-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-sidebar-accent-foreground truncate">
                {university.name}
              </p>
              <p className="text-[10px] text-sidebar-foreground/60 capitalize">{university.plan}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-none py-3 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-[10px] font-semibold text-sidebar-foreground/40 uppercase tracking-widest px-3 mb-1.5">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 relative",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        collapsed && "justify-center px-2"
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-sidebar-primary rounded-r-full" />
                      )}
                      <item.icon className={cn("h-4 w-4 flex-shrink-0", isActive ? "text-sidebar-primary" : "")} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom — user + theme */}
      <div className="px-2 pb-3 border-t border-sidebar-border pt-3 space-y-2 flex-shrink-0">
        <ThemeToggle />
        {!collapsed && admin && (
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg hover:bg-sidebar-accent/50 cursor-pointer transition-colors">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-[10px] bg-sidebar-primary/20 text-sidebar-primary">
                {getInitials(admin.full_name)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-sidebar-accent-foreground truncate">{admin.full_name}</p>
              <p className="text-[10px] text-sidebar-foreground/50 truncate">{admin.role}</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
