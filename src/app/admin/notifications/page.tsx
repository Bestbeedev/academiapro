"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Label, Switch, Tabs, TabsList, TabsTrigger, TabsContent, Textarea,
} from "@/components/ui/index";
import { Input } from "@/components/ui/input";
import { StatCard } from "@/components/shared/stat-card";
import {
  Bell, Mail, Phone, Send, CheckCircle2, XCircle, Clock,
  Users, MessageSquare, Eye, BarChart3,
} from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const NOTIF_HISTORY = [
  { id: "1", session: "Session Normale S1 — SIL1", channel: "email", sent: 45, failed: 2, pending: 0, date: "2024-01-15T10:35:00Z", message: "Vos résultats de la Session Normale S1 2023-24 sont disponibles." },
  { id: "2", session: "Session Normale S1 — GB1", channel: "sms", sent: 48, failed: 4, pending: 0, date: "2024-01-16T09:20:00Z", message: "Résultats disponibles. Connectez-vous sur academia.univ.bj" },
  { id: "3", session: "Rattrapage S1 — SIL1", channel: "email", sent: 0, failed: 0, pending: 12, date: "2024-01-20T14:00:00Z", message: "En attente d'envoi..." },
];

export default function NotificationsPage() {
  const [selectedSession, setSelectedSession] = useState("s1");
  const [channel, setChannel] = useState({ email: true, sms: false });
  const [recipients, setRecipients] = useState("all");
  const [message, setMessage] = useState(
    "Bonjour {prenom},\n\nVos résultats de la {session} sont désormais disponibles en ligne.\n\nConnectez-vous sur votre espace étudiant avec votre matricule et code d'accès.\n\nCordialement,\nLe service de scolarité"
  );
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    setSending(true);
    await new Promise(r => setTimeout(r, 2000));
    setSending(false);
    toast.success("Notifications envoyées avec succès à 45 étudiants");
  };

  const recipientCount = recipients === "all" ? 45 : recipients === "admis" ? 33 : recipients === "ajournes" ? 12 : 45;

  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" description="Informez vos étudiants de la publication des résultats" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard title="Envoyés ce mois" value="234" icon={Send} variant="success" />
        <StatCard title="Taux de délivrance" value="96.4%" icon={CheckCircle2} variant="primary" />
        <StatCard title="En attente" value="12" icon={Clock} variant="warning" />
        <StatCard title="Échecs" value="6" icon={XCircle} variant="destructive" />
      </div>

      <Tabs defaultValue="send">
        <TabsList>
          <TabsTrigger value="send">
            <Send className="h-4 w-4 mr-2" />
            Envoyer
          </TabsTrigger>
          <TabsTrigger value="history">
            <BarChart3 className="h-4 w-4 mr-2" />
            Historique
          </TabsTrigger>
        </TabsList>

        <TabsContent value="send" className="space-y-4 mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Config */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Label>Session *</Label>
                  <Select value={selectedSession} onValueChange={setSelectedSession}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="s1">Session Normale S1 2023-24 — SIL1</SelectItem>
                      <SelectItem value="s2">Session Normale S1 2023-24 — GB1</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Destinataires</Label>
                  <Select value={recipients} onValueChange={setRecipients}>
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les étudiants (45)</SelectItem>
                      <SelectItem value="admis">Admis seulement (33)</SelectItem>
                      <SelectItem value="ajournes">Ajournés seulement (12)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-3 block">Canaux d'envoi</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Mail className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Email</p>
                          <p className="text-xs text-muted-foreground">42 adresses disponibles</p>
                        </div>
                      </div>
                      <Switch checked={channel.email} onCheckedChange={v => setChannel(c => ({ ...c, email: v }))} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-success/10 flex items-center justify-center">
                          <Phone className="h-4 w-4 text-success" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">SMS</p>
                          <p className="text-xs text-muted-foreground">38 numéros disponibles</p>
                        </div>
                      </div>
                      <Switch checked={channel.sms} onCheckedChange={v => setChannel(c => ({ ...c, sms: v }))} />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground mb-1">Variables disponibles dans le message :</p>
                  <div className="flex flex-wrap gap-1">
                    {["{prenom}", "{nom}", "{matricule}", "{filiere}", "{session}", "{statut}"].map(v => (
                      <code key={v} className="text-xs bg-background border border-border px-1.5 py-0.5 rounded">{v}</code>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Message composer */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Message</CardTitle>
                <CardDescription>Personnalisez le contenu de la notification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Contenu *</Label>
                  <Textarea
                    className="mt-1.5 min-h-[180px] font-mono text-xs"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">{message.length} caractères · ~{Math.ceil(message.length / 160)} SMS</p>
                </div>

                {/* Preview */}
                <div>
                  <Label className="mb-2 block flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" />
                    Aperçu (exemple)
                  </Label>
                  <div className="p-3 rounded-xl bg-muted/50 border border-border">
                    <p className="text-xs whitespace-pre-wrap text-foreground">
                      {message
                        .replace("{prenom}", "Kossi")
                        .replace("{nom}", "ADOMOU")
                        .replace("{matricule}", "23INF001")
                        .replace("{filiere}", "SIL1")
                        .replace("{session}", "Session Normale S1 2023-24")
                        .replace("{statut}", "Admis")}
                    </p>
                  </div>
                </div>

                <Button
                  className="w-full"
                  onClick={handleSend}
                  loading={sending}
                  disabled={!channel.email && !channel.sms}
                >
                  <Send className="h-4 w-4" />
                  Envoyer à {recipientCount} étudiant{recipientCount > 1 ? "s" : ""}
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Historique des envois</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {NOTIF_HISTORY.map(n => (
                  <div key={n.id} className="p-4 flex items-start gap-4 hover:bg-muted/20 transition-colors">
                    <div className={cn(
                      "h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0",
                      n.channel === "email" ? "bg-primary/10" : "bg-success/10"
                    )}>
                      {n.channel === "email"
                        ? <Mail className="h-4 w-4 text-primary" />
                        : <Phone className="h-4 w-4 text-success" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-medium">{n.session}</p>
                        <Badge variant="outline" className="text-[10px] capitalize">{n.channel}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">{n.message}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs">
                        <span className="text-success flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> {n.sent} envoyés
                        </span>
                        {n.failed > 0 && (
                          <span className="text-destructive flex items-center gap-1">
                            <XCircle className="h-3 w-3" /> {n.failed} échecs
                          </span>
                        )}
                        {n.pending > 0 && (
                          <span className="text-warning flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {n.pending} en attente
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground flex-shrink-0">{formatDateTime(n.date)}</p>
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
