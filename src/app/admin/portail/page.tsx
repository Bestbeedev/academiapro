"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Label } from "@/components/ui/index";
import { Globe, Copy, ExternalLink, Eye, Link2, Link2Off, BarChart3, Calendar } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_LINKS = [
  {
    id: "l1", session: "Session Normale S1 2023-24", filiere: "SIL1", token: "abc123xyz",
    enabled: true, expires_at: "2024-02-15T00:00:00Z", views: 342, created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: "l2", session: "Session Normale S1 2023-24", filiere: "GB1", token: "def456uvw",
    enabled: true, expires_at: null, views: 189, created_at: "2024-01-16T08:00:00Z",
  },
  {
    id: "l3", session: "Rattrapage S1 2023-24", filiere: "SIL1", token: "ghi789rst",
    enabled: false, expires_at: "2024-01-10T00:00:00Z", views: 67, created_at: "2023-12-01T10:00:00Z",
  },
];

const BASE_URL = typeof window !== "undefined" ? window.location.origin : "https://academiapro.com";

export default function PortailPage() {
  const [expiry, setExpiry] = useState("30");

  return (
    <div className="space-y-6">
      <PageHeader title="Portail public" description="Partagez vos PV via des liens publics accessibles sans connexion">
      </PageHeader>

      {/* Info */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
        <div className="flex items-start gap-3">
          <Globe className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-medium text-primary mb-1">Comment fonctionne le portail public ?</p>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Chaque PV publié peut être partagé via un lien unique sans authentification. Les visiteurs peuvent consulter le tableau complet des résultats mais ne peuvent rien modifier. Vous pouvez définir une date d'expiration et désactiver le lien à tout moment.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Liens actifs</p>
          <p className="text-2xl font-display font-bold">{MOCK_LINKS.filter(l => l.enabled).length}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Consultations totales</p>
          <p className="text-2xl font-display font-bold">{MOCK_LINKS.reduce((a, l) => a + l.views, 0)}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Liens expirés</p>
          <p className="text-2xl font-display font-bold text-muted-foreground">{MOCK_LINKS.filter(l => !l.enabled).length}</p>
        </Card>
      </div>

      {/* Create new link */}
      <Card>
        <CardHeader>
          <CardTitle>Créer un lien public</CardTitle>
          <CardDescription>Générez un lien partageable pour un PV publié</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3">
            <Select>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Choisir un PV publié..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="s1">SIL1 — Session Normale S1 2023-24</SelectItem>
                <SelectItem value="s2">GB1 — Session Normale S1 2023-24</SelectItem>
              </SelectContent>
            </Select>
            <Select value={expiry} onValueChange={setExpiry}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Expire dans 7j</SelectItem>
                <SelectItem value="30">Expire dans 30j</SelectItem>
                <SelectItem value="90">Expire dans 90j</SelectItem>
                <SelectItem value="never">Jamais</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => toast.success("Lien public créé !")}>
              <Link2 className="h-4 w-4" />
              Générer
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Links list */}
      <div className="space-y-3">
        {MOCK_LINKS.map(link => {
          const url = `${BASE_URL}/p/${link.token}`;
          const isExpired = link.expires_at && new Date(link.expires_at) < new Date();
          return (
            <Card key={link.id} className={!link.enabled ? "opacity-60" : ""}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${link.enabled ? "bg-primary/10" : "bg-muted"}`}>
                    <Globe className={`h-5 w-5 ${link.enabled ? "text-primary" : "text-muted-foreground"}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm">{link.filiere} — {link.session}</p>
                      <Badge variant={link.enabled && !isExpired ? "success" : "muted"} className="text-[10px]">
                        {link.enabled && !isExpired ? "Actif" : isExpired ? "Expiré" : "Désactivé"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 mb-1.5">
                      <code className="text-xs text-muted-foreground font-mono truncate max-w-[280px]">{url}</code>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {link.views} consultations
                      </span>
                      {link.expires_at && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Expire {formatDateTime(link.expires_at)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button variant="ghost" size="icon-sm" title="Copier le lien" onClick={() => { navigator.clipboard.writeText(url); toast.success("Lien copié !"); }}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" title="Ouvrir" onClick={() => window.open(url, "_blank")}>
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" title={link.enabled ? "Désactiver" : "Activer"} onClick={() => toast.success(`Lien ${link.enabled ? "désactivé" : "activé"}`)}>
                      {link.enabled ? <Link2Off className="h-4 w-4 text-destructive" /> : <Link2 className="h-4 w-4 text-success" />}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
