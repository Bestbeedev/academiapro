"use client";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, AlertCircle, Download, Building2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";

const MONTHLY_DATA = [
  { month: "Sep 23", revenue: 580 },
  { month: "Oct", revenue: 870 },
  { month: "Nov", revenue: 1160 },
  { month: "Déc", revenue: 1450 },
  { month: "Jan 24", revenue: 1740 },
  { month: "Fév", revenue: 2030 },
  { month: "Mar", revenue: 2610 },
];

const INVOICES = [
  { id: "inv_031", university: "INP-HB", plan: "enterprise", amount: 299, date: "2024-03-01", status: "payé" },
  { id: "inv_030", university: "UCAD", plan: "pro", amount: 29, date: "2024-03-01", status: "payé" },
  { id: "inv_029", university: "Univ. Cotonou", plan: "pro", amount: 29, date: "2024-03-01", status: "en_attente" },
  { id: "inv_028", university: "Univ. Yaoundé", plan: "starter", amount: 0, date: "2024-03-01", status: "payé" },
  { id: "inv_027", university: "Sup Management", plan: "pro", amount: 29, date: "2024-02-01", status: "échoué" },
];

const STATUS_BADGE: Record<string, "success" | "warning" | "destructive" | "muted"> = {
  payé: "success", en_attente: "warning", échoué: "destructive",
};

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Facturation globale" description="Revenus, factures et paiements de toutes les universités">
        <Button variant="outline" size="sm" onClick={() => toast.success("Export téléchargé")}>
          <Download className="h-4 w-4" />
          Export comptable
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="MRR" value={formatCurrency(2610)} icon={DollarSign} variant="success" trend={{ value: 15, label: "vs mars" }} />
        <StatCard title="ARR" value={formatCurrency(31320)} icon={TrendingUp} variant="primary" />
        <StatCard title="Factures en attente" value={3} icon={AlertCircle} variant="warning" />
        <StatCard title="Chiffre d'affaires YTD" value={formatCurrency(11890)} icon={DollarSign} variant="default" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenus mensuels</CardTitle>
          <CardDescription>Évolution du MRR depuis le lancement</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}€`} />
              <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} formatter={(v: number) => [`${v}€`, "Revenus"]} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Factures récentes</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["N° Facture", "Université", "Plan", "Montant", "Date", "Statut", ""].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {INVOICES.map(inv => (
                  <tr key={inv.id} className="hover:bg-muted/20">
                    <td className="px-4 py-3"><code className="text-xs font-mono">{inv.id}</code></td>
                    <td className="px-4 py-3 font-medium">{inv.university}</td>
                    <td className="px-4 py-3"><Badge variant="outline" className="text-xs capitalize">{inv.plan}</Badge></td>
                    <td className="px-4 py-3 font-semibold">{inv.amount === 0 ? "—" : `${inv.amount}€`}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(inv.date)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_BADGE[inv.status] ?? "muted"} className="text-xs">{inv.status}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => toast.success("Facture téléchargée")}>
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                        {inv.status === "en_attente" && (
                          <Button variant="ghost" size="sm" className="text-warning text-xs" onClick={() => toast.success("Relance envoyée")}>
                            Relancer
                          </Button>
                        )}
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
