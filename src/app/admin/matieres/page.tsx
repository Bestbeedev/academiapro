"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
  Label, Switch, Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/index";
import { Plus, GripVertical, Edit, Trash2, BookOpen, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_UES = [
  {
    id: "ue1", code: "UE-MAT", label: "Mathématiques", semestre: 1, coefficient_total: 7,
    matieres: [
      { id: "m1", code: "MAT101", label: "Analyse 1", coefficient: 4, has_cc: true, has_ds: true, note_eliminatoire: 7 },
      { id: "m2", code: "ALG101", label: "Algèbre 1", coefficient: 3, has_cc: true, has_ds: true, note_eliminatoire: 7 },
    ],
  },
  {
    id: "ue2", code: "UE-INFO", label: "Informatique", semestre: 1, coefficient_total: 10,
    matieres: [
      { id: "m3", code: "INFO101", label: "Initiation à l'Informatique", coefficient: 3, has_cc: true, has_ds: true, note_eliminatoire: 7 },
      { id: "m4", code: "ALGO101", label: "Algorithmique", coefficient: 4, has_cc: true, has_ds: true, note_eliminatoire: 7 },
      { id: "m5", code: "ARCH101", label: "Architecture des ordinateurs", coefficient: 3, has_cc: false, has_ds: true, note_eliminatoire: 5 },
    ],
  },
  {
    id: "ue3", code: "UE-TRANS", label: "Transversal", semestre: 1, coefficient_total: 4,
    matieres: [
      { id: "m6", code: "ANG101", label: "Anglais Technique", coefficient: 2, has_cc: false, has_ds: true, note_eliminatoire: 5 },
      { id: "m7", code: "EXPR101", label: "Expression Française", coefficient: 2, has_cc: true, has_ds: true, note_eliminatoire: 5 },
    ],
  },
];

export default function MatieresPage() {
  const [filiere, setFiliere] = useState("f1");
  const [semestre, setSemestre] = useState("1");
  const [expandedUEs, setExpandedUEs] = useState<Set<string>>(new Set(["ue1", "ue2", "ue3"]));
  const [showUEDialog, setShowUEDialog] = useState(false);
  const [showMatiereDialog, setShowMatiereDialog] = useState(false);
  const [selectedUE, setSelectedUE] = useState<string | null>(null);
  const [ueForm, setUeForm] = useState({ code: "", label: "", semestre: "1" });
  const [matiereForm, setMatiereForm] = useState({ code: "", label: "", coefficient: "", note_eliminatoire: "7", has_cc: true, has_ds: true });

  const toggleUE = (id: string) => {
    setExpandedUEs(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const totalCoeff = MOCK_UES.reduce((a, ue) => a + ue.coefficient_total, 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Matières & Unités d'Enseignement" description="Configurez les UE et matières de chaque filière">
        <Button variant="outline" size="sm" onClick={() => setShowMatiereDialog(true)}>
          <Plus className="h-4 w-4" />
          Matière
        </Button>
        <Button size="sm" onClick={() => setShowUEDialog(true)}>
          <Plus className="h-4 w-4" />
          Nouvelle UE
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Select value={filiere} onValueChange={setFiliere}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Filière" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="f1">SIL1</SelectItem>
            <SelectItem value="f2">SIL2</SelectItem>
            <SelectItem value="f3">GB1</SelectItem>
            <SelectItem value="f4">GB2</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex rounded-lg border border-border overflow-hidden">
          {["1", "2"].map(s => (
            <button
              key={s}
              onClick={() => setSemestre(s)}
              className={cn(
                "px-4 py-2 text-sm font-medium transition-colors",
                semestre === s ? "bg-primary text-primary-foreground" : "bg-background text-foreground hover:bg-muted"
              )}
            >
              Semestre {s}
            </button>
          ))}
        </div>
        <Badge variant="outline" className="self-center">
          Coefficient total : {totalCoeff}
        </Badge>
      </div>

      {/* UEs list */}
      <div className="space-y-3">
        {MOCK_UES.map(ue => (
          <Card key={ue.id} className="overflow-hidden">
            {/* UE header */}
            <button
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/30 transition-colors"
              onClick={() => toggleUE(ue.id)}
            >
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-semibold text-sm">{ue.code}</span>
                  <span className="text-sm text-muted-foreground">—</span>
                  <span className="text-sm font-medium truncate">{ue.label}</span>
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-xs text-muted-foreground">Semestre {ue.semestre}</span>
                  <span className="text-xs text-muted-foreground">{ue.matieres.length} matières</span>
                  <Badge variant="outline" className="text-[10px]">Coeff. {ue.coefficient_total}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button variant="ghost" size="icon-sm" onClick={e => { e.stopPropagation(); toast.info("Modifier " + ue.code); }}>
                  <Edit className="h-3.5 w-3.5" />
                </Button>
                {expandedUEs.has(ue.id)
                  ? <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  : <ChevronRight className="h-4 w-4 text-muted-foreground" />
                }
              </div>
            </button>

            {/* Matieres table */}
            {expandedUEs.has(ue.id) && (
              <div className="border-t border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/30 border-b border-border">
                      <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider w-8"></th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Code</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Matière</th>
                      <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">Coeff.</th>
                      <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">Note élim.</th>
                      <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">CC</th>
                      <th className="px-4 py-2 text-center text-xs font-medium text-muted-foreground uppercase tracking-wider">DS</th>
                      <th className="px-4 py-2 w-20"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {ue.matieres.map(m => (
                      <tr key={m.id} className="hover:bg-muted/20 transition-colors group">
                        <td className="px-3 py-2.5 text-muted-foreground">
                          <GripVertical className="h-4 w-4 opacity-0 group-hover:opacity-100 cursor-grab" />
                        </td>
                        <td className="px-4 py-2.5">
                          <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">{m.code}</code>
                        </td>
                        <td className="px-4 py-2.5 font-medium">{m.label}</td>
                        <td className="px-4 py-2.5 text-center">
                          <Badge variant="secondary" className="text-xs">{m.coefficient}</Badge>
                        </td>
                        <td className="px-4 py-2.5 text-center text-sm text-muted-foreground">{m.note_eliminatoire}/20</td>
                        <td className="px-4 py-2.5 text-center">
                          {m.has_cc
                            ? <span className="text-success text-xs font-medium">Oui</span>
                            : <span className="text-muted-foreground text-xs">Non</span>
                          }
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          {m.has_ds
                            ? <span className="text-success text-xs font-medium">Oui</span>
                            : <span className="text-muted-foreground text-xs">Non</span>
                          }
                        </td>
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon-sm" onClick={() => toast.info("Modifier " + m.label)}>
                              <Edit className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon-sm" onClick={() => toast.error("Matière supprimée")}>
                              <Trash2 className="h-3.5 w-3.5 text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="px-4 py-3 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary text-xs"
                    onClick={() => { setSelectedUE(ue.id); setShowMatiereDialog(true); }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Ajouter une matière à {ue.code}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* UE Dialog */}
      <Dialog open={showUEDialog} onOpenChange={setShowUEDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Créer une Unité d'Enseignement</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Code UE *</Label>
              <Input className="mt-1" placeholder="UE-MAT" value={ueForm.code} onChange={e => setUeForm(f => ({ ...f, code: e.target.value }))} />
            </div>
            <div>
              <Label>Intitulé *</Label>
              <Input className="mt-1" placeholder="Mathématiques" value={ueForm.label} onChange={e => setUeForm(f => ({ ...f, label: e.target.value }))} />
            </div>
            <div>
              <Label>Semestre *</Label>
              <Select value={ueForm.semestre} onValueChange={v => setUeForm(f => ({ ...f, semestre: v }))}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Semestre 1</SelectItem>
                  <SelectItem value="2">Semestre 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUEDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success("UE créée"); setShowUEDialog(false); }} disabled={!ueForm.code || !ueForm.label}>
              Créer l'UE
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Matiere Dialog */}
      <Dialog open={showMatiereDialog} onOpenChange={setShowMatiereDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>Ajouter une matière</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Code matière *</Label>
                <Input className="mt-1" placeholder="MAT101" value={matiereForm.code} onChange={e => setMatiereForm(f => ({ ...f, code: e.target.value }))} />
              </div>
              <div>
                <Label>Coefficient *</Label>
                <Input className="mt-1" type="number" placeholder="3" min="1" max="10" value={matiereForm.coefficient} onChange={e => setMatiereForm(f => ({ ...f, coefficient: e.target.value }))} />
              </div>
            </div>
            <div>
              <Label>Intitulé *</Label>
              <Input className="mt-1" placeholder="Analyse 1" value={matiereForm.label} onChange={e => setMatiereForm(f => ({ ...f, label: e.target.value }))} />
            </div>
            <div>
              <Label>Note éliminatoire</Label>
              <Input className="mt-1" type="number" placeholder="7" min="0" max="20" value={matiereForm.note_eliminatoire} onChange={e => setMatiereForm(f => ({ ...f, note_eliminatoire: e.target.value }))} />
            </div>
            <div className="flex gap-4">
              <div className="flex items-center justify-between flex-1 rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium">CC</p>
                  <p className="text-xs text-muted-foreground">Contrôle continu</p>
                </div>
                <Switch checked={matiereForm.has_cc} onCheckedChange={v => setMatiereForm(f => ({ ...f, has_cc: v }))} />
              </div>
              <div className="flex items-center justify-between flex-1 rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium">DS</p>
                  <p className="text-xs text-muted-foreground">Devoir surveillé</p>
                </div>
                <Switch checked={matiereForm.has_ds} onCheckedChange={v => setMatiereForm(f => ({ ...f, has_ds: v }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMatiereDialog(false)}>Annuler</Button>
            <Button onClick={() => { toast.success("Matière ajoutée"); setShowMatiereDialog(false); }} disabled={!matiereForm.code || !matiereForm.label || !matiereForm.coefficient}>
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
