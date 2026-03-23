"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Textarea, Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/index";
import { HelpCircle, Plus, MessageSquare, BookOpen, ExternalLink, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_TICKETS = [
  { id: "t1", subject: "Impossible d'importer mon fichier Excel", status: "resolu", priority: "high", created_at: "2024-01-18T10:00:00Z", resolved_at: "2024-01-18T14:00:00Z" },
  { id: "t2", subject: "Les notifications SMS ne s'envoient pas", status: "en_cours", priority: "medium", created_at: "2024-01-20T09:00:00Z", resolved_at: null },
  { id: "t3", subject: "Comment cloner une année académique ?", status: "resolu", priority: "low", created_at: "2024-01-15T08:00:00Z", resolved_at: "2024-01-15T10:00:00Z" },
];

const STATUS_MAP = { ouvert: { label: "Ouvert", variant: "destructive" as const }, en_cours: { label: "En cours", variant: "warning" as const }, resolu: { label: "Résolu", variant: "success" as const } };
const PRIORITY_MAP = { low: { label: "Faible", color: "text-muted-foreground" }, medium: { label: "Moyen", color: "text-warning" }, high: { label: "Élevé", color: "text-destructive" }, urgent: { label: "Urgent", color: "text-destructive font-bold" } };

const FAQ = [
  { q: "Comment importer les résultats ?", a: "Allez dans Import des résultats, sélectionnez la session et votre fichier CSV/Excel, puis suivez les étapes de mapping." },
  { q: "Comment publier un PV ?", a: "Depuis PV de délibération, sélectionnez la session, vérifiez les données et cliquez sur Publier le PV." },
  { q: "Comment inviter un admin ?", a: "Depuis Équipe admin, cliquez sur Inviter un admin, renseignez email, nom et rôle." },
  { q: "Comment générer une clé API ?", a: "Dans API & Webhooks, cliquez sur Nouvelle clé, nommez-la et copiez-la lors de sa création." },
];

export default function SupportPage() {
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({ subject: "", description: "", priority: "medium" });

  return (
    <div className="space-y-6">
      <PageHeader title="Support & aide" description="Obtenez de l'aide ou consultez la documentation">
        <Button size="sm" onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4" />
          Ouvrir un ticket
        </Button>
      </PageHeader>

      <Tabs defaultValue="tickets">
        <TabsList>
          <TabsTrigger value="tickets">Mes tickets</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="docs">Documentation</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets">
          <div className="space-y-3 mt-4">
            {MOCK_TICKETS.map(t => {
              const status = STATUS_MAP[t.status as keyof typeof STATUS_MAP] ?? STATUS_MAP.ouvert;
              const priority = PRIORITY_MAP[t.priority as keyof typeof PRIORITY_MAP] ?? PRIORITY_MAP.low;
              return (
                <Card key={t.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => toast.info("Voir ticket " + t.subject)}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm mb-1">{t.subject}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>Créé {formatDateTime(t.created_at)}</span>
                          {t.resolved_at && <span>· Résolu {formatDateTime(t.resolved_at)}</span>}
                          <span className={priority.color}>Priorité {priority.label}</span>
                        </div>
                      </div>
                      <Badge variant={status.variant} className="text-xs flex-shrink-0">{status.label}</Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            {MOCK_TICKETS.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <CheckCircle2 className="h-8 w-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Aucun ticket ouvert</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="faq">
          <div className="space-y-3 mt-4">
            {FAQ.map((item, i) => (
              <Card key={i}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm mb-1.5">{item.q}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="docs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              { title: "Guide de démarrage", desc: "Configuration initiale de votre université", icon: BookOpen },
              { title: "Format d'import CSV", desc: "Spécification du fichier de résultats attendu", icon: BookOpen },
              { title: "Documentation API", desc: "Endpoints, authentification, exemples", icon: BookOpen },
              { title: "Gestion des accès", desc: "Rôles, invitations et permissions", icon: BookOpen },
            ].map(doc => (
              <Card key={doc.title} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => toast.info("Documentation externe")}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <doc.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">{doc.desc}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Ouvrir un ticket support</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Sujet *</Label>
              <Input className="mt-1" placeholder="Décrivez votre problème en une phrase" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
            </div>
            <div>
              <Label>Priorité</Label>
              <Select value={form.priority} onValueChange={v => setForm(f => ({ ...f, priority: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Faible — question générale</SelectItem>
                  <SelectItem value="medium">Moyen — gêne fonctionnelle</SelectItem>
                  <SelectItem value="high">Élevé — bloquant partiellement</SelectItem>
                  <SelectItem value="urgent">Urgent — bloquant totalement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Description *</Label>
              <Textarea className="mt-1 min-h-[100px]" placeholder="Décrivez le problème en détail : étapes pour reproduire, message d'erreur..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success("Ticket créé — notre équipe vous répondra rapidement"); setShowDialog(false); }} disabled={!form.subject || !form.description}>
              Envoyer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
