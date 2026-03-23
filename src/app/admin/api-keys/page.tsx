"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Tabs, TabsList, TabsTrigger, TabsContent, Switch,
} from "@/components/ui/index";
import { Key, Plus, Copy, Eye, EyeOff, Trash2, Webhook, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_KEYS = [
  { id: "k1", label: "Système de scolarité", last_used_at: "2024-01-20T14:30:00Z", is_active: true, created_at: "2023-10-01T09:00:00Z", calls_today: 42 },
  { id: "k2", label: "Application mobile étudiants", last_used_at: "2024-01-18T08:00:00Z", is_active: true, created_at: "2023-11-15T10:00:00Z", calls_today: 187 },
  { id: "k3", label: "Test intégration", last_used_at: null, is_active: false, created_at: "2023-12-01T11:00:00Z", calls_today: 0 },
];

const MOCK_WEBHOOKS = [
  { id: "w1", url: "https://si.universite.bj/webhooks/academia", events: ["session.published", "results.imported"], is_active: true, last_triggered: "2024-01-20T14:31:00Z", success_rate: 98 },
  { id: "w2", url: "https://app.example.com/hooks/results", events: ["session.published"], is_active: false, last_triggered: null, success_rate: null },
];

const ALL_EVENTS = [
  { key: "results.imported", label: "Résultats importés" },
  { key: "session.published", label: "Session publiée" },
  { key: "session.unpublished", label: "Session dépubliée" },
  { key: "student.created", label: "Étudiant créé" },
  { key: "notification.sent", label: "Notification envoyée" },
];

export default function ApiKeysPage() {
  const [showKeyDialog, setShowKeyDialog] = useState(false);
  const [showWebhookDialog, setShowWebhookDialog] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [webhookForm, setWebhookForm] = useState({ url: "", events: [] as string[] });

  const handleGenerateKey = () => {
    const key = `ap_live_${Array.from({ length: 40 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("")}`;
    setGeneratedKey(key);
  };

  const toggleEvent = (event: string) => {
    setWebhookForm(f => ({
      ...f,
      events: f.events.includes(event) ? f.events.filter(e => e !== event) : [...f.events, event],
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="API & Webhooks" description="Gérez les clés d'accès et les intégrations webhook">
        <Button variant="outline" size="sm" onClick={() => setShowWebhookDialog(true)}>
          <Webhook className="h-4 w-4" />
          Webhook
        </Button>
        <Button size="sm" onClick={() => setShowKeyDialog(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle clé
        </Button>
      </PageHeader>

      {/* Info */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-primary">
        <p className="font-medium mb-1">Base URL de l'API</p>
        <code className="text-xs bg-primary/10 px-3 py-1.5 rounded-lg block font-mono">
          {process.env.NEXT_PUBLIC_APP_URL ?? "https://academiapro.com"}/api/v1
        </code>
        <p className="text-xs mt-2 text-primary/70">Authentification : <code>Authorization: Bearer {"<api_key>"}</code></p>
      </div>

      <Tabs defaultValue="keys">
        <TabsList>
          <TabsTrigger value="keys">Clés API ({MOCK_KEYS.length})</TabsTrigger>
          <TabsTrigger value="webhooks">Webhooks ({MOCK_WEBHOOKS.length})</TabsTrigger>
          <TabsTrigger value="logs">Logs d'appels</TabsTrigger>
        </TabsList>

        <TabsContent value="keys">
          <div className="space-y-3 mt-4">
            {MOCK_KEYS.map(k => (
              <Card key={k.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 ${k.is_active ? "bg-primary/10" : "bg-muted"}`}>
                      <Key className={`h-4 w-4 ${k.is_active ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{k.label}</p>
                        <Badge variant={k.is_active ? "success" : "muted"} className="text-[10px]">
                          {k.is_active ? "Active" : "Révoquée"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {k.last_used_at ? `Dernière utilisation : ${formatDateTime(k.last_used_at)}` : "Jamais utilisée"}
                        {k.is_active && ` · ${k.calls_today} appels aujourd'hui`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono text-muted-foreground">ap_live_••••••••</code>
                      <Button variant="ghost" size="icon-sm" onClick={() => toast.success("Clé copiée")}>
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      {k.is_active && (
                        <Button variant="ghost" size="icon-sm" onClick={() => toast.success("Clé révoquée")}>
                          <Trash2 className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="webhooks">
          <div className="space-y-3 mt-4">
            {MOCK_WEBHOOKS.map(w => (
              <Card key={w.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${w.is_active ? "bg-primary/10" : "bg-muted"}`}>
                      <Webhook className={`h-4 w-4 ${w.is_active ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <code className="text-xs font-mono font-medium truncate max-w-[300px]">{w.url}</code>
                        <Badge variant={w.is_active ? "success" : "muted"} className="text-[10px] flex-shrink-0">
                          {w.is_active ? "Actif" : "Inactif"}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {w.events.map(e => (
                          <Badge key={e} variant="secondary" className="text-[10px]">{e}</Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {w.last_triggered && <span>Dernier déclenchement : {formatDateTime(w.last_triggered)}</span>}
                        {w.success_rate !== null && (
                          <span className="text-success">{w.success_rate}% de succès</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm" onClick={() => toast.success("Webhook testé")}>Tester</Button>
                      <Button variant="ghost" size="icon-sm" onClick={() => toast.success("Webhook supprimé")}>
                        <Trash2 className="h-3.5 w-3.5 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="logs">
          <Card className="mt-4">
            <CardContent className="p-0">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    {["Date", "Endpoint", "Méthode", "Statut", "Durée"].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { date: "2024-01-20T14:30:00Z", endpoint: "/api/v1/results/23INF001", method: "GET", status: 200, duration: "45ms" },
                    { date: "2024-01-20T14:28:00Z", endpoint: "/api/v1/pv/s1", method: "GET", status: 200, duration: "123ms" },
                    { date: "2024-01-20T14:25:00Z", endpoint: "/api/v1/results/import", method: "POST", status: 201, duration: "890ms" },
                    { date: "2024-01-20T14:20:00Z", endpoint: "/api/v1/students", method: "GET", status: 200, duration: "67ms" },
                    { date: "2024-01-20T14:15:00Z", endpoint: "/api/v1/verify/abc123", method: "GET", status: 404, duration: "12ms" },
                  ].map((log, i) => (
                    <tr key={i} className="hover:bg-muted/20">
                      <td className="px-4 py-2.5 text-muted-foreground">{formatDateTime(log.date)}</td>
                      <td className="px-4 py-2.5 font-mono text-primary">{log.endpoint}</td>
                      <td className="px-4 py-2.5"><Badge variant="secondary" className="text-[10px]">{log.method}</Badge></td>
                      <td className="px-4 py-2.5">
                        <span className={log.status < 300 ? "text-success font-semibold" : "text-destructive font-semibold"}>{log.status}</span>
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">{log.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* New key dialog */}
      <Dialog open={showKeyDialog} onOpenChange={(o) => { setShowKeyDialog(o); if (!o) { setGeneratedKey(null); setNewKeyName(""); } }}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Nouvelle clé API</DialogTitle></DialogHeader>
          {!generatedKey ? (
            <>
              <div>
                <Label>Nom de la clé *</Label>
                <Input className="mt-1" placeholder="Ex: Système de scolarité" value={newKeyName} onChange={e => setNewKeyName(e.target.value)} />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowKeyDialog(false)}>Annuler</Button>
                <Button onClick={handleGenerateKey} disabled={!newKeyName}>
                  <Key className="h-4 w-4" />
                  Générer
                </Button>
              </DialogFooter>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-success/30 bg-success/5 p-4">
                <p className="text-sm font-medium text-success mb-2">Clé générée — copiez-la maintenant !</p>
                <p className="text-xs text-muted-foreground mb-3">Cette clé ne sera plus affichée après fermeture de cette fenêtre.</p>
                <div className="flex items-center gap-2">
                  <code className={`text-xs bg-muted px-3 py-2 rounded-lg font-mono flex-1 ${showKey ? "" : "blur-sm"}`}>
                    {generatedKey}
                  </code>
                  <Button variant="ghost" size="icon-sm" onClick={() => setShowKey(!showKey)}>
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button variant="ghost" size="icon-sm" onClick={() => { navigator.clipboard.writeText(generatedKey); toast.success("Clé copiée !"); }}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={() => { setShowKeyDialog(false); setGeneratedKey(null); }}>Fermer</Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Webhook dialog */}
      <Dialog open={showWebhookDialog} onOpenChange={setShowWebhookDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Configurer un webhook</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>URL de destination *</Label>
              <Input className="mt-1" placeholder="https://votre-app.com/webhook" value={webhookForm.url} onChange={e => setWebhookForm(f => ({ ...f, url: e.target.value }))} />
            </div>
            <div>
              <Label className="mb-2 block">Événements *</Label>
              <div className="space-y-2">
                {ALL_EVENTS.map(event => (
                  <div key={event.key} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/30 cursor-pointer" onClick={() => toggleEvent(event.key)}>
                    <div>
                      <p className="text-sm font-medium">{event.label}</p>
                      <code className="text-[10px] text-muted-foreground">{event.key}</code>
                    </div>
                    <Switch checked={webhookForm.events.includes(event.key)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowWebhookDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success("Webhook créé"); setShowWebhookDialog(false); }} disabled={!webhookForm.url || webhookForm.events.length === 0}>
              <Webhook className="h-4 w-4" />
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
