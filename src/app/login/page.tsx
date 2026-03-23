"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/index";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BookMarked, Mail, Lock, Eye, EyeOff, ArrowLeft, Shield } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        toast.error("Identifiants incorrects. Vérifiez votre email et mot de passe.");
        setLoading(false);
        return;
      }

      // Check user role from metadata or profiles table
      const userRole = data.user?.user_metadata?.role ?? "university_admin";

      if (userRole === "saas_admin") {
        router.push("/superadmin/dashboard");
      } else {
        router.push("/admin/dashboard");
      }

      toast.success("Connexion réussie !");
    } catch {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left — form */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
            <ArrowLeft className="h-4 w-4" />
            Retour au site
          </Link>
          <ThemeToggle />
        </div>

        {/* Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-8">
              <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
                <BookMarked className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-display font-bold text-lg leading-none">
                  Academia<span className="text-primary">Pro</span>
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Espace administration</p>
              </div>
            </div>

            <h1 className="font-display font-bold text-2xl mb-1">Connexion</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Accédez à votre tableau de bord université
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="email">Adresse email</Label>
                <div className="relative mt-1.5">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@universite.bj"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="pl-9"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <Label htmlFor="password">Mot de passe</Label>
                  <a href="#" className="text-xs text-primary hover:underline">
                    Mot de passe oublié ?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="pl-9 pr-10"
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" loading={loading} disabled={!email || !password}>
                Se connecter
              </Button>
            </form>

            {/* Demo credentials */}
            <div className="mt-6 p-4 rounded-xl border border-border bg-muted/30 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Comptes de démonstration</p>
              {[
                { role: "Admin Université", email: "admin@demo.academiapro.com", pwd: "demo1234" },
                { role: "Super Admin SaaS", email: "superadmin@academiapro.com", pwd: "admin1234" },
              ].map(d => (
                <button
                  key={d.role}
                  type="button"
                  className="w-full text-left p-2.5 rounded-lg hover:bg-background border border-transparent hover:border-border transition-all"
                  onClick={() => { setEmail(d.email); setPassword(d.pwd); }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium">{d.role}</p>
                    <Badge variant="outline" className="text-[10px]">Cliquer pour remplir</Badge>
                  </div>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5">{d.email}</p>
                </button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center mt-6">
              Votre université n'est pas encore inscrite ?{" "}
              <a href="mailto:contact@academiapro.com" className="text-primary hover:underline">
                Contactez-nous
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right — illustration (hidden on mobile) */}
      <div className="hidden lg:flex flex-1 bg-sidebar items-center justify-center p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
        <div className="absolute top-10 right-10 h-40 w-40 rounded-full bg-sidebar-primary/10 blur-3xl" />
        <div className="absolute bottom-10 left-10 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative text-center max-w-sm">
          <div className="h-20 w-20 rounded-3xl bg-sidebar-primary/20 border border-sidebar-primary/30 flex items-center justify-center mx-auto mb-6">
            <Shield className="h-10 w-10 text-sidebar-primary" />
          </div>
          <h2 className="font-display font-bold text-2xl text-sidebar-accent-foreground mb-3">
            Plateforme sécurisée
          </h2>
          <p className="text-sm text-sidebar-foreground/70 leading-relaxed mb-8">
            Vos données sont chiffrées et isolées. Chaque université accède uniquement à ses propres informations grâce à notre système de sécurité multicouche.
          </p>

          <div className="space-y-3 text-left">
            {[
              "Authentification sécurisée (JWT)",
              "Isolation des données par université",
              "Audit trail de toutes les actions",
              "Documents certifiés QR code",
            ].map(item => (
              <div key={item} className="flex items-center gap-2.5 text-sm text-sidebar-foreground/80">
                <div className="h-5 w-5 rounded-full bg-sidebar-primary/20 flex items-center justify-center flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-sidebar-primary" />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
