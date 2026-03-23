"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, Label,
} from "@/components/ui/index";
import { Plus, CalendarDays, CheckCircle2, Archive, Copy, FileText, Users } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_ANNEES = [
  {
    id: "a1", label: "2023-2024", is_active: true, started_at: "2023-09-01", ended_at: null,
    stats: { filieres: 6, students: 397, sessions: 8, published: 5 },
  },
  {
    id: "a2", label: "2022-2023", is_active: false, started_at: "2022-09-01", ended_at: "2023-07-31",
    stats: { filieres: 5, students: 342, sessions: 10, published: 10 },
  },
  {
    id: "a3", label: "2021-2022", is_active: false, started_at: "2021-09-01", ended_at: "2022-07-31",
    stats: { filieres: 4, students: 289, sessions: 8, published: 8 },
  },
];

export default function AnneesPage() {
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({ label: "", started_at: "", ended_at: "" });

  return (
    <div className="space-y-6">
      <PageHeader title="Années académiques" description="Gérez les années académiques et clônez les configurations">
        <Button size="sm" onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle année
        </Button>
      </PageHeader>

      <div className="space-y-4">
        {MOCK_ANNEES.map(annee => (
          <Card key={annee.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Left — icon + info */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center flex-shrink-0 ${annee.is_active ? "bg-primary/10" : "bg-muted"}`}>
                    <CalendarDays className={`h-6 w-6 ${annee.is_active ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-lg">{annee.label}</h3>
                      {annee.is_active && (
                        <Badge variant="success" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Active
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Du {formatDate(annee.started_at)}
                      {annee.ended_at ? ` au ${formatDate(annee.ended_at)}` : " — En cours"}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 sm:gap-6 border-t sm:border-t-0 sm:border-l border-border pt-4 sm:pt-0 sm:pl-6">
                  {[
                    { label: "Filières", value: annee.stats.filieres, icon: FileText },
                    { label: "Étudiants", value: annee.stats.students, icon: Users },
                    { label: "Sessions", value: annee.stats.sessions, icon: CalendarDays },
                    { label: "Publiées", value: annee.stats.published, icon: CheckCircle2 },
                  ].map(stat => (
                    <div key={stat.label} className="text-center">
                      <p className="text-lg font-display font-bold">{stat.value}</p>
                      <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!annee.is_active && (
                    <Button variant="outline" size="sm" onClick={() => toast.success(`${annee.label} définie comme année active`)}>
                      <CheckCircle2 className="h-4 w-4" />
                      Activer
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={() => toast.success("Configuration clonée vers 2024-2025")}>
                    <Copy className="h-4 w-4" />
                    Cloner
                  </Button>
                  {!annee.is_active && (
                    <Button variant="ghost" size="icon-sm" onClick={() => toast.info("Archivé")}>
                      <Archive className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Nouvelle année académique</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Label *</Label>
              <Input className="mt-1" placeholder="2024-2025" value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} />
            </div>
            <div>
              <Label>Date de début *</Label>
              <Input className="mt-1" type="date" value={form.started_at} onChange={e => setForm(f => ({ ...f, started_at: e.target.value }))} />
            </div>
            <div>
              <Label>Date de fin (optionnel)</Label>
              <Input className="mt-1" type="date" value={form.ended_at} onChange={e => setForm(f => ({ ...f, ended_at: e.target.value }))} />
            </div>
            <div className="rounded-xl border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
              Vous pouvez cloner la configuration (filières, UE, matières) depuis une année précédente après création.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success(`Année ${form.label} créée`); setShowDialog(false); }} disabled={!form.label || !form.started_at}>
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
