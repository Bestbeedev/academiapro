"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Switch,
} from "@/components/ui/index";
import {
  Plus, Search, GraduationCap, Users, BookOpen,
  Copy, Archive, MoreHorizontal, Edit, Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_ANNEES = [
  { id: "a1", label: "2023-2024", is_active: true },
  { id: "a2", label: "2022-2023", is_active: false },
];

const MOCK_FILIERES = [
  { id: "f1", code: "SIL1", label: "Systèmes Informatiques et Logiciels — 1ère Année", niveau: "Licence 1", students: 78, sessions: 3, ues: 6, is_active: true },
  { id: "f2", code: "SIL2", label: "Systèmes Informatiques et Logiciels — 2ème Année", niveau: "Licence 2", students: 54, sessions: 2, ues: 7, is_active: true },
  { id: "f3", code: "GB1", label: "Génie Biomédical — 1ère Année", niveau: "Licence 1", students: 65, sessions: 3, ues: 5, is_active: true },
  { id: "f4", code: "GB2", label: "Génie Biomédical — 2ème Année", niveau: "Licence 2", students: 48, sessions: 2, ues: 6, is_active: true },
  { id: "f5", code: "INFO3", label: "Informatique — 3ème Année", niveau: "Licence 3", students: 32, sessions: 2, ues: 8, is_active: true },
  { id: "f6", code: "TC", label: "Tronc Commun", niveau: "Prépa", students: 120, sessions: 1, ues: 4, is_active: false },
];

const NIVEAUX = ["Prépa", "Licence 1", "Licence 2", "Licence 3", "Master 1", "Master 2", "Doctorat"];

export default function FilieresPage() {
  const [search, setSearch] = useState("");
  const [annee, setAnnee] = useState("a1");
  const [showDialog, setShowDialog] = useState(false);
  const [form, setForm] = useState({ code: "", label: "", niveau: "", is_active: true });

  const filtered = MOCK_FILIERES.filter(f =>
    f.code.toLowerCase().includes(search.toLowerCase()) ||
    f.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = () => {
    toast.success(`Filière ${form.code} créée avec succès`);
    setShowDialog(false);
    setForm({ code: "", label: "", niveau: "", is_active: true });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Filières" description="Gérez les filières de votre université par année académique">
        <Button size="sm" onClick={() => setShowDialog(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle filière
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Select value={annee} onValueChange={setAnnee}>
          <SelectTrigger className="w-full sm:w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MOCK_ANNEES.map(a => (
              <SelectItem key={a.id} value={a.id}>
                {a.label} {a.is_active && <Badge variant="success" className="ml-2 text-[9px] py-0">Active</Badge>}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher une filière..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Filières actives</p>
          <p className="text-2xl font-display font-bold">{MOCK_FILIERES.filter(f => f.is_active).length}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Total étudiants</p>
          <p className="text-2xl font-display font-bold">{MOCK_FILIERES.reduce((a, f) => a + f.students, 0)}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Total sessions</p>
          <p className="text-2xl font-display font-bold">{MOCK_FILIERES.reduce((a, f) => a + f.sessions, 0)}</p>
        </Card>
      </div>

      {/* Filieres grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(f => (
          <Card key={f.id} className={cn("hover:shadow-md transition-shadow", !f.is_active && "opacity-60")}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div className="flex items-center gap-1">
                  <Badge variant={f.is_active ? "success" : "muted"} className="text-[10px]">
                    {f.is_active ? "Active" : "Archivée"}
                  </Badge>
                  <Button variant="ghost" size="icon-sm" onClick={() => toast.info("Menu actions")}>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg font-display font-bold">{f.code}</span>
                  <Badge variant="outline" className="text-[10px]">{f.niveau}</Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{f.label}</p>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-border pt-3">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>Étudiants</span>
                  </div>
                  <p className="text-sm font-semibold mt-0.5">{f.students}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                    <BookOpen className="h-3 w-3" />
                    <span>UE</span>
                  </div>
                  <p className="text-sm font-semibold mt-0.5">{f.ues}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                    <GraduationCap className="h-3 w-3" />
                    <span>Sessions</span>
                  </div>
                  <p className="text-sm font-semibold mt-0.5">{f.sessions}</p>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => toast.info("Modifier " + f.code)}>
                  <Edit className="h-3 w-3" />
                  Modifier
                </Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => toast.success("Filière clonée")}>
                  <Copy className="h-3 w-3" />
                  Cloner
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={() => toast.success("Filière archivée")}>
                  <Archive className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add new card */}
        <button
          onClick={() => setShowDialog(true)}
          className="border-2 border-dashed border-border rounded-xl p-5 flex flex-col items-center justify-center gap-3 text-muted-foreground hover:border-primary/50 hover:text-primary hover:bg-primary/5 transition-all min-h-[200px]"
        >
          <div className="h-10 w-10 rounded-xl border-2 border-dashed border-current flex items-center justify-center">
            <Plus className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium">Nouvelle filière</span>
        </button>
      </div>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Créer une filière</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Code *</Label>
              <Input className="mt-1" placeholder="SIL1, GB2, INFO3..." value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} />
            </div>
            <div>
              <Label>Intitulé complet *</Label>
              <Input className="mt-1" placeholder="Systèmes Informatiques — 1ère Année" value={form.label} onChange={e => setForm(f => ({ ...f, label: e.target.value }))} />
            </div>
            <div>
              <Label>Niveau *</Label>
              <Select value={form.niveau} onValueChange={v => setForm(f => ({ ...f, niveau: v }))}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Choisir un niveau..." /></SelectTrigger>
                <SelectContent>
                  {NIVEAUX.map(n => <SelectItem key={n} value={n}>{n}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium">Filière active</p>
                <p className="text-xs text-muted-foreground">Visible dans les sélecteurs</p>
              </div>
              <Switch checked={form.is_active} onCheckedChange={v => setForm(f => ({ ...f, is_active: v }))} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={!form.code || !form.label || !form.niveau}>
              <Plus className="h-4 w-4" />
              Créer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
