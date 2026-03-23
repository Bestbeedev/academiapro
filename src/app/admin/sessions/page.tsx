"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Switch,
} from "@/components/ui/index";
import {
  Plus, CalendarDays, FileText, Upload, Send, Eye,
  MoreHorizontal, Archive, Copy, Trash2, CheckCircle2,
  Clock, AlertTriangle,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const SESSIONS = [
  { id: "s1", label: "Session Normale S1 2023-24", filiere: "SIL1", type: "normale", semestre: 1, status: "cloturee", is_published: true, published_at: "2024-01-15", results_count: 45, admis: 33, ajournes: 12 },
  { id: "s2", label: "Session Normale S1 2023-24", filiere: "GB1", type: "normale", semestre: 1, status: "cloturee", is_published: true, published_at: "2024-01-16", results_count: 52, admis: 41, ajournes: 11 },
  { id: "s3", label: "Rattrapage S1 2023-24", filiere: "SIL1", type: "rattrapage", semestre: 1, status: "active", is_published: false, published_at: null, results_count: 12, admis: 0, ajournes: 0 },
  { id: "s4", label: "Session Normale S2 2023-24", filiere: "SIL1", type: "normale", semestre: 2, status: "preparation", is_published: false, published_at: null, results_count: 0, admis: 0, ajournes: 0 },
  { id: "s5", label: "Session Normale S2 2023-24", filiere: "GB1", type: "normale", semestre: 2, status: "preparation", is_published: false, published_at: null, results_count: 0, admis: 0, ajournes: 0 },
];

const statusConfig: Record<string, { label: string; variant: "success" | "warning" | "muted"; icon: typeof CheckCircle2 }> = {
  cloturee: { label: "Clôturée", variant: "muted", icon: CheckCircle2 },
  active: { label: "Active", variant: "warning", icon: Clock },
  preparation: { label: "Préparation", variant: "muted", icon: AlertTriangle },
};

export default function SessionsPage() {
  const [showCreate, setShowCreate] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [form, setForm] = useState({ label: "", filiere: "", type: "normale", semestre: "1" });

  const filtered = SESSIONS.filter(s => filterStatus === "all" || s.status === filterStatus);

  const handleCreate = () => {
    toast.success("Session créée avec succès");
    setShowCreate(false);
    setForm({ label: "", filiere: "", type: "normale", semestre: "1" });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sessions d'examen"
        description={`${SESSIONS.length} sessions configurées cette année`}
      >
        <Button size="sm" onClick={() => setShowCreate(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle session
        </Button>
      </PageHeader>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total sessions", value: SESSIONS.length, color: "text-foreground" },
          { label: "Publiées", value: SESSIONS.filter(s => s.is_published).length, color: "text-success" },
          { label: "En cours", value: SESSIONS.filter(s => s.status === "active").length, color: "text-warning" },
          { label: "En préparation", value: SESSIONS.filter(s => s.status === "preparation").length, color: "text-muted-foreground" },
        ].map(stat => (
          <Card key={stat.label} className="p-4">
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className={cn("text-2xl font-display font-bold mt-1", stat.color)}>{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {[
          { value: "all", label: "Toutes" },
          { value: "preparation", label: "En préparation" },
          { value: "active", label: "Actives" },
          { value: "cloturee", label: "Clôturées" },
        ].map(f => (
          <Button
            key={f.value}
            variant={filterStatus === f.value ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(f.value)}
          >
            {f.label}
          </Button>
        ))}
      </div>

      {/* Sessions list */}
      <div className="space-y-3">
        {filtered.map(session => {
          const sc = statusConfig[session.status];
          const successRate = session.results_count > 0
            ? ((session.admis / (session.admis + session.ajournes)) * 100).toFixed(0)
            : null;

          return (
            <Card key={session.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Icon */}
                  <div className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0",
                    session.type === "normale" ? "bg-primary/10" : session.type === "rattrapage" ? "bg-warning/10" : "bg-muted"
                  )}>
                    <CalendarDays className={cn(
                      "h-5 w-5",
                      session.type === "normale" ? "text-primary" : session.type === "rattrapage" ? "text-warning" : "text-muted-foreground"
                    )} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-sm">{session.label}</h3>
                      <Badge variant="outline" className="text-[10px]">{session.filiere}</Badge>
                      <Badge variant={session.type === "normale" ? "secondary" : "warning"} className="text-[10px] capitalize">
                        {session.type}
                      </Badge>
                      <Badge variant={sc.variant} className="text-[10px] gap-1">
                        <sc.icon className="h-2.5 w-2.5" />
                        {sc.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground">
                      <span>Semestre {session.semestre}</span>
                      {session.results_count > 0 && (
                        <span>{session.results_count} étudiants</span>
                      )}
                      {successRate && (
                        <span className="text-success font-medium">{successRate}% de réussite</span>
                      )}
                      {session.published_at && (
                        <span>Publié le {formatDate(session.published_at)}</span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {session.status === "preparation" && (
                      <Button size="sm" variant="outline" asChild>
                        <a href="/admin/import">
                          <Upload className="h-3.5 w-3.5" />
                          Importer
                        </a>
                      </Button>
                    )}
                    {session.results_count > 0 && !session.is_published && (
                      <Button size="sm" onClick={() => toast.success("PV publié !")}>
                        <Send className="h-3.5 w-3.5" />
                        Publier
                      </Button>
                    )}
                    {session.is_published && (
                      <Button size="sm" variant="outline" asChild>
                        <a href="/admin/pv">
                          <Eye className="h-3.5 w-3.5" />
                          Voir PV
                        </a>
                      </Button>
                    )}
                    <Button size="icon-sm" variant="ghost" onClick={() => toast.info("Dupliquer la session")}>
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="icon-sm" variant="ghost" onClick={() => toast.info("Archiver la session")}>
                      <Archive className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <Card className="p-12 text-center">
            <CalendarDays className="h-8 w-8 mx-auto text-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground">Aucune session trouvée</p>
            <Button className="mt-4" size="sm" onClick={() => setShowCreate(true)}>
              <Plus className="h-4 w-4" />
              Créer une session
            </Button>
          </Card>
        )}
      </div>

      {/* Create dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Nouvelle session d'examen</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Libellé de la session *</Label>
              <Input className="mt-1" placeholder="Session Normale S1 2023-24" value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} />
            </div>
            <div>
              <Label>Filière *</Label>
              <Select value={form.filiere} onValueChange={v => setForm(f => ({ ...f, filiere: v }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir une filière" /></SelectTrigger>
                <SelectContent>
                  {["SIL1", "SIL2", "GB1", "GB2", "INFO3"].map(fl => (
                    <SelectItem key={fl} value={fl}>{fl}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Type *</Label>
                <Select value={form.type} onValueChange={v => setForm(f => ({ ...f, type: v }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="normale">Normale</SelectItem>
                    <SelectItem value="rattrapage">Rattrapage</SelectItem>
                    <SelectItem value="partiel">Partiel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Semestre *</Label>
                <Select value={form.semestre} onValueChange={v => setForm(f => ({ ...f, semestre: v }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Semestre 1</SelectItem>
                    <SelectItem value="2">Semestre 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Annuler</Button>
            <Button onClick={handleCreate} disabled={!form.label || !form.filiere}>
              <Plus className="h-4 w-4" />
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
