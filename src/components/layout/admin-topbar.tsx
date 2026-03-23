"use client";

import { usePathname } from "next/navigation";
import { Bell, Search, LogOut, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
  Avatar, AvatarFallback,
} from "@/components/ui/index";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuthStore } from "@/store/auth";
import { getInitials } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const routeLabels: Record<string, string> = {
  "/admin/dashboard": "Tableau de bord",
  "/admin/annees": "Années académiques",
  "/admin/filieres": "Filières",
  "/admin/matieres": "Matières & UE",
  "/admin/etudiants": "Étudiants",
  "/admin/sessions": "Sessions d'examen",
  "/admin/import": "Import des résultats",
  "/admin/pv": "PV de délibération",
  "/admin/portail": "Portail public",
  "/admin/rapports": "Rapports & exports",
  "/admin/templates": "Templates documents",
  "/admin/notifications": "Notifications",
  "/admin/admins": "Équipe admin",
  "/admin/api-keys": "API & Webhooks",
  "/admin/abonnement": "Abonnement",
  "/admin/support": "Support",
  "/admin/parametres": "Paramètres",
  "/admin/archives": "Archives",
};

export function AdminTopbar() {
  const pathname = usePathname();
  const { admin, clearAuth } = useAuthStore();
  const router = useRouter();
  const supabase = createClient();

  const currentLabel = routeLabels[pathname] ?? "Dashboard";

  const handleLogout = async () => {
    await supabase.auth.signOut();
    clearAuth();
    toast.success("Déconnexion réussie");
    router.push("/login");
  };

  return (
    <header className="h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center px-4 gap-4 flex-shrink-0 z-10">
      {/* Breadcrumb */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{currentLabel}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <Search className="h-4 w-4" />
        </Button>

        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 gap-2 pl-2 pr-3">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-[10px]">
                  {admin ? getInitials(admin.full_name) : "AD"}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium hidden sm:block">
                {admin?.full_name.split(" ")[0] ?? "Admin"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <p className="font-medium text-foreground">{admin?.full_name}</p>
              <p className="text-xs text-muted-foreground">{admin?.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/admin/parametres")}>
              <User className="h-4 w-4" />
              Mon profil
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/admin/parametres")}>
              <Settings className="h-4 w-4" />
              Paramètres
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4" />
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
