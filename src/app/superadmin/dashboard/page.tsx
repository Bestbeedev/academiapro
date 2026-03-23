"use client";

import { StatCard } from "@/components/shared/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Users, FileText, TrendingUp, DollarSign, Activity, ArrowRight, Globe } from "lucide-react";
import { formatNumber, formatCurrency, formatDate } from "@/lib/utils";
import Link from "next/link";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

const MRR_DATA = [
  { month: "Août 23", mrr: 580 }, { month: "Sep", mrr: 870 }, { month: "Oct", mrr: 1160 },
  { month: "Nov", mrr: 1450 }, { month: "Déc", mrr: 1740 }, { month: "Jan 24", mrr: 2030 },
  { month: "Fév", mrr: 2320 }, { month: "Mar", mrr: 2610 },
];

const PLAN_DIST = [
  { name: "Starter", value: 12, color: "hsl(215, 20%, 55%)" },
  { name: "Pro", value: 27, color: "hsl(221, 83%, 38%)" },
  { name: "Enterprise", value: 4, color: "hsl(145, 63%, 32%)" },
];

const RECENT_UNIVS = [
  { id: "u1", name: "Université de Cotonou", country: "Bénin", plan: "pro", students: 1247, created_at: "2023-10-01" },
  { id: "u2", name: "UCAD", country: "Sénégal", plan: "pro", students: 3210, created_at: "2023-11-15" },
  { id: "u3", name: "INP-HB", country: "Côte d'Ivoire", plan: "enterprise", students: 5680, created_at: "2023-12-01" },
  { id: "u4", name: "Univ. de Yaoundé", country: "Cameroun", plan: "starter", students: 320, created_at: "2024-01-05" },
];

const PLAN_BADGE: Record<string, "default" | "secondary" | "success"> = { starter: "secondary", pro: "default", enterprise: "success" };

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Vue globale" description="Métriques de la plateforme AcademiaPro en temps réel">
        <Badge variant="success" className="gap-1.5"><Activity className="h-3 w-3" />Tous les systèmes opérationnels</Badge>
      </PageHeader>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Universités actives" value={43} icon={Building2} variant="primary" trend={{ value: 12, label: "ce mois" }} />
        <StatCard title="Étudiants total" value={formatNumber(48_320)} icon={Users} variant="default" trend={{ value: 8.5, label: "vs mois dernier" }} />
        <StatCard title="MRR" value={formatCurrency(2610)} icon={DollarSign} variant="success" trend={{ value: 15.2, label: "vs mois dernier" }} />
        <StatCard title="PV publiés / mois" value={127} icon={FileText} variant="warning" trend={{ value: 23, label: "vs mois dernier" }} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Évolution du MRR</CardTitle>
            <CardDescription>Revenu mensuel récurrent sur les 8 derniers mois</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={MRR_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}€`} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} formatter={(v: number) => [`${v}€`, "MRR"]} />
                <Line type="monotone" dataKey="mrr" stroke="hsl(221, 83%, 38%)" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition des plans</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={PLAN_DIST} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {PLAN_DIST.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Legend formatter={(v) => <span className="text-xs text-foreground">{v}</span>} />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent universities */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Dernières universités</CardTitle>
              <CardDescription>Nouvelles inscriptions sur la plateforme</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/superadmin/universities"><ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Université", "Pays", "Plan", "Étudiants", "Inscrite le"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {RECENT_UNIVS.map(u => (
                  <tr key={u.id} className="hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="h-4 w-4 text-primary" />
                        </div>
                        <span className="font-medium">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Globe className="h-3.5 w-3.5" />
                        {u.country}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={PLAN_BADGE[u.plan]} className="capitalize text-xs">{u.plan}</Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{u.students.toLocaleString()}</td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(u.created_at)}</td>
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
