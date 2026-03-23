"use client";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/index";
import { Shield, Ban, Download, UserX, AlertTriangle, CheckCircle2 } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const SUSPICIOUS = [
  { ip: "197.220.15.3", attempts: 47, last_at: "2024-01-20T14:00:00Z", university: "UCAD", status: "active" },
  { ip: "41.190.0.22", attempts: 12, last_at: "2024-01-19T09:30:00Z", university: "Univ. Cotonou", status: "blocked" },
];

const RGPD_REQUESTS = [
  { id: "r1", type: "export", student: "ADOMOU Kossi Éric", university: "Univ. Cotonou", requested_at: "2024-01-18T10:00:00Z", status: "traité" },
  { id: "r2", type: "suppression", student: "BELLO Ismaïl", university: "Univ. Cotonou", requested_at: "2024-01-20T08:00:00Z", status: "en_attente" },
];

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Sécurité & conformité RGPD" description="Surveillance de sécurité et gestion des droits des utilisateurs">
      </PageHeader>

      {/* Security overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <Shield className="h-6 w-6 text-success mx-auto mb-2" />
          <p className="text-xl font-display font-bold text-success">Sécurisé</p>
          <p className="text-xs text-muted-foreground">Aucune menace critique</p>
        </Card>
        <Card className="p-4 text-center">
          <AlertTriangle className="h-6 w-6 text-warning mx-auto mb-2" />
          <p className="text-xl font-display font-bold text-warning">{SUSPICIOUS.filter(s => s.status === "active").length}</p>
          <p className="text-xs text-muted-foreground">IP suspectes actives</p>
        </Card>
        <Card className="p-4 text-center">
          <UserX className="h-6 w-6 text-primary mx-auto mb-2" />
          <p className="text-xl font-display font-bold">{RGPD_REQUESTS.filter(r => r.status === "en_attente").length}</p>
          <p className="text-xs text-muted-foreground">Demandes RGPD en attente</p>
        </Card>
      </div>

      <Tabs defaultValue="threats">
        <TabsList>
          <TabsTrigger value="threats">Tentatives suspectes</TabsTrigger>
          <TabsTrigger value="rgpd">Demandes RGPD</TabsTrigger>
          <TabsTrigger value="compliance">Conformité</TabsTrigger>
        </TabsList>

        <TabsContent value="threats">
          <div className="space-y-3 mt-4">
            {SUSPICIOUS.map(s => (
              <Card key={s.ip}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${s.status === "active" ? "bg-destructive/10" : "bg-muted"}`}>
                      <AlertTriangle className={`h-5 w-5 ${s.status === "active" ? "text-destructive" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <code className="font-mono font-bold text-sm">{s.ip}</code>
                        <Badge variant={s.status === "active" ? "destructive" : "muted"} className="text-[10px]">
                          {s.status === "active" ? "Actif" : "Bloqué"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {s.attempts} tentatives · Université ciblée : {s.university} · Dernier essai {formatDateTime(s.last_at)}
                      </p>
                    </div>
                    {s.status === "active" && (
                      <Button variant="destructive" size="sm" onClick={() => toast.success("IP bloquée")}>
                        <Ban className="h-4 w-4" />
                        Bloquer
                      </Button>
                    )}
                    {s.status === "blocked" && (
                      <Button variant="outline" size="sm" onClick={() => toast.success("IP débloquée")}>
                        Débloquer
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rgpd">
          <div className="space-y-3 mt-4">
            {RGPD_REQUESTS.map(req => (
              <Card key={req.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${req.type === "suppression" ? "bg-destructive/10" : "bg-primary/10"}`}>
                      {req.type === "suppression"
                        ? <UserX className="h-5 w-5 text-destructive" />
                        : <Download className="h-5 w-5 text-primary" />
                      }
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-sm">
                          {req.type === "suppression" ? "Suppression des données" : "Export des données"} — {req.student}
                        </p>
                        <Badge variant={req.status === "traité" ? "success" : "warning"} className="text-[10px]">
                          {req.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {req.university} · Demandé le {formatDateTime(req.requested_at)}
                      </p>
                    </div>
                    {req.status === "en_attente" && (
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => toast.success("Données exportées et envoyées")}>
                          <CheckCircle2 className="h-4 w-4" />
                          Traiter
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="compliance">
          <Card className="mt-4">
            <CardContent className="p-6">
              <div className="space-y-4">
                {[
                  { label: "Chiffrement des données au repos", status: true, detail: "AES-256 via Supabase" },
                  { label: "Chiffrement en transit (HTTPS/TLS 1.3)", status: true, detail: "Certificat Let's Encrypt auto-renouvelé" },
                  { label: "Isolation des données multi-tenant (RLS)", status: true, detail: "Row Level Security Supabase activé" },
                  { label: "Journalisation des accès (audit trail)", status: true, detail: "Rétention 12 mois" },
                  { label: "Droits d'accès et suppression RGPD", status: true, detail: "Processus manuel documenté" },
                  { label: "Hébergement en Europe", status: true, detail: "Supabase EU (Frankfurt)" },
                  { label: "DPO désigné", status: false, detail: "À désigner avant commercialisation EU" },
                  { label: "Politique de confidentialité publiée", status: false, detail: "À rédiger et publier" },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-3">
                    {item.status
                      ? <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                      : <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
                    }
                    <div>
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
