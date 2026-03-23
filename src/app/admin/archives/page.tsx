"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/index";
import { Search, Download, FileText, Eye, Filter, Archive } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";

const MOCK_ARCHIVES = [
  { id: "a1", session: "Session Normale S1", filiere: "SIL1", annee: "2022-2023", published_at: "2023-01-20", total: 78, admis: 55, ajournes: 23, taux: 70.5 },
  { id: "a2", session: "Session Normale S2", filiere: "SIL1", annee: "2022-2023", published_at: "2023-06-15", total: 74, admis: 60, ajournes: 14, taux: 81.1 },
  { id: "a3", session: "Rattrapage S1", filiere: "SIL1", annee: "2022-2023", published_at: "2023-03-10", total: 23, admis: 14, ajournes: 9, taux: 60.9 },
  { id: "a4", session: "Session Normale S1", filiere: "GB1", annee: "2022-2023", published_at: "2023-01-22", total: 65, admis: 50, ajournes: 15, taux: 76.9 },
  { id: "a5", session: "Session Normale S1", filiere: "SIL1", annee: "2021-2022", published_at: "2022-01-18", total: 71, admis: 48, ajournes: 23, taux: 67.6 },
  { id: "a6", session: "Session Normale S2", filiere: "SIL1", annee: "2021-2022", published_at: "2022-06-10", total: 68, admis: 55, ajournes: 13, taux: 80.9 },
];

export default function ArchivesPage() {
  const [search, setSearch] = useState("");
  const [anneeFilter, setAnneeFilter] = useState("all");
  const [filiereFilter, setFiliereFilter] = useState("all");

  const filtered = MOCK_ARCHIVES.filter(a =>
    (anneeFilter === "all" || a.annee === anneeFilter) &&
    (filiereFilter === "all" || a.filiere === filiereFilter) &&
    (a.session.toLowerCase().includes(search.toLowerCase()) || a.filiere.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Archives" description="Consultez et téléchargez les PV des sessions passées">
        <Button variant="outline" size="sm" onClick={() => toast.success("Export global téléchargé")}>
          <Download className="h-4 w-4" />
          Export global
        </Button>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={anneeFilter} onValueChange={setAnneeFilter}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Année" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les années</SelectItem>
            <SelectItem value="2022-2023">2022-2023</SelectItem>
            <SelectItem value="2021-2022">2021-2022</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filiereFilter} onValueChange={setFiliereFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Filière" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes</SelectItem>
            <SelectItem value="SIL1">SIL1</SelectItem>
            <SelectItem value="GB1">GB1</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Année", "Filière", "Session", "Date publication", "Total", "Admis", "Ajournés", "Taux", ""].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(a => (
                  <tr key={a.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3"><Badge variant="outline" className="text-xs">{a.annee}</Badge></td>
                    <td className="px-4 py-3 font-semibold">{a.filiere}</td>
                    <td className="px-4 py-3">{a.session}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(a.published_at)}</td>
                    <td className="px-4 py-3 text-center">{a.total}</td>
                    <td className="px-4 py-3 text-center text-success font-medium">{a.admis}</td>
                    <td className="px-4 py-3 text-center text-destructive font-medium">{a.ajournes}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`font-semibold ${a.taux >= 75 ? "text-success" : a.taux >= 60 ? "text-warning" : "text-destructive"}`}>
                        {a.taux}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon-sm" onClick={() => toast.info("Voir PV archivé")}>
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" onClick={() => toast.success("PV téléchargé")}>
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Archive className="h-8 w-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">Aucune archive trouvée</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
