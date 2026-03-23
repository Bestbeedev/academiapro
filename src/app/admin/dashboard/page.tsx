"use client";

import { StatCard } from "@/components/shared/stat-card";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users, FileText, GraduationCap, TrendingUp, Upload,
  Bell, Plus, ArrowRight, CheckCircle2, AlertCircle, Clock,
} from "lucide-react";
import Link from "next/link";
import { formatDate, formatNumber } from "@/lib/utils";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar,
} from "recharts";

// Mock data — replace with Supabase queries
const statsData = {
  totalStudents: 1247,
  totalSessions: 8,
  publishedSessions: 5,
  successRate: 73.4,
  totalFilieres: 6,
};

const successTrend = [
  { session: "S1 22-23", rate: 68 },
  { session: "S2 22-23", rate: 71 },
  { session: "S1 23-24", rate: 69 },
  { session: "Ratt 23-24", rate: 58 },
  { session: "S2 23-24", rate: 73 },
];

const filiereStats = [
  { name: "SIL1", admis: 45, ajournes: 18 },
  { name: "SIL2", admis: 38, ajournes: 12 },
  { name: "GB1", admis: 52, ajournes: 21 },
  { name: "GB2", admis: 41, ajournes: 9 },
  { name: "INFO3", admis: 29, ajournes: 5 },
  { name: "INFO4", admis: 22, ajournes: 3 },
];

const recentActivities = [
  { id: 1, type: "import", label: "Import résultats SIL1 — S1 2023-24", time: "Il y a 2h", status: "success" },
  { id: 2, type: "publish", label: "PV publié — GB2 Session Normale", time: "Il y a 5h", status: "success" },
  { id: 3, type: "notify", label: "Notifications envoyées — 147 étudiants", time: "Il y a 5h", status: "success" },
  { id: 4, type: "import", label: "Import résultats INFO3 en attente", time: "Il y a 1j", status: "pending" },
  { id: 5, type: "error", label: "Erreur import — 3 matricules inconnus", time: "Il y a 2j", status: "error" },
];

const pendingSessions = [
  { id: 1, label: "Session Normale S2 2023-24", filiere: "SIL1", status: "preparation" },
  { id: 2, label: "Session Normale S2 2023-24", filiere: "INFO3", status: "preparation" },
  { id: 3, label: "Rattrapage S1 2023-24", filiere: "GB1", status: "active" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tableau de bord"
        description={`Bonjour — Voici un aperçu de votre université pour ${new Date().getFullYear()}`}
      >
        <Button asChild size="sm">
          <Link href="/admin/import">
            <Upload className="h-4 w-4" />
            Importer des résultats
          </Link>
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Étudiants actifs"
          value={formatNumber(statsData.totalStudents)}
          icon={Users}
          variant="primary"
          trend={{ value: 8.2, label: "vs année passée" }}
        />
        <StatCard
          title="Sessions publiées"
          value={`${statsData.publishedSessions}/${statsData.totalSessions}`}
          description="sessions de l'année"
          icon={FileText}
          variant="success"
        />
        <StatCard
          title="Filières actives"
          value={statsData.totalFilieres}
          icon={GraduationCap}
          variant="default"
        />
        <StatCard
          title="Taux de réussite"
          value={`${statsData.successRate}%`}
          icon={TrendingUp}
          variant="warning"
          trend={{ value: 2.1, label: "vs session précédente" }}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Success rate evolution */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Évolution du taux de réussite</CardTitle>
            <CardDescription>Par session sur les 2 dernières années académiques</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={successTrend} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(221, 83%, 38%)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="hsl(221, 83%, 38%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="session" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                  formatter={(v: number) => [`${v}%`, "Taux de réussite"]}
                />
                <Area type="monotone" dataKey="rate" stroke="hsl(221, 83%, 38%)" strokeWidth={2} fill="url(#rateGradient)" dot={{ r: 4, fill: "hsl(221, 83%, 38%)" }} activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sessions pending */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle>Sessions en attente</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/admin/sessions"><ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingSessions.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div>
                  <p className="text-sm font-medium">{s.filiere}</p>
                  <p className="text-xs text-muted-foreground truncate max-w-[140px]">{s.label}</p>
                </div>
                <Badge variant={s.status === "active" ? "warning" : "muted"} className="text-[10px] flex-shrink-0">
                  {s.status === "active" ? "Active" : "Préparation"}
                </Badge>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full mt-2" asChild>
              <Link href="/admin/sessions">
                <Plus className="h-4 w-4" />
                Nouvelle session
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Filiere bar chart + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Résultats par filière</CardTitle>
            <CardDescription>Session Normale S1 2023-24</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={filiereStats} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px" }}
                />
                <Bar dataKey="admis" name="Admis" fill="hsl(145, 63%, 32%)" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="ajournes" name="Ajournés" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent activity */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Activité récente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivities.map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {a.status === "success" && <CheckCircle2 className="h-4 w-4 text-success" />}
                  {a.status === "error" && <AlertCircle className="h-4 w-4 text-destructive" />}
                  {a.status === "pending" && <Clock className="h-4 w-4 text-warning" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium leading-tight">{a.label}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Importer résultats", icon: Upload, href: "/admin/import", variant: "default" as const },
              { label: "Générer un PV", icon: FileText, href: "/admin/pv", variant: "outline" as const },
              { label: "Ajouter étudiant", icon: Users, href: "/admin/etudiants", variant: "outline" as const },
              { label: "Envoyer notifs", icon: Bell, href: "/admin/notifications", variant: "outline" as const },
            ].map((action) => (
              <Button key={action.label} variant={action.variant} asChild className="h-auto flex-col gap-2 py-4">
                <Link href={action.href}>
                  <action.icon className="h-5 w-5" />
                  <span className="text-xs font-medium text-center leading-tight">{action.label}</span>
                </Link>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
