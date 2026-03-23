"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/index";
import { Building2, Search, Globe, Users, Eye, Ban, CreditCard, MoreHorizontal, Plus } from "lucide-react";
import { formatDate, formatNumber } from "@/lib/utils";
import { toast } from "sonner";

const PLAN_BADGE: Record<string, "default" | "secondary" | "success" | "muted"> = {
  starter: "secondary", pro: "default", enterprise: "success",
};

const MOCK_UNIVS = [
  { id: "u1", name: "Université de Cotonou", slug: "univ-cotonou", country: "Bénin", plan: "pro", students: 1247, sessions: 8, is_active: true, created_at: "2023-10-01", contact_email: "admin@univ-cotonou.bj" },
  { id: "u2", name: "UCAD", slug: "ucad", country: "Sénégal", plan: "pro", students: 3210, sessions: 22, is_active: true, created_at: "2023-11-15", contact_email: "admin@ucad.sn" },
  { id: "u3", name: "INP-HB", slug: "inp-hb", country: "Côte d'Ivoire", plan: "enterprise", students: 5680, sessions: 45, is_active: true, created_at: "2023-12-01", contact_email: "admin@inphb.ci" },
  { id: "u4", name: "Université de Yaoundé", slug: "univ-yaounde", country: "Cameroun", plan: "starter", students: 320, sessions: 2, is_active: true, created_at: "2024-01-05", contact_email: "admin@uy.cm" },
  { id: "u5", name: "Université Omar Bongo", slug: "uob", country: "Gabon", plan: "starter", students: 180, sessions: 1, is_active: false, created_at: "2023-09-15", contact_email: "admin@uob.ga" },
];

export default function UniversitiesPage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = MOCK_UNIVS.filter(u =>
    (planFilter === "all" || u.plan === planFilter) &&
    (statusFilter === "all" || (statusFilter === "active" ? u.is_active : !u.is_active)) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.country.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Universités" description={`${MOCK_UNIVS.length} établissements inscrits sur la plateforme`}>
        <Button size="sm" onClick={() => toast.info("Créer une université manuellement")}>
          <Plus className="h-4 w-4" />
          Ajouter
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total", value: MOCK_UNIVS.length, color: "" },
          { label: "Actives", value: MOCK_UNIVS.filter(u => u.is_active).length, color: "text-success" },
          { label: "Pro", value: MOCK_UNIVS.filter(u => u.plan === "pro").length, color: "text-primary" },
          { label: "Enterprise", value: MOCK_UNIVS.filter(u => u.plan === "enterprise").length, color: "text-warning" },
        ].map(s => (
          <Card key={s.label} className="p-4 text-center">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className={`text-2xl font-display font-bold ${s.color}`}>{s.value}</p>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Nom, pays..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={planFilter} onValueChange={setPlanFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Plan" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les plans</SelectItem>
            <SelectItem value="starter">Starter</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Statut" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            <SelectItem value="active">Actifs</SelectItem>
            <SelectItem value="inactive">Suspendus</SelectItem>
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
                  {["Université", "Pays", "Plan", "Étudiants", "Sessions", "Statut", "Depuis", ""].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map(u => (
                  <tr key={u.id} className={`hover:bg-muted/20 transition-colors ${!u.is_active ? "opacity-60" : ""}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{u.name}</p>
                          <p className="text-[10px] text-muted-foreground">{u.contact_email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Globe className="h-3 w-3" />{u.country}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={PLAN_BADGE[u.plan]} className="capitalize text-xs">{u.plan}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1.5 text-xs">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        {formatNumber(u.students)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{u.sessions}</td>
                    <td className="px-4 py-3">
                      <Badge variant={u.is_active ? "success" : "muted"} className="text-xs">
                        {u.is_active ? "Active" : "Suspendue"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{formatDate(u.created_at)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon-sm" title="Voir détail" onClick={() => toast.info("Détail " + u.name)}>
                          <Eye className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="Changer plan" onClick={() => toast.info("Modifier le plan")}>
                          <CreditCard className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title={u.is_active ? "Suspendre" : "Activer"} onClick={() => toast.success(`Compte ${u.is_active ? "suspendu" : "réactivé"}`)}>
                          <Ban className="h-3.5 w-3.5 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
