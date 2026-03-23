"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/index";
import { Search, Download, Filter } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { toast } from "sonner";

const ACTION_COLORS: Record<string, string> = {
  "results.imported": "text-primary",
  "session.published": "text-success",
  "session.unpublished": "text-warning",
  "pv.generated": "text-blue-500",
  "student.created": "text-purple-500",
  "admin.invited": "text-orange-500",
  "plan.changed": "text-pink-500",
  "university.suspended": "text-destructive",
};

const MOCK_LOGS = [
  { id: "1", created_at: "2024-01-20T14:30:00Z", university: "Univ. Cotonou", user: "Koffi Mensah", action: "results.imported", entity_type: "session", details: "SIL1 — Session Normale S1", ip: "197.149.0.1" },
  { id: "2", created_at: "2024-01-20T14:32:00Z", university: "Univ. Cotonou", user: "Koffi Mensah", action: "session.published", entity_type: "session", details: "SIL1 — 78 étudiants notifiés", ip: "197.149.0.1" },
  { id: "3", created_at: "2024-01-20T13:15:00Z", university: "UCAD", user: "Afi Diallo", action: "student.created", entity_type: "student", details: "Matricule 24UCF001", ip: "41.82.10.2" },
  { id: "4", created_at: "2024-01-20T11:00:00Z", university: "INP-HB", user: "Admin SaaS", action: "plan.changed", entity_type: "university", details: "Pro → Enterprise", ip: "10.0.0.1" },
  { id: "5", created_at: "2024-01-19T16:45:00Z", university: "Sup Management", user: "Admin SaaS", action: "university.suspended", entity_type: "university", details: "Paiement en échec depuis 30j", ip: "10.0.0.1" },
  { id: "6", created_at: "2024-01-19T10:20:00Z", university: "UCAD", user: "Fatoumata Diallo", action: "pv.generated", entity_type: "session", details: "GB1 — S1 2023-24", ip: "41.82.10.5" },
  { id: "7", created_at: "2024-01-18T09:00:00Z", university: "Univ. Cotonou", user: "Koffi Mensah", action: "admin.invited", entity_type: "admin", details: "afi.dohounou@univ.bj — Secrétariat", ip: "197.149.0.1" },
];

export default function AuditPage() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const filtered = MOCK_LOGS.filter(l =>
    (actionFilter === "all" || l.action === actionFilter) &&
    (l.university.toLowerCase().includes(search.toLowerCase()) ||
      l.user.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Audit trail" description="Journal complet de toutes les actions sur la plateforme">
        <Button variant="outline" size="sm" onClick={() => toast.success("Export CSV téléchargé")}>
          <Download className="h-4 w-4" />
          Exporter CSV
        </Button>
      </PageHeader>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Université, utilisateur, action..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Type d'action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les actions</SelectItem>
            <SelectItem value="results.imported">Import résultats</SelectItem>
            <SelectItem value="session.published">Publication PV</SelectItem>
            <SelectItem value="student.created">Ajout étudiant</SelectItem>
            <SelectItem value="plan.changed">Changement plan</SelectItem>
            <SelectItem value="university.suspended">Suspension</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Date & heure", "Université", "Utilisateur", "Action", "Détails", "IP"].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(log => (
                  <tr key={log.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">{formatDateTime(log.created_at)}</td>
                    <td className="px-4 py-3 font-medium whitespace-nowrap">{log.university}</td>
                    <td className="px-4 py-3 whitespace-nowrap">{log.user}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <code className={`font-mono font-semibold ${ACTION_COLORS[log.action] ?? "text-foreground"}`}>
                        {log.action}
                      </code>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{log.details}</td>
                    <td className="px-4 py-3">
                      <code className="text-muted-foreground font-mono text-[10px]">{log.ip}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p className="text-sm">Aucun log trouvé</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
