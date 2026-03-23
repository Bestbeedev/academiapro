"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/index";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { BookMarked, Mail, Lock, Eye, EyeOff, ArrowLeft, Shield, UserPlus, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type AuthMode = "login" | "signup" | "forgot";

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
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

      // Fetch user role from user_profiles table
      let userRole = "university_admin";
      try {
        const { data: profile, error: profileError } = await supabase
          .from("user_profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();

        if (profileError) {
          console.log("Profile fetch error (expected on first login):", profileError.message);
        } else {
          userRole = (profile as any)?.role ?? "university_admin";
        }
      } catch (e) {
        console.log("Profile fetch failed, using default role");
      }

      console.log("Redirecting based on role:", userRole);

      // Use window.location for full page reload to ensure session is synced
      if (userRole === "saas_admin") {
        window.location.href = "/superadmin/dashboard";
      } else {
        window.location.href = "/admin/dashboard";
      }

      toast.success("Connexion réussie !");
    } catch {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Starting signup...", { email, fullName });
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role: "university_admin",
          },
        },
      });

      console.log("Signup response:", { data, error });

      if (error) {
        console.error("Signup error details:", error);
        toast.error(error.message);
        setLoading(false);
        return;
      }

      if (data.user) {
        console.log("User created:", data.user.id);
        
        // Check if profile was created
        const { data: profile, error: profileError } = await supabase
          .from("user_profiles")
          .select("*")
          .eq("id", data.user.id)
          .single();
          
        console.log("Profile check:", { profile, profileError });
      }

      toast.success("Compte créé ! Vérifiez votre email pour confirmer.");
      setMode("login");
      setLoading(false);
    } catch (err) {
      console.error("Signup catch error:", err);
      toast.error("Une erreur est survenue lors de l'inscription.");
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast.error(error.message);
        setLoading(false);
        return;
      }

      setResetSent(true);
      toast.success("Email de réinitialisation envoyé !");
      setLoading(false);
    } catch {
      toast.error("Une erreur est survenue.");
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

            <h1 className="font-display font-bold text-2xl mb-1">
              {mode === "login" && "Connexion"}
              {mode === "signup" && "Créer un compte"}
              {mode === "forgot" && "Mot de passe oublié"}
            </h1>
            <p className="text-sm text-muted-foreground mb-8">
              {mode === "login" && "Accédez à votre tableau de bord université"}
              {mode === "signup" && "Inscrivez votre université sur AcademiaPro"}
              {mode === "forgot" && "Entrez votre email pour réinitialiser"}
            </p>

            <form onSubmit={mode === "login" ? handleLogin : mode === "signup" ? handleSignup : handleForgotPassword} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <Label htmlFor="fullName">Nom complet</Label>
                  <div className="relative mt-1.5">
                    <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Jean Dupont"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="pl-9"
                      required
                    />
                  </div>
                </div>
              )}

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

              {mode !== "forgot" && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <Label htmlFor="password">Mot de passe</Label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => setMode("forgot")}
                        className="text-xs text-primary hover:underline"
                      >
                        Mot de passe oublié ?
                      </button>
                    )}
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
                      required={mode !== "forgot"}
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      minLength={6}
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
              )}

              {mode === "forgot" && resetSent && (
                <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
                  Un email de réinitialisation a été envoyé à {email}. Vérifiez votre boîte de réception.
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full" 
                loading={loading} 
                disabled={!email || (mode !== "forgot" && !password)}
              >
                {mode === "login" && "Se connecter"}
                {mode === "signup" && "Créer mon compte"}
                {mode === "forgot" && "Envoyer le lien"}
              </Button>
            </form>

            {/* Toggle between modes */}
            <div className="mt-6 text-center space-y-2">
              {mode === "login" ? (
                <p className="text-sm text-muted-foreground">
                  Pas encore de compte ?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("signup")}
                    className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    S'inscrire <ArrowRight className="h-3 w-3" />
                  </button>
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Déjà un compte ?{" "}
                  <button
                    type="button"
                    onClick={() => { setMode("login"); setResetSent(false); }}
                    className="text-primary hover:underline font-medium"
                  >
                    Se connecter
                  </button>
                </p>
              )}
            </div>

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
