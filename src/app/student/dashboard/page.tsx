"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/index";
import {
  CheckCircle2, XCircle, FileText, History, Bell,
  AlertTriangle, Download, BookOpen, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { cn, getInitials, formatDate } from "@/lib/utils";
import {
  RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis,
} from "recharts";

const STUDENT = {
  full_name: "ADOMOU Kossi Éric",
  matricule: "23INF001",
  filiere: "SIL1",
  niveau: "Licence 1",
  annee: "2023-2024",
};

const LAST_SESSION = {
  label: "Session Normale S1 2023-24",
  moy_gen: 11.44,
  statut: "admis",
  admis: 4,
  total_matieres: 5,
  published_at: "2024-01-15",
  matieres_failed: ["Algorithmique (9.50)", "Anglais Technique (9.00)"],
};

const RECENT_SESSIONS = [
  { id: "s1", label: "Session Normale S1 2023-24", semestre: 1, moy: 11.44, statut: "admis", date: "2024-01-15" },
  { id: "s2", label: "Rattrapage S2 2022-23", semestre: 2, moy: 10.2, statut: "admis", date: "2023-07-20" },
  { id: "s3", label: "Session Normale S1 2022-23", semestre: 1, moy: 9.8, statut: "ajourné", date: "2023-01-18" },
];

const chartData = [{ name: "Réussite", value: (LAST_SESSION.admis / LAST_SESSION.total_matieres) * 100 }];

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome card */}
      <div className="rounded-2xl bg-gradient-to-br from-primary to-blue-600 p-6 text-white">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 flex-shrink-0">
            <AvatarFallback className="bg-white/20 text-white font-display text-base">
              {getInitials(STUDENT.full_name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-xl mb-0.5">{STUDENT.full_name}</h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-white/80">
              <span>{STUDENT.filiere}</span>
              <span>·</span>
              <span>{STUDENT.niveau}</span>
              <span>·</span>
              <code className="text-white/70 text-xs">{STUDENT.matricule}</code>
            </div>
            <p className="text-xs text-white/60 mt-1">Année académique {STUDENT.annee}</p>
          </div>
          <Badge className="bg-white/20 text-white border-white/30 text-xs flex-shrink-0">
            {LAST_SESSION.statut === "admis" ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <XCircle className="h-3 w-3 mr-1" />}
            {LAST_SESSION.statut === "admis" ? "Admis" : "Ajourné"}
          </Badge>
        </div>
      </div>

      {/* Last session summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Moy card */}
        <Card className="md:col-span-1">
          <CardContent className="p-5 flex flex-col items-center justify-center text-center h-full">
            <div className="h-24 w-24">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  cx="50%" cy="50%" innerRadius="60%" outerRadius="90%"
                  data={chartData} startAngle={90} endAngle={-270}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar background dataKey="value" cornerRadius={8} fill="hsl(var(--primary))" />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-3xl font-display font-bold mt-1">{LAST_SESSION.moy_gen.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">Moyenne générale</p>
            <p className="text-xs text-muted-foreground mt-0.5">{LAST_SESSION.label}</p>
          </CardContent>
        </Card>

        {/* Status + matières */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Dernière session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/40">
              {LAST_SESSION.statut === "admis"
                ? <CheckCircle2 className="h-8 w-8 text-success flex-shrink-0" />
                : <XCircle className="h-8 w-8 text-destructive flex-shrink-0" />
              }
              <div>
                <p className={cn("text-lg font-display font-bold", LAST_SESSION.statut === "admis" ? "text-success" : "text-destructive")}>
                  {LAST_SESSION.statut === "admis" ? "Admis(e)" : "Ajourné(e)"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {LAST_SESSION.admis}/{LAST_SESSION.total_matieres} matières validées · Publié le {formatDate(LAST_SESSION.published_at)}
                </p>
              </div>
            </div>

            {LAST_SESSION.matieres_failed.length > 0 && (
              <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-destructive mb-1">Matières à repasser</p>
                    <ul className="space-y-0.5">
                      {LAST_SESSION.matieres_failed.map((m, i) => (
                        <li key={i} className="text-xs text-muted-foreground">{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button size="sm" asChild className="flex-1">
                <Link href="/etudiant/resultats/s1">
                  <BookOpen className="h-4 w-4" />
                  Voir les résultats détaillés
                </Link>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <Link href="/etudiant/documents">
                  <Download className="h-4 w-4" />
                  Relevé PDF
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent sessions */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>Historique des sessions</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/etudiant/historique">
                <History className="h-4 w-4" />
                Tout voir
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {RECENT_SESSIONS.map(s => (
              <Link key={s.id} href={`/etudiant/resultats/${s.id}`} className="flex items-center gap-4 px-6 py-3.5 hover:bg-muted/30 transition-colors">
                <div className={cn("h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0",
                  s.statut === "admis" ? "bg-success/10" : "bg-destructive/10"
                )}>
                  {s.statut === "admis"
                    ? <CheckCircle2 className="h-4 w-4 text-success" />
                    : <XCircle className="h-4 w-4 text-destructive" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{s.label}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(s.date)}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-base font-display font-bold">{s.moy.toFixed(2)}</p>
                  <Badge variant={s.statut === "admis" ? "success" : "destructive"} className="text-[10px]">
                    {s.statut === "admis" ? "Admis" : "Ajourné"}
                  </Badge>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Mes résultats", icon: BookOpen, href: "/etudiant/resultats/s1" },
          { label: "Historique", icon: History, href: "/etudiant/historique" },
          { label: "Documents", icon: FileText, href: "/etudiant/documents" },
          { label: "Notifications", icon: Bell, href: "/etudiant/notifications" },
        ].map(a => (
          <Button key={a.label} variant="outline" asChild className="h-auto flex-col gap-2 py-4">
            <Link href={a.href}>
              <a.icon className="h-5 w-5 text-primary" />
              <span className="text-xs font-medium">{a.label}</span>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
