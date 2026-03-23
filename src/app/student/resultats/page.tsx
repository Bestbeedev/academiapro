"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/index";
import { Download, Printer, CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import { cn, formatGrade, formatDate } from "@/lib/utils";
import { toast } from "sonner";

const SESSIONS = [
  { id: "s1", label: "Session Normale S1 2023-24" },
  { id: "s2", label: "Rattrapage S2 2022-23" },
];

const RESULTS = {
  s1: {
    session: "Session Normale S1 2023-24",
    filiere: "SIL1",
    semestre: 1,
    published_at: "2024-01-15",
    moy_gen: 11.44,
    statut: "admis",
    ues: [
      {
        code: "UE-MAT", label: "Mathématiques", semestre: 1,
        matieres: [
          { code: "MAT101", label: "Analyse 1", cc: 13, ds: 11, moy: 12, coefficient: 4, note_eliminatoire: 7 },
          { code: "ALG101", label: "Algèbre 1", cc: 15, ds: 14, moy: 14.5, coefficient: 3, note_eliminatoire: 7 },
        ],
      },
      {
        code: "UE-INFO", label: "Informatique", semestre: 1,
        matieres: [
          { code: "INFO101", label: "Initiation à l'Informatique", cc: 12, ds: 10, moy: 11, coefficient: 3, note_eliminatoire: 7 },
          { code: "ALGO101", label: "Algorithmique", cc: 11, ds: 8, moy: 9.5, coefficient: 4, note_eliminatoire: 7 },
        ],
      },
      {
        code: "UE-TRANS", label: "Transversal", semestre: 1,
        matieres: [
          { code: "ANG101", label: "Anglais Technique", cc: null, ds: 9, moy: 9, coefficient: 2, note_eliminatoire: 5 },
        ],
      },
    ],
  },
};

export default function ResultatsPage({ params }: { params: { sessionId?: string } }) {
  const sessionId = "s1";
  const data = RESULTS[sessionId as keyof typeof RESULTS];

  if (!data) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
        <p>Session introuvable</p>
      </div>
    );
  }

  const isAdmis = data.statut === "admis";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-display font-bold">Mes résultats</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{data.filiere} · {data.session}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue={sessionId}>
            <SelectTrigger className="w-60">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SESSIONS.map(s => (
                <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" onClick={() => toast.success("PDF téléchargé")}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Status summary */}
      <div className={cn(
        "rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center gap-4",
        isAdmis ? "bg-success/10 border border-success/20" : "bg-destructive/10 border border-destructive/20"
      )}>
        <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0",
          isAdmis ? "bg-success/20" : "bg-destructive/20"
        )}>
          {isAdmis
            ? <CheckCircle2 className="h-7 w-7 text-success" />
            : <XCircle className="h-7 w-7 text-destructive" />
          }
        </div>
        <div className="flex-1">
          <p className={cn("text-xl font-display font-bold", isAdmis ? "text-success" : "text-destructive")}>
            {isAdmis ? "Admis(e)" : "Ajourné(e)"}
          </p>
          <p className="text-sm text-muted-foreground">
            Publié le {formatDate(data.published_at)} · Semestre {data.semestre}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-3xl font-display font-bold">{formatGrade(data.moy_gen)}</p>
          <p className="text-xs text-muted-foreground">Moyenne générale / 20</p>
        </div>
      </div>

      {/* Results by UE */}
      <div className="space-y-4">
        {data.ues.map(ue => {
          const ueMoy = ue.matieres.reduce((sum, m) => sum + (m.moy ?? 0) * m.coefficient, 0) /
            ue.matieres.reduce((sum, m) => sum + m.coefficient, 0);
          return (
            <Card key={ue.code}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm">{ue.code} — {ue.label}</CardTitle>
                    <CardDescription className="text-xs mt-0.5">
                      Coefficient total : {ue.matieres.reduce((a, m) => a + m.coefficient, 0)}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-display font-bold">{formatGrade(ueMoy)}</p>
                    <p className="text-[10px] text-muted-foreground">Moy. UE</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-t border-b border-border bg-muted/20">
                        <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Matière</th>
                        <th className="text-center px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">CC</th>
                        <th className="text-center px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">DS</th>
                        <th className="text-center px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Moy</th>
                        <th className="text-center px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Coeff.</th>
                        <th className="text-center px-4 py-2.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">Statut</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {ue.matieres.map(m => {
                        const failed = m.moy !== null && m.moy < m.note_eliminatoire;
                        return (
                          <tr key={m.code} className={cn("hover:bg-muted/20 transition-colors", failed && "bg-destructive/5")}>
                            <td className="px-4 py-3">
                              <div>
                                <p className="font-medium">{m.label}</p>
                                <code className="text-[10px] text-muted-foreground">{m.code}</code>
                              </div>
                            </td>
                            <td className={cn("px-4 py-3 text-center", m.cc !== null && m.cc < m.note_eliminatoire && "text-destructive font-semibold")}>
                              {formatGrade(m.cc)}
                            </td>
                            <td className={cn("px-4 py-3 text-center", m.ds !== null && m.ds < m.note_eliminatoire && "text-destructive font-semibold")}>
                              {formatGrade(m.ds)}
                            </td>
                            <td className={cn("px-4 py-3 text-center font-bold", failed ? "text-destructive" : "text-foreground")}>
                              {formatGrade(m.moy)}
                            </td>
                            <td className="px-4 py-3 text-center text-muted-foreground">{m.coefficient}</td>
                            <td className="px-4 py-3 text-center">
                              {failed
                                ? <Badge variant="destructive" className="text-[10px]">Ajourné</Badge>
                                : <Badge variant="success" className="text-[10px]">Validé</Badge>
                              }
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Note */}
      <p className="text-xs text-muted-foreground text-center">
        Note éliminatoire : toute note inférieure au seuil est marquée en rouge.
        Téléchargez votre relevé officiel depuis l'onglet Documents.
      </p>
    </div>
  );
}
