"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  Tabs, TabsList, TabsTrigger, TabsContent,
} from "@/components/ui/index";
import {
  FileText, Eye, Globe, Download, Send, CheckCircle2,
  XCircle, AlertTriangle, Printer, Filter, RefreshCcw,
} from "lucide-react";
import { cn, formatGrade, formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

// Mock PV data
const MOCK_SESSIONS = [
  { id: "s1", label: "Session Normale S1 2023-24", filiere: "SIL1", is_published: true, published_at: "2024-01-15T10:30:00Z" },
  { id: "s2", label: "Session Normale S1 2023-24", filiere: "GB1", is_published: false, published_at: null },
  { id: "s3", label: "Rattrapage S1 2023-24", filiere: "SIL1", is_published: false, published_at: null },
];

const MOCK_MATIERES = [
  { id: "m1", code: "MAT101", label: "Analyse 1", has_cc: true, has_ds: true, coefficient: 4, note_eliminatoire: 7 },
  { id: "m2", code: "ALG101", label: "Algèbre 1", has_cc: true, has_ds: true, coefficient: 3, note_eliminatoire: 7 },
  { id: "m3", code: "INFO101", label: "Initiation Info.", has_cc: true, has_ds: true, coefficient: 3, note_eliminatoire: 7 },
  { id: "m4", code: "ANG101", label: "Anglais Tech.", has_cc: false, has_ds: true, coefficient: 2, note_eliminatoire: 5 },
  { id: "m5", code: "ALGO101", label: "Algorithmique", has_cc: true, has_ds: true, coefficient: 4, note_eliminatoire: 7 },
];

const MOCK_RESULTS = [
  { id: "1", no: 1, matricule: "23INF001", nom: "ADOMOU Kossi Éric", notes: { m1: { cc: 13, ds: 11, moy: 12 }, m2: { cc: 15, ds: 14, moy: 14.5 }, m3: { cc: 12, ds: 10, moy: 11 }, m4: { cc: null, ds: 9, moy: 9 }, m5: { cc: 11, ds: 8, moy: 9.5 } }, moy_gen: 11.44, statut: "admis" },
  { id: "2", no: 2, matricule: "23INF002", nom: "AGOSSOU Afi Mariette", notes: { m1: { cc: 16, ds: 15, moy: 15.5 }, m2: { cc: 14, ds: 16, moy: 15 }, m3: { cc: 18, ds: 17, moy: 17.5 }, m4: { cc: null, ds: 14, moy: 14 }, m5: { cc: 15, ds: 14, moy: 14.5 } }, moy_gen: 15.54, statut: "admis" },
  { id: "3", no: 3, matricule: "23INF003", nom: "BELLO Ismaïl", notes: { m1: { cc: 5, ds: 4, moy: 4.5 }, m2: { cc: 8, ds: 6, moy: 7 }, m3: { cc: 10, ds: 9, moy: 9.5 }, m4: { cc: null, ds: 7, moy: 7 }, m5: { cc: 6, ds: 5, moy: 5.5 } }, moy_gen: 6.82, statut: "ajourné" },
  { id: "4", no: 4, matricule: "23INF004", nom: "CHABI Dossou", notes: { m1: { cc: 11, ds: 10, moy: 10.5 }, m2: { cc: 12, ds: 11, moy: 11.5 }, m3: { cc: 9, ds: 8, moy: 8.5 }, m4: { cc: null, ds: 11, moy: 11 }, m5: { cc: 10, ds: 12, moy: 11 } }, moy_gen: 10.44, statut: "admis" },
  { id: "5", no: 5, matricule: "23INF005", nom: "DOHOU Clarisse", notes: { m1: { cc: null, ds: null, moy: null }, m2: { cc: null, ds: null, moy: null }, m3: { cc: null, ds: null, moy: null }, m4: { cc: null, ds: null, moy: null }, m5: { cc: null, ds: null, moy: null } }, moy_gen: null, statut: "absent" },
];

export default function PVPage() {
  const [selectedSession, setSelectedSession] = useState(MOCK_SESSIONS[0]);
  const [filterStatut, setFilterStatut] = useState("all");
  const [publishing, setPublishing] = useState(false);

  const filtered = MOCK_RESULTS.filter(r => filterStatut === "all" || r.statut === filterStatut);
  const admis = MOCK_RESULTS.filter(r => r.statut === "admis").length;
  const ajournes = MOCK_RESULTS.filter(r => r.statut === "ajourné").length;
  const absents = MOCK_RESULTS.filter(r => r.statut === "absent").length;
  const successRate = ((admis / (admis + ajournes)) * 100).toFixed(1);

  const handlePublish = async () => {
    setPublishing(true);
    await new Promise(r => setTimeout(r, 1500));
    setPublishing(false);
    toast.success("PV publié avec succès ! Les étudiants ont été notifiés.");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="PV de délibération" description="Générez, prévisualisez et publiez les procès-verbaux officiels">
        <Button variant="outline" size="sm">
          <Printer className="h-4 w-4" />
          Imprimer
        </Button>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
        {!selectedSession.is_published ? (
          <Button size="sm" onClick={handlePublish} loading={publishing}>
            <Send className="h-4 w-4" />
            Publier le PV
          </Button>
        ) : (
          <Button size="sm" variant="outline" onClick={() => toast.success("PV dépublié")}>
            <XCircle className="h-4 w-4" />
            Dépublier
          </Button>
        )}
      </PageHeader>

      {/* Session selector */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={selectedSession.id} onValueChange={id => setSelectedSession(MOCK_SESSIONS.find(s => s.id === id)!)}>
          <SelectTrigger className="w-80">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MOCK_SESSIONS.map(s => (
              <SelectItem key={s.id} value={s.id}>
                {s.filiere} — {s.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {selectedSession.is_published ? (
          <Badge variant="success" className="gap-1.5">
            <CheckCircle2 className="h-3 w-3" />
            Publié le {formatDateTime(selectedSession.published_at!)}
          </Badge>
        ) : (
          <Badge variant="muted" className="gap-1.5">
            <AlertTriangle className="h-3 w-3" />
            Brouillon — non publié
          </Badge>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Inscrits</p>
          <p className="text-2xl font-display font-bold">{MOCK_RESULTS.length}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Admis</p>
          <p className="text-2xl font-display font-bold text-success">{admis}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Ajournés</p>
          <p className="text-2xl font-display font-bold text-destructive">{ajournes}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Taux réussite</p>
          <p className="text-2xl font-display font-bold text-primary">{successRate}%</p>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <div className="flex gap-2">
          {["all", "admis", "ajourné", "absent"].map(s => (
            <Button
              key={s}
              variant={filterStatut === s ? "default" : "outline"}
              size="sm"
              className="capitalize"
              onClick={() => setFilterStatut(s)}
            >
              {s === "all" ? "Tous" : s}
            </Button>
          ))}
        </div>
      </div>

      {/* PV Table — the main feature */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            PV de délibération — {selectedSession.filiere} — {selectedSession.label}
          </CardTitle>
          <CardDescription>
            Format officiel · Cellules rouges = note sous le seuil éliminatoire
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="border border-primary/20 px-2 py-2 text-left font-semibold">N°</th>
                  <th className="border border-primary/20 px-2 py-2 text-left font-semibold whitespace-nowrap">Matricule</th>
                  <th className="border border-primary/20 px-2 py-2 text-left font-semibold">Nom & Prénoms</th>
                  {MOCK_MATIERES.map(m => (
                    <th key={m.id} colSpan={m.has_cc ? 3 : 2} className="border border-primary/20 px-2 py-1.5 text-center font-semibold whitespace-nowrap">
                      {m.code}
                      <div className="text-[9px] font-normal opacity-80">{m.label}</div>
                      <div className="flex text-[9px] font-normal mt-0.5">
                        {m.has_cc && <span className="flex-1 border-t border-primary/20 pt-0.5">CC</span>}
                        <span className="flex-1 border-t border-primary/20 pt-0.5">DS</span>
                        <span className="flex-1 border-t border-primary/20 pt-0.5">Moy</span>
                      </div>
                    </th>
                  ))}
                  <th className="border border-primary/20 px-2 py-2 text-center font-semibold">Moy/Gén</th>
                  <th className="border border-primary/20 px-2 py-2 text-center font-semibold">Statut</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => {
                  const rowBg = i % 2 === 0 ? "bg-background" : "bg-muted/20";
                  return (
                    <tr key={r.id} className={cn(rowBg, "hover:bg-primary/5 transition-colors")}>
                      <td className="border border-border px-2 py-1.5 text-center text-muted-foreground">{r.no}</td>
                      <td className="border border-border px-2 py-1.5 font-mono font-medium whitespace-nowrap">{r.matricule}</td>
                      <td className="border border-border px-2 py-1.5 font-medium whitespace-nowrap">{r.nom}</td>
                      {MOCK_MATIERES.map(m => {
                        const note = r.notes[m.id as keyof typeof r.notes];
                        const isFailed = (n: number | null) => n !== null && n < m.note_eliminatoire;
                        return (
                          <>
                            {m.has_cc && (
                              <td key={`${r.id}-${m.id}-cc`} className={cn("border border-border px-2 py-1.5 text-center", isFailed(note?.cc) && "cell-failed")}>
                                {formatGrade(note?.cc)}
                              </td>
                            )}
                            <td key={`${r.id}-${m.id}-ds`} className={cn("border border-border px-2 py-1.5 text-center", isFailed(note?.ds) && "cell-failed")}>
                              {formatGrade(note?.ds)}
                            </td>
                            <td key={`${r.id}-${m.id}-moy`} className={cn("border border-border px-2 py-1.5 text-center font-semibold", isFailed(note?.moy) && "cell-failed")}>
                              {formatGrade(note?.moy)}
                            </td>
                          </>
                        );
                      })}
                      <td className={cn("border border-border px-2 py-1.5 text-center font-bold", r.moy_gen !== null && r.moy_gen < 10 && "cell-failed")}>
                        {formatGrade(r.moy_gen)}
                      </td>
                      <td className="border border-border px-2 py-1.5 text-center">
                        <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-semibold", r.statut === "admis" ? "badge-admis" : r.statut === "ajourné" ? "badge-ajourné" : "badge-absent")}>
                          {r.statut.charAt(0).toUpperCase() + r.statut.slice(1)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
