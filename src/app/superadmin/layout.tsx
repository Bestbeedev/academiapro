"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Building2, CreditCard, Users, TrendingUp,
  MessageSquare, Shield, BarChart3, Server, FlaskConical,
  HelpCircle, Activity, ClipboardList, UserCog, Settings,
  ChevronLeft, ChevronRight, BookMarked, LogOut, Zap,
} from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/index";

const NAV = [
  { href: "/superadmin/dashboard", label: "Vue globale", icon: LayoutDashboard, group: "Tableau de bord" },
  { href: "/superadmin/universities", label: "Universités", icon: Building2, group: "Tenants" },
  { href: "/superadmin/onboarding", label: "Onboarding", icon: Zap, group: "Tenants" },
  { href: "/superadmin/plans", label: "Plans & limites", icon: CreditCard, group: "Business" },
  { href: "/superadmin/billing", label: "Facturation", icon: CreditCard, group: "Business" },
  { href: "/superadmin/stats", label: "Statistiques", icon: BarChart3, group: "Business" },
  { href: "/superadmin/communications", label: "Communications", icon: MessageSquare, group: "Engagement" },
  { href: "/superadmin/support", label: "Support tickets", icon: HelpCircle, group: "Engagement" },
  { href: "/superadmin/security", label: "Sécurité & RGPD", icon: Shield, group: "Plateforme" },
  { href: "/superadmin/monitoring", label: "Monitoring", icon: Activity, group: "Plateforme" },
  { href: "/superadmin/audit", label: "Audit trail", icon: ClipboardList, group: "Plateforme" },
  { href: "/superadmin/infrastructure", label: "Infrastructure", icon: Server, group: "Plateforme" },
  { href: "/superadmin/sandbox", label: "Sandbox", icon: FlaskConical, group: "Plateforme" },
  { href: "/superadmin/team", label: "Équipe SaaS", icon: UserCog, group: "Compte" },
  { href: "/superadmin/settings", label: "Paramètres globaux", icon: Settings, group: "Compte" },
];

const groups = [...new Set(NAV.map(n => n.group))];

function SuperAdminSidebar({ collapsed, onToggle }: { collapsed: boolean; onToggle: () => void }) {
  const pathname = usePathname();
  return (
    <aside className={cn("flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300", collapsed ? "w-16" : "w-60")}>
      <div className="flex items-center justify-between px-4 h-14 border-b border-sidebar-border flex-shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <BookMarked className="h-4 w-4 text-sidebar-primary-foreground" />
            </div>
            <div>
              <span className="font-display font-bold text-sidebar-primary text-sm">AcademiaPro</span>
              <span className="text-[9px] text-warning font-semibold block -mt-0.5 uppercase tracking-wider">Super Admin</span>
            </div>
          </div>
        )}
        {collapsed && <div className="h-7 w-7 rounded-lg bg-sidebar-primary flex items-center justify-center mx-auto"><BookMarked className="h-4 w-4 text-sidebar-primary-foreground" /></div>}
        <Button variant="ghost" size="icon-sm" className="text-sidebar-foreground hover:bg-sidebar-accent ml-auto" onClick={onToggle}>
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto scrollbar-none py-3 px-2 space-y-4">
        {groups.map(group => {
          const items = NAV.filter(n => n.group === group);
          return (
            <div key={group}>
              {!collapsed && <p className="text-[10px] font-semibold text-sidebar-foreground/40 uppercase tracking-widest px-3 mb-1">{group}</p>}
              <ul className="space-y-0.5">
                {items.map(item => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link href={item.href} className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all relative",
                        isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        collapsed && "justify-center px-2"
                      )} title={collapsed ? item.label : undefined}>
                        {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-sidebar-primary rounded-r-full" />}
                        <item.icon className={cn("h-4 w-4 flex-shrink-0", isActive && "text-sidebar-primary")} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="px-2 pb-3 border-t border-sidebar-border pt-3 flex items-center gap-2 flex-shrink-0">
        <ThemeToggle />
        {!collapsed && (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Avatar className="h-6 w-6"><AvatarFallback className="text-[9px] bg-sidebar-primary/20 text-sidebar-primary">SA</AvatarFallback></Avatar>
            <p className="text-xs text-sidebar-accent-foreground truncate">Super Admin</p>
          </div>
        )}
      </div>
    </aside>
  );
}

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <SuperAdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-14 border-b border-border bg-background/95 backdrop-blur flex items-center px-6 flex-shrink-0">
          <div className="flex-1" />
          <ThemeToggle />
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
