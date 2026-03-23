"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/index";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookMarked, Eye, EyeOff, Lock, User, AlertCircle } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// This page is used at /[univSlug]/login
// univSlug is passed as prop in real implementation
export default function StudentLoginPage() {
  const router = useRouter();
  const [matricule, setMatricule] = useState("");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Mock university branding — in real app, fetched by slug
  const univ = {
    name: "LCS — Les Cours Sonou",
    acronym: "LCS",
    primaryColor: "#1B4F8A",
    logo: null,
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!matricule || !code) { setError("Veuillez remplir tous les champs."); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    if (code === "DEMO1234") {
      toast.success("Connexion réussie !");
      router.push("/student/dashboard");
    } else {
      setError("Matricule ou code d'accès incorrect. Vérifiez vos informations.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header bar */}
      <header className="h-14 border-b border-border flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg flex items-center justify-center" style={{ background: univ.primaryColor }}>
            <BookMarked className="h-4 w-4 text-white" />
          </div>
          <span className="font-display font-bold text-sm">{univ.acronym}</span>
          <span className="text-muted-foreground text-sm hidden sm:inline">· Espace Étudiant</span>
        </div>
        <ThemeToggle />
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-sm space-y-6">
          {/* University card */}
          <div className="text-center space-y-3">
            <div className="h-16 w-16 rounded-2xl mx-auto flex items-center justify-center shadow-lg" style={{ background: univ.primaryColor }}>
              <BookMarked className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl text-foreground">{univ.name}</h1>
              <p className="text-sm text-muted-foreground mt-0.5">Portail des résultats académiques</p>
            </div>
          </div>

          <Card className="shadow-lg">
            <CardHeader className="pb-0 pt-5 px-6">
              <p className="text-base font-display font-semibold">Connexion</p>
              <p className="text-sm text-muted-foreground">Entrez votre matricule et votre code d'accès</p>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="matricule">Numéro de matricule</Label>
                  <div className="relative mt-1.5">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="matricule"
                      placeholder="ex: 23INF001"
                      className="pl-9 font-mono uppercase"
                      value={matricule}
                      onChange={e => setMatricule(e.target.value.toUpperCase())}
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="code">Code d'accès</Label>
                  <div className="relative mt-1.5">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="code"
                      type={showCode ? "text" : "password"}
                      placeholder="Votre code (8 caractères)"
                      className="pl-9 pr-9 font-mono tracking-widest uppercase"
                      value={code}
                      onChange={e => setCode(e.target.value.toUpperCase())}
                      autoComplete="current-password"
                      maxLength={8}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCode(v => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showCode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <AlertCircle className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-destructive">{error}</p>
                  </div>
                )}

                <Button type="submit" className="w-full h-10" loading={loading} style={{ background: univ.primaryColor, color: "white" }}>
                  Se connecter
                </Button>

                <div className="text-center">
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors"
                    onClick={() => toast.info("Contactez le service de scolarité pour réinitialiser votre code d'accès.")}
                  >
                    Code d'accès oublié ?
                  </button>
                </div>
              </form>

              {/* Demo hint */}
              <div className="mt-4 p-3 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground text-center">
                  Demo : matricule <code className="font-mono">23INF001</code> · code <code className="font-mono">DEMO1234</code>
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            Propulsé par{" "}
            <span className="font-medium text-foreground">AcademiaPro</span>
          </p>
        </div>
      </main>
    </div>
  );
}
